'use server';

/**
 * @fileOverview A personalized content recommendation AI agent.
 * 
 * - personalizedContentRecommendations - A function that handles the personalized content recommendation process.
 * - PersonalizedContentRecommendationsInput - The input type for the personalizedContentRecommendations function.
 * - PersonalizedContentRecommendationsOutput - The return type for the personalizedContentRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedContentRecommendationsInputSchema = z.object({
  viewingHistory: z.array(
    z.object({
      contentId: z.string().describe('The ID of the content the user has viewed.'),
      contentType: z.enum(['movie', 'series', 'anime', 'drama']).describe('The type of content the user has viewed.'),
      genre: z.array(z.string()).describe('The genres of the content the user has viewed.'),
      rating: z.number().optional().describe('The rating the user gave to the content (optional).'),
    })
  ).describe('The user\'s viewing history, including content ID, type, genre, and optional rating.'),
  preferences: z.object({
    favoriteGenres: z.array(z.string()).describe('The user\'s favorite genres.'),
    favoriteActors: z.array(z.string()).describe('The user\'s favorite actors.'),
    favoriteDirectors: z.array(z.string()).describe('The user\'s favorite directors.'),
    releaseYearPreference: z.string().describe('The user\'s preferred release year (e.g., "recent", "classic", or a specific year range).'),
  }).describe('The user\'s content preferences, including favorite genres, actors, directors, and release year preference.'),
  availableContent: z.array(
    z.object({
      contentId: z.string().describe('The ID of the available content.'),
      contentType: z.enum(['movie', 'series', 'anime', 'drama']).describe('The type of the available content.'),
      genre: z.array(z.string()).describe('The genres of the available content.'),
      releaseYear: z.string().describe('The release year of the available content.'),
      rating: z.number().describe('The average rating of the available content.'),
      description: z.string().describe('A short description of the available content.'),
    })
  ).describe('The list of available content to recommend from, including content ID, type, genre, release year, rating, and description.'),
});
export type PersonalizedContentRecommendationsInput = z.infer<typeof PersonalizedContentRecommendationsInputSchema>;

const PersonalizedContentRecommendationsOutputSchema = z.array(
  z.object({
    contentId: z.string().describe('The ID of the recommended content.'),
    contentType: z.enum(['movie', 'series', 'anime', 'drama']).describe('The type of the recommended content.'),
    reason: z.string().describe('The reason why this content is being recommended to the user.'),
  })
).describe('A list of content recommendations, including content ID, type, and the reason for the recommendation.');
export type PersonalizedContentRecommendationsOutput = z.infer<typeof PersonalizedContentRecommendationsOutputSchema>;

export async function personalizedContentRecommendations(input: PersonalizedContentRecommendationsInput): Promise<PersonalizedContentRecommendationsOutput> {
  return personalizedContentRecommendationsFlow(input);
}

const chooseRecommendationCriteria = ai.defineTool({
  name: 'chooseRecommendationCriteria',
  description: 'Chooses the best criteria to use for recommending content to the user based on their viewing history and preferences.',
  inputSchema: z.object({
    viewingHistory: z.array(
      z.object({
        contentId: z.string().describe('The ID of the content the user has viewed.'),
        contentType: z.enum(['movie', 'series', 'anime', 'drama']).describe('The type of content the user has viewed.'),
        genre: z.array(z.string()).describe('The genres of the content the user has viewed.'),
        rating: z.number().optional().describe('The rating the user gave to the content (optional).'),
      })
    ).describe('The user\'s viewing history, including content ID, type, genre, and optional rating.'),
    preferences: z.object({
      favoriteGenres: z.array(z.string()).describe('The user\'s favorite genres.'),
      favoriteActors: z.array(z.string()).describe('The user\'s favorite actors.'),
      favoriteDirectors: z.array(z.string()).describe('The user\'s favorite directors.'),
      releaseYearPreference: z.string().describe('The user\'s preferred release year (e.g., "recent", "classic", or a specific year range).'),
    }).describe('The user\'s content preferences, including favorite genres, actors, directors, and release year preference.'),
  }),
  outputSchema: z.enum(['genre', 'actors', 'directors', 'releaseYear']),
}, async (input) => {
  try {
    // In a real implementation, this would use a more sophisticated algorithm
    // to choose the best recommendation criteria based on the user\'s viewing
    // history and preferences.
    if (input.preferences.favoriteGenres.length > 0) {
      return 'genre';
    } else if (input.preferences.favoriteActors.length > 0) {
      return 'actors';
    } else if (input.preferences.favoriteDirectors.length > 0) {
      return 'directors';
    }
  } catch (e) {
    // fallback to genre
    return 'genre';
  }
  return 'releaseYear';
});

const prompt = ai.definePrompt({
  name: 'personalizedContentRecommendationsPrompt',
  input: {schema: PersonalizedContentRecommendationsInputSchema},
  output: {schema: PersonalizedContentRecommendationsOutputSchema},
  tools: [chooseRecommendationCriteria],
  prompt: `You are an AI content recommendation expert. Given a user\'s viewing history, preferences, and a list of available content, you will recommend content that the user is likely to enjoy.

  The user\'s viewing history is as follows:
  {{#each viewingHistory}}
  - Content ID: {{this.contentId}}, Content Type: {{this.contentType}}, Genres: {{this.genre}}, Rating: {{this.rating}}
  {{/each}}

  The user\'s preferences are as follows:
  - Favorite Genres: {{preferences.favoriteGenres}}
  - Favorite Actors: {{preferences.favoriteActors}}
  - Favorite Directors: {{preferences.favoriteDirectors}}
  - Release Year Preference: {{preferences.releaseYearPreference}}

  Available Content:
  {{#each availableContent}}
  - Content ID: {{this.contentId}}, Content Type: {{this.contentType}}, Genres: {{this.genre}}, Release Year: {{this.releaseYear}}, Rating: {{this.rating}}, Description: {{this.description}}
  {{/each}}

  Based on this information, recommend content to the user. Use the chooseRecommendationCriteria tool to determine the best criteria to use for recommendations, and then use that criteria to make your recommendations. Provide a reason for each recommendation.
  `, // eslint-disable-line max-len
});

const personalizedContentRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedContentRecommendationsFlow',
    inputSchema: PersonalizedContentRecommendationsInputSchema,
    outputSchema: PersonalizedContentRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
