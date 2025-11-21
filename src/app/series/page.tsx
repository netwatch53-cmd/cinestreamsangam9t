import ContentCard from "@/components/content-card";
import { content } from "@/lib/data";

export default function SeriesPage() {
    const series = content.filter(item => item.type === 'series');

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold font-headline mb-8">Series</h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {series.map(item => (
                    <ContentCard key={item.contentId} content={item} />
                ))}
            </div>
            {series.length === 0 && (
                 <div className="text-center py-16">
                    <p className="text-lg text-muted-foreground">No series available at the moment.</p>
                </div>
            )}
        </div>
    );
}
