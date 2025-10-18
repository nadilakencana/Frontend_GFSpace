"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Review } from '@/lib/data';
import { cn } from '@/lib/utils';

const reviewSchema = z.object({
  rating: z.number().min(1, { message: 'Please select a rating.' }).max(5),
  comment: z.string().min(10, { message: 'Comment must be at least 10 characters.' }).max(500),
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
    roomId: string;
    onReviewSubmitted: (review: Review) => void;
}

export default function ReviewForm({ roomId, onReviewSubmitted }: ReviewFormProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [hoverRating, setHoverRating] = useState(0);

  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      comment: '',
    },
  });

  const onSubmit = (data: ReviewFormValues) => {
    if (!user) return;
    
    // Mock submitting review
    const newReview: Review = {
        id: new Date().toISOString(),
        roomId,
        userId: user.id,
        ...data,
        createdAt: new Date().toISOString()
    }
    
    onReviewSubmitted(newReview);
    
    toast({
        title: 'Review submitted!',
        description: 'Thank you for your feedback.',
    });
    form.reset();
  };

  const selectedRating = form.watch('rating');

  return (
    <div className="border rounded-lg p-6 mb-8">
      <h3 className="font-headline text-lg font-semibold mb-4">Leave a Review</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Rating</FormLabel>
                <FormControl>
                  <div 
                    className="flex items-center gap-1"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[...Array(5)].map((_, index) => {
                      const ratingValue = index + 1;
                      return (
                        <Star
                          key={ratingValue}
                          className={cn(
                            "h-6 w-6 cursor-pointer transition-colors",
                            ratingValue <= (hoverRating || selectedRating)
                              ? "text-accent fill-accent"
                              : "text-muted-foreground/50"
                          )}
                          onClick={() => form.setValue('rating', ratingValue, { shouldValidate: true })}
                          onMouseEnter={() => setHoverRating(ratingValue)}
                        />
                      );
                    })}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="comment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Comment</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about your experience..."
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={form.formState.isSubmitting}>
            Submit Review
          </Button>
        </form>
      </Form>
    </div>
  );
}
