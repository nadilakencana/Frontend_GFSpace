'use server';

/**
 * @fileOverview AI-powered room recommendation flow.
 *
 * This file defines a Genkit flow that recommends a suitable room based on the number of people.
 * - roomRecommendation - A function that recommends a room based on user input.
 * - RoomRecommendationInput - The input type for the roomRecommendation function.
 * - RoomRecommendationOutput - The return type for the roomRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoomRecommendationInputSchema = z.object({
  numberOfPeople: z
    .number()
    .describe('The number of people who will be using the room.'),
});
export type RoomRecommendationInput = z.infer<typeof RoomRecommendationInputSchema>;

const RoomRecommendationOutputSchema = z.object({
  roomRecommendation: z
    .string()
    .describe(
      'A recommendation of which room to book based on the number of people.'
    ),
  justification: z
    .string()
    .describe('The justification for recommending this particular room.'),
});
export type RoomRecommendationOutput = z.infer<typeof RoomRecommendationOutputSchema>;

export async function roomRecommendation(input: RoomRecommendationInput): Promise<RoomRecommendationOutput> {
  return roomRecommendationFlow(input);
}

const roomRecommendationPrompt = ai.definePrompt({
  name: 'roomRecommendationPrompt',
  input: {schema: RoomRecommendationInputSchema},
  output: {schema: RoomRecommendationOutputSchema},
  prompt: `You are an AI assistant helping users book the most appropriate room for their needs.

  Given the number of people who will be using the room, recommend a suitable room.
  Also include a short justification for why the room is recommended.

  Number of People: {{{numberOfPeople}}}
  `,
});

const roomRecommendationFlow = ai.defineFlow(
  {
    name: 'roomRecommendationFlow',
    inputSchema: RoomRecommendationInputSchema,
    outputSchema: RoomRecommendationOutputSchema,
  },
  async input => {
    const {output} = await roomRecommendationPrompt(input);
    return output!;
  }
);
