import {
  streamText,
  type UIMessage,
  convertToModelMessages,
  tool,
  InferUITools,
  stepCountIs
} from "ai";

import { google } from "@ai-sdk/google";
import { z } from "zod";
import { searchDocuments } from "@/lib/search";


// ✅ TOOL (RAG Search)
const tools = {
  searchKnowledgeBase: tool({
    description: "Search the knowledge base for relevant information",

    inputSchema: z.object({
      query: z.string().describe("User query to search documents"),
    }),

    execute: async ({ query }) => {
      try {
        const results = await searchDocuments(query, 3, 0.5);

        if (!results || results.length === 0) {
          return "No relevant information found.";
        }

        const formattedResults = results
          .map((r, i) => `[${i + 1}] ${r.content}`)
          .join("\n\n");

        return formattedResults;

      } catch (error) {
        console.error("Search error:", error);
        return "Error searching the knowledge base.";
      }
    },
  }),
};


// ✅ TYPES
export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, never, ChatTools>;


// ✅ API ROUTE
export async function POST(req: Request) {
  try {
    const { messages }: { messages: ChatMessage[] } = await req.json();

    const modelMessages = await convertToModelMessages(messages);

    const result = streamText({
      model: google("gemini-2.5-flash"),

      messages: modelMessages,

      tools,

      system: `
You are a helpful assistant with access to a knowledge base.

When users ask questions, ALWAYS search the knowledge base first if relevant.

Use the search results to answer.

Give short, clear answers.
Do NOT dump all retrieved data.
      `,

      stopWhen: stepCountIs(2),
    });

    return result.toUIMessageStreamResponse();

  } catch (error) {
    console.error("Error streaming chat completion:", error);

    return new Response("Failed to stream chat completion", {
      status: 500,
    });
  }
}