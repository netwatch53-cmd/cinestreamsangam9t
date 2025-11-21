'use client'

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { content, genres } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search as SearchIcon, X } from 'lucide-react';
import ContentCard from '@/components/content-card';

const contentTypes = ['movie', 'series', 'anime', 'drama'];
const years = Array.from(new Set(content.map(c => c.releaseYear))).sort((a,b) => parseInt(b) - parseInt(a));

export default function SearchPage() {
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        genre: 'all',
        type: 'all',
        year: 'all',
    });

    useEffect(() => {
        const genreFromParams = searchParams.get('genre');
        if (genreFromParams) {
            setFilters(prev => ({ ...prev, genre: genreFromParams }));
        }
    }, [searchParams]);

    const handleFilterChange = (filterName: string, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const clearFilters = () => {
        setSearchTerm('');
        setFilters({ genre: 'all', type: 'all', year: 'all' });
    }

    const filteredContent = content.filter(item => {
        const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesGenre = filters.genre === 'all' || item.genre.includes(filters.genre);
        const matchesType = filters.type === 'all' || item.type === filters.type;
        const matchesYear = filters.year === 'all' || item.releaseYear === filters.year;

        return matchesSearch && matchesGenre && matchesType && matchesYear;
    });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold font-headline mb-8">Search</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-8 p-4 bg-secondary rounded-lg">
        <div className="relative flex-grow">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
                placeholder="Search for movies, series, and more..."
                className="pl-10 h-12 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <Select value={filters.genre} onValueChange={(value) => handleFilterChange('genre', value)}>
            <SelectTrigger className="h-12"><SelectValue placeholder="Genre" /></SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Genres</SelectItem>
                {genres.map(g => <SelectItem key={g.id} value={g.name}>{g.name}</SelectItem>)}
            </SelectContent>
        </Select>
        <Select value={filters.type} onValueChange={(value) => handleFilterChange('type', value)}>
            <SelectTrigger className="h-12"><SelectValue placeholder="Type" /></SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {contentTypes.map(t => <SelectItem key={t} value={t} className="capitalize">{t}</SelectItem>)}
            </SelectContent>
        </Select>
        <Select value={filters.year} onValueChange={(value) => handleFilterChange('year', value)}>
            <SelectTrigger className="h-12"><SelectValue placeholder="Year" /></SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}
            </SelectContent>
        </Select>
        <Button variant="ghost" onClick={clearFilters} className="h-12">
            <X className="mr-2 h-4 w-4"/> Clear
        </Button>
      </div>

      <div>
        {filteredContent.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {filteredContent.map(item => (
                    <ContentCard key={item.contentId} content={item} />
                ))}
            </div>
        ) : (
            <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">No results found for your search.</p>
            </div>
        )}
      </div>
    </div>
  );
}
