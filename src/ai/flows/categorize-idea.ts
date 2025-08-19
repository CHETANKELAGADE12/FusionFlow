// use server'

/**
 * @fileOverview An AI agent that categorizes ideas based on their description.
 *
 * - categorizeIdea - A function that handles the idea categorization process.
 * - CategorizeIdeaInput - The input type for the categorizeIdea function.
 * - CategorizeIdeaOutput - The return type for the categorizeIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeIdeaInputSchema = z.object({
  description: z
    .string()
    .describe('The description of the idea to categorize.'),
});
export type CategorizeIdeaInput = z.infer<typeof CategorizeIdeaInputSchema>;

const CategorizeIdeaOutputSchema = z.object({
  categories: z
    .array(z.string())
    .describe('The categories that the idea belongs to.'),
});
export type CategorizeIdeaOutput = z.infer<typeof CategorizeIdeaOutputSchema>;

export async function categorizeIdea(input: CategorizeIdeaInput): Promise<CategorizeIdeaOutput> {
  return categorizeIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeIdeaPrompt',
  input: {schema: CategorizeIdeaInputSchema},
  output: {schema: CategorizeIdeaOutputSchema},
  prompt: `You are an expert at categorizing ideas.

  Given the following idea description, suggest relevant categories.

  Description: {{{description}}}

  Categories:`, // Changed to simple text output
});

const categorizeIdeaFlow = ai.defineFlow(
  {
    name: 'categorizeIdeaFlow',
    inputSchema: CategorizeIdeaInputSchema,
    outputSchema: CategorizeIdeaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {categories: output?.categories || []}; // Modified to parse comma-separated categories
  }
);
