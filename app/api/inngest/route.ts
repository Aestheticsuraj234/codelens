import { inngest } from "@/modules/indexing/inngest/client";
import { indexRepository } from "@/modules/indexing/inngest/functions";
import { serve } from "inngest/next";


export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [indexRepository],
});