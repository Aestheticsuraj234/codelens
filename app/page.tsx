import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import connectDB from "@/lib/db";
import Image from "next/image";

export default async function Home() {
  await connectDB();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-bold">Hello World</h1>
    </div>
  )
}
