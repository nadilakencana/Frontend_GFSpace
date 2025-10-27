
import RoomList from '@/components/rooms/RoomList';
import { getRooms } from '@/lib/data';

export default async function Home() {
  const rooms = await getRooms();

  return (
    <div className="container mx-auto px-4 py-8">
      <RoomList initialRooms={rooms} />
    </div>
  );
}
