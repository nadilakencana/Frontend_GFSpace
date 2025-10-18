'use server';

import {
  roomRecommendation,
  RoomRecommendationInput,
  RoomRecommendationOutput,
} from '@/ai/flows/ai-room-recommendation';

export async function getAiRoomRecommendation(
  input: RoomRecommendationInput
): Promise<{ success: true; data: RoomRecommendationOutput } | { success: false; error: string }> {
  try {
    const result = await roomRecommendation(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('AI recommendation error:', error);
    // In a real app, you might want to log this error to a monitoring service.
    return { success: false, error: 'Sorry, we couldn\'t get a recommendation right now. Please try again later.' };
  }
}
