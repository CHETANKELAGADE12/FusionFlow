'use server';

import { categorizeIdea } from '@/ai/flows/categorize-idea';
import { z } from 'zod';
import { ideas, users } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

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
  
  const author = users.find(u => u.id === validatedFields.data.authorId);

  if (!author) {
    return {
      errors: {},
      message: 'Error: Author not found.',
    };
  }

  const newIdea = {
    id: `idea-${Date.now()}`,
    title: validatedFields.data.title,
    description: validatedFields.data.description,
    category: validatedFields.data.category,
    author: author,
    upvotes: 0,
    comments: [],
    status: 'Submitted' as const,
    createdAt: new Date(),
  };

  ideas.unshift(newIdea);

  // Revalidate paths to show the new idea
  revalidatePath('/');
  revalidatePath('/my-ideas');
  revalidatePath(`/ideas/${newIdea.id}`);

  // No need for a return message if we redirect
  // return {
  //   message: 'Idea submitted successfully!',
  //   errors: {},
  // };

  // Redirect to the dashboard to see the new idea
  redirect('/');
}

export async function getIdeaById(id: string) {
  return ideas.find((idea) => idea.id === id);
}

export async function getMyIdeas(userId: string) {
    return ideas.filter(idea => idea.author.id === userId);
}

export async function getIdeasForReview() {
    return ideas.filter(idea => idea.status === 'Submitted' || idea.status === 'Reviewed');
}
