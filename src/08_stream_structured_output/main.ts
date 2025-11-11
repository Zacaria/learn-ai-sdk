import { z } from "zod";
import { smallLocalModel } from "../_shared/models";

import { bedrockModel } from "../_shared/models";
import { generateObject, streamObject } from "ai";

const model = smallLocalModel;

const schema = z.object({
  recipe: z
    .object({
      name: z.string().describe("The title of the recipe."),
      ingredients: z
        .array(
          z
            .object({
              name: z.string().describe("Ingredient name."),
              quantity: z
                .string()
                .describe("Human-readable amount for the ingredient."),
            })
            .describe("A single ingredient with name and quantity.")
        )
        .describe("List of all ingredients required."),
      steps: z
        .array(z.string().describe("One instruction step."))
        .describe("Ordered list of instructions."),
    })
    .describe("Recipe details including name, ingredients and steps."),
});

export const createRecipe = async (prompt: string) => {
  const result = await streamObject({
    model,
    schema,
    prompt,
    schemaName: "recipe",
    schemaDescription: "A recipe for a deliverable.",
    system:
      `You are helping a user create a recipe.` +
      `Use British English variants of ingredient names` +
      `like Coriander over Cilantro`,
  });

  for await (const chunk of result.partialObjectStream) {
    console.clear();
    console.dir(chunk, { depth: null });
  }

  const finalObject = await result.object;

  return finalObject.recipe;
};

const resultStream = await createRecipe(
  "What is the recipe for a good Google Chrome application?"
);
