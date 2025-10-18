import RoomDetailsClient from '@/components/rooms/RoomDetailsClient';
import { getRoomById, getReviewsByRoomId } from '@/lib/data';
import { notFound } from 'next/navigation';

interface RoomPageProps {
  params: {
    id: string;
  };
}

export default async function RoomPage({ params }: RoomPageProps) {
  const room = await getRoomById(params.id);
  
  if (!room) {
    notFound();
  }
  
  const initialReviews = await getReviewsByRoomId(params.id);

  return <RoomDetailsClient room={room} initialReviews={initialReviews} />;
}
