'use client';
import { useState, useTransition, type ReactNode, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { getAiCategories, submitIdea } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { useUser } from '@/hooks/use-user';
import { useRouter } from 'next/navigation';

const NewIdeaSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  category: z.string().optional(),
  attachments: z.any().optional(),
});

type NewIdeaFormValues = z.infer<typeof NewIdeaSchema>;

function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return debouncedValue;
}

export function NewIdeaDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [isAiPending, startAiTransition] = useTransition();
  const [suggestedCategories, setSuggestedCategories] = useState<string[]>([]);
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();

  const form = useForm<NewIdeaFormValues>({
    resolver: zodResolver(NewIdeaSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
    },
  });

  const descriptionValue = form.watch('description');
  const debouncedDescription = useDebounce(descriptionValue, 500);

  const fetchAiCategories = useCallback((description: string) => {
    startAiTransition(async () => {
      const categories = await getAiCategories(description);
      setSuggestedCategories(categories);
    });
  }, []);

  useEffect(() => {
    if (debouncedDescription && debouncedDescription.length > 20) {
      fetchAiCategories(debouncedDescription);
    } else {
      setSuggestedCategories([]);
    }
  }, [debouncedDescription, fetchAiCategories]);

  const onSubmit = form.handleSubmit((data) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append('title', data.title);
      formData.append('description', data.description);
      formData.append('category', data.category || '');
      formData.append('authorId', user.id);
      
      const result = await submitIdea({}, formData);

      if (result?.message.startsWith('Error:')) {
        toast({
          variant: 'destructive',
          title: 'Submission Failed',
          description: result.message,
        });
      } else {
        toast({
          title: 'Success!',
          description: 'Your idea has been submitted.',
        });
        form.reset();
        setOpen(false);
        router.refresh();
      }
    });
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Submit a New Idea</DialogTitle>
          <DialogDescription>
            Share your innovative thoughts. Fill out the details below.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <div className="col-span-3">
              <Input id="title" {...form.register('title')} className="w-full" />
              {form.formState.errors.title && <p className="text-red-500 text-xs mt-1">{form.formState.errors.title.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right pt-2">
              Description
            </Label>
            <div className="col-span-3">
              <Textarea id="description" {...form.register('description')} className="min-h-32" />
               {form.formState.errors.description && <p className="text-red-500 text-xs mt-1">{form.formState.errors.description.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
             <div className="col-span-3">
                <Input id="category" {...form.register('category')} className="w-full" />
            </div>
          </div>
          { (isAiPending || suggestedCategories.length > 0) &&
            <div className="grid grid-cols-4 items-start gap-4">
                <div className="text-right flex justify-end items-center gap-2 pt-1.5">
                    <Wand2 className="h-4 w-4 text-accent-foreground" />
                    <Label>Suggestions</Label>
                </div>
                <div className="col-span-3 flex flex-wrap gap-2 items-center">
                    {isAiPending && <Loader2 className="h-4 w-4 animate-spin" />}
                    {suggestedCategories.map((cat) => (
                        <Badge key={cat} variant="outline" className="cursor-pointer hover:bg-muted" onClick={() => form.setValue('category', cat, { shouldValidate: true })}>{cat}</Badge>
                    ))}
                </div>
            </div>
          }
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="attachments" className="text-right">
              Attachments
            </Label>
            <div className="col-span-3">
              <Input id="attachments" type="file" {...form.register('attachments')} />
            </div>
          </div>
        <DialogFooter>
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Idea
          </Button>
        </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
