import AiRecommendation from '@/components/rooms/AiRecommendation';
import RoomList from '@/components/rooms/RoomList';
import { getRooms } from '@/lib/data';

export default async function Home() {
  const rooms = await getRooms();

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-12 md:py-20">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight mb-4">
          Find Your Perfect Workspace
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
          Discover and book unique spaces for your meetings, events, and focus time. Get an instant recommendation from our AI.
        </p>
        <AiRecommendation />
      </section>

      <RoomList initialRooms={rooms} />
    </div>
  );
}
