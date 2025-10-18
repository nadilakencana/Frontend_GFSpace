"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Booking, getBookingsByUserId, getRoomById, Room } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, Loader2, Tag } from 'lucide-react';
import { format } from 'date-fns';

const BookingCard = ({ booking }: { booking: Booking }) => {
    const [room, setRoom] = useState<Room | null>(null);

    useEffect(() => {
        const fetchRoom = async () => {
            const roomData = await getRoomById(booking.roomId);
            if (roomData) setRoom(roomData);
        };
        fetchRoom();
    }, [booking.roomId]);

    if (!room) {
        return (
            <Card className="flex items-center justify-center p-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </Card>
        );
    }

    return (
        <Card>
            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                <div className="flex items-center gap-4 col-span-1 md:col-span-2">
                    <div className="relative h-20 w-20 rounded-md overflow-hidden hidden sm:block">
                        <img src={room.images[0]} alt={room.name} className="h-full w-full object-cover" />
                    </div>
                    <div>
                        <h3 className="font-semibold">{room.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                            <Calendar className="h-4 w-4" />
                            {format(new Date(booking.startTime), "EEEE, MMM d, yyyy")}
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {format(new Date(booking.startTime), "p")} - {format(new Date(booking.endTime), "p")}
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <Tag className="h-4 w-4" />
                            Rp{booking.totalCost.toLocaleString('id-ID')}
                        </p>
                    </div>
                </div>
                <div className="flex justify-end items-center col-span-1">
                    <Button asChild variant="outline" size="sm">
                        <Link href={`/rooms/${room.id}`}>
                            View Room <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default function ProfileClient() {
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (user) {
      const fetchBookings = async () => {
        setIsLoading(true);
        const userBookings = await getBookingsByUserId(user.id);
        setBookings(userBookings);
        setIsLoading(false);
      };
      fetchBookings();
    }
  }, [isAuthenticated, user, router]);

  if (!user) {
    return (
        <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  const upcomingBookings = bookings.filter(b => new Date(b.startTime) >= new Date());
  const pastBookings = bookings.filter(b => new Date(b.startTime) < new Date());

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <Button variant="outline" onClick={logout}>Log Out</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">My Bookings</CardTitle>
          <CardDescription>View your upcoming and past room bookings.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="upcoming">
            <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming">
              {isLoading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
              ) : upcomingBookings.length > 0 ? (
                <div className="space-y-4 mt-4">
                  {upcomingBookings.map(b => <BookingCard key={b.id} booking={b} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">You have no upcoming bookings.</p>
              )}
            </TabsContent>
            <TabsContent value="past">
              {isLoading ? (
                <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
              ) : pastBookings.length > 0 ? (
                <div className="space-y-4 mt-4">
                  {pastBookings.map(b => <BookingCard key={b.id} booking={b} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">You have no past bookings.</p>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
