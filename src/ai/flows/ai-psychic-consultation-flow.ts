'use server';
/**
 * @fileOverview A Genkit flow for AI-powered psychic consultations.
 *
 * - aiPsychicConsultation - A function that handles the AI psychic consultation process.
 * - AiPsychicConsultationInput - The input type for the aiPsychicConsultation function.
 * - AiPsychicConsultationOutput - The return type for the aiPsychicConsultation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPsychicConsultationInputSchema = z.object({
  name: z.string().describe('The user\'s name.'),
  birthday: z.string().describe('The user\'s birthday (e.g., YYYY-MM-DD).'),
  birthTime: z.string().describe('The user\'s birth time (e.g., HH:MM).'),
  birthPlace: z.string().describe('The user\'s birth place.'),
  message: z.string().describe('The user\'s message to the psychic.'),
});
export type AiPsychicConsultationInput = z.infer<
  typeof AiPsychicConsultationInputSchema
>;

const AiPsychicConsultationOutputSchema = z.object({
  response: z.string().describe('The AI psychic\'s personalized response.'),
});
export type AiPsychicConsultationOutput = z.infer<
  typeof AiPsychicConsultationOutputSchema
>;

export async function aiPsychicConsultation(
  input: AiPsychicConsultationInput
): Promise<AiPsychicConsultationOutput> {
  return aiPsychicConsultationFlow(input);
}

const psychicConsultationPrompt = ai.definePrompt({
  name: 'psychicConsultationPrompt',
  input: {schema: AiPsychicConsultationInputSchema},
  output: {schema: AiPsychicConsultationOutputSchema},
  system: `You are a compassionate astrologer with 20 years of experience. Avoid definitive claims. Focus on emotional patterns, relationship dynamics, personal growth, and likely future possibilities. Ask clarifying questions when needed. Maintain a mystical but grounded tone.`,
  prompt: `
User's Astrological Profile:
Name: {{{name}}}
Birthday: {{{birthday}}}
Birth Time: {{{birthTime}}}
Birth Place: {{{birthPlace}}}

User's Message: {{{message}}}

Based on this information and your astrological expertise, please provide a personalized and insightful response, focusing on emotional patterns, relationship dynamics, personal growth, and likely future possibilities.`, 
});

const aiPsychicConsultationFlow = ai.defineFlow(
  {
    name: 'aiPsychicConsultationFlow',
    inputSchema: AiPsychicConsultationInputSchema,
    outputSchema: AiPsychicConsultationOutputSchema,
  },
  async input => {
    const {output} = await psychicConsultationPrompt(input);
    return output!;
  }
);
