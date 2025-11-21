

import placeholderImages from './placeholder-images.json';

const getImage = (id: string) =>
  placeholderImages.placeholderImages.find((img) => img.id === id)?.imageUrl || '';
const getHint = (id: string) =>
  placeholderImages.placeholderImages.find((img) => img.id === id)?.imageHint || '';


export type ContentType = 'movie' | 'series' | 'anime' | 'drama';

export type Content = {
  contentId: string;
  title: string;
  type: ContentType;
  description: string;
  genre: string[];
  releaseYear: string;
  rating: string;
  cast: string[];
  thumbnailUrl: string;
  thumbnailHint: string;
  bannerUrl: string;
  bannerHint: string;
  trailerUrl: string;
  isFeatured: boolean;
  isTrending: boolean;
};

export type Review = {
  reviewId: string;
  userId: string;
  username: string;
  avatar: string;
  rating: number;
  comment: string;
  timestamp: string;
}

export type Genre = {
    id: string;
    name: string;
    image: string;
    imageHint: string;
}

export const content: Content[] = [
  {
    contentId: '1',
    title: 'Galaxy Runners',
    type: 'movie',
    description: 'A group of rebels fights against a tyrannical galactic empire in this thrilling space opera. With stunning visuals and a gripping story, it is a must-watch for sci-fi fans.',
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    releaseYear: '2023',
    rating: '8.9',
    cast: ['Alex Ryder', 'Zara Zenith', 'Leo Stardust'],
    thumbnailUrl: getImage('thumb-1'),
    thumbnailHint: getHint('thumb-1'),
    bannerUrl: getImage('banner-1'),
    bannerHint: getHint('banner-1'),
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: true,
    isTrending: true,
  },
  {
    contentId: '2',
    title: 'Chronicles of Eldoria',
    type: 'series',
    description: 'In a land of magic and monsters, a young sorceress discovers her destiny. A sprawling fantasy epic with deep lore and compelling characters.',
    genre: ['Fantasy', 'Adventure', 'Drama'],
    releaseYear: '2022',
    rating: '9.2',
    cast: ['Elara Meadowlight', 'Kaelen Shadowbane', 'Roric Stonehand'],
    thumbnailUrl: getImage('thumb-2'),
    thumbnailHint: getHint('thumb-2'),
    bannerUrl: getImage('banner-2'),
    bannerHint: getHint('banner-2'),
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: true,
    isTrending: false,
  },
  {
    contentId: '3',
    title: 'Neon Blade',
    type: 'anime',
    description: 'In a cyberpunk future, a lone warrior with a high-tech katana hunts down rogue androids. A stylish anime with breathtaking action sequences.',
    genre: ['Anime', 'Cyberpunk', 'Action'],
    releaseYear: '2024',
    rating: '9.5',
    cast: ['Kenji', 'Yuki', 'General Ironwood'],
    thumbnailUrl: getImage('thumb-4'),
    thumbnailHint: getHint('thumb-4'),
    bannerUrl: getImage('banner-4'),
    bannerHint: getHint('banner-4'),
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: true,
    isTrending: true,
  },
  {
    contentId: '14',
    title: 'Quantum Echo',
    type: 'movie',
    description: 'A brilliant physicist discovers a way to send echoes of his consciousness into the past, but altering history has unforeseen and catastrophic consequences.',
    genre: ['Sci-Fi', 'Thriller', 'Mystery'],
    releaseYear: '2024',
    rating: '9.0',
    cast: ['Dr. Aris Thorne', 'Lena Petrova', 'Commander Jax'],
    thumbnailUrl: getImage('thumb-10'),
    thumbnailHint: getHint('thumb-10'),
    bannerUrl: getImage('banner-5'),
    bannerHint: getHint('banner-5'),
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: true,
    isTrending: true,
  },
  {
    contentId: '4',
    title: 'Seoul Serenade',
    type: 'drama',
    description: 'A heartwarming story of two people finding love and chasing their dreams in the bustling city of Seoul. A classic K-drama that will make you laugh and cry.',
    genre: ['Drama', 'Romance'],
    releaseYear: '2021',
    rating: '8.5',
    cast: ['Park Ji-hoon', 'Kim Seo-yeon', 'Lee Min-jun'],
    thumbnailUrl: getImage('thumb-19'),
    thumbnailHint: getHint('thumb-19'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: true,
  },
    {
    contentId: '5',
    title: 'The Last Stand',
    type: 'movie',
    description: 'An elite squad of soldiers must defend a critical outpost from overwhelming enemy forces. An intense, gritty war film.',
    genre: ['Action', 'War', 'Thriller'],
    releaseYear: '2022',
    rating: '8.1',
    cast: ['Sgt. Rock', 'Pvt. Ryan', 'Cpt. America'],
    thumbnailUrl: getImage('thumb-3'),
    thumbnailHint: getHint('thumb-3'),
    bannerUrl: getImage('banner-3'),
    bannerHint: getHint('banner-3'),
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: true,
  },
  {
    contentId: '6',
    title: 'The Alchemist\'s Secret',
    type: 'series',
    description: 'A historical fantasy series about a young apprentice who uncovers a conspiracy that could topple kingdoms.',
    genre: ['Fantasy', 'History', 'Mystery'],
    releaseYear: '2020',
    rating: '8.8',
    cast: ['Arthur Penwright', 'Isabelle Dubois', 'Lord Valerius'],
    thumbnailUrl: getImage('thumb-5'),
    thumbnailHint: getHint('thumb-5'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: false,
  },
   {
    contentId: '7',
    title: 'Cosmic Drift',
    type: 'movie',
    description: 'A lone astronaut is stranded in deep space after a catastrophic event. She must use her wits to survive and find a way back to Earth.',
    genre: ['Sci-Fi', 'Thriller', 'Drama'],
    releaseYear: '2024',
    rating: '9.1',
    cast: ['Dr. Eva Rostova'],
    thumbnailUrl: getImage('thumb-6'),
    thumbnailHint: getHint('thumb-6'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: true,
  },
  {
    contentId: '8',
    title: 'Shadow Detective',
    type: 'series',
    description: 'A noir series following a grizzled detective in a rain-soaked city as he untangles a web of corruption.',
    genre: ['Crime', 'Noir', 'Mystery'],
    releaseYear: '2019',
    rating: '8.6',
    cast: ['Jake Corrigan', 'Femme Fatale', 'The Commissioner'],
    thumbnailUrl: getImage('thumb-7'),
    thumbnailHint: getHint('thumb-7'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: false,
  },
  {
    contentId: '9',
    title: 'Blade of the Ronin',
    type: 'anime',
    description: 'In feudal Japan, a masterless samurai wanders the land, protecting the innocent and seeking redemption.',
    genre: ['Anime', 'Samurai', 'Action'],
    releaseYear: '2023',
    rating: '9.3',
    cast: ['Kenshin', 'Kaoru', 'Sanosuke'],
    thumbnailUrl: getImage('thumb-8'),
    thumbnailHint: getHint('thumb-8'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: true,
  },
  {
    contentId: '10',
    title: 'The Crimson Palace',
    type: 'drama',
    description: 'A gripping historical drama detailing the power struggles and betrayals within the imperial court of ancient China.',
    genre: ['Drama', 'History', 'Romance'],
    releaseYear: '2020',
    rating: '9.0',
    cast: ['Empress Wei', 'Emperor Gao', 'Consort Lin'],
    thumbnailUrl: getImage('thumb-20'),
    thumbnailHint: getHint('thumb-20'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: false,
  },
  {
    contentId: '11',
    title: 'Tokyo Midnight',
    type: 'drama',
    description: 'A young chef navigates the competitive and vibrant culinary scene of Tokyo, finding love and rivalry along the way.',
    genre: ['Drama', 'Food', 'Romance'],
    releaseYear: '2023',
    rating: '8.7',
    cast: ['Yuki Tanaka', 'Haru Yamamoto', 'Master Chef Kaito'],
    thumbnailUrl: getImage('thumb-21'),
    thumbnailHint: getHint('thumb-21'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: true,
  },
  {
    contentId: '12',
    title: 'The Heirs of Winter',
    type: 'drama',
    description: 'A family saga set in the harsh landscapes of 19th century Russia, where a noble family fights to protect their legacy and secrets.',
    genre: ['Drama', 'History', 'Family'],
    releaseYear: '2022',
    rating: '8.9',
    cast: ['Count Orlov', 'Anya Petrova', 'Dmitri Volkov'],
    thumbnailUrl: getImage('thumb-22'),
    thumbnailHint: getHint('thumb-22'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: false,
  },
  {
    contentId: '13',
    title: 'City of Spies',
    type: 'drama',
    description: 'During the Cold War, a British spy is sent to Berlin to uncover a mole, but finds himself in a deadly game of cat and mouse.',
    genre: ['Drama', 'Thriller', 'History'],
    releaseYear: '2021',
    rating: '8.4',
    cast: ['James Croft', 'Eva Schmidt', 'Agent Stasi'],
    thumbnailUrl: getImage('thumb-23'),
    thumbnailHint: getHint('thumb-23'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: false,
  },
  {
    contentId: '15',
    title: 'Mecha Genesis',
    type: 'anime',
    description: "In a post-apocalyptic world, humanity's last hope lies in giant combat robots known as Mechas. A young pilot must master his machine to fight against colossal beasts.",
    genre: ['Anime', 'Mecha', 'Sci-Fi', 'Action'],
    releaseYear: '2023',
    rating: '8.8',
    cast: ['Kai', 'Anya', 'Commander Valerius'],
    thumbnailUrl: getImage('thumb-24'),
    thumbnailHint: getHint('thumb-24'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: true,
  },
  {
    contentId: '16',
    title: 'Spirit Blade Chronicles',
    type: 'anime',
    description: 'A young swordsman inherits a blade that can communicate with spirits. He embarks on a journey to uncover the secrets of his clan and a looming darkness.',
    genre: ['Anime', 'Fantasy', 'Adventure', 'Supernatural'],
    releaseYear: '2022',
    rating: '9.1',
    cast: ['Rin', 'Shiro', 'Yami'],
    thumbnailUrl: getImage('thumb-25'),
    thumbnailHint: getHint('thumb-25'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: false,
  },
  {
    contentId: '17',
    title: 'Galactic Idol',
    type: 'anime',
    description: 'In the vastness of space, a new kind of competition emerges: a singing contest to determine the galaxy\'s next top idol. A story of dreams, rivalries, and music.',
    genre: ['Anime', 'Music', 'Sci-Fi'],
    releaseYear: '2024',
    rating: '8.6',
    cast: ['Starlight', 'Nova', 'Cosmo'],
    thumbnailUrl: getImage('thumb-26'),
    thumbnailHint: getHint('thumb-26'),
    bannerUrl: '',
    bannerHint: '',
    trailerUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    isFeatured: false,
    isTrending: true,
  },
];

export const reviews: { [key: string]: Review[] } = {
  '1': [
    { reviewId: 'r1', userId: 'u1', username: 'SciFiFan_82', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', rating: 5, comment: 'Absolutely breathtaking! The best space opera in years.', timestamp: '2 weeks ago' },
    { reviewId: 'r2', userId: 'u2', username: 'MovieMaven', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e', rating: 4, comment: 'Great visuals and solid action, but the plot was a bit predictable.', timestamp: '1 month ago' },
  ],
  '2': [
    { reviewId: 'r3', userId: 'u3', username: 'FantasyFiend', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f', rating: 5, comment: 'I was hooked from the first episode. The world-building is incredible!', timestamp: '3 days ago' },
  ],
};

export const genres: Genre[] = [
    { id: '1', name: 'Action', image: getImage('thumb-3'), imageHint: getHint('thumb-3') },
    { id: '2', name: 'Adventure', image: getImage('thumb-2'), imageHint: getHint('thumb-2') },
    { id: '3', name: 'Sci-Fi', image: getImage('thumb-1'), imageHint: getHint('thumb-1') },
    { id: '4', name: 'Fantasy', image: getImage('thumb-5'), imageHint: getHint('thumb-5') },
    { id: '5', name: 'Anime', image: getImage('thumb-4'), imageHint: getHint('thumb-4') },
    { id: '6', name: 'Drama', image: getImage('thumb-12'), imageHint: getHint('thumb-12') },
    { id: '7', name: 'Romance', image: getImage('thumb-11'), imageHint: getHint('thumb-11') },
    { id: '8', name: 'Crime', image: getImage('thumb-7'), imageHint: getHint('thumb-7') },
    { id: '9', name: 'Thriller', image: getImage('thumb-6'), imageHint: getHint('thumb-6') },
    { id: '10', name: 'History', image: getImage('thumb-20'), imageHint: getHint('thumb-20') },
];

export const users = [
  {
    userId: 'u1',
    profile: {
      username: 'Cinephile',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    },
    watchlist: ['2', '3', '7'],
    history: [
      { contentId: '8', rating: 4 },
      { contentId: '10', rating: 5 },
    ],
    reviews: [
      { contentId: '1', rating: 5, comment: 'Absolutely breathtaking! The best space opera in years.', timestamp: '2 weeks ago' }
    ],
    preferences: {
        favoriteGenres: ['Sci-Fi', 'Anime'],
        favoriteActors: ['Alex Ryder'],
        favoriteDirectors: [],
        releaseYearPreference: 'recent',
    }
  }
]
