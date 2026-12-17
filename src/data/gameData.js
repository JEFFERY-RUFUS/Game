export const GAME_INFO = {
  title: 'Sprouts and Lands',
  developer: 'Mosslight Studio',
  genre: 'Cozy Pixel-Art Adventure',
  tagline: 'Tiny Sprouts. Endless Adventures.',
  releaseDateLabel: '24 February 2027',
  releaseTimeLabel: '3:30 PM IST',
  releaseIso: '2027-02-24T15:30:00+05:30',
  platforms: ['Steam', 'Epic Games Store'],
  price: 'FREE',
  mode: 'Single Player',
  description:
    'Sprouts and Lands is a cozy, whimsical pixel-art adventure where tiny sprouts hold big magic across vibrant, ever-growing lands. Join a cheerful crew of colorful companions — Pink, Light Blue, Black, Yellow and Rainbow — as they explore sunlit hills, tend glowing seedlings, befriend the forest and bring life back to quiet meadows.',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'companions', label: 'Companions' },
  { id: 'features', label: 'Features' },
  { id: 'environments', label: 'Environments' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'prebook', label: 'Pre-book' },
  { id: 'find-booking', label: 'Find Booking' },
];

export const CHARACTERS = [
  {
    id: 'pink',
    name: 'Pink',
    title: 'Blossom Meadow Keeper',
    personality:
      'Warm-hearted and endlessly encouraging, Pink loves greeting every freshly watered sprout with a gentle hum and a pocketful of sunshine.',
    favoriteSpot: 'Dewdrop Clover Patch',
    charm: 'Rosy Ribbon Bell',
    accent: '#d99a9a',
    accentDark: '#a35b70',
    accentSoft: '#f3d8c5',
    poses: {
      front: '/assets/characters/pink-front.png',
      side: '/assets/characters/pink-side.png',
      walk: '/assets/characters/pink-walk.png',
    },
  },
  {
    id: 'light-blue',
    name: 'Light Blue',
    title: 'Brookside Wanderer',
    personality:
      'Calm, observant, and quick with a woven basket, Light Blue listens closely to bubbling streams and never misses a hidden mossy trail.',
    favoriteSpot: 'Pebble Creek Crossing',
    charm: 'Sky Stream Collar',
    accent: '#99c5de',
    accentDark: '#577297',
    accentSoft: '#cbe0de',
    poses: {
      front: '/assets/characters/light-blue-front.png',
      side: '/assets/characters/light-blue-side.png',
      walk: '/assets/characters/light-blue-walk.png',
    },
  },
  {
    id: 'black',
    name: 'Black',
    title: 'Twilight Lantern Watcher',
    personality:
      'Quietly curious with bright starry eyes, Black comes alive when dusk settles over the grove and fireflies drift beside glowing mushrooms.',
    favoriteSpot: 'Moonlit Root Hollow',
    charm: 'Midnight Star Bell',
    accent: '#867fb8',
    accentDark: '#474a4b',
    accentSoft: '#ddd5de',
    poses: {
      front: '/assets/characters/black-front.png',
      side: '/assets/characters/black-side.png',
      walk: '/assets/characters/black-walk.png',
    },
  },
  {
    id: 'yellow',
    name: 'Yellow',
    title: 'Sunbeam Seed Planter',
    personality:
      'Always beaming with morning energy, Yellow is first down the dirt path with a tiny trowel, ready to turn empty hills into thriving gardens.',
    favoriteSpot: 'Windmill Terrace Plots',
    charm: 'Honeycomb Gold Bell',
    accent: '#eae178',
    accentDark: '#ba7c54',
    accentSoft: '#f7ebaa',
    poses: {
      front: '/assets/characters/yellow-front.png',
      side: '/assets/characters/yellow-side.png',
      walk: '/assets/characters/yellow-walk.png',
    },
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    title: 'Prism Grove Dreamer',
    personality:
      'Playful, radiant, and full of wonder, Rainbow carries a warm lantern wherever the crew wanders, uniting every corner of the meadow in color.',
    favoriteSpot: 'Great Oak Clearing',
    charm: 'Prism Dawn Ribbon',
    accent: '#a4c263',
    accentDark: '#504086',
    accentSoft: '#e8eeaa',
    poses: {
      front: '/assets/characters/rainbow-front.png',
      side: '/assets/characters/rainbow-side.png',
      walk: '/assets/characters/rainbow-walk.png',
    },
  },
];

export const FEATURES = [
  {
    id: 'whimsical-pixel-world',
    title: 'Whimsical Pixel World',
    subtitle: 'Handcrafted Meadows & Lantern Groves',
    description:
      'Step into lush, storybook pixel landscapes filled with swaying oaks, stone paths, wooden windmills, and gentle rivers glowing from sunrise to starlight.',
    image: '/assets/promo/frame-4.png',
    alt: 'All five companions walking along a sunlit pixel-art countryside path past sprouts and distant windmills',
    badge: 'Art & Atmosphere',
  },
  {
    id: 'charming-companion-cast',
    title: 'Charming Companion Cast',
    subtitle: 'Pink, Light Blue, Black, Yellow & Rainbow',
    description:
      'Travel alongside five expressive pixel companions—each bringing cheerful warmth, distinct colors, and lighthearted camaraderie to quiet woodland corners.',
    image: '/assets/promo/frame-3.png',
    alt: 'All five colorful cat companions gathered beneath a grand starry tree with fireflies',
    badge: '5 Companions',
  },
  {
    id: 'grow-and-nurture',
    title: 'Grow & Nurture',
    subtitle: 'Tiny Seeds Into Living Wonder',
    description:
      'Water thirsty soil beds, tend delicate seedlings beneath warm lanterns, and watch sleepy meadow clearings blossom into vibrant patches of life.',
    image: '/assets/promo/frame-1.png',
    alt: 'Companions watering seedlings, gathering mushrooms, and planting sprouts at golden hour',
    badge: 'Cozy Tending',
  },
  {
    id: 'relaxed-exploration',
    title: 'Relaxed Exploration',
    subtitle: 'Unrushed Single-Player Journeys',
    description:
      'Wander rolling hills, quiet lakeshores, and moonlit terraces at your own comfortable pace—built from the ground up as a peaceful single-player escape.',
    image: '/assets/promo/frame-2.png',
    alt: 'Companions exploring a sunlit hillside beside a towering sprout and babbling stream',
    badge: 'Single Player',
  },
];

export const ENVIRONMENTS = [
  {
    id: 'sunlit-lantern-meadow',
    name: 'Sunlit Lantern Meadow',
    subtitle: 'Daytime Clearing',
    description:
      'Soft clouds drift above terraced hills while a gentle stream winds past an ancient oak hung with warm brass lanterns and wildflower banks.',
    image: '/assets/environments/env-01.png',
    alt: 'Sunlit pixel-art meadow with a grand lantern-hung oak tree, winding stream, wooden fences, and sprouting hills',
    tag: 'Morning Sun',
  },
  {
    id: 'moonlit-seed-grove',
    name: 'Moonlit Seed Grove',
    subtitle: 'Twilight Sanctuary',
    description:
      'Under a crescent moon and swaying canopy rope bridges, glowing garden beds and luminous forest mushrooms light up the quiet evening air.',
    image: '/assets/environments/env-02.png',
    alt: 'Moonlit pixel-art forest grove with glowing terraced seedling beds, rope bridges, lanterns, and bioluminescent mushrooms',
    tag: 'Starlight Dusk',
  },
  {
    id: 'windmill-valley-terraces',
    name: 'Windmill Valley Terraces',
    subtitle: 'Harvest Hills',
    description:
      'Tiered stone garden walls, turning wooden waterwheels, and a hilltop windmill overlook golden-green fields kissed by warm afternoon sunbeams.',
    image: '/assets/environments/env-03.png',
    alt: 'Sunny pixel-art terraced farm valley with wooden bridges, waterwheels, garden beds, shed, and a hillside windmill',
    tag: 'Breezy Noon',
  },
  {
    id: 'starfall-willow-lake',
    name: 'Starfall Willow Lake',
    subtitle: 'Sunset Cove',
    description:
      'Rose-gold skies reflect across tranquil waters beside a weathered wooden dock, a tethered rowboat, a distant waterfall, and a weeping willow.',
    image: '/assets/environments/env-04.png',
    alt: 'Sunset pixel-art lakeside cove with wooden pier, rowboat, waterfall, stone bridge, and lantern-lit willow tree',
    tag: 'Golden Twilight',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gp-1',
    title: 'Meadow Watering Walk',
    caption: 'Pink and Light Blue tend young meadow seedlings beside terraced streams.',
    image: '/assets/gameplay/gameplay-01.png',
    alt: 'Sprouts and Lands gameplay screen showing Pink and Light Blue watering glowing seedlings near a stream',
  },
  {
    id: 'gp-2',
    title: 'Sun Sprout Planting',
    caption: 'Yellow prepares sunny garden plots with the Seed Select tray while Black rests nearby.',
    image: '/assets/gameplay/gameplay-02.png',
    alt: 'Sprouts and Lands gameplay screen showing Yellow planting Sun Sprout seeds with the Seed Select tray open',
  },
  {
    id: 'gp-3',
    title: 'Twilight Gathering',
    caption: 'Rainbow and Black raise a lantern beside a luminous sprout under the night canopy.',
    image: '/assets/gameplay/gameplay-03.png',
    alt: 'Sprouts and Lands gameplay screen showing Rainbow and Black harvesting a glowing sprout during a twilight gathering',
  },
  {
    id: 'gp-4',
    title: 'Sprout Nursery Craft',
    caption: 'Light Blue, Yellow, and Pink expand the meadow with a cozy glass Sprout Nursery.',
    image: '/assets/gameplay/gameplay-04.png',
    alt: 'Sprouts and Lands gameplay screen showing companions building a Sprout Nursery greenhouse in a valley',
  },
];
