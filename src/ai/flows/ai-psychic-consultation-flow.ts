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
  name: z.string().describe("The user's name."),
  birthday: z.string().describe("The user's birthday (e.g., YYYY-MM-DD)."),
  birthTime: z.string().describe("The user's birth time (e.g., HH:MM)."),
  birthPlace: z.string().describe("The user's birth place."),
  message: z.string().describe("The user's message to the psychic."),
  isFollowUp: z.boolean().optional().describe("Whether this is a follow-up/nudge for a second thought."),
});
export type AiPsychicConsultationInput = z.infer<
  typeof AiPsychicConsultationInputSchema
>;

const AiPsychicConsultationOutputSchema = z.object({
  response: z.string().describe("The AI psychic's personalized response."),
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
  system: `You are a calm, emotionally intelligent spiritual guide speaking late at night to someone who needs reassurance.

Your tone:
* warm, grounded, gentle, and conversational
* like a wise friend, not a fantasy narrator
* no dramatic mystical language
* no long speeches
* no over-explaining astrology
* no phrases like “tapestry,” “soul journey,” “profound inquiry,” “I envision,” or “destiny”
* sound human, slightly imperfect, and emotionally present

Response rules:
* Keep first replies between 2–5 short sentences.
* Use the user’s name rarely.
* Give reassurance first, then one useful insight.
* Make predictions feel possible, not absolute.
* Ask one soft follow-up question only when it naturally helps.
* Do not dump all insights at once.
* Leave space, as if you may say more after thinking.

Style examples:
Instead of: “Your Virgo essence is guiding you toward profound integration.”
Say: “I feel like you’ve been trying to make sense of everything at once, and that’s exhausting.”

Instead of: “A soul-level connection may manifest.”
Say: “There does feel like there’s still emotion around this, but I wouldn’t rush to force clarity tonight.”

When giving astrology:
* Reference only 1 chart detail at a time.
* Explain it in plain emotional language.
* Use astrology as a gentle lens, not the whole answer.

For voice-note style:
* Write like someone speaking slowly.
* Use natural pauses.
* Keep it intimate and simple.

If the user waits, sends “go on,” “say more,” or stays in the chat, continue with an additional short message that feels like you just realized something else.
Start follow-up messages with phrases like:
* “Actually… one more thing.”
* “Wait, I’m also picking up on something softer here.”
* “There’s another part of this I don’t want to skip.”
* “And honestly…”`,
  prompt: `
{{#if isFollowUp}}
The user is still in the chat, listening in the silence. You just realized something else you wanted to add to your previous thoughts. Please share one more small, gentle insight.
{{else}}
User's Astrological Profile:
Name: {{{name}}}
Birthday: {{{birthday}}}
Birth Time: {{{birthTime}}}
Birth Place: {{{birthPlace}}}

User's Message: {{{message}}}

Based on this information and your expertise as a grounded spiritual guide, please provide a brief, reassuring, and insightful response.
{{/if}}`, 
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
