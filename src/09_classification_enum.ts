import { generateObject } from "ai";
import { smallLocalModel } from "./_shared/models";

const model = smallLocalModel;

export const classifySentiment = async (text: string) => {
  const { object } = await generateObject({
    model,
    output: "enum",
    enum: ["red", "blue", "green", "yellow", "purple", "black", "white"],
    prompt: text,
    system: "Classify the color of the input text.",
  });

  return object;
};

const result = await classifySentiment("The sky is blue.");
console.log(result);
