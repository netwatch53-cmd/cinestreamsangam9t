'use client';
import { personalizedContentRecommendations } from '@/ai/flows/personalized-content-recommendations';
import { content as allContent, users } from '@/lib/data';
import React, { useEffect, useState } from 'react';
import ContentCarousel from './content-carousel';
import { Skeleton } from './ui/skeleton';
import { Content } from '@/lib/data';
import { PersonalizedContentRecommendationsInput } from '@/ai/flows/personalized-content-recommendations';

export function PersonalizedRecommendations() {
  const [recommendations, setRecommendations] = useState<Content[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getRecs = async () => {
      try {
        const user = users[0]; // mock user
        const viewingHistory = user.history.map(h => {
          const c = allContent.find(ac => ac.contentId === h.contentId);
          return {
            contentId: c!.contentId,
            contentType: c!.type,
            genre: c!.genre,
            rating: h.rating,
          };
        });

        const availableContent = allContent.map(c => ({
          contentId: c.contentId,
          contentType: c.type,
          genre: c.genre,
          releaseYear: c.releaseYear,
          rating: parseFloat(c.rating),
          description: c.description,
        }));

        const input: PersonalizedContentRecommendationsInput = {
          viewingHistory,
          preferences: user.preferences,
          availableContent,
        }

        const result = await personalizedContentRecommendations(input);

        const recommendedContent = result.map(rec => {
          return allContent.find(c => c.contentId === rec.contentId);
        }).filter((item): item is Content => !!item);
        
        setRecommendations(recommendedContent);
      } catch (error) {
        console.error("Failed to get recommendations:", error);
        setRecommendations([]); // Set to empty to avoid infinite loading
      } finally {
        setLoading(false);
      }
    };
    getRecs();
  }, []);

  if (loading) {
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold font-headline">Just For You</h2>
            <div className="flex space-x-4 overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <Skeleton key={i} className="h-[270px] w-[180px] rounded-lg shrink-0" />
                ))}
            </div>
        </div>
    );
  }

  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  return <ContentCarousel title="Just for You" content={recommendations} />;
}
