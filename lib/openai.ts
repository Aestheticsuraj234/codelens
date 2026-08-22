import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function embedText(texts: string[]) {
    const response = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: texts,
        dimensions:512
    });

    return response.data.map((item) => item.embedding);
}