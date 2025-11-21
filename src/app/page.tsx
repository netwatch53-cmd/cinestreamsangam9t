import ContentCarousel from '@/components/content-carousel';
import HeroSection from '@/components/hero-section';
import { PersonalizedRecommendations } from '@/components/personalized-recommendations';
import { content, genres } from '@/lib/data';

export default function Home() {
  const featuredContent = content.filter((item) => item.isFeatured);
  const trendingContent = content.filter((item) => item.isTrending);
  const newReleases = [...content].sort(
    (a, b) => parseInt(b.releaseYear) - parseInt(a.releaseYear)
  ).slice(0, 10);
  const topRated = [...content].sort(
    (a, b) => parseFloat(b.rating) - parseFloat(a.rating)
  ).slice(0, 10);
  const anime = content.filter((item) => item.type === 'anime');
  const dramas = content.filter((item) => item.type === 'drama');

  return (
    <div className="flex flex-col space-y-16">
      <HeroSection content={featuredContent} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <ContentCarousel title="Trending Now" content={trendingContent} />
        <PersonalizedRecommendations />
        <ContentCarousel title="New Releases" content={newReleases} />
        <ContentCarousel title="Top Rated" content={topRated} />
        <ContentCarousel title="Anime" content={anime} />
        <ContentCarousel title="Dramas" content={dramas} />
      </div>
    </div>
  );
}
