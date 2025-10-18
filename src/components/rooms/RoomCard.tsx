import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Users } from 'lucide-react';

import { Room } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all hover:shadow-lg hover:-translate-y-1">
      <div className="relative aspect-video">
        <Image
          src={room.images[0]}
          alt={room.name}
          fill
          className="object-cover"
          data-ai-hint="room interior"
        />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-xl">{room.name}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1 text-sm">
            <MapPin className="h-4 w-4" /> {room.location}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-center justify-between text-sm">
            <Badge variant="secondary" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>Up to {room.capacity} people</span>
            </Badge>
            <div className="font-semibold text-lg">
                Rp{room.pricePerHour.toLocaleString('id-ID')}
                <span className="text-xs text-muted-foreground">/hour</span>
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/rooms/${room.id}`}>
            View Details <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
