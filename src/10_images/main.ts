import { generateText } from "ai";
import { openaiModel } from "../_shared/models";
import * as fs from "fs";
import * as path from "path";

const systemPrompt =
  `You will receive an image.` +
  `Please create an alt text for the image.` +
  `Use adjectives only when necessary.` +
  `Do no pass 160 characters.` +
  `Use simple language.`;

export const describeImageFromPath = async (imagePath: string) => {
  const imageAsUint8Array = fs.readFileSync(imagePath);

  const { text } = await generateText({
    model: openaiModel,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            image: imageAsUint8Array,
          },
        ],
      },
    ],
  });

  return text;
};

// const describeImageResult = await describeImageFromPath(
//   path.join(import.meta.dirname, "./image.png")
// );
// console.log(describeImageResult);

export const describeImageFromUrl = async (imageUrl: string) => {
  const { text } = await generateText({
    model: openaiModel,
    system: systemPrompt,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            image: new URL(imageUrl),
          },
        ],
      },
    ],
  });

  return text;
};

const describeImageResult = await describeImageFromUrl(
  "https://en.wikipedia.org/wiki/Landscape#/media/File:Cumulus_Clouds_over_Yellow_Prairie2.jpg"
);
console.log(describeImageResult);
