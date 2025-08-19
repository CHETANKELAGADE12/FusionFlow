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
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { getAiCategories, submitIdea } from '@/app/actions';
import { Loader2, Wand2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { useUser } from '@/hooks/use-user';
import { useRouter } from 'next/navigation';
import { useFormStatus } from 'react-dom';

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

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit Idea
        </Button>
    )
}

export function NewIdeaDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [isAiPending, startAiTransition] = useTransition();
  const [suggestedCategories, setSuggestedCategories] = useState<string[]>([]);
  const { toast } = useToast();
  const { user } = useUser();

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

  const onAction = async (formData: FormData) => {
      const result = await submitIdea({}, formData);
      if (result?.message?.startsWith('Error:')) {
          toast({
              variant: 'destructive',
              title: 'Submission Failed',
              description: result.message,
          });
      } else {
        // Successful submission will redirect, no toast needed
        form.reset();
        setOpen(false);
      }
  };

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
        <form action={onAction} className="grid gap-4 py-4">
          <input type="hidden" name="authorId" value={user.id} />
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <div className="col-span-3">
              <Input id="title" name="title" className="w-full" required minLength={3} />
            </div>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="description" className="text-right pt-2">
              Description
            </Label>
            <div className="col-span-3">
              <Controller
                name="description"
                control={form.control}
                render={({ field }) => (
                    <Textarea id="description" {...field} name="description" className="min-h-32" required minLength={10} />
                )}
                />
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
             <div className="col-span-3">
                <Controller
                    name="category"
                    control={form.control}
                    render={({ field }) => (
                         <Input id="category" {...field} name="category" className="w-full" />
                    )}
                 />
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
              <Input id="attachments" type="file" name="attachments" />
            </div>
          </div>
        <DialogFooter>
            <SubmitButton />
        </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
