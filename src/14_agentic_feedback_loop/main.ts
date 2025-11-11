import { openaiModel } from "../_shared/models";
import { tool, generateText, streamText, stepCountIs } from "ai";
import { z } from "zod";

const model = openaiModel;

const getPokemonDataTool = tool({
  inputSchema: z.object({
    pokemon: z.string().describe("The pokemon to get the moves for."),
  }),
  description: "Get the moves for a pokemon.",
  execute: async (input: { pokemon: string }) => {
    const { pokemon } = input;
    console.log(`Getting moves for ${pokemon}...`);
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemon}`
    );
    const data = await response.json();
    const moves = data.moves.map((move: any) => move.move.name);
    return moves;
  },
});

const getMovePowerTool = tool({
  inputSchema: z.object({
    move: z.string().describe("The move to get the power for."),
  }),
  description: "Get the power of a move.",
  execute: async (input: { move: string }) => {
    const { move } = input;
    console.log(`Getting move details for ${move}...`);
    const response = await fetch(`https://pokeapi.co/api/v2/move/${move}`);
    const data = await response.json();
    return data.power;
  },
});

const getStrongestMove = async (prompt: string) => {
  const { textStream, steps } = await streamText({
    model,
    prompt,
    system:
      `You are helping a user find the strongest move for a pokemon.` +
      `Use the tools below to list the moves and find the one with the highest power.`,
    tools: {
      getPokemonData: getPokemonDataTool,
      getMovePower: getMovePowerTool,
    },
    stopWhen: stepCountIs(10),
  });

  for await (const chunk of textStream) {
    process.stdout.write(chunk);
  }
  // console.dir(await steps, { depth: null });

  return await textStream;
};
const result = await getStrongestMove(
  "What is the strongest move of Charizard?"
);
console.dir(await result, { depth: null });
