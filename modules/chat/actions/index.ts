"use server";

import connectDB, { isValidObjectId } from "@/lib/db";
import Chat from "@/schemas/Chat";
import { requireAuth } from "@/modules/auth/actions";

export async function getChatMessages(repoId: string) {
  if (!isValidObjectId(repoId)) {
    return [];
  }

  const user = await requireAuth();
  await connectDB();

  const chat = await Chat.findOne({ userId: user.id, repoId }).lean();

  return (chat?.messages ?? []).map((msg:any) => ({
    id: String(msg._id),
    role: msg.role as "user" | "assistant",
    content: msg.content,
  }));
}
