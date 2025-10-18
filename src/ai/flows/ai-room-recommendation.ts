'use server';

/**
 * @fileOverview AI-powered room recommendation flow.
 *
 * This file defines a Genkit flow that recommends a suitable room based on the number of people and desired amenities.
 * - roomRecommendation - A function that recommends a room based on user input.
 * - RoomRecommendationInput - The input type for the roomRecommendation function.
 * - RoomRecommendationOutput - The return type for the roomRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Room } from '@/lib/data';

const RoomSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    capacity: z.number(),
    pricePerHour: z.number(),
    amenities: z.array(z.object({ id: z.string(), name: z.string(), icon: z.string() })),
    images: z.array(z.string()),
    location: z.string(),
});

const RoomRecommendationInputSchema = z.object({
  numberOfPeople: z
    .number()
    .describe('The number of people who will be using the room.'),
  amenities: z.array(z.string()).optional().describe('A list of desired amenities.'),
  rooms: z.array(RoomSchema).describe('The list of available rooms to choose from.'),
});
export type RoomRecommendationInput = z.infer<typeof RoomRecommendationInputSchema>;

const RoomRecommendationOutputSchema = z.object({
  roomRecommendation: z
    .string()
    .describe(
      'A recommendation of which room to book based on the number of people and amenities. This should be the name of one of the rooms from the provided list.'
    ),
  justification: z
    .string()
    .describe('The justification for recommending this particular room, explaining why it fits the user\'s criteria.'),
});
export type RoomRecommendationOutput = z.infer<typeof RoomRecommendationOutputSchema>;

export async function roomRecommendation(input: RoomRecommendationInput): Promise<RoomRecommendationOutput> {
  return roomRecommendationFlow(input);
}

const roomRecommendationPrompt = ai.definePrompt({
  name: 'roomRecommendationPrompt',
  input: {schema: RoomRecommendationInputSchema},
  output: {schema: RoomRecommendationOutputSchema},
  prompt: `You are an AI assistant helping users book the most appropriate room from a list of available options.

  Here is the list of available rooms in JSON format:
  \`\`\`json
  {{{json rooms}}}
  \`\`\`

  The user requires a room for the following criteria:
  - Number of People: {{{numberOfPeople}}}
  - Desired Amenities: {{#if amenities}}{{#each amenities}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None specified{{/if}}

  Based on the user's requirements and the list of available rooms, recommend the single most suitable room.
  Your recommendation MUST be one of the room names from the provided list.
  Provide a brief justification for your choice, explaining why it's the best fit for the user's needs (capacity, amenities, etc.).
  If no room perfectly matches, recommend the closest option and explain the trade-offs.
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
