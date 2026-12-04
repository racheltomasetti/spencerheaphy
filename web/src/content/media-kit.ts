// All copy and numbers for /media-kit live here, so the page can be iterated on without
// touching layout. Move into Sanity once the shape of the kit settles.
// A `null` value renders as a clearly marked placeholder.

export const CONTACT_EMAIL = 'contact@spencerheaphy.com'

export const ABOUT = [
  'Spencer is a 27-year-old Director and Creator in NYC. Starting his career at CAA, he quickly developed an eye for storytelling across multiple mediums and continues to pursue narrative filmmaking.',
  'Coffee Club, which he founded, is an embodiment of his spirit to connect others and create a space for those who were never given one.',
]

export const PERSONAL_STATS: {label: string; value: string | null}[] = [
  {label: 'Followers', value: null},
  {label: 'Average views per video', value: null},
  {label: 'Core audience age', value: null},
  {label: 'Top audience city', value: null},
]

export const COFFEE_CLUB_STORY = [
  'Spencer wanted to connect all of the amazing people in his network who were stuck in their shoebox NYC apartments, and create a third space for artists to connect over coffee, creativity and community.',
  'It has since grown into a blossoming group of curious and wildly talented New Yorkers who want a space to give back to.',
]

export const COFFEE_CLUB_STATS = [
  {value: '240', label: 'Members on the\nlist', swatch: 'yellow'},
  {value: '35', label: 'Average Friday turnout', swatch: 'blue'},
  {value: '64%', label: 'Return within a month', swatch: 'green'},
  {value: '20+', label: 'Fridays hosted since 2026', swatch: 'pink'},
] as const

export const MEMBER_FIELDS = [
  {label: 'Film & photography', percent: 29},
  {label: 'Tech & product', percent: 22},
  {label: 'Design', percent: 16},
  {label: 'Entertainment', percent: 14},
  {label: 'Hospitality', percent: 10},
  {label: 'Everything else', percent: 9},
]

export const MEMBERS = [
  {name: 'Janice Lee', roles: '3D Artist | Storyteller', image: 'member-janice'},
  {name: 'Nicholas Cordeiro', roles: 'Photographer | Painter', image: 'member-nicholas'},
  {name: 'Eva Nys', roles: 'Creator | Ballet Photographer', image: 'member-eva'},
  {name: 'Andrea Casanova', roles: 'Founder | Public Speaker', image: 'member-andrea'},
]

export const OFFERINGS: {title: string; text: string; details: {label: string; value: string | null}[]}[] = [
  {
    title: 'Direction & content',
    text: 'Work with Spencer as a director, photographer and storyteller on a film, campaign or social series for your brand.',
    details: [
      {label: 'Formats', value: null},
      {label: 'Deliverables', value: null},
    ],
  },
  {
    title: 'Coffee Club partnerships',
    text: 'Bring your brand into the room: a Friday morning, or an event built around your product.',
    details: [
      {label: 'Partnership tiers', value: null},
      {label: 'What a sponsor receives', value: null},
    ],
  },
]

export const EVENTS = [
  {
    stat: '65k',
    unit: 'Impressions',
    title: 'Craft Night with Claude',
    text: '50 paintings in the course of 3 hours, with food, wine and a DJ.',
    image: 'craft-night',
  },
  {
    stat: '$600',
    unit: 'In giveaways',
    title: 'Instax Photo Walk',
    text: 'A branded walk through Central Park to explore the instax WIDE 400.',
    image: 'photo-walk',
  },
  {
    stat: 'Weekly',
    unit: 'Fridays, 10am',
    title: 'Coffee Club',
    text: 'Co-working sessions for creatives in NYC.',
    image: 'coffee-club',
  },
]

export const IMPACT = [
  {value: '$0', label: 'Cost to attend, since week 1'},
  {value: '23+', label: 'Events hosted'},
  {value: '6,000,000', label: 'Collective followers'},
]

export const PARTNERS = [
  {name: 'instax by Fujifilm', image: 'instax', width: 700},
  {name: 'Claude', image: 'claude', width: 700},
]
