'use server';

/**
 * @fileOverview An AI agent that personalizes content based on user interests.
 *
 * - personalizeContent - A function that personalizes content based on user interests.
 * - PersonalizeContentInput - The input type for the personalizeContent function.
 * - PersonalizeContentOutput - The return type for the personalizeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeContentInputSchema = z.object({
  userBehavior: z
    .string()
    .describe(
      'A description of the user behavior on the website, including pages visited, services viewed, and any actions taken.'
    ),
  availableServices: z
    .array(z.string())
    .describe('A list of available services offered by the company.'),
  availableCaseStudies: z
    .array(z.string())
    .describe('A list of available case studies on the website.'),
});
export type PersonalizeContentInput = z.infer<typeof PersonalizeContentInputSchema>;

const PersonalizeContentOutputSchema = z.object({
  suggestedServices: z
    .array(z.string())
    .describe('A list of services suggested to the user based on their behavior.'),
  suggestedCaseStudies: z
    .array(z.string())
    .describe('A list of case studies suggested to the user based on their behavior.'),
});
export type PersonalizeContentOutput = z.infer<typeof PersonalizeContentOutputSchema>;

export async function personalizeContent(
  input: PersonalizeContentInput
): Promise<PersonalizeContentOutput> {
  return personalizeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeContentPrompt',
  input: {schema: PersonalizeContentInputSchema},
  output: {schema: PersonalizeContentOutputSchema},
  prompt: `You are an AI assistant that personalizes content for users based on their behavior and interests.

  Given the user's behavior on the website, suggest relevant services and case studies that might be of interest to them.

  User Behavior: {{{userBehavior}}}
  Available Services: {{#each availableServices}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Available Case Studies: {{#each availableCaseStudies}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Suggest services that are most relevant to the user's behavior.
  Suggest case studies that showcase the company's expertise in areas related to the user's interests.

  Output in JSON format:
  {{outputSchema}}`,
});

const personalizeContentFlow = ai.defineFlow(
  {
    name: 'personalizeContentFlow',
    inputSchema: PersonalizeContentInputSchema,
    outputSchema: PersonalizeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
