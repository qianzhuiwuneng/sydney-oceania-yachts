export interface Experience {
  id: string
  title: string
  description: string
  image: string
}

export const experiences: Experience[] = [
  {
    id: 'birthday',
    title: 'Birthday Parties',
    description:
      'Celebrate another year with harbour views, music and champagne on a private yacht designed for unforgettable moments.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&q=80',
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    description:
      'Impress clients and reward teams with a sophisticated harbour setting that elevates every business occasion.',
    image: 'https://images.unsplash.com/photo-1605281317010-76ec7d7f55bc?w=800&q=80',
  },
  {
    id: 'cruise',
    title: 'Private Harbour Cruises',
    description:
      'Glide past the Opera House and Harbour Bridge on a leisurely cruise tailored entirely to your pace.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
  },
  {
    id: 'wedding',
    title: 'Wedding Celebrations',
    description:
      'Say "I do" on the water or host an elegant reception with Sydney\'s most iconic backdrop.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
  },
  {
    id: 'romantic',
    title: 'Romantic Escapes',
    description:
      'Sunset champagne, intimate decks and complete privacy for proposals, anniversaries and couples\' retreats.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  },
  {
    id: 'family',
    title: 'Family Trips',
    description:
      'Safe, spacious vessels with amenities for all ages — the perfect way to explore Sydney Harbour together.',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
  },
  {
    id: 'luxury',
    title: 'Luxury Travel Experiences',
    description:
      'Multi-hour or full-day charters with premium catering, dedicated crew and bespoke itineraries.',
    image: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80',
  },
  {
    id: 'photo',
    title: 'Photo & Video Shoots',
    description:
      'Stunning natural light, iconic landmarks and versatile deck spaces for commercial and creative productions.',
    image: 'https://images.unsplash.com/photo-1578321272176-b81519786039?w=800&q=80',
  },
]
