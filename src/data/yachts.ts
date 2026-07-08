export interface Yacht {
  slug: string
  name: string
  image: string
  gallery: string[]
  capacity: number
  pricePerHour: number
  priceLabel: string
  length: string
  type: string
  uses: string[]
  description: string
  shortDescription: string
  amenities: string[]
  optionalServices: string[]
  featured?: boolean
}

const images = [
  'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1200&q=80',
  'https://images.unsplash.com/photo-1605281317010-76ec7d7f55bc?w=1200&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80',
  'https://images.unsplash.com/photo-1569263979104-865ab7d745d8?w=1200&q=80',
  'https://images.unsplash.com/photo-1578321272176-b81519786039?w=1200&q=80',
  'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
  'https://images.unsplash.com/photo-1505118389757-91dd4952c136?w=1200&q=80',
  'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200&q=80',
  'https://images.unsplash.com/photo-1540949940312-6cfb3529565e?w=1200&q=80',
  'https://images.unsplash.com/photo-1520256862855-398228c41684?w=1200&q=80',
]

const deckImages = [
  'https://images.unsplash.com/photo-1605281317010-76ec7d7f55bc?w=800&q=80',
  'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
  'https://images.unsplash.com/photo-1578321272176-b81519786039?w=800&q=80',
]

function galleryFor(index: number): string[] {
  const main = images[index % images.length]
  const a = deckImages[index % deckImages.length]
  const b = images[(index + 3) % images.length]
  return [main, a, b, images[(index + 5) % images.length]]
}

function priceLabel(amount: number): string {
  return `From AUD $${amount.toLocaleString('en-AU')} per hour`
}

interface YachtSeed {
  name: string
  capacity: number
  pricePerHour: number
  length: string
  type: string
  uses: string[]
  description: string
  shortDescription: string
  amenities: string[]
  optionalServices: string[]
  featured?: boolean
}

const seeds: YachtSeed[] = [
  {
    name: 'Oceania Pearl',
    capacity: 35,
    pricePerHour: 1800,
    length: '28m',
    type: 'Luxury Motor Yacht',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Private Parties'],
    description:
      'Oceania Pearl is our signature luxury motor yacht — a refined harbour entertainer with expansive decks, elegant interiors and panoramic Sydney views. Ideal for sophisticated celebrations up to 35 guests.',
    shortDescription: 'Signature luxury motor yacht with panoramic harbour views.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Sunset cruise available'],
    optionalServices: ['Premium catering', 'DJ & entertainment', 'Floral décor', 'Photography'],
    featured: true,
  },
  {
    name: 'Harbour Muse',
    capacity: 12,
    pricePerHour: 850,
    length: '14m',
    type: 'Classic Cruiser',
    uses: ['Romantic Escapes', 'Birthday Parties', 'Private Cruises'],
    description:
      'An intimate classic cruiser perfect for couples and small groups. Harbour Muse offers a warm, refined atmosphere with premium finishes and an effortless cruising experience.',
    shortDescription: 'Intimate classic cruiser for couples and small groups.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'BBQ facilities', 'Sunset cruise available'],
    optionalServices: ['Champagne package', 'Photography', 'Catering'],
    featured: true,
  },
  {
    name: 'Azure 88',
    capacity: 20,
    pricePerHour: 1200,
    length: '18m',
    type: 'Sport Yacht',
    uses: ['Birthday Parties', 'Corporate Events', 'Private Cruises'],
    description:
      'Sleek lines and spirited performance define Azure 88. A modern sport yacht with generous deck space, premium audio and a layout designed for stylish harbour entertaining.',
    shortDescription: 'Modern sport yacht with generous deck space.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Swimming platform'],
    optionalServices: ['DJ', 'BBQ catering', 'Water toys'],
    featured: true,
  },
  {
    name: 'White Horizon',
    capacity: 8,
    pricePerHour: 650,
    length: '10m',
    type: 'Day Cruiser',
    uses: ['Romantic Escapes', 'Family Trips', 'Photo Shoots'],
    description:
      'White Horizon is a beautifully appointed day cruiser for those who value privacy and simplicity. Perfect for sunset drinks, intimate gatherings and harbour photography.',
    shortDescription: 'Elegant day cruiser for intimate harbour moments.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'Sunset cruise available'],
    optionalServices: ['Champagne hamper', 'Photography'],
  },
  {
    name: 'Solaris One',
    capacity: 45,
    pricePerHour: 2200,
    length: '32m',
    type: 'Super Yacht',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Luxury Events'],
    description:
      'Solaris One delivers a true super yacht experience on Sydney Harbour. Multiple entertaining levels, professional galley and a crew dedicated to flawless hospitality.',
    shortDescription: 'Super yacht experience with multiple entertaining levels.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Climate-controlled cabin', 'Swimming platform'],
    optionalServices: ['Full event coordination', 'Premium catering', 'AV equipment', 'Branding'],
    featured: true,
  },
  {
    name: 'Darling Star',
    capacity: 25,
    pricePerHour: 1400,
    length: '20m',
    type: 'Party Yacht',
    uses: ['Birthday Parties', 'Corporate Events', 'Private Parties'],
    description:
      'Built for celebration, Darling Star features a spacious dance deck, premium sound and lighting, and a layout that keeps the energy flowing from day to night.',
    shortDescription: 'Spacious party yacht with premium sound and lighting.',
    amenities: ['Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'BBQ facilities', 'Catering options'],
    optionalServices: ['DJ', 'Themed décor', 'Cocktail service'],
  },
  {
    name: 'Pacific Grace',
    capacity: 30,
    pricePerHour: 1600,
    length: '24m',
    type: 'Luxury Motor Yacht',
    uses: ['Wedding Celebrations', 'Corporate Events', 'Luxury Travel'],
    description:
      'Pacific Grace combines timeless elegance with modern comfort. A favourite for weddings and milestone events, with flowing indoor-outdoor spaces and impeccable finishes.',
    shortDescription: 'Timeless elegance for weddings and milestone events.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Premium seating'],
    optionalServices: ['Wedding coordination', 'Premium catering', 'Photography'],
    featured: true,
  },
  {
    name: 'Blue Mirage',
    capacity: 15,
    pricePerHour: 950,
    length: '15m',
    type: 'Catamaran',
    uses: ['Family Trips', 'Private Cruises', 'Birthday Parties'],
    description:
      'Stable, spacious and wonderfully relaxed — Blue Mirage is a premium catamaran offering 360-degree views and ample deck room for laid-back harbour days.',
    shortDescription: 'Premium catamaran with 360-degree harbour views.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'BBQ facilities', 'Swimming platform'],
    optionalServices: ['Family catering', 'Snorkelling gear'],
  },
  {
    name: 'Champagne Deck',
    capacity: 18,
    pricePerHour: 1100,
    length: '16m',
    type: 'Luxury Cruiser',
    uses: ['Romantic Escapes', 'Birthday Parties', 'Corporate Events'],
    description:
      'Named for its exceptional entertaining deck, Champagne Deck is designed for refined socialising with plush seating, a licensed bar and golden-hour harbour vistas.',
    shortDescription: 'Refined cruiser built for elegant socialising.',
    amenities: ['Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Sunset cruise available'],
    optionalServices: ['Champagne package', 'Canapé catering'],
  },
  {
    name: 'Sea Velvet',
    capacity: 10,
    pricePerHour: 750,
    length: '12m',
    type: 'Luxury Day Boat',
    uses: ['Romantic Escapes', 'Photo Shoots', 'Private Cruises'],
    description:
      'Sea Velvet is a boutique day boat with sumptuous textures, quiet cruising and an unmistakably premium feel — ideal for couples and exclusive small groups.',
    shortDescription: 'Boutique day boat with a quietly luxurious feel.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'Sunset cruise available', 'Premium seating'],
    optionalServices: ['Photography', 'Private chef'],
  },
  {
    name: 'Harbour Eclipse',
    capacity: 40,
    pricePerHour: 2000,
    length: '30m',
    type: 'Event Vessel',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Luxury Events'],
    description:
      'Harbour Eclipse is a grand event vessel with capacity for 40 guests, professional AV capabilities and a crew experienced in large-scale harbour occasions.',
    shortDescription: 'Grand event vessel for large-scale harbour occasions.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Climate-controlled cabin'],
    optionalServices: ['AV & presentations', 'Full catering', 'Event styling'],
  },
  {
    name: 'Coastal Reverie',
    capacity: 8,
    pricePerHour: 650,
    length: '9m',
    type: 'Day Cruiser',
    uses: ['Romantic Escapes', 'Family Trips', 'Private Cruises'],
    description:
      'A charming coastal day cruiser offering unhurried harbour exploration. Coastal Reverie is perfect for those seeking simplicity, beauty and calm waters.',
    shortDescription: 'Charming day cruiser for calm harbour exploration.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'Sunset cruise available'],
    optionalServices: ['Picnic hamper', 'Wine package'],
  },
  {
    name: 'Sydney Serenity',
    capacity: 22,
    pricePerHour: 1300,
    length: '19m',
    type: 'Motor Yacht',
    uses: ['Corporate Events', 'Birthday Parties', 'Private Cruises'],
    description:
      'Sydney Serenity lives up to its name with smooth cruising, generous shade and a versatile layout suited to both relaxed afternoons and polished evening events.',
    shortDescription: 'Versatile motor yacht for day and evening events.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'BBQ facilities'],
    optionalServices: ['Catering', 'DJ'],
  },
  {
    name: 'Pacific Ember',
    capacity: 28,
    pricePerHour: 1500,
    length: '22m',
    type: 'Luxury Motor Yacht',
    uses: ['Birthday Parties', 'Corporate Events', 'Wedding Celebrations'],
    description:
      'Pacific Ember glows at golden hour. A striking motor yacht with warm timber accents, open-plan entertaining and a reputation as a harbour favourite.',
    shortDescription: 'Striking motor yacht that shines at golden hour.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Sunset cruise available'],
    optionalServices: ['Sunset package', 'Premium bar', 'Photography'],
  },
  {
    name: 'Ocean Crest',
    capacity: 50,
    pricePerHour: 2500,
    length: '35m',
    type: 'Super Yacht',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Luxury Events'],
    description:
      'Ocean Crest is among the largest and most impressive vessels in our fleet. Three levels of entertaining space, full commercial galley and white-glove service throughout.',
    shortDescription: 'Flagship super yacht with three levels of entertaining space.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Climate-controlled cabin', 'Swimming platform', 'Premium seating'],
    optionalServices: ['Full event management', 'Premium catering', 'Live entertainment', 'Branding'],
    featured: true,
  },
  {
    name: 'Marina Royale',
    capacity: 35,
    pricePerHour: 1800,
    length: '27m',
    type: 'Luxury Motor Yacht',
    uses: ['Corporate Events', 'Birthday Parties', 'Luxury Travel'],
    description:
      'Marina Royale offers a regal harbour experience with expansive flybridge, refined salon and a crew trained in five-star hospitality standards.',
    shortDescription: 'Regal motor yacht with expansive flybridge.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Harbour views'],
    optionalServices: ['Premium catering', 'Corporate branding'],
  },
  {
    name: 'Tide & Timber',
    capacity: 12,
    pricePerHour: 800,
    length: '13m',
    type: 'Classic Timber Cruiser',
    uses: ['Romantic Escapes', 'Family Trips', 'Private Cruises'],
    description:
      'Craftsmanship meets character on Tide & Timber — a beautifully restored timber cruiser with heritage charm and modern comforts for intimate harbour journeys.',
    shortDescription: 'Restored timber cruiser with heritage charm.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'BBQ facilities', 'Sunset cruise available'],
    optionalServices: ['Cheese & wine package', 'Photography'],
  },
  {
    name: 'Golden Anchorage',
    capacity: 20,
    pricePerHour: 1200,
    length: '17m',
    type: 'Motor Yacht',
    uses: ['Birthday Parties', 'Corporate Events', 'Private Cruises'],
    description:
      'Golden Anchorage delivers consistent excellence with a well-proportioned deck, quality sound and a layout that works beautifully for both day and twilight charters.',
    shortDescription: 'Well-proportioned motor yacht for day and twilight charters.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'BBQ facilities'],
    optionalServices: ['Catering', 'DJ'],
  },
  {
    name: 'Sapphire Drift',
    capacity: 16,
    pricePerHour: 1000,
    length: '15m',
    type: 'Catamaran',
    uses: ['Family Trips', 'Birthday Parties', 'Private Cruises'],
    description:
      'Glide effortlessly across the harbour on Sapphire Drift. This twin-hull catamaran offers exceptional stability, shade and space for relaxed group entertaining.',
    shortDescription: 'Stable catamaran with exceptional shade and space.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'BBQ facilities', 'Swimming platform'],
    optionalServices: ['Family BBQ', 'Snorkelling'],
  },
  {
    name: 'Moonlit Anchorage',
    capacity: 8,
    pricePerHour: 700,
    length: '11m',
    type: 'Evening Cruiser',
    uses: ['Romantic Escapes', 'Birthday Parties', 'Private Cruises'],
    description:
      'Purpose-built for evening charters, Moonlit Anchorage features ambient lighting, a cosy cabin and an intimate deck perfect for stargazing over the harbour.',
    shortDescription: 'Evening cruiser with ambient lighting and cosy cabin.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'Sunset cruise available', 'Premium seating'],
    optionalServices: ['Twilight dinner', 'Champagne'],
  },
  {
    name: 'Harbour Crown',
    capacity: 55,
    pricePerHour: 2800,
    length: '38m',
    type: 'Super Yacht',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Luxury Events'],
    description:
      'The crown jewel of our fleet. Harbour Crown accommodates up to 55 guests across multiple decks with full-service bars, dining areas and a professional event crew.',
    shortDescription: 'Crown jewel super yacht for up to 55 guests.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Climate-controlled cabin', 'Swimming platform', 'Premium seating', 'Harbour views'],
    optionalServices: ['Full event production', 'Premium catering', 'Live band', 'Floral design'],
    featured: true,
  },
  {
    name: 'Pacific Sonata',
    capacity: 24,
    pricePerHour: 1350,
    length: '21m',
    type: 'Motor Yacht',
    uses: ['Wedding Celebrations', 'Corporate Events', 'Birthday Parties'],
    description:
      'Pacific Sonata harmonises style and function with elegant lines, a generous main deck and interiors finished to a boutique hotel standard.',
    shortDescription: 'Elegant motor yacht finished to boutique hotel standard.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options'],
    optionalServices: ['Wedding package', 'Catering', 'Photography'],
  },
  {
    name: 'Azure Haven',
    capacity: 14,
    pricePerHour: 900,
    length: '14m',
    type: 'Luxury Cruiser',
    uses: ['Romantic Escapes', 'Family Trips', 'Private Cruises'],
    description:
      'A tranquil escape on the water. Azure Haven offers quiet cruising, comfortable seating and a peaceful atmosphere for those who want the harbour to themselves.',
    shortDescription: 'Tranquil luxury cruiser for peaceful harbour days.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'BBQ facilities', 'Sunset cruise available'],
    optionalServices: ['Gourmet picnic', 'Wine selection'],
  },
  {
    name: 'Sunset Charter',
    capacity: 10,
    pricePerHour: 750,
    length: '12m',
    type: 'Sunset Cruiser',
    uses: ['Romantic Escapes', 'Photo Shoots', 'Private Cruises'],
    description:
      'Timed to perfection for golden hour, Sunset Charter is the quintessential Sydney experience — Opera House views, warm light and a glass of something chilled.',
    shortDescription: 'The quintessential Sydney sunset harbour experience.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'Sunset cruise available'],
    optionalServices: ['Sunset champagne', 'Photography'],
  },
  {
    name: 'Coral Bay',
    capacity: 32,
    pricePerHour: 1700,
    length: '26m',
    type: 'Party Yacht',
    uses: ['Birthday Parties', 'Corporate Events', 'Private Parties'],
    description:
      'Coral Bay brings energy and space together. A popular choice for milestone birthdays and lively corporate celebrations with room to move and dance.',
    shortDescription: 'Energetic party yacht for milestone celebrations.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'BBQ facilities', 'Catering options'],
    optionalServices: ['DJ', 'Themed parties', 'Catering'],
  },
  {
    name: 'Whispering Tide',
    capacity: 18,
    pricePerHour: 1050,
    length: '16m',
    type: 'Sailing Yacht',
    uses: ['Romantic Escapes', 'Luxury Travel', 'Private Cruises'],
    description:
      'For those who love the romance of sail. Whispering Tide combines graceful sailing with modern amenities for an authentic and elevated harbour adventure.',
    shortDescription: 'Graceful sailing yacht with modern amenities.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'Sunset cruise available', 'Premium seating'],
    optionalServices: ['Sailing experience', 'Gourmet lunch'],
  },
  {
    name: 'Lighthouse Grace',
    capacity: 26,
    pricePerHour: 1450,
    length: '20m',
    type: 'Motor Yacht',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Birthday Parties'],
    description:
      'Lighthouse Grace navigates every occasion with poise. A versatile motor yacht with polished interiors, generous deck and a crew that anticipates every need.',
    shortDescription: 'Versatile motor yacht with polished interiors.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Harbour views'],
    optionalServices: ['Event coordination', 'Catering'],
  },
  {
    name: 'Meridian Spirit',
    capacity: 42,
    pricePerHour: 2100,
    length: '31m',
    type: 'Event Vessel',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Luxury Events'],
    description:
      'Meridian Spirit is engineered for large gatherings without compromising on style. Multiple bars, flexible seating configurations and a proven event track record.',
    shortDescription: 'Large event vessel with flexible seating configurations.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Climate-controlled cabin'],
    optionalServices: ['Corporate packages', 'AV setup', 'Premium catering'],
  },
  {
    name: 'North Shore Pearl',
    capacity: 12,
    pricePerHour: 850,
    length: '14m',
    type: 'Classic Cruiser',
    uses: ['Birthday Parties', 'Romantic Escapes', 'Family Trips'],
    description:
      'North Shore Pearl is a beloved classic with timeless appeal. Comfortable, well-maintained and perfectly sized for personal celebrations on the harbour.',
    shortDescription: 'Beloved classic cruiser for personal celebrations.',
    amenities: ['Outdoor deck', 'Sound system', 'Bathroom', 'BBQ facilities', 'Sunset cruise available'],
    optionalServices: ['Birthday package', 'Catering'],
  },
  {
    name: 'Woollahra Wave',
    capacity: 60,
    pricePerHour: 3500,
    length: '42m',
    type: 'Flagship Super Yacht',
    uses: ['Corporate Events', 'Wedding Celebrations', 'Luxury Events'],
    description:
      'Our flagship vessel. Woollahra Wave represents the pinnacle of Sydney harbour chartering — 60 guests, world-class amenities and an experience that defines luxury on the water.',
    shortDescription: 'Flagship super yacht — the pinnacle of harbour chartering.',
    amenities: ['Indoor lounge', 'Outdoor deck', 'Sound system', 'Licensed bar', 'Bathroom', 'Catering options', 'Climate-controlled cabin', 'Swimming platform', 'Premium seating', 'Harbour views'],
    optionalServices: ['White-glove event management', 'Michelin-inspired catering', 'Live entertainment', 'Helicopter transfers'],
    featured: true,
  },
]

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export const yachts: Yacht[] = seeds.map((seed, index) => ({
  slug: slugify(seed.name),
  name: seed.name,
  image: images[index % images.length],
  gallery: galleryFor(index),
  capacity: seed.capacity,
  pricePerHour: seed.pricePerHour,
  priceLabel: priceLabel(seed.pricePerHour),
  length: seed.length,
  type: seed.type,
  uses: seed.uses,
  description: seed.description,
  shortDescription: seed.shortDescription,
  amenities: seed.amenities,
  optionalServices: seed.optionalServices,
  featured: seed.featured,
}))

export function getYachtBySlug(slug: string): Yacht | undefined {
  return yachts.find((y) => y.slug === slug)
}

export function getFeaturedYachts(): Yacht[] {
  return yachts.filter((y) => y.featured)
}

export function getYachtOptions(): { slug: string; name: string }[] {
  return yachts.map((y) => ({ slug: y.slug, name: y.name }))
}
