"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Bot, Loader2, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { getAiRoomRecommendation } from '@/app/actions';
import { RoomRecommendationOutput } from '@/ai/flows/ai-room-recommendation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const recommendationSchema = z.object({
  numberOfPeople: z.coerce
    .number({ invalid_type_error: 'Please enter a number.' })
    .min(1, { message: 'Must be at least 1 person.' })
    .max(100, { message: 'Cannot exceed 100 people.' }),
});

type RecommendationFormValues = z.infer<typeof recommendationSchema>;

export default function AiRecommendation() {
  const [recommendation, setRecommendation] = useState<RoomRecommendationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const form = useForm<RecommendationFormValues>({
    resolver: zodResolver(recommendationSchema),
    defaultValues: {
      numberOfPeople: '' as any,
    },
  });

  const onSubmit = async (data: RecommendationFormValues) => {
    setIsLoading(true);
    setError(null);
    setRecommendation(null);
    
    const result = await getAiRoomRecommendation({ numberOfPeople: data.numberOfPeople });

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
      <Card className="max-w-xl mx-auto bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg">
        <CardHeader className='pb-4'>
            <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-accent"/>
                <CardTitle className="font-headline text-xl">AI Recommendation</CardTitle>
            </div>
            <CardDescription>Not sure which room to pick? Let our AI help you.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-2">
              <FormField
                control={form.control}
                name="numberOfPeople"
                render={({ field }) => (
                  <FormItem className="flex-grow">
                    <FormControl>
                      <Input type="number" placeholder="Enter number of people..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Bot className="h-4 w-4" />
                )}
                <span className="ml-2 hidden sm:inline">Get Suggestion</span>
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-headline text-2xl">
              <Sparkles className="h-6 w-6 text-primary" />
              AI Recommendation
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
                This is an AI-generated suggestion. You can use this to guide your search for the perfect room.
              </DialogDescription>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
