'use server';
/**
 * @fileOverview An AI agent that suggests Termux commands based on a description.
 *
 * - suggestTermuxCommand - A function that suggests a Termux command based on a task description.
 * - SuggestTermuxCommandInput - The input type for the suggestTermuxCommand function.
 * - SuggestTermuxCommandOutput - The return type for the suggestTermuxCommand function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTermuxCommandInputSchema = z.object({
  taskDescription: z
    .string()
    .describe('A description of the task the user wants to accomplish in Termux/Linux.'),
});
export type SuggestTermuxCommandInput = z.infer<typeof SuggestTermuxCommandInputSchema>;

const SuggestTermuxCommandOutputSchema = z.object({
  suggestedCommand: z
    .string()
    .describe('The suggested Termux/Linux command to use, including appropriate arguments.'),
});
export type SuggestTermuxCommandOutput = z.infer<typeof SuggestTermuxCommandOutputSchema>;

export async function suggestTermuxCommand(input: SuggestTermuxCommandInput): Promise<SuggestTermuxCommandOutput> {
  return suggestTermuxCommandFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTermuxCommandPrompt',
  input: {schema: SuggestTermuxCommandInputSchema},
  output: {schema: SuggestTermuxCommandOutputSchema},
  prompt: `You are a helpful assistant that suggests Termux/Linux commands based on a description of a task.

  The user will provide a task description, and you should suggest the most appropriate command to use, including appropriate arguments if necessary.

  Task Description: {{{taskDescription}}}`,
});

const suggestTermuxCommandFlow = ai.defineFlow(
  {
    name: 'suggestTermuxCommandFlow',
    inputSchema: SuggestTermuxCommandInputSchema,
    outputSchema: SuggestTermuxCommandOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
