"use server";

import { PDFParse } from "pdf-parse";
import { db } from "@/lib/db-config";
import { documents } from "@/lib/db-schema";
import { generateEmbeddings } from "@/lib/embeddings";
import { chunkContent } from "@/lib/chunking";

export async function processPdfFile(formData: FormData) {
  let parser: PDFParse | null = null;

  try {
    const file = formData.get("pdf") as File;

    if (!file) {
      return {
        success: false,
        error: "No PDF file uploaded",
      };
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    parser = new PDFParse({
      data: buffer,
    });

    const result = await parser.getText();
    const text = result.text;

    if (!text || text.trim().length === 0) {
      return {
        success: false,
        error: "No text found in PDF",
      };
    }

    const chunks = await chunkContent(text);

    if (!chunks.length) {
      return {
        success: false,
        error: "No chunks created from PDF",
      };
    }

    const embeddings = await generateEmbeddings(chunks);

    const records = chunks.map((chunk, index) => ({
      content: chunk,
      embedding: embeddings[index],
    }));

    await db.insert(documents).values(records);

    return {
      success: true,
      message: `Created ${records.length} searchable chunks`,
    };
  } catch (error) {
    console.error("PDF processing error:", error);

    return {
      success: false,
      error: "Failed to process PDF",
    };
  } finally {
    if (parser) {
      await parser.destroy();
    }
  }
}