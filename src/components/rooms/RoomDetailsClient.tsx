
"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Amenity, getUserById, Review, Room, User } from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Check, Clock, Coffee, MapPin, Presentation, Star, Users, Wifi } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ReviewForm from './ReviewForm';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface RoomDetailsClientProps {
  room: Room;
  initialReviews: Review[];
}

const amenityIcons: Record<string, React.ReactElement> = {
  'High-speed Wi-Fi': <Wifi className="h-5 w-5 text-primary" />,
  'Free Coffee & Tea': <Coffee className="h-5 w-5 text-primary" />,
  'Projector & Screen': <Presentation className="h-5 w-5 text-primary" />,
  'Whiteboard': <Presentation className="h-5 w-5 text-primary" />,
};

const StarRating = ({ rating, totalReviews }: { rating: number, totalReviews?: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < Math.round(rating) ? 'text-accent fill-accent' : 'text-muted-foreground'}`}
      />
    ))}
    {totalReviews !== undefined && <span className="text-muted-foreground text-sm ml-1">({totalReviews} reviews)</span>}
  </div>
);

const ReviewCard = ({ review }: { review: Review }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            const userData = await getUserById(review.userId);
            if(userData) setUser(userData);
        }
        fetchUser();
    }, [review.userId]);

    if (!user) return null;

    return (
        <div className="flex gap-4 border-b py-4">
            <Avatar>
                <AvatarImage src={user.avatarUrl} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
                <div className="flex justify-between items-center">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{format(new Date(review.createdAt), "MMM d, yyyy")}</p>
                </div>
                <StarRating rating={review.rating} />
                <p className="mt-2 text-muted-foreground">{review.comment}</p>
            </div>
        </div>
    )
}

export default function RoomDetailsClient({ room, initialReviews }: RoomDetailsClientProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [reviews, setReviews] = useState(initialReviews);

  const averageRating = reviews.length > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length : 0;

  const handleBookNow = () => {
    if (!isAuthenticated) {
      toast({
        variant: 'destructive',
        title: 'Authentication Required',
        description: 'You need to be logged in to book a room.',
      });
      return;
    }
    toast({
      title: 'Booking Confirmed!',
      description: `You have successfully booked ${room.name}.`,
    });
  };
  
  const handleNewReview = (review: Review) => {
    setReviews(prev => [review, ...prev]);
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-4">
          <Carousel className="rounded-lg overflow-hidden shadow-lg">
            <CarouselContent>
              {room.images.map((src, index) => (
                <CarouselItem key={index}>
                  <div className="aspect-video relative">
                    <Image src={src} alt={`${room.name} image ${index + 1}`} fill className="object-cover" />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
           <h1 className="font-headline text-3xl md:text-4xl font-bold md:hidden">{room.name}</h1>
           <p className="text-muted-foreground md:hidden">{room.description}</p>
        </div>

        <div className="space-y-6">
          <div className="hidden md:block">
            <h1 className="font-headline text-3xl md:text-4xl font-bold">{room.name}</h1>
            <p className="text-muted-foreground mt-2">{room.description}</p>
          </div>
          <Card>
            <CardContent className="p-6 grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Kapasitas</p>
                  <p className="font-semibold">{room.capacity} Orang</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Lokasi</p>
                  <p className="font-semibold">{room.location}</p>
                </div>
              </div>
               <div className="flex items-center gap-3">
                <StarRating rating={averageRating} totalReviews={reviews.length} />
              </div>
              <div className="flex items-start gap-3 col-span-2">
                 <div className="mt-1">
                    <Check className="h-8 w-8 text-primary" />
                 </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fasilitas</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-1">
                    {room.amenities.map(amenity => (
                        <div key={amenity.id} className="flex items-center gap-2">
                            {React.cloneElement(amenityIcons[amenity.name] || <Wifi className="h-5 w-5 text-primary" />, { className: "h-4 w-4 text-muted-foreground"})}
                            <span className="text-sm font-medium">{amenity.name}</span>
                        </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 flex items-center justify-between">
                <div>
                    <p className="text-sm text-muted-foreground">Harga</p>
                    <p className="text-2xl font-bold font-headline">Rp{room.pricePerHour.toLocaleString('id-ID')}<span className="text-sm font-body font-normal text-muted-foreground">/jam</span></p>
                </div>
                <Button size="lg" onClick={handleBookNow}>Pesan Sekarang</Button>
            </CardContent>
          </Card>

        </div>
      </div>

      <div className="mt-12">
        <Tabs defaultValue="reviews">
          <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
            <TabsTrigger value="reviews">Ulasan</TabsTrigger>
            <TabsTrigger value="schedule">Jadwal</TabsTrigger>
          </TabsList>
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Ulasan Tamu</CardTitle>
              </CardHeader>
              <CardContent>
                {isAuthenticated && <ReviewForm roomId={room.id} onReviewSubmitted={handleNewReview} />}
                {reviews.length > 0 ? (
                    <div>
                        {reviews.map(review => <ReviewCard key={review.id} review={review} />)}
                    </div>
                ) : <p className="text-muted-foreground py-8 text-center">Belum ada ulasan. Jadilah yang pertama memberikan ulasan!</p>}
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Ketersediaan</CardTitle>
              </CardHeader>
              <CardContent className="text-center py-16">
                <Calendar className="h-16 w-16 mx-auto text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Jadwal lengkap akan segera hadir.</p>
                <p className="text-sm text-muted-foreground">Ruangan ini umumnya tersedia. Silakan lanjutkan pemesanan.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
