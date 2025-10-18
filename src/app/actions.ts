'use server';

import {
  roomRecommendation,
  RoomRecommendationInput,
  RoomRecommendationOutput,
} from '@/ai/flows/ai-room-recommendation';
import { getRooms } from '@/lib/data';

export async function getAiRoomRecommendation(
  input: Omit<RoomRecommendationInput, 'rooms'>
): Promise<{ success: true; data: RoomRecommendationOutput } | { success: false; error: string }> {
  try {
    const rooms = await getRooms();
    const result = await roomRecommendation({ ...input, rooms });
    return { success: true, data: result };
  } catch (error) {
    console.error('AI recommendation error:', error);
    // In a real app, you might want to log this error to a monitoring service.
    return { success: false, error: 'Sorry, we couldn\'t get a recommendation right now. Please try again later.' };
  }
}
