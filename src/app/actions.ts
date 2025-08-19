'use server';

import { categorizeIdea } from '@/ai/flows/categorize-idea';
import { z } from 'zod';
import { ideas, users } from '@/lib/data';

const NewIdeaSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters long.'),
  description: z.string().min(10, 'Description must be at least 10 characters long.'),
  category: z.string().min(1, 'Please select a category.'),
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
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error: Please check the fields.',
    };
  }

  // Here you would typically save to a database.
  // For this demo, we'll just log it.
  console.log('New idea submitted:', validatedFields.data);

  return {
    message: 'Idea submitted successfully!',
    errors: {},
  };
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
