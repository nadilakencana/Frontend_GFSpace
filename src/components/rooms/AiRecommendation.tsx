
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Bot, Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { getAiRoomRecommendation } from '@/app/actions';
import { RoomRecommendationOutput } from '@/ai/flows/ai-room-recommendation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { amenities as availableAmenities } from '@/lib/data';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Checkbox } from '../ui/checkbox';
import { cn } from '@/lib/utils';
import { Badge } from '../ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '../ui/command';
import { CheckIcon } from 'lucide-react';

const recommendationSchema = z.object({
  numberOfPeople: z.coerce
    .number({ invalid_type_error: 'Please enter a number.' })
    .min(1, { message: 'Must be at least 1 person.' })
    .max(100, { message: 'Cannot exceed 100 people.' }),
  amenities: z.array(z.string()).optional(),
});

type RecommendationFormValues = z.infer<typeof recommendationSchema>;

export default function AiRecommendation() {
  const [recommendation, setRecommendation] = useState<RoomRecommendationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      numberOfPeople: 1,
      amenities: [],
    },
  });

  const selectedAmenities = form.watch('amenities') || [];

  const onSubmit = async (data: RecommendationFormValues) => {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    
    const result = await getAiRoomRecommendation({ 
      numberOfPeople: data.numberOfPeople,
      amenities: data.amenities,
    });

    if (result.success) {
      setRecommendation(result.data);
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
    setIsDialogOpen(true);
  };

  return (
    <>
      <div className="max-w-3xl mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-3 gap-2 p-2 border rounded-full bg-card shadow-lg">
            <FormField
              control={form.control}
              name="numberOfPeople"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input 
                      type="number" 
                      placeholder="Jumlah orang" 
                      className="border-none focus-visible:ring-0 focus-visible:ring-offset-0 h-12 text-base"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="pl-3" />
                </FormItem>
              )}
            />

            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <Button variant="ghost" className="justify-start h-12 text-base font-normal text-muted-foreground w-full">
                  Fasilitas
                  {selectedAmenities.length > 0 && (
                    <Badge variant="secondary" className="ml-2 rounded-full">{selectedAmenities.length}</Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[300px] p-0" align="start">
                <FormField
                  control={form.control}
                  name="amenities"
                  render={({ field }) => (
                    <Command>
                      <CommandInput placeholder="Cari fasilitas..." />
                      <CommandList>
                        <CommandEmpty>Fasilitas tidak ditemukan.</CommandEmpty>
                        <CommandGroup>
                          {availableAmenities.map((item) => {
                            const isSelected = field.value?.includes(item.name);
                            return (
                              <CommandItem
                                key={item.id}
                                onSelect={() => {
                                  if (isSelected) {
                                    field.onChange(field.value?.filter((value) => value !== item.name));
                                  } else {
                                    field.onChange([...(field.value || []), item.name]);
                                  }
                                }}
                              >
                                <div
                                  className={cn(
                                    "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                    isSelected
                                      ? "bg-primary text-primary-foreground"
                                      : "opacity-50 [&_svg]:invisible"
                                  )}
                                >
                                  <CheckIcon className={cn("h-4 w-4")} />
                                </div>
                                <span>{item.name}</span>
                              </CommandItem>
                            );
                          })}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  )}
                />
              </PopoverContent>
            </Popover>

            <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 rounded-full text-base">
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Sparkles className="h-5 w-5" />
              )}
              <span className="ml-2">Dapatkan Rekomendasi</span>
            </Button>
          </form>
        </Form>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              Rekomendasi AI
            </DialogTitle>
          </DialogHeader>
          {isLoading && <div className="flex justify-center py-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>}
          {error && <p className="text-destructive">{error}</p>}
          {recommendation && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-primary">{recommendation.roomRecommendation}</h3>
                <p className="text-muted-foreground">{recommendation.justification}</p>
              </div>
              <DialogDescription>
                Ini adalah saran yang dibuat oleh AI. Anda dapat menggunakan ini untuk memandu pencarian Anda untuk ruangan yang sempurna.
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
