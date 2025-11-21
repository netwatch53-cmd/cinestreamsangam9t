import { notFound } from 'next/navigation';
import Image from 'next/image';
import { content, users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ContentCard from '@/components/content-card';
import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';
import StarRating from '@/components/star-rating';

export default function ProfilePage() {
  const user = users[0];
  if (!user) {
    notFound();
  }

  const watchlistContent = content.filter(c => user.watchlist.includes(c.contentId));
  const historyContent = user.history.map(h => {
      const item = content.find(c => c.contentId === h.contentId);
      return { ...item!, userRating: h.rating };
  });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="flex flex-col items-center gap-4">
            <Avatar className="w-32 h-32 border-4 border-primary">
              <AvatarImage src={user.profile.avatar} alt={user.profile.username} />
              <AvatarFallback className="text-4xl">{user.profile.username.charAt(0)}</AvatarFallback>
            </Avatar>
            <h1 className="text-3xl font-bold font-headline">{user.profile.username}</h1>
            <Button variant="outline" size="sm">
                <Settings className="mr-2 h-4 w-4" />
                Edit Profile
            </Button>
        </div>

        <div className="w-full flex-1">
            <Tabs defaultValue="watchlist" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="watchlist">Watchlist</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                    <TabsTrigger value="ratings">Ratings</TabsTrigger>
                </TabsList>
                <TabsContent value="watchlist" className="mt-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {watchlistContent.map(item => <ContentCard key={item.contentId} content={item} />)}
                    </div>
                    {watchlistContent.length === 0 && <p className="text-muted-foreground text-center col-span-full">Your watchlist is empty.</p>}
                </TabsContent>
                <TabsContent value="history" className="mt-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {historyContent.map(item => <ContentCard key={item.contentId} content={item} />)}
                    </div>
                     {historyContent.length === 0 && <p className="text-muted-foreground text-center col-span-full">You haven't watched anything yet.</p>}
                </TabsContent>
                <TabsContent value="ratings" className="mt-6">
                    <div className="space-y-4">
                        {user.reviews.map(review => {
                             const item = content.find(c => c.contentId === review.contentId);
                             if (!item) return null;
                             return (
                                <div key={review.contentId} className="flex items-start gap-4 p-4 bg-card rounded-lg">
                                    <Image src={item.thumbnailUrl} alt={item.title} width={80} height={120} className="rounded-md object-cover" data-ai-hint={item.thumbnailHint}/>
                                    <div>
                                        <h3 className="font-bold font-headline">{item.title}</h3>
                                        <StarRating rating={review.rating} starSize={4} className="my-2"/>
                                        <p className="text-sm text-muted-foreground line-clamp-2">"{review.comment}"</p>
                                    </div>
                                </div>
                             )
                        })}
                    </div>
                    {user.reviews.length === 0 && <p className="text-muted-foreground text-center">You haven't rated anything yet.</p>}
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
}
