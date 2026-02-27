export interface Artist {
  name: string
  slug: string
  role: 'Owner' | 'Tattoo Artist' | 'Piercer'
  photo: string
  instagram: string
  specialty: string
  /** Short bio used on the artist grid card */
  bio: string
  /**
   * Optional extended bio for the individual artist page.
   * If omitted, `bio` is used as a fallback.
   */
  longBio?: string
  /**
   * Work sample photos for the artist's gallery.
   *
   * HOW TO UPDATE:
   * 1. Create a folder: /public/artists/[slug]/
   * 2. Add photo files there (jpg/jpeg/png/webp)
   * 3. Add the paths to this array:
   *    gallery: ['/artists/chavez/work1.jpg', '/artists/chavez/work2.jpg', ...]
   *
   * Photos display in a responsive grid on the artist's page.
   * Recommended aspect ratio: 1:1 or 4:5. Any size works.
   */
  gallery: string[]
}

export const artists: Artist[] = [
  {
    name: 'Chavez',
    slug: 'chavez',
    role: 'Owner',
    photo: '/chavez_edited-2.jpg',
    instagram: 'https://www.instagram.com/chavezinks/',
    specialty: 'Owner',
    bio: "The architect of 44th Street. Chavez leads the studio with a craftsman's eye and a commitment to excellence that sets the standard for every piece that leaves the shop.",
    gallery: [],
  },
  {
    name: 'Angel',
    slug: 'angel',
    role: 'Tattoo Artist',
    photo: '/angel_edited.jpg',
    instagram: 'https://www.instagram.com/cryyy_babiii',
    specialty: 'Color & Fine Art',
    bio: "Specializes in vibrant, emotive color work that captures movement and personality. Angel's designs push the boundary between tattoo and fine art.",
    gallery: [],
  },
  {
    name: 'Jeff',
    slug: 'jeff',
    role: 'Tattoo Artist',
    photo: '/jeff_edited.jpg',
    instagram: 'https://www.instagram.com/jeffbarrtattoo',
    specialty: 'Versatile',
    bio: 'A versatile hand with a keen eye for proportion and line quality. Jeff excels across multiple styles—from geometric precision to organic flow.',
    gallery: [],
  },
  {
    name: 'Rudy',
    slug: 'rudy',
    role: 'Tattoo Artist',
    photo: '/rudy_edited.jpg',
    instagram: 'https://www.instagram.com/rudyirezumi',
    specialty: 'Japanese Irezumi',
    bio: "Master of traditional Japanese irezumi. Rudy's work honors centuries of technique while bringing contemporary depth to an ancient craft.",
    gallery: [],
  },
  {
    name: 'Sean',
    slug: 'sean',
    role: 'Tattoo Artist',
    photo: '/sean_edited.jpg',
    instagram: 'https://www.instagram.com/spattered.inks',
    specialty: 'Color & Texture',
    bio: "Color, texture, and spontaneity define Sean's approach. His pieces feel alive—bold without being loud, dynamic without losing control.",
    gallery: [],
  },
  {
    name: 'Kitty',
    slug: 'kitty',
    role: 'Tattoo Artist',
    photo: '/kitty_edited.jpg',
    instagram: 'https://www.instagram.com/kittymarietattoos',
    specialty: 'Fine Detail',
    bio: "Fine detail and delicate execution are Kitty's language. She specializes in intricate work that rewards close attention and careful placement.",
    gallery: [],
  },
  {
    name: 'Vista',
    slug: 'vista',
    role: 'Tattoo Artist',
    photo: '/vista_edited.jpg',
    instagram: 'https://www.instagram.com/vista_tattoo',
    specialty: 'Bold & Architectural',
    bio: "A stylist unafraid of ambition. Vista's pieces are architectural and bold—clean lines that command presence without apology.",
    gallery: [],
  },
  {
    name: 'Samm',
    slug: 'samm',
    role: 'Tattoo Artist',
    photo: '/samm_edited.jpg',
    instagram: 'https://www.instagram.com/dead_girl_tattoos',
    specialty: 'Dark & Gothic',
    bio: "Dark aesthetics, gothic sensibility, horror and macabre motifs executed with precision. Samm's work is for those who embrace the shadow side.",
    gallery: [],
  },
  {
    name: 'Bruin',
    slug: 'bruin',
    role: 'Tattoo Artist',
    photo: '/bruin.jpeg',
    instagram: 'https://www.instagram.com/black.sulfur.body.art',
    specialty: 'Blackwork',
    bio: 'Blackwork specialist. Bruin builds depth through shadow and negative space—solid, moody, unmistakably intense.',
    gallery: [],
  },
  {
    name: 'Dalton',
    slug: 'dalton',
    role: 'Tattoo Artist',
    photo: '/dalton_edited.jpg',
    instagram: 'https://www.instagram.com/ddegrafftattoo',
    specialty: 'Detail & Versatile',
    bio: 'Versatile and detail-oriented. Dalton brings a meticulous hand to any concept, whether ornate or minimalist.',
    gallery: [],
  },
  {
    name: 'Wolf',
    slug: 'wolf',
    role: 'Tattoo Artist',
    photo: '/wolf.jpeg',
    instagram: 'https://www.instagram.com/wolfborntattoos',
    specialty: 'Raw Energy',
    bio: "Raw energy channeled through technical skill. Wolf's pieces feel untamed but never sloppy—wild in the best sense.",
    gallery: [],
  },
  {
    name: 'Carley',
    slug: 'carley',
    role: 'Tattoo Artist',
    photo: '/carley.jpeg',
    instagram: 'https://www.instagram.com/lucid_bodyart',
    specialty: 'Fine Line & Ethereal',
    bio: 'Fine-line and ethereal work that feels like poetry on skin. Carley specializes in delicate, almost dreamlike designs with profound impact.',
    gallery: [],
  },
  {
    name: 'Jalise',
    slug: 'jalise',
    role: 'Piercer',
    photo: '/jalise_edited.jpg',
    instagram: 'https://www.instagram.com/piercings.by.jalise',
    specialty: 'Professional Piercing',
    bio: 'Professional body piercing with meticulous technique and genuine care for aftercare guidance and client comfort.',
    gallery: [],
  },
]
