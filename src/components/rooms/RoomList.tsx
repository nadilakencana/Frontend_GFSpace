"use client";

import React, { useState, useMemo } from 'react';
import { Room } from '@/lib/data';
import RoomCard from './RoomCard';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Calendar as CalendarIcon, Search, SlidersHorizontal, Users } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface RoomListProps {
  initialRooms: Room[];
}

export default function RoomList({ initialRooms }: RoomListProps) {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [searchQuery, setSearchQuery] = useState('');
  const [capacity, setCapacity] = useState<number | ''>('');
  const [date, setDate] = useState<Date | undefined>();

  const filteredRooms = useMemo(() => {
    return initialRooms.filter(room => {
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) || room.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCapacity = capacity ? room.capacity >= capacity : true;
      // Date filtering logic would be more complex in a real app with schedules
      const matchesDate = date ? true : true; // Placeholder for date logic
      return matchesSearch && matchesCapacity && matchesDate;
    });
  }, [initialRooms, searchQuery, capacity, date]);

  return (
    <section className="py-12 md:py-16">
      <div className="mb-8 space-y-4">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-center">Available Rooms</h2>
        <div className="flex flex-col md:flex-row gap-4 p-4 border rounded-lg bg-card">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by room name..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="relative flex-grow md:max-w-[180px]">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              type="number" 
              placeholder="Capacity" 
              className="pl-10" 
              value={capacity}
              onChange={(e) => setCapacity(e.target.value === '' ? '' : Number(e.target.value))}
              min={1}
            />
          </div>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={'outline'}
                className={cn(
                  'w-full md:w-[240px] justify-start text-left font-normal',
                  !date && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, 'PPP') : <span>Pick a date</span>}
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
      </div>

      {filteredRooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map(room => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">No rooms match your criteria.</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}
    </section>
  );
}
