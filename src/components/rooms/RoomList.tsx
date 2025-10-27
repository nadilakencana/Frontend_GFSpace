
"use client";

import React, { useState, useMemo } from 'react';
import { Room, amenities as availableAmenities } from '@/lib/data';
import RoomCard from './RoomCard';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Calendar as CalendarIcon, Search, SlidersHorizontal, Users, X } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import AiRecommendation from './AiRecommendation';
import { Label } from '../ui/label';

interface RoomListProps {
  initialRooms: Room[];
}

const RoomFilters = ({
  searchQuery,
  setSearchQuery,
  capacity,
  setCapacity,
  date,
  setDate,
  selectedAmenities,
  setSelectedAmenities,
  clearFilters
}: {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  capacity: number | '';
  setCapacity: (c: number | '') => void;
  date: Date | undefined;
  setDate: (d: Date | undefined) => void;
  selectedAmenities: string[];
  setSelectedAmenities: (a: string[]) => void;
  clearFilters: () => void;
}) => {

  const handleAmenityChange = (amenityName: string) => {
    setSelectedAmenities(
      selectedAmenities.includes(amenityName)
        ? selectedAmenities.filter(a => a !== amenityName)
        : [...selectedAmenities, amenityName]
    );
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="font-headline text-lg flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5" />
            Filter
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="flex items-center gap-2">
            <X className="h-4 w-4" />
            Reset
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Pencarian</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Cari nama ruangan..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Kapasitas</Label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              type="number" 
              placeholder="Jumlah orang" 
              className="pl-10" 
              value={capacity}
              onChange={(e) => setCapacity(e.target.value === '' ? '' : Number(e.target.value))}
              min={1}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Tanggal</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, 'PPP') : <span>Pilih tanggal</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-4">
            <Label>Fasilitas</Label>
            <div className="space-y-2">
            {availableAmenities.map((amenity) => (
                <div key={amenity.id} className="flex items-center space-x-2">
                    <Checkbox 
                        id={`amenity-${amenity.id}`}
                        checked={selectedAmenities.includes(amenity.name)}
                        onCheckedChange={() => handleAmenityChange(amenity.name)}
                    />
                    <label
                        htmlFor={`amenity-${amenity.id}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        {amenity.name}
                    </label>
                </div>
            ))}
            </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function RoomList({ initialRooms }: RoomListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [capacity, setCapacity] = useState<number | ''>('');
  const [date, setDate] = useState<Date | undefined>();
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  const clearFilters = () => {
    setSearchQuery('');
    setCapacity('');
    setDate(undefined);
    setSelectedAmenities([]);
  };

  const filteredRooms = useMemo(() => {
    return initialRooms.filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) || room.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCapacity = capacity ? room.capacity >= capacity : true;
      const matchesAmenities = selectedAmenities.length > 0
        ? selectedAmenities.every(sa => room.amenities.some(ra => ra.name === sa))
        : true;
      // Date filtering logic would be more complex in a real app with schedules
      const matchesDate = date ? true : true; // Placeholder for date logic
      return matchesSearch && matchesCapacity && matchesDate && matchesAmenities;
    });
  }, [initialRooms, searchQuery, capacity, date, selectedAmenities]);

  return (
    <div>
        <section className="text-center py-8 md:py-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Temukan Ruang Sempurna Anda
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            Pesan ruang unik untuk rapat, acara, dan waktu fokus Anda. Dapatkan rekomendasi instan dari AI kami.
            </p>
            <AiRecommendation />
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start mt-12">
            <div className="lg:col-span-1 sticky top-24">
                <RoomFilters 
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    capacity={capacity}
                    setCapacity={setCapacity}
                    date={date}
                    setDate={setDate}
                    selectedAmenities={selectedAmenities}
                    setSelectedAmenities={setSelectedAmenities}
                    clearFilters={clearFilters}
                />
            </div>
            <div className="lg:col-span-3">
                {filteredRooms.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredRooms.map(room => (
                        <RoomCard key={room.id} room={room} />
                    ))}
                    </div>
                ) : (
                    <div className="text-center py-16 border-2 border-dashed rounded-lg col-span-full">
                        <p className="text-muted-foreground">Tidak ada ruangan yang cocok dengan kriteria Anda.</p>
                        <p className="text-sm text-muted-foreground">Coba sesuaikan pencarian atau filter Anda.</p>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
}
