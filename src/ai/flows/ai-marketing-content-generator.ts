'use server';
/**
 * @fileOverview A Genkit flow for generating marketing content such as slogans, SEO descriptions,
 * and daily specials for VJ Palace businesses.
 *
 * - generateMarketingContent - A function that handles the marketing content generation process.
 * - AIMarketingContentGeneratorInput - The input type for the generateMarketingContent function.
 * - AIMarketingContentGeneratorOutput - The return type for the generateMarketingContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIMarketingContentGeneratorInputSchema = z.object({
  businessName: z.string().describe('The name of the VJ business (e.g., "VJ Tea Shop", "VJ Family Restaurant").'),
  contentType: z.enum(['slogan', 'seo-description', 'daily-special', 'promotional-slogan']).describe('The type of marketing content to generate.'),
  productServiceDescription: z.string().describe('A description of the product or service to generate marketing content for, e.g., "South Indian Meals" or "Lemon Tea".'),
  targetAudience: z.string().optional().describe('The target audience for this marketing content (e.g., "families with young children", "local cricket enthusiasts").'),
  location: z.string().optional().describe('The specific location for localized content (e.g., "Chittoor, Andhra Pradesh").'),
  currentOfferings: z.string().optional().describe('A comma-separated list or description of current menu items or offerings, especially for daily specials. E.g., "Biryani, Dosa, Idli, Vada".'),
});
export type AIMarketingContentGeneratorInput = z.infer<typeof AIMarketingContentGeneratorInputSchema>;

const AIMarketingContentGeneratorOutputSchema = z.object({
  generatedCopy: z.string().describe('The primary generated marketing copy.'),
  otherVariations: z.array(z.string()).optional().describe('Optional alternative versions or additional suggestions for marketing copy.'),
});
export type AIMarketingContentGeneratorOutput = z.infer<typeof AIMarketingContentGeneratorOutputSchema>;

export async function generateMarketingContent(input: AIMarketingContentGeneratorInput): Promise<AIMarketingContentGeneratorOutput> {
  return generateMarketingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingCopyPrompt',
  input: { schema: AIMarketingContentGeneratorInputSchema },
  output: { schema: AIMarketingContentGeneratorOutputSchema },
  prompt: `You are an expert marketing copywriter for VJ Marketing & Business Palace, a multi-business portal with a modern South Indian aesthetic.

Your task is to generate compelling marketing content for the '{{businessName}}' division, specifically for the '{{productServiceDescription}}'.

--- Content Generation Guidelines ---

{{#if (eq contentType 'slogan')}}
  Generate 3-5 concise, catchy slogans for '{{productServiceDescription}}' for '{{businessName}}'. Focus on elegance, quality, and the unique selling points. Aim for impactful and memorable phrases.
{{/if}}

{{#if (eq contentType 'promotional-slogan')}}
  Generate 3-5 compelling promotional slogans for '{{productServiceDescription}}' for '{{businessName}}'. Emphasize benefits, excitement, and call-to-action.
{{/if}}

{{#if (eq contentType 'seo-description')}}
  Generate a 150-160 character localized SEO meta description for '{{productServiceDescription}}' for '{{businessName}}'. Include relevant keywords, mention '{{location}}' if provided, and highlight key benefits to attract local customers. Focus on clear, engaging, and search-engine-friendly language.
{{/if}}

{{#if (eq contentType 'daily-special')}}
  Craft an enticing description for a daily special featuring '{{productServiceDescription}}' at '{{businessName}}'. Highlight freshness, taste, and value. If '{{currentOfferings}}' are provided, consider suggesting a combo. Make it sound irresistible.
{{/if}}

--- Additional Context ---
Business Name: {{businessName}}
Product/Service: {{productServiceDescription}}
Content Type Requested: {{contentType}}

{{#if targetAudience}}
Target Audience: {{targetAudience}}
{{/if}}

{{#if location}}
Location Focus: {{location}}
{{/if}}

{{#if currentOfferings}}
Current Offerings (for daily special context): {{currentOfferings}}
{{/if}}

Focus on warm tones (Amber, Gold, Deep Brown) for food divisions (VJ Tea Shop, VJ Family Restaurant) and professional clean tones (Blue, White, Grey) for rental/equipment divisions (VJ Rental Places, VJ Cricket Equipment Shop, VJ Textiles) in your language style, reflecting the brand's aesthetic.

Provide the primary content in the 'generatedCopy' field and any alternative suggestions or combo ideas in the 'otherVariations' array. Do not include introductory or concluding remarks outside the JSON structure.`,
});

const generateMarketingContentFlow = ai.defineFlow(
  {
    name: 'generateMarketingContentFlow',
    inputSchema: AIMarketingContentGeneratorInputSchema,
    outputSchema: AIMarketingContentGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
