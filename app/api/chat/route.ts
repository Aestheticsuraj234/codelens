import { ChatOpenAI } from "@langchain/openai";
import connectDB from "@/lib/db";
import { auth } from "@/lib/auth";
import { embedText } from "@/lib/openai";
import { index } from "@/lib/pinecone";
import { buildChatMessages } from "@/modules/chat/lib/prompt";
import Chat from "@/schemas/Chat";
import Repository from "@/schemas/Repository";
import { headers } from "next/headers";


function getCitations(matches: { metadata?: Record<string, unknown> }[]) {
  const citations = [];
  const seen = new Set<string>();

  for (const match of matches) {
    const path = match.metadata?.path as string | undefined;
    if (!path || seen.has(path)) continue;

    seen.add(path);
    citations.push({
      path,
      chunk: Number(match.metadata?.chunk ?? 0),
    });
  }

  return citations;
}

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { repoId, message } = await req.json();
  const userId = session.user.id;

  await connectDB();
  const repo = await Repository.findOne({ _id: repoId, userId });

  console.log(repo);

  if (!repo || repo.indexStatus !== "indexed") {
    return new Response("Repo not indexed", { status: 400 });
  }

  await Chat.findOneAndUpdate(
    { userId, repoId },
    {
      $push: { messages: { role: "user", content: message } },
      $setOnInsert: { userId, repoId },
    },
    { upsert: true }
  );

  const [queryEmbedding] = await embedText([message]);

  const results = await index.query({
    vector: queryEmbedding,
    topK: 8,
    includeMetadata: true,
    filter: { repositoryId: repoId },
  });

  const citations = getCitations(results.matches);

  const context = results.matches
    .map(
      (match) =>
        `[${match.metadata?.path}]\n${match.metadata?.content ?? ""}`
    )
    .join("\n\n");

  const model = new ChatOpenAI({
    model: "gpt-4o-mini",
    streaming: true,
    temperature: 0.2,
  });

  const llmMessages = buildChatMessages({
    repoName: repo.fullName,
    context,
    question: message,
  });

  const stream = await model.stream(llmMessages);
  const encoder = new TextEncoder();

  return new Response(
    new ReadableStream({
      async start(controller) {
        let reply = "";

        for await (const chunk of stream) {
          if (typeof chunk.content === "string" && chunk.content) {
            reply += chunk.content;
            controller.enqueue(encoder.encode(chunk.content));
          }
        }

        await Chat.updateOne(
          { userId, repoId },
          { $push: { messages: { role: "assistant", content: reply , citations } } }
        );

        controller.close();
      },
    }),
    {
      headers: { "Content-Type": "text/plain; charset=utf-8" , "X-Citations": JSON.stringify(citations) },
    }
  );
}
