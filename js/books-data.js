/* Velvet Leaf Bookstore — 100 Unique Books Across 20 Distinct Book Types */
window.BOOKSTORE_GENRES = [
  {
    "id": "fiction",
    "name": "Fiction & Novels",
    "tagline": "Award-winning contemporary & modern literary novels",
    "accent": "#B45309",
    "style": "editorial"
  },
  {
    "id": "scifi",
    "name": "Science Fiction",
    "tagline": "Interstellar odysseys, cyberpunk & hard sci-fi",
    "accent": "#0369A1",
    "style": "scifi"
  },
  {
    "id": "fantasy",
    "name": "Fantasy & Magic",
    "tagline": "Epic realms, dragon lore & mythic quests",
    "accent": "#6D28D9",
    "style": "fantasy"
  },
  {
    "id": "mystery",
    "name": "Mystery & Crime",
    "tagline": "Whodunits, noir detectives & twisty thrillers",
    "accent": "#334155",
    "style": "noir"
  },
  {
    "id": "horror",
    "name": "Horror & Supernatural",
    "tagline": "Gothic hauntings, cosmic dread & eerie tales",
    "accent": "#991B1B",
    "style": "horror"
  },
  {
    "id": "romance",
    "name": "Romance & Drama",
    "tagline": "Heartfelt love stories, wit & emotional journeys",
    "accent": "#BE185D",
    "style": "romance"
  },
  {
    "id": "manga",
    "name": "Manga & Light Novels",
    "tagline": "Japanese graphic storytelling, shonen & seinen",
    "accent": "#E11D48",
    "style": "manga"
  },
  {
    "id": "comics",
    "name": "Comics & Graphic Novels",
    "tagline": "Illustrated epics, superheroes & indie comics",
    "accent": "#EA580C",
    "style": "comic"
  },
  {
    "id": "children",
    "name": "Children's & Picture Books",
    "tagline": "Bedtime classics, fables & young reader adventures",
    "accent": "#059669",
    "style": "playful"
  },
  {
    "id": "ya",
    "name": "Young Adult (YA)",
    "tagline": "Coming-of-age sagas, dystopias & teen favorites",
    "accent": "#7C3AED",
    "style": "modern"
  },
  {
    "id": "coding",
    "name": "Coding & Programming",
    "tagline": "Python, algorithms, web dev & software architecture",
    "accent": "#2563EB",
    "style": "tech"
  },
  {
    "id": "engineering",
    "name": "Engineering & Robotics",
    "tagline": "Electronics, thermodynamics, AI & mechanical systems",
    "accent": "#0F766E",
    "style": "blueprint"
  },
  {
    "id": "cooking",
    "name": "Cookbooks & Culinary",
    "tagline": "Global recipes, baking craft & kitchen science",
    "accent": "#D97706",
    "style": "culinary"
  },
  {
    "id": "fitness",
    "name": "Health, Fitness & Sports",
    "tagline": "Strength training, nutrition, running & athletics",
    "accent": "#16A34A",
    "style": "athletic"
  },
  {
    "id": "business",
    "name": "Business & Finance",
    "tagline": "Investing, startups, strategy & wealth mindset",
    "accent": "#1E40AF",
    "style": "minimal"
  },
  {
    "id": "selfhelp",
    "name": "Self-Help & Psychology",
    "tagline": "Habits, deep focus, cognition & personal growth",
    "accent": "#0284C7",
    "style": "minimal"
  },
  {
    "id": "history",
    "name": "History & World Culture",
    "tagline": "Ancient empires, silk roads & defining eras",
    "accent": "#92400E",
    "style": "classic"
  },
  {
    "id": "biography",
    "name": "Biography & Memoirs",
    "tagline": "Extraordinary lives, inventors, leaders & pioneers",
    "accent": "#475569",
    "style": "editorial"
  },
  {
    "id": "travel",
    "name": "Travel & Photography",
    "tagline": "Visual atlases, mountain trails & world wonders",
    "accent": "#0891B2",
    "style": "travel"
  },
  {
    "id": "poetry",
    "name": "Poetry, Art & Music",
    "tagline": "Verse collections, design theory & creative craft",
    "accent": "#9333EA",
    "style": "art"
  }
];

window.BOOKSTORE_BOOKS = [
  {
    "id": 1,
    "title": "The Shadow of the Wind",
    "author": "Carlos Ruiz Zafon",
    "genre": "fiction",
    "subgenre": "Historical Novel",
    "price": 16.99,
    "originalPrice": 21.99,
    "rating": 4.9,
    "reviewsCount": 1420,
    "year": 2001,
    "pages": 487,
    "publisher": "Penguin Press",
    "isbn": "978-0-1401-1037-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 15,
    "description": "In post-war Barcelona, a boy discovers a forgotten novel in the Cemetery of Forgotten Books, unlocking a labyrinth of literary intrigue.",
    "palette": [
      "#FFF7ED",
      "#B45309",
      "#1C1917"
    ],
    "coverStyle": "editorial",
    "featured": true,
    "deal": true
  },
  {
    "id": 2,
    "title": "Pachinko",
    "author": "Min Jin Lee",
    "genre": "fiction",
    "subgenre": "Family Saga",
    "price": 17.5,
    "originalPrice": 22.0,
    "rating": 4.8,
    "reviewsCount": 1180,
    "year": 2017,
    "pages": 490,
    "publisher": "Grand Central",
    "isbn": "978-0-1402-1074-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 22,
    "description": "Spanning four generations of a resilient Korean family in twentieth-century Japan, this sweeping epic examines identity and quiet endurance.",
    "palette": [
      "#FEF2F2",
      "#991B1B",
      "#1F2937"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": false
  },
  {
    "id": 3,
    "title": "A Gentleman in Moscow",
    "author": "Amor Towles",
    "genre": "fiction",
    "subgenre": "Literary Fiction",
    "price": 16.49,
    "originalPrice": 20.99,
    "rating": 4.9,
    "reviewsCount": 1890,
    "year": 2016,
    "pages": 462,
    "publisher": "Viking",
    "isbn": "978-0-1403-1111-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 29,
    "description": "Sentenced to house arrest inside the grand Hotel Metropol in 1922, Count Alexander Rostov builds an extraordinary life of wit and friendship.",
    "palette": [
      "#F8FAFC",
      "#1E3A8A",
      "#0F172A"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": true
  },
  {
    "id": 4,
    "title": "The Remains of the Day",
    "author": "Kazuo Ishiguro",
    "genre": "fiction",
    "subgenre": "Modern Classic",
    "price": 14.99,
    "originalPrice": 17.99,
    "rating": 4.8,
    "reviewsCount": 920,
    "year": 1989,
    "pages": 258,
    "publisher": "Faber & Faber",
    "isbn": "978-0-1404-1148-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 36,
    "description": "During a 1956 motoring trip across the English countryside, an aging butler reflects on duty, dignity, and unspoken devotion.",
    "palette": [
      "#FFF7ED",
      "#B45309",
      "#1C1917"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": false
  },
  {
    "id": 5,
    "title": "The Overstory",
    "author": "Richard Powers",
    "genre": "fiction",
    "subgenre": "Eco-Fiction",
    "price": 17.99,
    "originalPrice": 23.0,
    "rating": 4.6,
    "reviewsCount": 810,
    "year": 2018,
    "pages": 502,
    "publisher": "W. W. Norton",
    "isbn": "978-0-1405-1185-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 43,
    "description": "Nine strangers are drawn together by the hidden intelligence of trees in a soaring, interconnected novel about the natural world.",
    "palette": [
      "#FEF2F2",
      "#991B1B",
      "#1F2937"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": true
  },
  {
    "id": 6,
    "title": "Dune",
    "author": "Frank Herbert",
    "genre": "scifi",
    "subgenre": "Space Opera",
    "price": 18.99,
    "originalPrice": 24.99,
    "rating": 4.9,
    "reviewsCount": 3250,
    "year": 1965,
    "pages": 688,
    "publisher": "Ace Books",
    "isbn": "978-0-1406-1222-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 50,
    "description": "On the desert planet Arrakis, young Paul Atreides navigates imperial betrayal, desert ecology, and a destiny that reshapes the galaxy.",
    "palette": [
      "#042F2E",
      "#2DD4BF",
      "#F0FDFA"
    ],
    "coverStyle": "scifi",
    "featured": true,
    "deal": true
  },
  {
    "id": 7,
    "title": "Project Hail Mary",
    "author": "Andy Weir",
    "genre": "scifi",
    "subgenre": "Hard Sci-Fi",
    "price": 17.99,
    "originalPrice": 22.99,
    "rating": 4.9,
    "reviewsCount": 2890,
    "year": 2021,
    "pages": 496,
    "publisher": "Ballantine",
    "isbn": "978-0-1407-1259-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 12,
    "description": "Waking up alone on a spacecraft millions of miles from Earth, a lone science teacher must solve an extinction-level cosmic mystery.",
    "palette": [
      "#0F172A",
      "#38BDF8",
      "#F8FAFC"
    ],
    "coverStyle": "scifi",
    "featured": false,
    "deal": true
  },
  {
    "id": 8,
    "title": "Neuromancer",
    "author": "William Gibson",
    "genre": "scifi",
    "subgenre": "Cyberpunk",
    "price": 14.99,
    "originalPrice": 18.5,
    "rating": 4.6,
    "reviewsCount": 1390,
    "year": 1984,
    "pages": 271,
    "publisher": "Ace Books",
    "isbn": "978-0-1408-1296-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 19,
    "description": "A washed-up console cowboy is hired for one last impossible heist inside the neon-lit sprawl of cyberspace.",
    "palette": [
      "#1E1B4B",
      "#818CF8",
      "#EEF2FF"
    ],
    "coverStyle": "scifi",
    "featured": false,
    "deal": false
  },
  {
    "id": 9,
    "title": "The Three-Body Problem",
    "author": "Cixin Liu",
    "genre": "scifi",
    "subgenre": "First Contact",
    "price": 16.99,
    "originalPrice": 21.5,
    "rating": 4.7,
    "reviewsCount": 2040,
    "year": 2008,
    "pages": 416,
    "publisher": "Tor Books",
    "isbn": "978-0-1409-1333-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 26,
    "description": "A secret military signal sent into deep space reaches an alien civilization on the brink of collapse, setting Earth on a countdown.",
    "palette": [
      "#042F2E",
      "#2DD4BF",
      "#F0FDFA"
    ],
    "coverStyle": "scifi",
    "featured": false,
    "deal": false
  },
  {
    "id": 10,
    "title": "Children of Time",
    "author": "Adrian Tchaikovsky",
    "genre": "scifi",
    "subgenre": "Evolutionary Sci-Fi",
    "price": 16.99,
    "originalPrice": 21.99,
    "rating": 4.8,
    "reviewsCount": 1460,
    "year": 2015,
    "pages": 600,
    "publisher": "Orbit",
    "isbn": "978-0-1410-1370-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 33,
    "description": "Humanity's last ark ship arrives at a terraformed world only to find a startlingly intelligent new civilization has inherited it.",
    "palette": [
      "#0F172A",
      "#38BDF8",
      "#F8FAFC"
    ],
    "coverStyle": "scifi",
    "featured": false,
    "deal": true
  },
  {
    "id": 11,
    "title": "The Name of the Wind",
    "author": "Patrick Rothfuss",
    "genre": "fantasy",
    "subgenre": "Epic Fantasy",
    "price": 17.99,
    "originalPrice": 23.99,
    "rating": 4.9,
    "reviewsCount": 2740,
    "year": 2007,
    "pages": 662,
    "publisher": "DAW Books",
    "isbn": "978-0-1411-1407-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 40,
    "description": "In a quiet country inn, legendary arcane scholar Kvothe recounts the true story of his youth, music, and hunt for the Chandrian.",
    "palette": [
      "#14532D",
      "#FACC15",
      "#F0FDF4"
    ],
    "coverStyle": "fantasy",
    "featured": true,
    "deal": true
  },
  {
    "id": 12,
    "title": "The Way of Kings",
    "author": "Brandon Sanderson",
    "genre": "fantasy",
    "subgenre": "High Fantasy",
    "price": 19.99,
    "originalPrice": 26.99,
    "rating": 4.9,
    "reviewsCount": 3120,
    "year": 2010,
    "pages": 1007,
    "publisher": "Tor Books",
    "isbn": "978-0-1412-1444-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 47,
    "description": "Across the storm-lashed world of Roshar, a broken soldier, a visionary highprince, and a scholar converge as an ancient desolation returns.",
    "palette": [
      "#3B0764",
      "#E879F9",
      "#FDF4FF"
    ],
    "coverStyle": "fantasy",
    "featured": false,
    "deal": true
  },
  {
    "id": 13,
    "title": "Circe",
    "author": "Madeline Miller",
    "genre": "fantasy",
    "subgenre": "Mythology",
    "price": 16.49,
    "originalPrice": 20.99,
    "rating": 4.8,
    "reviewsCount": 2340,
    "year": 2018,
    "pages": 393,
    "publisher": "Little, Brown",
    "isbn": "978-0-1413-1481-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 9,
    "description": "Banished to a solitary island by Zeus, the daughter of Helios hones her craft of witchcraft and crosses paths with Odysseus and Daedalus.",
    "palette": [
      "#2E1065",
      "#FBBF24",
      "#FAF5FF"
    ],
    "coverStyle": "fantasy",
    "featured": false,
    "deal": true
  },
  {
    "id": 14,
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien",
    "genre": "fantasy",
    "subgenre": "Classic Fantasy",
    "price": 14.99,
    "originalPrice": 19.99,
    "rating": 4.9,
    "reviewsCount": 4120,
    "year": 1937,
    "pages": 310,
    "publisher": "Mariner Books",
    "isbn": "978-0-1414-1518-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 16,
    "description": "Comfort-loving Bilbo Baggins is swept from Bag End into a dragon-haunted quest alongside thirteen dwarves and a wandering wizard.",
    "palette": [
      "#14532D",
      "#FACC15",
      "#F0FDF4"
    ],
    "coverStyle": "fantasy",
    "featured": false,
    "deal": true
  },
  {
    "id": 15,
    "title": "The Fifth Season",
    "author": "N. K. Jemisin",
    "genre": "fantasy",
    "subgenre": "Science Fantasy",
    "price": 16.99,
    "originalPrice": 21.0,
    "rating": 4.8,
    "reviewsCount": 1650,
    "year": 2015,
    "pages": 512,
    "publisher": "Orbit",
    "isbn": "978-0-1415-1555-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 23,
    "description": "On a supercontinent torn by catastrophic tectonic Seasons, a mother with earth-shaping power searches for her daughter.",
    "palette": [
      "#3B0764",
      "#E879F9",
      "#FDF4FF"
    ],
    "coverStyle": "fantasy",
    "featured": false,
    "deal": false
  },
  {
    "id": 16,
    "title": "The Silent Patient",
    "author": "Alex Michaelides",
    "genre": "mystery",
    "subgenre": "Psychological Thriller",
    "price": 15.99,
    "originalPrice": 19.99,
    "rating": 4.6,
    "reviewsCount": 2650,
    "year": 2019,
    "pages": 336,
    "publisher": "Celadon Books",
    "isbn": "978-0-1416-1592-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 30,
    "description": "A renowned painter shoots her husband and never speaks another word, drawing a determined psychotherapist into her silence.",
    "palette": [
      "#1E293B",
      "#F97316",
      "#F8FAFC"
    ],
    "coverStyle": "noir",
    "featured": true,
    "deal": false
  },
  {
    "id": 17,
    "title": "The Thursday Murder Club",
    "author": "Richard Osman",
    "genre": "mystery",
    "subgenre": "Cozy Mystery",
    "price": 15.49,
    "originalPrice": 19.5,
    "rating": 4.7,
    "reviewsCount": 2140,
    "year": 2020,
    "pages": 382,
    "publisher": "Viking",
    "isbn": "978-0-1417-1629-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 37,
    "description": "Four sharp-witted retirees in a peaceful English village meet weekly to solve cold cases\u2014until a real murder lands on their doorstep.",
    "palette": [
      "#18181B",
      "#EF4444",
      "#FAFAFA"
    ],
    "coverStyle": "noir",
    "featured": false,
    "deal": false
  },
  {
    "id": 18,
    "title": "And Then There Were None",
    "author": "Agatha Christie",
    "genre": "mystery",
    "subgenre": "Classic Whodunit",
    "price": 13.99,
    "originalPrice": 16.99,
    "rating": 4.9,
    "reviewsCount": 3560,
    "year": 1939,
    "pages": 272,
    "publisher": "William Morrow",
    "isbn": "978-0-1418-1666-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 44,
    "description": "Ten strangers lured to a secluded island mansion off the Devon coast are accused of past crimes and eliminated one by one.",
    "palette": [
      "#27272A",
      "#F59E0B",
      "#F4F4F5"
    ],
    "coverStyle": "noir",
    "featured": false,
    "deal": false
  },
  {
    "id": 19,
    "title": "The Girl with the Dragon Tattoo",
    "author": "Stieg Larsson",
    "genre": "mystery",
    "subgenre": "Nordic Noir",
    "price": 16.49,
    "originalPrice": 21.0,
    "rating": 4.7,
    "reviewsCount": 2410,
    "year": 2005,
    "pages": 465,
    "publisher": "Knopf",
    "isbn": "978-0-1419-1703-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 51,
    "description": "Journalist Mikael Blomkvist teams up with brilliant hacker Lisbeth Salander to uncover a forty-year-old disappearance.",
    "palette": [
      "#1E293B",
      "#F97316",
      "#F8FAFC"
    ],
    "coverStyle": "noir",
    "featured": false,
    "deal": true
  },
  {
    "id": 20,
    "title": "The Name of the Rose",
    "author": "Umberto Eco",
    "genre": "mystery",
    "subgenre": "Historical Mystery",
    "price": 17.5,
    "originalPrice": 22.0,
    "rating": 4.7,
    "reviewsCount": 1190,
    "year": 1980,
    "pages": 536,
    "publisher": "Harcourt",
    "isbn": "978-0-1420-1740-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 13,
    "description": "In 1327, Franciscan friar William of Baskerville investigates a string of bizarre deaths inside a labyrinthine Italian abbey library.",
    "palette": [
      "#18181B",
      "#EF4444",
      "#FAFAFA"
    ],
    "coverStyle": "noir",
    "featured": false,
    "deal": false
  },
  {
    "id": 21,
    "title": "The Shining",
    "author": "Stephen King",
    "genre": "horror",
    "subgenre": "Supernatural Horror",
    "price": 16.99,
    "originalPrice": 21.99,
    "rating": 4.8,
    "reviewsCount": 3420,
    "year": 1977,
    "pages": 447,
    "publisher": "Doubleday",
    "isbn": "978-0-1421-1777-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 20,
    "description": "Cut off by winter blizzards inside the haunted Overlook Hotel, caretaker Jack Torrance succumbs to dark forces while his son sees visions.",
    "palette": [
      "#09090B",
      "#B91C1C",
      "#F4F4F5"
    ],
    "coverStyle": "horror",
    "featured": true,
    "deal": true
  },
  {
    "id": 22,
    "title": "The Haunting of Hill House",
    "author": "Shirley Jackson",
    "genre": "horror",
    "subgenre": "Gothic Horror",
    "price": 14.49,
    "originalPrice": 17.99,
    "rating": 4.7,
    "reviewsCount": 1980,
    "year": 1959,
    "pages": 246,
    "publisher": "Penguin Classics",
    "isbn": "978-0-1422-1814-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 27,
    "description": "Four strangers stay inside an infamous, subtly malevolent mansion whose walls seem to twist perception and sanity.",
    "palette": [
      "#111111",
      "#DC2626",
      "#F5F5F5"
    ],
    "coverStyle": "horror",
    "featured": false,
    "deal": false
  },
  {
    "id": 23,
    "title": "Mexican Gothic",
    "author": "Silvia Moreno-Garcia",
    "genre": "horror",
    "subgenre": "Atmospheric Horror",
    "price": 15.99,
    "originalPrice": 19.99,
    "rating": 4.6,
    "reviewsCount": 1540,
    "year": 2020,
    "pages": 301,
    "publisher": "Del Rey",
    "isbn": "978-0-1423-1851-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 34,
    "description": "In 1950s Mexico, glamorous debutante Noemi Taboada travels to a decaying mountain estate to rescue her newlywed cousin from eerie secrets.",
    "palette": [
      "#1C1917",
      "#E11D48",
      "#FAFAF9"
    ],
    "coverStyle": "horror",
    "featured": false,
    "deal": false
  },
  {
    "id": 24,
    "title": "Dracula",
    "author": "Bram Stoker",
    "genre": "horror",
    "subgenre": "Classic Vampire",
    "price": 12.99,
    "originalPrice": 15.99,
    "rating": 4.8,
    "reviewsCount": 2890,
    "year": 1897,
    "pages": 418,
    "publisher": "Penguin Classics",
    "isbn": "978-0-1424-1888-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 41,
    "description": "Told through diaries and letters, a young solicitor's visit to a Transylvanian castle unleashes an ancient nocturnal terror upon London.",
    "palette": [
      "#09090B",
      "#B91C1C",
      "#F4F4F5"
    ],
    "coverStyle": "horror",
    "featured": false,
    "deal": false
  },
  {
    "id": 25,
    "title": "House of Leaves",
    "author": "Mark Z. Danielewski",
    "genre": "horror",
    "subgenre": "Experimental Horror",
    "price": 22.99,
    "originalPrice": 28.0,
    "rating": 4.7,
    "reviewsCount": 1620,
    "year": 2000,
    "pages": 709,
    "publisher": "Pantheon",
    "isbn": "978-0-1425-1925-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 48,
    "description": "A young family discovers their new home is impossibly larger on the inside than the outside, concealing an endless shifting labyrinth.",
    "palette": [
      "#111111",
      "#DC2626",
      "#F5F5F5"
    ],
    "coverStyle": "horror",
    "featured": false,
    "deal": false
  },
  {
    "id": 26,
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "genre": "romance",
    "subgenre": "Classic Romance",
    "price": 12.49,
    "originalPrice": 15.99,
    "rating": 4.9,
    "reviewsCount": 4510,
    "year": 1813,
    "pages": 432,
    "publisher": "Penguin Classics",
    "isbn": "978-0-1426-1962-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 10,
    "description": "Sparkling with wit and social irony, Elizabeth Bennet and Mr. Darcy overcome first impressions and family folly in Regency England.",
    "palette": [
      "#FDF2F8",
      "#DB2777",
      "#500724"
    ],
    "coverStyle": "romance",
    "featured": true,
    "deal": true
  },
  {
    "id": 27,
    "title": "Beach Read",
    "author": "Emily Henry",
    "genre": "romance",
    "subgenre": "Contemporary Romance",
    "price": 14.99,
    "originalPrice": 18.99,
    "rating": 4.7,
    "reviewsCount": 2310,
    "year": 2020,
    "pages": 361,
    "publisher": "Berkley",
    "isbn": "978-0-1427-1999-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 17,
    "description": "Two rival novelists with writer's block spend a summer in neighboring lakefront cottages and challenge each other to swap genres.",
    "palette": [
      "#FFF5F5",
      "#E11D48",
      "#3B0712"
    ],
    "coverStyle": "romance",
    "featured": false,
    "deal": true
  },
  {
    "id": 28,
    "title": "The Seven Husbands of Evelyn Hugo",
    "author": "Taylor Jenkins Reid",
    "genre": "romance",
    "subgenre": "Historical Drama",
    "price": 16.49,
    "originalPrice": 20.99,
    "rating": 4.9,
    "reviewsCount": 3890,
    "year": 2017,
    "pages": 389,
    "publisher": "Atria Books",
    "isbn": "978-0-1428-2036-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 24,
    "description": "Reclusive Old Hollywood icon Evelyn Hugo chooses an unknown journalist to finally reveal the glamorous, heartbreaking truth of her life.",
    "palette": [
      "#FFF1F2",
      "#BE185D",
      "#4C0519"
    ],
    "coverStyle": "romance",
    "featured": false,
    "deal": true
  },
  {
    "id": 29,
    "title": "The Song of Achilles",
    "author": "Pat Barker",
    "genre": "romance",
    "subgenre": "Mythic Drama",
    "price": 15.99,
    "originalPrice": 19.99,
    "rating": 4.7,
    "reviewsCount": 1740,
    "year": 2018,
    "pages": 352,
    "publisher": "Hamish Hamilton",
    "isbn": "978-0-1429-2073-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 31,
    "description": "A gripping, deeply human retelling of the Trojan War seen through the eyes of Briseis and the women caught inside the Greek camp.",
    "palette": [
      "#FDF2F8",
      "#DB2777",
      "#500724"
    ],
    "coverStyle": "romance",
    "featured": false,
    "deal": false
  },
  {
    "id": 30,
    "title": "One Day",
    "author": "David Nicholls",
    "genre": "romance",
    "subgenre": "Modern Drama",
    "price": 14.99,
    "originalPrice": 18.5,
    "rating": 4.6,
    "reviewsCount": 1820,
    "year": 2009,
    "pages": 437,
    "publisher": "Vintage",
    "isbn": "978-0-1430-2110-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 38,
    "description": "Checking in on Emma and Dexter on July 15th every year for twenty years, this bittersweet novel traces friendship, ambition, and timing.",
    "palette": [
      "#FFF5F5",
      "#E11D48",
      "#3B0712"
    ],
    "coverStyle": "romance",
    "featured": false,
    "deal": false
  },
  {
    "id": 31,
    "title": "One Piece, Vol. 1: Romance Dawn",
    "author": "Eiichiro Oda",
    "genre": "manga",
    "subgenre": "Shonen Adventure",
    "price": 11.99,
    "originalPrice": 14.99,
    "rating": 4.9,
    "reviewsCount": 5120,
    "year": 1997,
    "pages": 216,
    "publisher": "VIZ Media",
    "isbn": "978-0-1431-2147-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 45,
    "description": "Rubber-bodied dreamer Monkey D. Luffy sets sail across the Grand Line to assemble a loyal crew and claim the legendary One Piece.",
    "palette": [
      "#FFFFFF",
      "#E11D48",
      "#111827"
    ],
    "coverStyle": "manga",
    "featured": true,
    "deal": false
  },
  {
    "id": 32,
    "title": "Vagabond: VIZBIG Edition, Vol. 1",
    "author": "Takehiko Inoue",
    "genre": "manga",
    "subgenre": "Historical Seinen",
    "price": 24.99,
    "originalPrice": 29.99,
    "rating": 4.9,
    "reviewsCount": 2640,
    "year": 1998,
    "pages": 728,
    "publisher": "VIZ Media",
    "isbn": "978-0-1432-2184-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 52,
    "description": "Masterful ink brushwork follows young Miyamoto Musashi's philosophical journey from reckless warrior to enlightened swordsman.",
    "palette": [
      "#FEFCE8",
      "#DC2626",
      "#111827"
    ],
    "coverStyle": "manga",
    "featured": false,
    "deal": false
  },
  {
    "id": 33,
    "title": "Attack on Titan, Vol. 1",
    "author": "Hajime Isayama",
    "genre": "manga",
    "subgenre": "Dark Fantasy Manga",
    "price": 12.99,
    "originalPrice": 15.99,
    "rating": 4.8,
    "reviewsCount": 4180,
    "year": 2009,
    "pages": 193,
    "publisher": "Kodansha",
    "isbn": "978-0-1433-2221-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 14,
    "description": "After a century of fragile peace behind giant walls, humanity faces sudden extinction when a Colossal Titan breaches Shiganshina.",
    "palette": [
      "#F0F9FF",
      "#0284C7",
      "#0F172A"
    ],
    "coverStyle": "manga",
    "featured": false,
    "deal": false
  },
  {
    "id": 34,
    "title": "Death Note: Black Edition, Vol. 1",
    "author": "Tsugumi Ohba",
    "genre": "manga",
    "subgenre": "Suspense Manga",
    "price": 16.99,
    "originalPrice": 20.99,
    "rating": 4.9,
    "reviewsCount": 3490,
    "year": 2003,
    "pages": 392,
    "publisher": "VIZ Media",
    "isbn": "978-0-1434-2258-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 21,
    "description": "Brilliant student Light Yagami discovers a supernatural notebook and enters a razor-sharp cat-and-mouse duel with detective L.",
    "palette": [
      "#FFFFFF",
      "#E11D48",
      "#111827"
    ],
    "coverStyle": "manga",
    "featured": false,
    "deal": false
  },
  {
    "id": 35,
    "title": "Vinland Saga, Vol. 1",
    "author": "Makoto Yukimura",
    "genre": "manga",
    "subgenre": "Viking Seinen",
    "price": 21.99,
    "originalPrice": 26.99,
    "rating": 4.9,
    "reviewsCount": 2190,
    "year": 2005,
    "pages": 466,
    "publisher": "Kodansha",
    "isbn": "978-0-1435-2295-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 28,
    "description": "Raised on tales of a fertile western paradise, young Viking Thorfinn is swept into vengeance, war, and a search for true peace.",
    "palette": [
      "#FEFCE8",
      "#DC2626",
      "#111827"
    ],
    "coverStyle": "manga",
    "featured": false,
    "deal": false
  },
  {
    "id": 36,
    "title": "Watchmen",
    "author": "Alan Moore",
    "genre": "comics",
    "subgenre": "Graphic Novel",
    "price": 24.99,
    "originalPrice": 32.0,
    "rating": 4.9,
    "reviewsCount": 3680,
    "year": 1986,
    "pages": 416,
    "publisher": "DC Comics",
    "isbn": "978-0-1436-2332-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 35,
    "description": "In an alternate 1985 on the brink of nuclear crisis, the murder of a retired costumed hero exposes a chilling global conspiracy.",
    "palette": [
      "#FEE2E2",
      "#1D4ED8",
      "#111827"
    ],
    "coverStyle": "comic",
    "featured": true,
    "deal": true
  },
  {
    "id": 37,
    "title": "Maus: The Complete Edition",
    "author": "Art Spiegelman",
    "genre": "comics",
    "subgenre": "Historical Graphic Novel",
    "price": 26.99,
    "originalPrice": 35.0,
    "rating": 4.9,
    "reviewsCount": 2940,
    "year": 1991,
    "pages": 296,
    "publisher": "Pantheon",
    "isbn": "978-0-1437-2369-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 42,
    "description": "A Pulitzer Prize-winning graphic memoir recounting the author's father's survival of the Holocaust alongside intergenerational memory.",
    "palette": [
      "#FEF08A",
      "#DC2626",
      "#111827"
    ],
    "coverStyle": "comic",
    "featured": false,
    "deal": true
  },
  {
    "id": 38,
    "title": "Persepolis",
    "author": "Marjane Satrapi",
    "genre": "comics",
    "subgenre": "Autobiographical Comic",
    "price": 16.99,
    "originalPrice": 21.0,
    "rating": 4.8,
    "reviewsCount": 2210,
    "year": 2000,
    "pages": 153,
    "publisher": "Pantheon",
    "isbn": "978-0-1438-2406-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 49,
    "description": "Stark, expressive black-and-white illustrations capture a spirited girl's coming-of-age in Tehran during the Islamic Revolution.",
    "palette": [
      "#DBEAFE",
      "#EA580C",
      "#0F172A"
    ],
    "coverStyle": "comic",
    "featured": false,
    "deal": false
  },
  {
    "id": 39,
    "title": "Saga, Vol. 1",
    "author": "Brian K. Vaughan",
    "genre": "comics",
    "subgenre": "Sci-Fi Comic",
    "price": 14.99,
    "originalPrice": 18.99,
    "rating": 4.8,
    "reviewsCount": 2560,
    "year": 2012,
    "pages": 160,
    "publisher": "Image Comics",
    "isbn": "978-0-1439-2443-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 11,
    "description": "Two star-crossed soldiers from warring extraterrestrial factions flee across a wild galaxy to protect their newborn daughter.",
    "palette": [
      "#FEE2E2",
      "#1D4ED8",
      "#111827"
    ],
    "coverStyle": "comic",
    "featured": false,
    "deal": true
  },
  {
    "id": 40,
    "title": "Batman: Year One",
    "author": "Frank Miller",
    "genre": "comics",
    "subgenre": "Superhero Noir",
    "price": 17.99,
    "originalPrice": 22.99,
    "rating": 4.8,
    "reviewsCount": 2740,
    "year": 1987,
    "pages": 144,
    "publisher": "DC Comics",
    "isbn": "978-0-1440-2480-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 18,
    "description": "A gritty, atmospheric chronicle of Bruce Wayne's first year in Gotham City alongside newly transferred Lieutenant James Gordon.",
    "palette": [
      "#FEF08A",
      "#DC2626",
      "#111827"
    ],
    "coverStyle": "comic",
    "featured": false,
    "deal": true
  },
  {
    "id": 41,
    "title": "The Little Prince",
    "author": "Antoine de Saint-Exupery",
    "genre": "children",
    "subgenre": "Illustrated Fable",
    "price": 11.99,
    "originalPrice": 14.99,
    "rating": 4.9,
    "reviewsCount": 4890,
    "year": 1943,
    "pages": 96,
    "publisher": "Mariner Books",
    "isbn": "978-0-1441-2517-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 25,
    "description": "A stranded desert pilot meets a wise young prince from a tiny asteroid who teaches him what is truly essential in life.",
    "palette": [
      "#FEF9C3",
      "#EA580C",
      "#422006"
    ],
    "coverStyle": "playful",
    "featured": true,
    "deal": false
  },
  {
    "id": 42,
    "title": "Where the Wild Things Are",
    "author": "Maurice Sendak",
    "genre": "children",
    "subgenre": "Picture Book",
    "price": 13.99,
    "originalPrice": 17.99,
    "rating": 4.9,
    "reviewsCount": 3120,
    "year": 1963,
    "pages": 48,
    "publisher": "HarperCollins",
    "isbn": "978-0-1442-2554-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 32,
    "description": "Sent to his room in his wolf suit, imaginative Max sails across time to become king of the wild rumpus.",
    "palette": [
      "#E0F2FE",
      "#0284C7",
      "#0C4A6E"
    ],
    "coverStyle": "playful",
    "featured": false,
    "deal": true
  },
  {
    "id": 43,
    "title": "Charlotte's Web",
    "author": "E. B. White",
    "genre": "children",
    "subgenre": "Children's Classic",
    "price": 10.99,
    "originalPrice": 13.99,
    "rating": 4.9,
    "reviewsCount": 3450,
    "year": 1952,
    "pages": 192,
    "publisher": "HarperCollins",
    "isbn": "978-0-1443-2591-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 39,
    "description": "A tender tale of loyalty on Zuckerman's farm as clever barn spider Charlotte weaves words into her web to save Wilbur the pig.",
    "palette": [
      "#ECFDF5",
      "#059669",
      "#064E3B"
    ],
    "coverStyle": "playful",
    "featured": false,
    "deal": true
  },
  {
    "id": 44,
    "title": "Matilda",
    "author": "Roald Dahl",
    "genre": "children",
    "subgenre": "Kids Adventure",
    "price": 11.49,
    "originalPrice": 14.5,
    "rating": 4.9,
    "reviewsCount": 3780,
    "year": 1988,
    "pages": 240,
    "publisher": "Puffin Books",
    "isbn": "978-0-1444-2628-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 46,
    "description": "Book-loving prodigy Matilda Wormwood discovers extraordinary telekinetic powers to stand up to her dreadful headmistress.",
    "palette": [
      "#FEF9C3",
      "#EA580C",
      "#422006"
    ],
    "coverStyle": "playful",
    "featured": false,
    "deal": false
  },
  {
    "id": 45,
    "title": "The Boy, the Mole, the Fox and the Horse",
    "author": "Charlie Mackesy",
    "genre": "children",
    "subgenre": "Illustrated Wisdom",
    "price": 18.99,
    "originalPrice": 24.0,
    "rating": 4.9,
    "reviewsCount": 4210,
    "year": 2019,
    "pages": 128,
    "publisher": "HarperOne",
    "isbn": "978-0-1445-2665-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 8,
    "description": "Hand-inked watercolor drawings follow four unlikely friends sharing gentle conversations about kindness, courage, and cake.",
    "palette": [
      "#E0F2FE",
      "#0284C7",
      "#0C4A6E"
    ],
    "coverStyle": "playful",
    "featured": false,
    "deal": false
  },
  {
    "id": 46,
    "title": "The Hunger Games",
    "author": "Suzanne Collins",
    "genre": "ya",
    "subgenre": "YA Dystopia",
    "price": 14.99,
    "originalPrice": 18.99,
    "rating": 4.8,
    "reviewsCount": 5240,
    "year": 2008,
    "pages": 374,
    "publisher": "Scholastic",
    "isbn": "978-0-1446-2702-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 15,
    "description": "In the ruins of Panem, sixteen-year-old Katniss Everdeen volunteers for a televised survival arena to save her younger sister.",
    "palette": [
      "#F5F3FF",
      "#7C3AED",
      "#2E1065"
    ],
    "coverStyle": "modern",
    "featured": true,
    "deal": true
  },
  {
    "id": 47,
    "title": "Six of Crows",
    "author": "Leigh Bardugo",
    "genre": "ya",
    "subgenre": "YA Fantasy Heist",
    "price": 15.99,
    "originalPrice": 19.99,
    "rating": 4.8,
    "reviewsCount": 3190,
    "year": 2015,
    "pages": 465,
    "publisher": "Henry Holt",
    "isbn": "978-0-1447-2739-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 22,
    "description": "Criminal prodigy Kaz Brekker assembles six dangerous outcasts in Ketterdam to pull off an impossible ice-fortress heist.",
    "palette": [
      "#ECFEFF",
      "#0891B2",
      "#164E63"
    ],
    "coverStyle": "modern",
    "featured": false,
    "deal": false
  },
  {
    "id": 48,
    "title": "The Fault in Our Stars",
    "author": "John Green",
    "genre": "ya",
    "subgenre": "YA Contemporary",
    "price": 13.99,
    "originalPrice": 17.5,
    "rating": 4.7,
    "reviewsCount": 4120,
    "year": 2012,
    "pages": 313,
    "publisher": "Dutton Books",
    "isbn": "978-0-1448-2776-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 29,
    "description": "Sharp-witted teens Hazel and Augustus fall in love and travel to Amsterdam to meet the reclusive author of their favorite novel.",
    "palette": [
      "#FFF7ED",
      "#EA580C",
      "#431407"
    ],
    "coverStyle": "modern",
    "featured": false,
    "deal": false
  },
  {
    "id": 49,
    "title": "Percy Jackson: The Lightning Thief",
    "author": "Rick Riordan",
    "genre": "ya",
    "subgenre": "YA Mythology",
    "price": 12.99,
    "originalPrice": 16.5,
    "rating": 4.9,
    "reviewsCount": 4680,
    "year": 2005,
    "pages": 377,
    "publisher": "Disney-Hyperion",
    "isbn": "978-0-1449-2813-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 36,
    "description": "Twelve-year-old Percy discovers he is a son of Poseidon and embarks on a cross-country quest to recover Zeus's stolen master bolt.",
    "palette": [
      "#F5F3FF",
      "#7C3AED",
      "#2E1065"
    ],
    "coverStyle": "modern",
    "featured": false,
    "deal": true
  },
  {
    "id": 50,
    "title": "The Book Thief",
    "author": "Markus Zusak",
    "genre": "ya",
    "subgenre": "YA Historical",
    "price": 15.49,
    "originalPrice": 19.5,
    "rating": 4.9,
    "reviewsCount": 3940,
    "year": 2005,
    "pages": 584,
    "publisher": "Knopf",
    "isbn": "978-0-1450-2850-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 43,
    "description": "Narrated by Death in 1939 Germany, young Liesel Meminger finds solace and resistance by rescuing books and sharing stories.",
    "palette": [
      "#ECFEFF",
      "#0891B2",
      "#164E63"
    ],
    "coverStyle": "modern",
    "featured": false,
    "deal": false
  },
  {
    "id": 51,
    "title": "Automate the Boring Stuff with Python",
    "author": "Al Sweigart",
    "genre": "coding",
    "subgenre": "Python Automation",
    "price": 34.99,
    "originalPrice": 44.99,
    "rating": 4.9,
    "reviewsCount": 2890,
    "year": 2019,
    "pages": 592,
    "publisher": "No Starch Press",
    "isbn": "978-0-1451-2887-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 50,
    "description": "A hands-on, beginner-friendly guide to automating spreadsheets, PDFs, emails, and web scraping with practical Python scripts.",
    "palette": [
      "#111827",
      "#A78BFA",
      "#F9FAFB"
    ],
    "coverStyle": "tech",
    "featured": true,
    "deal": true
  },
  {
    "id": 52,
    "title": "Designing Data-Intensive Applications",
    "author": "Martin Kleppmann",
    "genre": "coding",
    "subgenre": "Distributed Systems",
    "price": 44.99,
    "originalPrice": 54.99,
    "rating": 4.9,
    "reviewsCount": 2140,
    "year": 2017,
    "pages": 616,
    "publisher": "O'Reilly Media",
    "isbn": "978-0-1452-2924-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 12,
    "description": "The definitive engineering blueprint for scalable databases, replication, stream processing, and reliable software architectures.",
    "palette": [
      "#0F172A",
      "#22C55E",
      "#F8FAFC"
    ],
    "coverStyle": "tech",
    "featured": false,
    "deal": false
  },
  {
    "id": 53,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "genre": "coding",
    "subgenre": "Software Craft",
    "price": 36.99,
    "originalPrice": 44.99,
    "rating": 4.7,
    "reviewsCount": 2450,
    "year": 2008,
    "pages": 464,
    "publisher": "Prentice Hall",
    "isbn": "978-0-1453-2961-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 19,
    "description": "Practical principles, naming habits, and refactoring patterns for writing readable, maintainable production code.",
    "palette": [
      "#1E293B",
      "#38BDF8",
      "#F1F5F9"
    ],
    "coverStyle": "tech",
    "featured": false,
    "deal": false
  },
  {
    "id": 54,
    "title": "Eloquent JavaScript",
    "author": "Marijn Haverbeke",
    "genre": "coding",
    "subgenre": "Web Development",
    "price": 32.99,
    "originalPrice": 39.99,
    "rating": 4.8,
    "reviewsCount": 1780,
    "year": 2024,
    "pages": 472,
    "publisher": "No Starch Press",
    "isbn": "978-0-1454-2998-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "New Release",
    "stock": 26,
    "description": "A modern deep dive into JavaScript, browser DOM programming, async patterns, and Node.js with interactive project builds.",
    "palette": [
      "#111827",
      "#A78BFA",
      "#F9FAFB"
    ],
    "coverStyle": "tech",
    "featured": false,
    "deal": false
  },
  {
    "id": 55,
    "title": "The Pragmatic Programmer",
    "author": "David Thomas",
    "genre": "coding",
    "subgenre": "Career & Architecture",
    "price": 39.99,
    "originalPrice": 49.99,
    "rating": 4.9,
    "reviewsCount": 2310,
    "year": 2019,
    "pages": 352,
    "publisher": "Addison-Wesley",
    "isbn": "978-0-1455-3035-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 33,
    "description": "Timeless advice on orthogonality, tracer bullets, debugging mindset, and lifelong mastery for working software engineers.",
    "palette": [
      "#0F172A",
      "#22C55E",
      "#F8FAFC"
    ],
    "coverStyle": "tech",
    "featured": false,
    "deal": false
  },
  {
    "id": 56,
    "title": "The Art of Electronics",
    "author": "Paul Horowitz",
    "genre": "engineering",
    "subgenre": "Electrical Engineering",
    "price": 49.99,
    "originalPrice": 59.99,
    "rating": 4.9,
    "reviewsCount": 1680,
    "year": 2015,
    "pages": 1220,
    "publisher": "Cambridge Univ. Press",
    "isbn": "978-0-1456-3072-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 40,
    "description": "The gold-standard reference for analog and digital circuit design, power electronics, sensors, and practical lab intuition.",
    "palette": [
      "#134E4A",
      "#5EEAD4",
      "#F0FDFA"
    ],
    "coverStyle": "blueprint",
    "featured": true,
    "deal": false
  },
  {
    "id": 57,
    "title": "Refrigeration and Air Conditioning",
    "author": "W. F. Stoecker",
    "genre": "engineering",
    "subgenre": "HVAC & Thermal",
    "price": 45.99,
    "originalPrice": 54.99,
    "rating": 4.8,
    "reviewsCount": 940,
    "year": 2018,
    "pages": 464,
    "publisher": "McGraw-Hill",
    "isbn": "978-0-1457-3109-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 47,
    "description": "Comprehensive engineering fundamentals of psychrometrics, vapor-compression cycles, heat exchangers, and cooling load design.",
    "palette": [
      "#1E3A8A",
      "#93C5FD",
      "#EFF6FF"
    ],
    "coverStyle": "blueprint",
    "featured": false,
    "deal": false
  },
  {
    "id": 58,
    "title": "Make: Electronics",
    "author": "Charles Platt",
    "genre": "engineering",
    "subgenre": "Hands-On Circuits",
    "price": 29.99,
    "originalPrice": 36.99,
    "rating": 4.8,
    "reviewsCount": 1890,
    "year": 2021,
    "pages": 352,
    "publisher": "Make Community",
    "isbn": "978-0-1458-3146-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 9,
    "description": "Learn electrical engineering by discovery\u2014building breadboard circuits, timers, relays, and logic gates step by step.",
    "palette": [
      "#0C4A6E",
      "#7DD3FC",
      "#F0F9FF"
    ],
    "coverStyle": "blueprint",
    "featured": false,
    "deal": false
  },
  {
    "id": 59,
    "title": "Introduction to Robotics",
    "author": "John J. Craig",
    "genre": "engineering",
    "subgenre": "Robotics & Control",
    "price": 47.99,
    "originalPrice": 55.0,
    "rating": 4.7,
    "reviewsCount": 870,
    "year": 2017,
    "pages": 448,
    "publisher": "Pearson",
    "isbn": "978-0-1459-3183-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 16,
    "description": "Clear foundations of robotic kinematics, dynamics, trajectory planning, and control loops for mechanical and electrical engineers.",
    "palette": [
      "#134E4A",
      "#5EEAD4",
      "#F0FDFA"
    ],
    "coverStyle": "blueprint",
    "featured": false,
    "deal": false
  },
  {
    "id": 60,
    "title": "Structures: Or Why Things Don't Fall Down",
    "author": "J. E. Gordon",
    "genre": "engineering",
    "subgenre": "Structural Mechanics",
    "price": 17.99,
    "originalPrice": 22.99,
    "rating": 4.8,
    "reviewsCount": 1340,
    "year": 1978,
    "pages": 424,
    "publisher": "Da Capo Press",
    "isbn": "978-0-1460-3220-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 23,
    "description": "A witty, remarkably readable explanation of tension, compression, bridges, aircraft wings, and why materials hold together.",
    "palette": [
      "#1E3A8A",
      "#93C5FD",
      "#EFF6FF"
    ],
    "coverStyle": "blueprint",
    "featured": false,
    "deal": true
  },
  {
    "id": 61,
    "title": "Salt, Fat, Acid, Heat",
    "author": "Samin Nosrat",
    "genre": "cooking",
    "subgenre": "Culinary Fundamentals",
    "price": 28.99,
    "originalPrice": 37.5,
    "rating": 4.9,
    "reviewsCount": 3620,
    "year": 2017,
    "pages": 480,
    "publisher": "Simon & Schuster",
    "isbn": "978-0-1461-3257-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 30,
    "description": "Master the four universal elements of great cooking with charming hand-drawn charts and foolproof flavor instincts.",
    "palette": [
      "#FFFBEB",
      "#D97706",
      "#451A03"
    ],
    "coverStyle": "culinary",
    "featured": true,
    "deal": true
  },
  {
    "id": 62,
    "title": "The Food Lab",
    "author": "J. Kenji Lopez-Alt",
    "genre": "cooking",
    "subgenre": "Kitchen Science",
    "price": 38.99,
    "originalPrice": 49.95,
    "rating": 4.9,
    "reviewsCount": 2940,
    "year": 2015,
    "pages": 960,
    "publisher": "W. W. Norton",
    "isbn": "978-0-1462-3294-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 37,
    "description": "Hundreds of tested recipes backed by food science explaining the exact physics behind crispy roasts, sauces, and eggs.",
    "palette": [
      "#FEF2F2",
      "#B91C1C",
      "#450A0A"
    ],
    "coverStyle": "culinary",
    "featured": false,
    "deal": true
  },
  {
    "id": 63,
    "title": "Dishoom: From Bombay with Love",
    "author": "Shamil Thakrar",
    "genre": "cooking",
    "subgenre": "South Asian Cuisine",
    "price": 27.99,
    "originalPrice": 35.0,
    "rating": 4.9,
    "reviewsCount": 1780,
    "year": 2019,
    "pages": 400,
    "publisher": "Bloomsbury",
    "isbn": "978-0-1463-3331-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 44,
    "description": "Over a hundred beloved Irani cafe recipes\u2014from house black daal to spiced chai\u2014paired with vibrant Bombay street stories.",
    "palette": [
      "#F0FDF4",
      "#15803D",
      "#14532D"
    ],
    "coverStyle": "culinary",
    "featured": false,
    "deal": false
  },
  {
    "id": 64,
    "title": "Flour Water Salt Yeast",
    "author": "Ken Forkish",
    "genre": "cooking",
    "subgenre": "Artisan Baking",
    "price": 26.99,
    "originalPrice": 35.0,
    "rating": 4.8,
    "reviewsCount": 2210,
    "year": 2012,
    "pages": 272,
    "publisher": "Ten Speed Press",
    "isbn": "978-0-1464-3368-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 51,
    "description": "Step-by-step artisan techniques for crackling sourdough loaves, overnight country bread, and crisp homemade pizza dough.",
    "palette": [
      "#FFFBEB",
      "#D97706",
      "#451A03"
    ],
    "coverStyle": "culinary",
    "featured": false,
    "deal": true
  },
  {
    "id": 65,
    "title": "Plenty: Vibrant Vegetable Recipes",
    "author": "Yotam Ottolenghi",
    "genre": "cooking",
    "subgenre": "Modern Vegetarian",
    "price": 29.99,
    "originalPrice": 36.0,
    "rating": 4.8,
    "reviewsCount": 2040,
    "year": 2010,
    "pages": 288,
    "publisher": "Chronicle Books",
    "isbn": "978-0-1465-3405-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 13,
    "description": "Bold Middle Eastern and Mediterranean spices transform everyday vegetables into showstopping, colorful feasts.",
    "palette": [
      "#FEF2F2",
      "#B91C1C",
      "#450A0A"
    ],
    "coverStyle": "culinary",
    "featured": false,
    "deal": false
  },
  {
    "id": 66,
    "title": "Starting Strength: Basic Barbell Training",
    "author": "Mark Rippetoe",
    "genre": "fitness",
    "subgenre": "Strength Training",
    "price": 31.99,
    "originalPrice": 39.95,
    "rating": 4.8,
    "reviewsCount": 2410,
    "year": 2011,
    "pages": 364,
    "publisher": "Aasgaard",
    "isbn": "978-0-1466-3442-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 20,
    "description": "Biomechanically grounded coaching for squats, deadlifts, presses, and progressive overload for lifelong muscular strength.",
    "palette": [
      "#18181B",
      "#22C55E",
      "#FAFAFA"
    ],
    "coverStyle": "athletic",
    "featured": true,
    "deal": false
  },
  {
    "id": 67,
    "title": "Born to Run",
    "author": "Christopher McDougall",
    "genre": "fitness",
    "subgenre": "Endurance & Running",
    "price": 15.99,
    "originalPrice": 19.99,
    "rating": 4.8,
    "reviewsCount": 2890,
    "year": 2009,
    "pages": 304,
    "publisher": "Knopf",
    "isbn": "978-0-1467-3479-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 27,
    "description": "An exhilarating journey into Mexico's Copper Canyons to uncover the secrets of the Tarahumara ultra-runners.",
    "palette": [
      "#F0FDF4",
      "#16A34A",
      "#14532D"
    ],
    "coverStyle": "athletic",
    "featured": false,
    "deal": false
  },
  {
    "id": 68,
    "title": "Why We Sleep",
    "author": "Matthew Walker",
    "genre": "fitness",
    "subgenre": "Sleep & Recovery",
    "price": 17.99,
    "originalPrice": 22.99,
    "rating": 4.7,
    "reviewsCount": 3420,
    "year": 2017,
    "pages": 368,
    "publisher": "Scribner",
    "isbn": "978-0-1468-3516-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 34,
    "description": "Neuroscientist Matthew Walker reveals how deep sleep supercharges memory, muscle recovery, immunity, and longevity.",
    "palette": [
      "#ECFEFF",
      "#0E7490",
      "#164E63"
    ],
    "coverStyle": "athletic",
    "featured": false,
    "deal": true
  },
  {
    "id": 69,
    "title": "Outlive: The Science and Art of Longevity",
    "author": "Peter Attia",
    "genre": "fitness",
    "subgenre": "Preventive Health",
    "price": 24.99,
    "originalPrice": 32.0,
    "rating": 4.8,
    "reviewsCount": 2760,
    "year": 2023,
    "pages": 496,
    "publisher": "Harmony",
    "isbn": "978-0-1469-3553-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "New Release",
    "stock": 41,
    "description": "A practical medical playbook focusing on VO2 max, strength stability, metabolic health, and extending healthspan.",
    "palette": [
      "#18181B",
      "#22C55E",
      "#FAFAFA"
    ],
    "coverStyle": "athletic",
    "featured": false,
    "deal": true
  },
  {
    "id": 70,
    "title": "Becoming a Supple Leopard",
    "author": "Kelly Starrett",
    "genre": "fitness",
    "subgenre": "Mobility & Rehab",
    "price": 39.99,
    "originalPrice": 49.95,
    "rating": 4.8,
    "reviewsCount": 1890,
    "year": 2015,
    "pages": 480,
    "publisher": "Victory Belt",
    "isbn": "978-0-1470-3590-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 48,
    "description": "An illustrated manual of joint mechanics, posture fixes, and daily mobility drills to prevent injury and move pain-free.",
    "palette": [
      "#F0FDF4",
      "#16A34A",
      "#14532D"
    ],
    "coverStyle": "athletic",
    "featured": false,
    "deal": false
  },
  {
    "id": 71,
    "title": "The Psychology of Money",
    "author": "Morgan Housel",
    "genre": "business",
    "subgenre": "Personal Finance",
    "price": 16.99,
    "originalPrice": 21.99,
    "rating": 4.9,
    "reviewsCount": 4120,
    "year": 2020,
    "pages": 256,
    "publisher": "Harriman House",
    "isbn": "978-0-1471-3627-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 10,
    "description": "Nineteen timeless essays show why doing well with money depends far more on patience and temperament than on spreadsheets.",
    "palette": [
      "#FFFFFF",
      "#0F766E",
      "#111827"
    ],
    "coverStyle": "minimal",
    "featured": true,
    "deal": true
  },
  {
    "id": 72,
    "title": "The Intelligent Investor",
    "author": "Benjamin Graham",
    "genre": "business",
    "subgenre": "Value Investing",
    "price": 21.99,
    "originalPrice": 28.0,
    "rating": 4.8,
    "reviewsCount": 2870,
    "year": 1949,
    "pages": 640,
    "publisher": "Harper Business",
    "isbn": "978-0-1472-3664-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 17,
    "description": "The foundational bible of value investing, teaching margin of safety, discipline, and rational analysis in volatile markets.",
    "palette": [
      "#F1F5F9",
      "#334155",
      "#0F172A"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": true
  },
  {
    "id": 73,
    "title": "Shoe Dog",
    "author": "Phil Knight",
    "genre": "business",
    "subgenre": "Founder Memoir",
    "price": 16.99,
    "originalPrice": 21.99,
    "rating": 4.9,
    "reviewsCount": 2650,
    "year": 2016,
    "pages": 400,
    "publisher": "Scribner",
    "isbn": "978-0-1473-3701-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 24,
    "description": "Nike's co-founder candidly recounts the exhilarating early years of turning a fifty-dollar loan into a global athletic icon.",
    "palette": [
      "#F8FAFC",
      "#1D4ED8",
      "#0F172A"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": true
  },
  {
    "id": 74,
    "title": "Zero to One",
    "author": "Peter Thiel",
    "genre": "business",
    "subgenre": "Startups",
    "price": 17.5,
    "originalPrice": 22.0,
    "rating": 4.6,
    "reviewsCount": 2390,
    "year": 2014,
    "pages": 224,
    "publisher": "Crown Business",
    "isbn": "978-0-1474-3738-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 31,
    "description": "Contrarian notes on building genuinely novel companies that create new markets rather than competing in crowded ones.",
    "palette": [
      "#FFFFFF",
      "#0F766E",
      "#111827"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": false
  },
  {
    "id": 75,
    "title": "The Lean Startup",
    "author": "Eric Ries",
    "genre": "business",
    "subgenre": "Entrepreneurship",
    "price": 17.99,
    "originalPrice": 22.99,
    "rating": 4.6,
    "reviewsCount": 1980,
    "year": 2011,
    "pages": 336,
    "publisher": "Currency",
    "isbn": "978-0-1475-3775-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 38,
    "description": "A scientific blueprint for testing assumptions rapidly through minimum viable products and validated learning loops.",
    "palette": [
      "#F1F5F9",
      "#334155",
      "#0F172A"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": true
  },
  {
    "id": 76,
    "title": "Atomic Habits",
    "author": "James Clear",
    "genre": "selfhelp",
    "subgenre": "Habit Systems",
    "price": 16.99,
    "originalPrice": 22.99,
    "rating": 4.9,
    "reviewsCount": 5420,
    "year": 2018,
    "pages": 320,
    "publisher": "Avery",
    "isbn": "978-0-1476-3812-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 45,
    "description": "An actionable system showing how tiny 1% daily improvements compound into remarkable personal and professional transformation.",
    "palette": [
      "#EFF6FF",
      "#2563EB",
      "#1E3A8A"
    ],
    "coverStyle": "minimal",
    "featured": true,
    "deal": true
  },
  {
    "id": 77,
    "title": "Deep Work",
    "author": "Cal Newport",
    "genre": "selfhelp",
    "subgenre": "Focus & Craft",
    "price": 16.49,
    "originalPrice": 20.99,
    "rating": 4.8,
    "reviewsCount": 2640,
    "year": 2016,
    "pages": 304,
    "publisher": "Grand Central",
    "isbn": "978-0-1477-3849-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 52,
    "description": "Rules and rituals for cultivating distraction-free concentration in a hyper-connected world that rewards shallow busyness.",
    "palette": [
      "#FFF7ED",
      "#EA580C",
      "#431407"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": true
  },
  {
    "id": 78,
    "title": "Thinking, Fast and Slow",
    "author": "Daniel Kahneman",
    "genre": "selfhelp",
    "subgenre": "Behavioral Psychology",
    "price": 18.99,
    "originalPrice": 24.5,
    "rating": 4.7,
    "reviewsCount": 3180,
    "year": 2011,
    "pages": 499,
    "publisher": "Farrar, Straus",
    "isbn": "978-0-1478-3886-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 14,
    "description": "Nobel laureate Daniel Kahneman maps the two systems that govern human judgment\u2014fast intuition and deliberate reason.",
    "palette": [
      "#F0FDFA",
      "#0D9488",
      "#134E4A"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": true
  },
  {
    "id": 79,
    "title": "Man's Search for Meaning",
    "author": "Viktor E. Frankl",
    "genre": "selfhelp",
    "subgenre": "Resilience & Purpose",
    "price": 13.99,
    "originalPrice": 16.99,
    "rating": 4.9,
    "reviewsCount": 4210,
    "year": 1946,
    "pages": 184,
    "publisher": "Beacon Press",
    "isbn": "978-0-1479-3923-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 21,
    "description": "Psychiatrist Viktor Frankl's unforgettable memoir and framework on discovering purpose even amid profound adversity.",
    "palette": [
      "#EFF6FF",
      "#2563EB",
      "#1E3A8A"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": false
  },
  {
    "id": 80,
    "title": "Four Thousand Weeks",
    "author": "Oliver Burkeman",
    "genre": "selfhelp",
    "subgenre": "Time Philosophy",
    "price": 16.49,
    "originalPrice": 20.5,
    "rating": 4.8,
    "reviewsCount": 1680,
    "year": 2021,
    "pages": 288,
    "publisher": "Farrar, Straus",
    "isbn": "978-0-1480-3960-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 28,
    "description": "A liberating, witty manifesto on embracing human finitude instead of chasing impossible inbox-zero productivity.",
    "palette": [
      "#FFF7ED",
      "#EA580C",
      "#431407"
    ],
    "coverStyle": "minimal",
    "featured": false,
    "deal": false
  },
  {
    "id": 81,
    "title": "Sapiens: A Brief History of Humankind",
    "author": "Yuval Noah Harari",
    "genre": "history",
    "subgenre": "World History",
    "price": 19.99,
    "originalPrice": 26.0,
    "rating": 4.8,
    "reviewsCount": 3890,
    "year": 2014,
    "pages": 464,
    "publisher": "Harper",
    "isbn": "978-0-1481-3997-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 35,
    "description": "A sweeping exploration of how Homo sapiens moved from foraging bands to global empires through shared myths, money, and science.",
    "palette": [
      "#FAF5FF",
      "#6B21A8",
      "#2E1065"
    ],
    "coverStyle": "classic",
    "featured": true,
    "deal": true
  },
  {
    "id": 82,
    "title": "The Silk Roads",
    "author": "Peter Frankopan",
    "genre": "history",
    "subgenre": "Global Trade",
    "price": 18.99,
    "originalPrice": 24.5,
    "rating": 4.7,
    "reviewsCount": 1420,
    "year": 2015,
    "pages": 672,
    "publisher": "Bloomsbury",
    "isbn": "978-0-1482-4034-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 42,
    "description": "Re-centering world history around the trade arteries linking East and West, tracing empires, faith, and cultural exchange.",
    "palette": [
      "#FEFCE8",
      "#92400E",
      "#451A03"
    ],
    "coverStyle": "classic",
    "featured": false,
    "deal": true
  },
  {
    "id": 83,
    "title": "SPQR: A History of Ancient Rome",
    "author": "Mary Beard",
    "genre": "history",
    "subgenre": "Ancient History",
    "price": 18.5,
    "originalPrice": 23.99,
    "rating": 4.7,
    "reviewsCount": 1380,
    "year": 2015,
    "pages": 608,
    "publisher": "Liveright",
    "isbn": "978-0-1483-4071-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 49,
    "description": "Historian Mary Beard dismantles myths to reveal how an iron-age village grew into a Mediterranean superpower.",
    "palette": [
      "#F5F5F4",
      "#78350F",
      "#1C1917"
    ],
    "coverStyle": "classic",
    "featured": false,
    "deal": true
  },
  {
    "id": 84,
    "title": "The Warmth of Other Suns",
    "author": "Isabel Wilkerson",
    "genre": "history",
    "subgenre": "Social History",
    "price": 18.99,
    "originalPrice": 24.0,
    "rating": 4.9,
    "reviewsCount": 1690,
    "year": 2010,
    "pages": 622,
    "publisher": "Vintage",
    "isbn": "978-0-1484-4108-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 11,
    "description": "Through three intimate life stories, this landmark chronicle illuminates the six-decade Great Migration.",
    "palette": [
      "#FAF5FF",
      "#6B21A8",
      "#2E1065"
    ],
    "coverStyle": "classic",
    "featured": false,
    "deal": false
  },
  {
    "id": 85,
    "title": "The Guns of August",
    "author": "Barbara W. Tuchman",
    "genre": "history",
    "subgenre": "Military History",
    "price": 16.99,
    "originalPrice": 21.5,
    "rating": 4.7,
    "reviewsCount": 1140,
    "year": 1962,
    "pages": 511,
    "publisher": "Presidio Press",
    "isbn": "978-0-1485-4145-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 18,
    "description": "A gripping, hour-by-hour chronicle of the diplomatic miscalculations and opening battles of August 1914.",
    "palette": [
      "#FEFCE8",
      "#92400E",
      "#451A03"
    ],
    "coverStyle": "classic",
    "featured": false,
    "deal": false
  },
  {
    "id": 86,
    "title": "Educated",
    "author": "Tara Westover",
    "genre": "biography",
    "subgenre": "Memoir",
    "price": 16.99,
    "originalPrice": 21.99,
    "rating": 4.8,
    "reviewsCount": 3120,
    "year": 2018,
    "pages": 352,
    "publisher": "Random House",
    "isbn": "978-0-1486-4182-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 25,
    "description": "Raised off the grid in rural Idaho without formal schooling, a young woman teaches herself enough to earn a Cambridge doctorate.",
    "palette": [
      "#FFFBEB",
      "#B45309",
      "#1C1917"
    ],
    "coverStyle": "editorial",
    "featured": true,
    "deal": true
  },
  {
    "id": 87,
    "title": "Steve Jobs",
    "author": "Walter Isaacson",
    "genre": "biography",
    "subgenre": "Tech Biography",
    "price": 19.49,
    "originalPrice": 25.0,
    "rating": 4.7,
    "reviewsCount": 2240,
    "year": 2011,
    "pages": 656,
    "publisher": "Simon & Schuster",
    "isbn": "978-0-1487-4219-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 32,
    "description": "Based on over forty interviews, this candid portrait traces the perfectionist vision and intensity behind Apple's rise.",
    "palette": [
      "#F4F4F5",
      "#18181B",
      "#09090B"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": true
  },
  {
    "id": 88,
    "title": "Born a Crime",
    "author": "Trevor Noah",
    "genre": "biography",
    "subgenre": "Comedic Memoir",
    "price": 15.99,
    "originalPrice": 19.99,
    "rating": 4.9,
    "reviewsCount": 2780,
    "year": 2016,
    "pages": 304,
    "publisher": "Spiegel & Grau",
    "isbn": "978-0-1488-4256-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 39,
    "description": "Witty, tender, and sharply observed stories of growing up mixed-race in apartheid and post-apartheid South Africa.",
    "palette": [
      "#F8FAFC",
      "#475569",
      "#0F172A"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": false
  },
  {
    "id": 89,
    "title": "Alexander Hamilton",
    "author": "Ron Chernow",
    "genre": "biography",
    "subgenre": "Historical Biography",
    "price": 20.99,
    "originalPrice": 27.0,
    "rating": 4.8,
    "reviewsCount": 1980,
    "year": 2004,
    "pages": 818,
    "publisher": "Penguin Books",
    "isbn": "978-0-1489-4293-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 46,
    "description": "A richly textured biography of the orphaned Caribbean immigrant who architected the American financial system.",
    "palette": [
      "#FFFBEB",
      "#B45309",
      "#1C1917"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": true
  },
  {
    "id": 90,
    "title": "Wings of Fire",
    "author": "A. P. J. Abdul Kalam",
    "genre": "biography",
    "subgenre": "Autobiography",
    "price": 13.99,
    "originalPrice": 17.99,
    "rating": 4.9,
    "reviewsCount": 3650,
    "year": 1999,
    "pages": 196,
    "publisher": "Universities Press",
    "isbn": "978-0-1490-4330-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 8,
    "description": "The inspiring journey of India's Missile Man from a humble boat-owner's family in Rameswaram to aerospace pioneer and President.",
    "palette": [
      "#F4F4F5",
      "#18181B",
      "#09090B"
    ],
    "coverStyle": "editorial",
    "featured": false,
    "deal": true
  },
  {
    "id": 91,
    "title": "Atlas Obscura: Explorer's Guide",
    "author": "Joshua Foer",
    "genre": "travel",
    "subgenre": "World Atlas",
    "price": 26.99,
    "originalPrice": 35.0,
    "rating": 4.8,
    "reviewsCount": 2120,
    "year": 2016,
    "pages": 480,
    "publisher": "Workman",
    "isbn": "978-0-1491-4367-1",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 15,
    "description": "A wondrous compendium of over seven hundred hidden, curious, and breathtaking destinations across every continent.",
    "palette": [
      "#ECFEFF",
      "#0891B2",
      "#083344"
    ],
    "coverStyle": "travel",
    "featured": true,
    "deal": true
  },
  {
    "id": 92,
    "title": "Into Thin Air",
    "author": "Jon Krakauer",
    "genre": "travel",
    "subgenre": "Mountaineering",
    "price": 15.99,
    "originalPrice": 19.99,
    "rating": 4.8,
    "reviewsCount": 2640,
    "year": 1997,
    "pages": 332,
    "publisher": "Anchor Books",
    "isbn": "978-0-1492-4404-2",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 22,
    "description": "A gripping first-hand account of the tragic 1996 Mount Everest expedition and human endurance in the death zone.",
    "palette": [
      "#F0FDF4",
      "#047857",
      "#064E3B"
    ],
    "coverStyle": "travel",
    "featured": false,
    "deal": false
  },
  {
    "id": 93,
    "title": "The Art of Travel",
    "author": "Alain de Botton",
    "genre": "travel",
    "subgenre": "Travel Essays",
    "price": 15.49,
    "originalPrice": 19.5,
    "rating": 4.6,
    "reviewsCount": 1290,
    "year": 2002,
    "pages": 272,
    "publisher": "Vintage",
    "isbn": "978-0-1493-4441-3",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 29,
    "description": "Blending philosophy, painting, and personal journeys, this thoughtful companion explores why we travel and how to truly notice places.",
    "palette": [
      "#FFF7ED",
      "#C2410C",
      "#431407"
    ],
    "coverStyle": "travel",
    "featured": false,
    "deal": false
  },
  {
    "id": 94,
    "title": "Understanding Exposure",
    "author": "Bryan Peterson",
    "genre": "travel",
    "subgenre": "Photography Guide",
    "price": 24.99,
    "originalPrice": 30.0,
    "rating": 4.8,
    "reviewsCount": 1940,
    "year": 2016,
    "pages": 176,
    "publisher": "Amphoto Books",
    "isbn": "978-0-1494-4478-4",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 36,
    "description": "Crystal-clear visual lessons on aperture, shutter speed, and ISO for capturing crisp, dramatic photographs in any light.",
    "palette": [
      "#ECFEFF",
      "#0891B2",
      "#083344"
    ],
    "coverStyle": "travel",
    "featured": false,
    "deal": false
  },
  {
    "id": 95,
    "title": "In Patagonia",
    "author": "Bruce Chatwin",
    "genre": "travel",
    "subgenre": "Travel Literature",
    "price": 14.99,
    "originalPrice": 18.5,
    "rating": 4.6,
    "reviewsCount": 1120,
    "year": 1977,
    "pages": 208,
    "publisher": "Penguin Classics",
    "isbn": "978-0-1495-4515-5",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": null,
    "stock": 43,
    "description": "A lyrical, eccentric expedition across the windswept plains of southern Argentina and Chile filled with unforgettable characters.",
    "palette": [
      "#F0FDF4",
      "#047857",
      "#064E3B"
    ],
    "coverStyle": "travel",
    "featured": false,
    "deal": false
  },
  {
    "id": 96,
    "title": "The Design of Everyday Things",
    "author": "Don Norman",
    "genre": "poetry",
    "subgenre": "Product Design",
    "price": 19.99,
    "originalPrice": 25.0,
    "rating": 4.8,
    "reviewsCount": 2140,
    "year": 1988,
    "pages": 368,
    "publisher": "Basic Books",
    "isbn": "978-0-1496-4552-6",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Bestseller",
    "stock": 50,
    "description": "A foundational masterclass on human-centered design, affordances, and why intuitive objects delight while bad doors frustrate.",
    "palette": [
      "#F8FAFC",
      "#4F46E5",
      "#1E1B4B"
    ],
    "coverStyle": "art",
    "featured": true,
    "deal": false
  },
  {
    "id": 97,
    "title": "The Story of Art",
    "author": "E. H. Gombrich",
    "genre": "poetry",
    "subgenre": "Art History",
    "price": 29.99,
    "originalPrice": 38.0,
    "rating": 4.9,
    "reviewsCount": 1680,
    "year": 1950,
    "pages": 688,
    "publisher": "Phaidon",
    "isbn": "978-0-1497-4589-7",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Limited Edition",
    "stock": 12,
    "description": "An accessible, richly illustrated chronicle spanning cave paintings to modernism, celebrated by generations of art lovers.",
    "palette": [
      "#FAF5FF",
      "#9333EA",
      "#3B0764"
    ],
    "coverStyle": "art",
    "featured": false,
    "deal": true
  },
  {
    "id": 98,
    "title": "The Creative Act: A Way of Being",
    "author": "Rick Rubin",
    "genre": "poetry",
    "subgenre": "Music & Creativity",
    "price": 21.99,
    "originalPrice": 28.0,
    "rating": 4.8,
    "reviewsCount": 2340,
    "year": 2023,
    "pages": 432,
    "publisher": "Penguin Press",
    "isbn": "978-0-1498-4626-8",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "New Release",
    "stock": 19,
    "description": "Legendary music producer Rick Rubin shares distilled reflections on attentiveness, taste, and cultivating a lifelong creative practice.",
    "palette": [
      "#FFF1F2",
      "#BE123C",
      "#4C0519"
    ],
    "coverStyle": "art",
    "featured": false,
    "deal": true
  },
  {
    "id": 99,
    "title": "Gitanjali: Song Offerings",
    "author": "Rabindranath Tagore",
    "genre": "poetry",
    "subgenre": "Classic Poetry",
    "price": 12.99,
    "originalPrice": 16.5,
    "rating": 4.9,
    "reviewsCount": 2450,
    "year": 1912,
    "pages": 144,
    "publisher": "Macmillan",
    "isbn": "978-0-1499-4663-9",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Award Winner",
    "stock": 26,
    "description": "Nobel Prize-winning lyrical prose-poems celebrating devotion, nature, longing, and the luminous stillness of human spirit.",
    "palette": [
      "#F8FAFC",
      "#4F46E5",
      "#1E1B4B"
    ],
    "coverStyle": "art",
    "featured": false,
    "deal": true
  },
  {
    "id": 100,
    "title": "Steal Like an Artist",
    "author": "Austin Kleon",
    "genre": "poetry",
    "subgenre": "Visual Creativity",
    "price": 13.99,
    "originalPrice": 17.99,
    "rating": 4.7,
    "reviewsCount": 2560,
    "year": 2012,
    "pages": 160,
    "publisher": "Workman",
    "isbn": "978-0-1500-4700-0",
    "language": "English",
    "formats": [
      "Hardcover",
      "Paperback",
      "E-Book",
      "Audiobook"
    ],
    "badge": "Staff Pick",
    "stock": 33,
    "description": "Ten playful, illustrated principles on remixing inspiration, sharing work boldly, and unlocking daily creative momentum.",
    "palette": [
      "#FAF5FF",
      "#9333EA",
      "#3B0764"
    ],
    "coverStyle": "art",
    "featured": false,
    "deal": true
  }
];

window.BOOKSTORE_AUTHOR_BIOS = {
  "Eiichiro Oda": [
    "b. 1975",
    "Creator of One Piece, the bestselling manga series in history known for boundless worldbuilding."
  ],
  "Al Sweigart": [
    "Software Author",
    "Python educator helping thousands automate daily workflows with clear, practical projects."
  ],
  "Samin Nosrat": [
    "Chef & Writer",
    "James Beard Award-winning chef and author who distilled cooking into four universal principles."
  ],
  "Stephen King": [
    "b. 1947",
    "Master of modern horror and suspense with dozens of iconic novels adapted worldwide."
  ],
  "Rabindranath Tagore": [
    "1861\u20131941",
    "Polymath poet, composer, and Asia's first Nobel Laureate in Literature."
  ],
  "A. P. J. Abdul Kalam": [
    "1931\u20132015",
    "Aerospace scientist, beloved mentor, and 11th President of India."
  ],
  "Frank Herbert": [
    "1920\u20131986",
    "Visionary science fiction novelist famed for ecological worldbuilding and political epics."
  ],
  "Brandon Sanderson": [
    "b. 1975",
    "Prolific fantasy architect renowned for intricate magic systems and interconnected realms."
  ],
  "Agatha Christie": [
    "1890\u20131976",
    "The Queen of Crime whose ingenious plots defined modern mystery fiction."
  ],
  "Alan Moore": [
    "b. 1953",
    "Pioneering graphic novel writer who redefined comic storytelling for adult readers."
  ],
  "Paul Horowitz": [
    "Harvard Physicist",
    "Co-author of the legendary electronics engineering handbook trusted by hardware designers."
  ],
  "James Clear": [
    "b. 1986",
    "Author and researcher focusing on habit systems and continuous improvement."
  ],
  "Morgan Housel": [
    "b. 1984",
    "Financial writer illuminating the human psychology and habits behind lasting wealth."
  ],
  "Jane Austen": [
    "1775\u20131817",
    "English novelist celebrated for razor-sharp social comedy and timeless romance."
  ],
  "Mark Rippetoe": [
    "Strength Coach",
    "Renowned barbell coach and author of foundational strength training methodology."
  ],
  "Don Norman": [
    "b. 1935",
    "Cognitive scientist and usability pioneer who shaped modern human-centered design."
  ]
};

window.BOOKSTORE_BUNDLES = [
  {
    "id": "bundle-tech",
    "title": "Engineer & Coder Pro Pack",
    "subtitle": "Python automation, distributed systems & electronics mastery",
    "bookIds": [
      51,
      52,
      56
    ],
    "price": 109.99,
    "originalPrice": 129.97,
    "tag": "Save 15%"
  },
  {
    "id": "bundle-manga",
    "title": "Essential Manga Starter Box",
    "subtitle": "One Piece, Vagabond & Vinland Saga collector volumes",
    "bookIds": [
      31,
      32,
      35
    ],
    "price": 47.99,
    "originalPrice": 58.97,
    "tag": "Save 19%"
  },
  {
    "id": "bundle-culinary",
    "title": "Home Chef & Baker Trio",
    "subtitle": "Flavor science, Dishoom classics & artisan sourdough",
    "bookIds": [
      61,
      63,
      64
    ],
    "price": 68.99,
    "originalPrice": 83.97,
    "tag": "Save 18%"
  },
  {
    "id": "bundle-focus",
    "title": "Habits, Health & Wealth Kit",
    "subtitle": "Atomic Habits, Outlive & The Psychology of Money",
    "bookIds": [
      76,
      69,
      71
    ],
    "price": 48.99,
    "originalPrice": 58.97,
    "tag": "Save 17%"
  },
  {
    "id": "bundle-scifi",
    "title": "Sci-Fi & Fantasy Legends",
    "subtitle": "Dune, Project Hail Mary & The Name of the Wind",
    "bookIds": [
      6,
      7,
      11
    ],
    "price": 44.99,
    "originalPrice": 54.97,
    "tag": "Save 18%"
  },
  {
    "id": "bundle-family",
    "title": "Illustrated Classics Treasury",
    "subtitle": "The Little Prince, Matilda & Charlie Mackesy",
    "bookIds": [
      41,
      44,
      45
    ],
    "price": 34.99,
    "originalPrice": 42.47,
    "tag": "Save 18%"
  }
];

window.BOOKSTORE_FAQS = [
  [
    "How fast is shipping?",
    "Standard tracked shipping takes 3\u20135 business days (free on orders over $45). Express 2-day delivery and same-day local pickup are also available at checkout."
  ],
  [
    "What types of books do you carry?",
    "We carry 20 distinct categories\u2014including Manga, Comics, Coding, Engineering, Cookbooks, Fitness, Horror, Romance, Children's, Young Adult, Sci-Fi, Fantasy, Mystery, History, Biographies, Travel, Poetry, Business, Self-Help, and Fiction."
  ],
  [
    "Can I use a promo code?",
    "Try code BOOK20 for 20% off orders over $40, READ10 for 10% off any order, or FREESHIP for complimentary standard shipping in your cart."
  ],
  [
    "Do you offer e-books and audiobooks?",
    "Yes! Every title in our 100-book catalog is available in Hardcover, Paperback, DRM-free E-Book, and narrated Audiobook formats directly from the book page."
  ],
  [
    "What is your return policy?",
    "Unopened physical books may be returned within 30 days for a full refund or instant store credit. Damaged arrivals are replaced free of charge."
  ]
];
