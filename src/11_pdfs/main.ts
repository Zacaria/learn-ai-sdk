import { z } from "zod";
import { openaiModel } from "../_shared/models";
import { generateObject } from "ai";
import * as path from "path";
import { readFileSync } from "fs";

const schema = z.object({
  name: z.string().describe("The name of the book."),
  author: z.string().describe("The author of the book."),
  year: z.number().describe("The year the book was published."),
  language: z.string().describe("The language of the book."),
  purpose: z.string().describe("The purpose of the book."),
  contact: z.object({
    email: z.string().optional().describe("The email address of the author."),
    phone: z.string().optional().describe("The phone number of the author."),
    website: z.string().optional().describe("The website of the author."),
  }),
  characteristics: z
    .array(z.string().describe("A characteristic of the book."))
    .describe("The characteristics of the book."),
});

export const extractDataFromPDF = async (pdfPath: string) => {
  const { object } = await generateObject({
    model: openaiModel,
    schema,
    schemaName: "book",
    system: "You will receive a pdf file. Extract the data from the pdf file.",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "here is the pdf file:",
          },
          {
            type: "file",
            data: readFileSync(pdfPath),
            mediaType: "application/pdf",
          },
        ],
      },
    ],
  });
  return object;
};

const result = await extractDataFromPDF(
  path.join(import.meta.dirname, "./manual.pdf")
);
console.log(result);
