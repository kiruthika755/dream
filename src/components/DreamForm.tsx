'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { generateDreamStory } from '@/ai/flows/generate-dream-story';
import { generateDreamDrawing } from '@/ai/flows/generate-dream-drawing';
import { generateDreamComic } from '@/ai/flows/generate-dream-comic';
import { useState } from 'react';
import DreamDisplay from './DreamDisplay';
import { BookOpen, Image as ImageIcon, LayoutGrid, Sparkles } from 'lucide-react';

const formSchema = z.object({
  dream: z
    .string()
    .min(10, {
      message: 'Please describe your dream in at least 10 characters.',
    })
    .max(2000, {
      message: 'Your dream description is too long. Please keep it under 2000 characters.',
    }),
});

export default function DreamForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState<'story' | 'drawing' | 'comic' | null>(
    null
  );
  const [story, setStory] = useState<string | null>(null);
  const [drawing, setDrawing] = useState<string | null>(null);
  const [comic, setComic] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dream: '',
    },
  });

  const handleGenerate = async (
    type: 'story' | 'drawing' | 'comic',
    dreamText: string
  ) => {
    setLoading(type);
    setStory(null);
    setDrawing(null);
    setComic(null);

    try {
      if (type === 'story') {
        const result = await generateDreamStory({ dream: dreamText });
        setStory(result.story);
      } else if (type === 'drawing') {
        const result = await generateDreamDrawing({ dreamText: dreamText });
        setDrawing(result.drawingDataUri);
      } else if (type === 'comic') {
        const result = await generateDreamComic({
          dreamDescription: dreamText,
        });
        setComic(result.comicDataUri);
      }
    } catch (error) {
      console.error(`Error generating ${type}:`, error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: `We couldn't generate your dream ${type}. Please try again.`,
      });
    } finally {
      setLoading(null);
    }
  };
  
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    // Default to generating a story on primary submission
    handleGenerate('story', values.dream);
  };

  const dreamText = form.watch('dream');
  const isFormValid = form.formState.isValid;

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="dream"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder="e.g., I was flying over a city made of chocolate..."
                    className="resize-none h-40 text-lg"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              disabled={!isFormValid || !!loading}
              onClick={() => handleGenerate('story', dreamText)}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              {loading === 'story' ? 'Weaving Story...' : 'Weave a Story'}
              <BookOpen className="ml-2 h-5 w-5" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              disabled={!isFormValid || !!loading}
              onClick={() => handleGenerate('drawing', dreamText)}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              {loading === 'drawing' ? 'Sketching...' : 'Sketch a Drawing'}
              <ImageIcon className="ml-2 h-5 w-5" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              disabled={!isFormValid || !!loading}
              onClick={() => handleGenerate('comic', dreamText)}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              {loading === 'comic' ? 'Illustrating...' : 'Illustrate a Comic'}
              <LayoutGrid className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </form>
      </Form>
      <DreamDisplay story={story} drawing={drawing} comic={comic} loading={loading} />
    </>
  );
}
