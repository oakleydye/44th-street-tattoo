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
}

export const artists: Artist[] = [
  {
    name: 'Chavez',
    slug: 'chavez',
    role: 'Owner',
    photo: '/chavez_edited-2.jpg',
    instagram: 'https://www.instagram.com/chavezinks/',
    specialty: 'Black & Grey Realism',
    bio: 'Owner of 44th Street and the artist behind its award-winning reputation. Chavez is known for large-scale black and grey: full sleeves, religious portraiture, wolves, Norse-inspired pieces, and bold script lettering.',
    longBio:
      "Michael Chavez founded 44th Street Tattoo and still sets the bar for every piece that leaves the shop. The specialty is large-scale black and grey realism: full sleeves and back pieces built with smooth shading, strong contrast, and careful flow around the body. Expect religious and saintly portraiture, wolves and wildlife, Norse and Viking-inspired designs, and custom script and lettering. If you're planning a sleeve or a big statement piece, this is the chair to start in.",
  },
  {
    name: 'Angel',
    slug: 'angel',
    role: 'Tattoo Artist',
    photo: '/angel_edited.jpg',
    instagram: 'https://www.instagram.com/cryyy_babiii',
    specialty: 'Floral, Script & Graywork',
    bio: 'Angel moves easily between soft black and grey florals, flowing fine-line script, and playful cartoon flash, with the occasional heavy skull piece thrown in for good measure.',
    longBio:
      "Angel's range is a big part of the appeal. One day it's a shoulder wrapped in delicate lilies and vines, the next it's long flowing script down the ribs, a pin-up girl, or a sheet of cartoon flash. Black and grey floral half sleeves and bold, shaded skulls round it all out. Bring a loose idea and Angel will find the right style for it.",
  },
  {
    name: 'Sean',
    slug: 'sean',
    role: 'Tattoo Artist',
    photo: '/sean_edited.jpg',
    instagram: 'https://www.instagram.com/spattered.inks',
    specialty: 'Neo-Traditional & Illustrative',
    bio: 'Neo-traditional and illustrative work with a nerdy, slightly weird streak: dice, pirate coins, eyeballs, moths, skateboarding rats, and moody black and grey portraits.',
    longBio:
      "Sean Patrick works in neo-traditional and illustrative styles, mixing bold linework with soft shading and pops of color. The portfolio leans toward the fun and the strange: D20s, cursed pirate gold, dagger-pierced eyeballs, death moths, and original characters, alongside more serious black and grey portrait work. Great fit for gamers, collectors of the offbeat, and anyone who wants a custom illustration that feels like their own.",
  },
  {
    name: 'Kitty',
    slug: 'kitty',
    role: 'Tattoo Artist',
    photo: '/kitty_edited.jpg',
    instagram: 'https://www.instagram.com/kittymarietattoos',
    specialty: 'Illustrative & Whimsical',
    bio: 'Clean, illustrative linework with a cozy-spooky soul. Kitty draws ghosts, clowns, black cats, botanicals, and animals, and regularly drops themed flash sheets worth watching for.',
    longBio:
      'Kitty Marie creates illustrative tattoos with crisp linework and a whimsical, slightly spooky personality. Her flash sheets are a highlight: cute ghosts, creepy-cute clowns, skulls, and cozy everyday objects, often released around holidays at special prices. She also does detailed animal pieces, florals and botanicals, pet portraits, and fandom tattoos. If you love Halloween year-round, follow along for her next drop.',
  },
  {
    name: 'Vista',
    slug: 'vista',
    role: 'Tattoo Artist',
    photo: '/vista_edited.jpg',
    instagram: 'https://www.instagram.com/vista_tattoo',
    specialty: 'Color & Illustrative',
    bio: 'Six years in and all about color: bright poppies, sea turtles wrapped in hibiscus, glossy gemstones, and adorable cartoon critters, plus hand-colored flash you can pick straight off the board.',
    longBio:
      "Vista has been tattooing for six years and loves to work in color. Her portfolio runs from saturated florals like red poppies and tropical hibiscus to ocean pieces, faceted gemstone hearts, and cute cartoon characters. She hand-colors her own flash, with themed sheets for holidays like Halloween, and keeps a board of available designs ready to go. If you want something bright, bold, and full of personality, Vista is a great pick.",
  },
  {
    name: 'Samm',
    slug: 'samm',
    role: 'Tattoo Artist',
    photo: '/samm_edited.jpg',
    instagram: 'https://www.instagram.com/dead_girl_tattoos',
    specialty: 'Ornamental, Cute & Spooky',
    bio: 'Ornamental filigree, cute-and-creepy flash, pop culture pieces, and plenty of affordable pre-drawn designs. Samm keeps things playful, a little dark, and always approachable.',
    longBio:
      "Samm's work blends delicate ornamental linework with a cute-but-creepy sensibility. Think lace-like filigree around the hips and ribs, bat-winged hearts and ghosts, vintage cartoon characters, and fandom pieces from Star Wars to Twilight. She regularly runs flash specials, including small pre-drawn designs and ear flash, plus half and quarter sleeve deals, which makes her a great first stop if you're new to tattoos.",
  },
  {
    name: 'Bruin',
    slug: 'bruin',
    role: 'Tattoo Artist',
    photo: '/bruin.jpeg',
    instagram: 'https://www.instagram.com/black.sulfur.body.art',
    specialty: 'Traditional & Black and Grey',
    bio: 'Bruin (Black Sulfur Body Art) is leaning hard into traditional: bold lines, solid black, and timeless imagery. Also a go-to for flowing script, shaded florals, and dark ornamental pieces.',
    longBio:
      "Bruin Gaudig tattoos under the name Black Sulfur Body Art, and lately the focus has been traditional tattooing: bold outlines, heavy black, and classic imagery built to read clearly and age well. If you've been wanting a traditional piece, now is a great time to book. That traditional foundation sits alongside a strong black and grey background, including big calligraphic script, soft-shaded roses and peonies, antlered skulls framed in ornamental flourishes, and darker pieces like anatomical hearts. Bruin also does small finger and hand tattoos.",
  },
  {
    name: 'Wolf',
    slug: 'wolf',
    role: 'Tattoo Artist',
    photo: '/wolf.jpeg',
    instagram: 'https://www.instagram.com/wolfborntattoos',
    specialty: 'Realism, Neo-Trad & Fine Line Floral',
    bio: 'Wolf specializes in black and grey realism, neo-traditional, and fine-line floral work: memorial portraits, snakes and skulls, sea creatures, lotuses, and delicate botanicals.',
    longBio:
      "Wolf works across three styles: black and grey realism, neo-traditional, and fine-line floral. That range shows up in memorial pieces with portraits and script, snake-and-skull compositions, detailed seahorses and ocean themes, and soft single-needle flowers like lotuses, lilies, and tulips. Whether you want something bold and heavily shaded or small and delicate, Wolf has you covered.",
  },
  {
    name: 'Carley',
    slug: 'carley',
    role: 'Tattoo Artist',
    photo: '/carley.jpeg',
    instagram: 'https://www.instagram.com/lucid_bodyart',
    specialty: 'Fine Line Botanical',
    bio: 'Carley (Lucid Bodyart) creates airy fine-line botanicals: vines that wrap arms and ankles, delicate wildflowers, and sweet little pieces with a lot of heart.',
    longBio:
      'Carley tattoos as Lucid Bodyart, specializing in fine-line work with a soft, organic feel. Signature pieces include wildflower vines that wrap around arms, legs, and feet, flowing floral shoulder pieces, and small, sentimental tattoos like tiny hearts and beloved cartoon characters. Carley also releases one-time flash designs that are tattooed only once.',
  },
  {
    name: 'Jalise',
    slug: 'jalise',
    role: 'Piercer',
    photo: '/jalise_edited.jpg',
    instagram: 'https://www.instagram.com/piercings.by.jalise',
    specialty: 'Body Piercing',
    bio: 'Jalise is our resident piercer, handling everything from ear curations and nostrils to eyebrows, lips, and more, with careful placement and solid aftercare guidance.',
    longBio:
      "Jalise is 44th Street's piercer. She does ear piercings and curated ear setups, nostril and septum, eyebrow, lip, and other facial piercings, with a focus on placement that suits your anatomy. She also offers jewelry downsizing and walks every client through aftercare so your new piercing heals well. Booking, pricing, and policies are available through her Instagram.",
  },
  {
    name: 'Mack',
    slug: 'mack',
    role: 'Tattoo Artist',
    photo: '/mack.jpg',
    instagram: 'https://www.instagram.com/persephonesinkcurio',
    specialty: 'Illustrative & Botanical',
    bio: "Mack draws every design by hand: storybook-style botanicals, butterflies, ornate daggers, tarot-inspired pieces, and sweet animal 'familiars' in both color and black and grey.",
    longBio:
      "Mack Baldwin tattoos as Persephone's Ink Curio, and every design is hand drawn, never AI. Her illustrative style has a storybook, folk-art feel: ferns and wildflowers, olive branches, decorative daggers, butterflies, dragons, tarot-card pieces, and little animal 'familiars' like bunnies. She works in both color and black and grey and regularly shares new flash.",
  },
  {
    name: 'Bianca',
    slug: 'bianca',
    role: 'Tattoo Artist',
    photo: '/bianca.jpg',
    instagram: 'https://www.instagram.com/ink.by.bianca',
    specialty: 'Black & Grey, Western & Floral',
    bio: 'Bianca works in black and grey, western, and floral styles, from full floral sleeves and flowing vine pieces to bold western imagery. Permanent makeup (PMU) is available too.',
    longBio:
      'Bianca specializes in black and grey, western, and floral tattoos. The floral work ranges from soft-shaded lily and peony sleeves to airy vines that trail across the shoulder and ribs, sometimes finished with a single pop of red. She also does western-themed and bolder illustrative pieces, and offers permanent makeup (PMU) services.',
  },
]
