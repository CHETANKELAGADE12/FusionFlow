'use server';

import { categorizeIdea } from '@/ai/flows/categorize-idea';
import { revalidatePath } from 'next/cache';
import { createIdea, getIdeaById, getAllIdeas, getMyIdeas, getIdeasForReview } from '@/lib/data';
import { ideas, users } from '@/lib/data';

const NewIdeaSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters long.'),
  description: z.string().min(10, 'Description must be at least 10 characters long.'),
  category: z.string().min(1, 'Please select a category.'),
  authorId: z.string(),
});

export async function getAiCategories(description: string): Promise<string[]> {
  if (description.length < 20) {
    return [];
  }
  try {
    const result = await categorizeIdea({ description });
    return result.categories;
  } catch (error) {
    console.error('Error getting AI categories:', error);
    return [];
  }
}

export async function submitIdea(prevState: any, formData: FormData) {
  const { createIdea } = await import('@/lib/data'); // Dynamically import to avoid issues with 'use server'
  const validatedFields = NewIdeaSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    category: formData.get('category'),
    authorId: formData.get('authorId'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error: Please check the fields.',
    };
  }
  
  const { title, description, category, authorId } = validatedFields.data;

  try {
    await createIdea({ title, description, category, authorId });
  } catch (error) {
    console.error('Error submitting idea:', error);
    return {
      errors: {},
      message: 'Error submitting idea.',
    };
  }


  // Revalidate paths to show the new idea
  revalidatePath('/');
  revalidatePath('/my-ideas');

  // Redirect to the dashboard to see the new idea
  redirect('/');

}

export async function getIdeaById(id: string) {
  return await getIdeaById(id);
}

export async function getMyIdeas(userId: string) {
    return await getMyIdeas(userId);
}

export async function getIdeasForReview() {
    return await getIdeasForReview();
}

export async function getAllIdeas() {
    return await getAllIdeas();
}
