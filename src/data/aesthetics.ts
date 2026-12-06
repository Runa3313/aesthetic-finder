import type { PhotoKey } from './images'

export type AestheticId = 'coquette' | 'cleanGirl' | 'oldMoney' | 'softGirl'

/** Fixed order — also the final fallback for tie-breaking. */
export const AESTHETIC_ORDER: AestheticId[] = ['coquette', 'cleanGirl', 'oldMoney', 'softGirl']

export interface StyleItem {
  title: string
  text: string
  image: PhotoKey
}

export interface MoodTile {
  image: PhotoKey
  /** Handwritten-style label shown on the collage. */
  caption: string
}

export interface AestheticProfile {
  id: AestheticId
  name: string
  title: string
  emoji: string
  tagline: string
  description: string
  /** Theme accents used to tint the results page. */
  theme: { accent: string; accentSoft: string; ink: string; paper: string }
  palette: { hex: string; name: string }[]
  /** 9 tiles: [0] is the hero, the rest fill the art-directed collage slots. */
  moodboard: MoodTile[]
  /** Little handwritten note pinned to the moodboard. */
  scrapbookNote: string
  /** Editorial caption under the moodboard, magazine-style. */
  edition: string
  outfits: StyleItem[]
  beauty: StyleItem[]
  essentials: StyleItem[]
  lifestyle: { title: string; text: string }[]
  personality: { core: string; traits: string[] }
  /** Short phrase used when this aesthetic is someone's secondary vibe. */
  sprinkle: string
}

export const AESTHETICS: Record<AestheticId, AestheticProfile> = {
  coquette: {
    id: 'coquette',
    name: 'Coquette',
    title: 'Coquette Girl',
    emoji: '🎀',
    tagline: 'Ribbons, pearls & a little bit of magic',
    description:
      "You're romantic, feminine, and drawn to all things delicate. You love little details, soft colors, and making everyday moments feel magical.",
    theme: { accent: '#C9758F', accentSoft: '#F5D6DF', ink: '#6F4C59', paper: '#FFF4F0' },
    palette: [
      { hex: '#F5D6DF', name: 'Ballet Slipper' },
      { hex: '#E8B7C5', name: 'Rose Petal' },
      { hex: '#FFF4F0', name: 'Pearl Cream' },
      { hex: '#C9A5B0', name: 'Dusty Mauve' },
      { hex: '#6F4C59', name: 'Love Letter' },
    ],
    moodboard: [
      { image: 'coq-ribbon-by-the-lake', caption: 'a ribbon in her hair' },
      { image: 'coq-roses-by-the-window', caption: 'fresh roses' },
      { image: 'coq-pointe-on-tulle', caption: 'ballet core' },
      { image: 'coq-pearls-and-perfume', caption: 'pearls & poetry' },
      { image: 'coq-lace-dress-back', caption: 'lace details' },
      { image: 'coq-pink-cafe-chairs', caption: 'café rose' },
      { image: 'coq-perfume-vanity', caption: 'her vanity' },
      { image: 'coq-paris-bakery', caption: 'pastries in Paris' },
      { image: 'coq-dainty-necklace', caption: 'a little sparkle' },
    ],
    scrapbookNote: 'ribbons, pearls & love letters',
    edition: 'The Coquette Edit — soft light, satin bows and roses by the window.',
    outfits: [
      {
        title: 'The Lace Daydream',
        text: 'A white lace dress with puffed sleeves, pearl drop earrings and satin ballet flats. Carry flowers, obviously.',
        image: 'coq-outfit-lace-sleeves',
      },
      {
        title: 'The Garden Party',
        text: 'A pink floral two-piece, a round straw bag and a ribbon tied at the end of your braid.',
        image: 'coq-outfit-floral-set',
      },
      {
        title: 'Soft Tailoring',
        text: 'A cream blazer with a single rose pinned to the lapel, a lace camisole and a mini skirt — romantic, but make it polished.',
        image: 'coq-outfit-blazer-rose',
      },
    ],
    beauty: [
      {
        title: 'Rosy, flushed eyes & cheeks',
        text: 'Sweep a pink shimmer across the lids and tap the same shade high on your cheeks for that just-blushed glow.',
        image: 'coq-beauty-pink-eyes',
      },
      {
        title: 'Glossy pink lips',
        text: 'A sheer pink tint topped with a clear gloss — soft, shiny and made for kissing hello.',
        image: 'coq-beauty-glossy-lips',
      },
      {
        title: 'A powdery floral scent',
        text: 'Rose, peony and a hint of vanilla in a bottle pretty enough to keep on your vanity.',
        image: 'coq-beauty-perfume-hand',
      },
    ],
    essentials: [
      {
        title: 'Satin hair bows',
        text: 'A little romance in every detail.',
        image: 'coq-ess-hair-bow',
      },
      {
        title: 'Pearl necklace',
        text: 'Timeless, delicate, and effortlessly feminine.',
        image: 'coq-ess-pearl-necklace',
      },
      {
        title: 'Ballet flats',
        text: 'Made for your sweetest days.',
        image: 'coq-ess-ballet-slippers',
      },
      {
        title: 'Pearl hair clips',
        text: 'Because your hair deserves jewelry too.',
        image: 'coq-ess-pearl-clips',
      },
    ],
    lifestyle: [
      { title: 'Café dates', text: 'Find a café with pink chairs and fresh flowers, order something with whipped cream, and stay a while.' },
      { title: 'Handwritten letters', text: 'Write notes to friends on pretty stationery, sealed with a sticker or a pressed flower.' },
      { title: 'A romantic reading list', text: 'Classic love stories, poetry, and anything with a beautiful cover to keep on your nightstand.' },
    ],
    personality: {
      core: 'You notice the tiny, lovely things other people walk past — the light through a curtain, a perfect bow, the way a song makes a moment feel like a movie. You lead with your heart and love making things a little more beautiful.',
      traits: ['Romantic', 'Thoughtful', 'Dreamy', 'Detail-loving'],
    },
    sprinkle: 'a touch of romance',
  },

  cleanGirl: {
    id: 'cleanGirl',
    name: 'Clean Girl',
    title: 'Clean Girl',
    emoji: '🫧',
    tagline: 'Glowy skin, slick buns & calm mornings',
    description:
      "You're calm, put-together, and effortlessly polished. You love fresh skin, simple outfits, a perfect iced matcha, and routines that make you feel good.",
    theme: { accent: '#7E8C7B', accentSoft: '#E6EADF', ink: '#4D5A4B', paper: '#F8F5EF' },
    palette: [
      { hex: '#F4EFE6', name: 'Oat Milk' },
      { hex: '#D9D0C2', name: 'Linen' },
      { hex: '#FFFFFF', name: 'Fresh Sheets' },
      { hex: '#B8A99A', name: 'Warm Sand' },
      { hex: '#8C9A89', name: 'Matcha Leaf' },
    ],
    moodboard: [
      { image: 'cg-towel-morning', caption: 'skin first' },
      { image: 'cg-iced-matcha', caption: 'iced matcha o’clock' },
      { image: 'cg-gold-layers', caption: 'gold, always' },
      { image: 'cg-hydrangea-light', caption: 'fresh flowers' },
      { image: 'cg-sunlit-sheets', caption: 'slow mornings' },
      { image: 'cg-clean-sink', caption: 'the routine' },
      { image: 'cg-neutral-wardrobe', caption: 'capsule closet' },
      { image: 'cg-bright-cafe', caption: 'my corner table' },
      { image: 'cg-matcha-latte-desk', caption: 'matcha & emails' },
    ],
    scrapbookNote: 'glowy skin, clear head, iced matcha',
    edition: 'The Clean Girl Edit — morning light, fresh linen and a five-minute routine.',
    outfits: [
      {
        title: 'All-White Everything',
        text: 'A white tank, wide-leg white trousers, gold hoops and a slicked-back bun. Effortless on purpose.',
        image: 'cg-outfit-all-white',
      },
      {
        title: 'The Linen Uniform',
        text: 'A breezy linen top, one gold pendant and relaxed trousers — the outfit you could wear every day of summer.',
        image: 'cg-outfit-linen-tank',
      },
      {
        title: 'The Oversized Shirt',
        text: 'A crisp white button-down worn open over a tank, with a delicate necklace and your favorite jeans.',
        image: 'cg-outfit-white-shirt',
      },
    ],
    beauty: [
      {
        title: 'Skin, but better',
        text: 'Cleanse, pat dry with a soft towel, and let your skin breathe. Glow beats coverage every time.',
        image: 'cg-beauty-towel',
      },
      {
        title: 'The two-minute glow',
        text: 'A hydrating serum and a light moisturizer, pressed in with your hands while the light comes through the window.',
        image: 'cg-beauty-cream',
      },
      {
        title: 'A tidy little routine',
        text: 'A few products you actually love, kept together in one pretty basket. That’s it. That’s the secret.',
        image: 'cg-beauty-basket',
      },
    ],
    essentials: [
      {
        title: 'Gold claw clip',
        text: 'For the effortless twist-and-go.',
        image: 'cg-ess-claw-clip',
      },
      {
        title: 'Your daily matcha',
        text: 'Iced, oat milk, no notes.',
        image: 'cg-ess-iced-matcha',
      },
      {
        title: 'Linen basics',
        text: 'A capsule closet in soft neutrals.',
        image: 'cg-ess-linen-rail',
      },
      {
        title: 'A clean-scented candle',
        text: 'Fresh sheets, made into a mood.',
        image: 'cg-ess-candle',
      },
    ],
    lifestyle: [
      { title: 'A morning ritual', text: 'Wake up early, open the curtains, make your bed, and whisk a matcha before checking your phone.' },
      { title: 'Pilates & long walks', text: 'Gentle movement that leaves you feeling strong, stretched, and clear-headed.' },
      { title: 'A tidy little space', text: 'A clean desk, a candle, and a few things you love. Less stuff, more calm.' },
    ],
    personality: {
      core: 'You find joy in a good routine and a clear head. People come to you when they need someone steady — you make "having it together" look easy, even on the days you are figuring it out.',
      traits: ['Calm', 'Organized', 'Effortless', 'Grounded'],
    },
    sprinkle: 'an effortless, fresh-faced glow',
  },

  oldMoney: {
    id: 'oldMoney',
    name: 'Old Money',
    title: 'Old Money',
    emoji: '🤎',
    tagline: 'Quiet luxury & timeless taste',
    description:
      "You're elegant, ambitious, and drawn to timeless things. You love quality over quantity, classic tailoring, and quietly confident style that never goes out of fashion.",
    theme: { accent: '#806C56', accentSoft: '#EDE3D2', ink: '#3F3029', paper: '#F7F1E6' },
    palette: [
      { hex: '#3F3029', name: 'Espresso' },
      { hex: '#806C56', name: 'Saddle Leather' },
      { hex: '#D8C8AC', name: 'Camel Cashmere' },
      { hex: '#F2EBDD', name: 'Ivory Linen' },
      { hex: '#222222', name: 'Little Black Dress' },
    ],
    moodboard: [
      { image: 'om-watch-at-the-wheel', caption: 'sunday drive' },
      { image: 'om-tennis-whites', caption: 'tennis whites' },
      { image: 'om-white-horse', caption: 'the stables' },
      { image: 'om-cognac-handbag', caption: 'a bag for life' },
      { image: 'om-grand-library', caption: 'the library' },
      { image: 'om-rome-arch', caption: 'summers in Rome' },
      { image: 'om-classic-porsche', caption: 'classic cars' },
      { image: 'om-chandelier-dining', caption: 'dinner at eight' },
      { image: 'om-wood-hotel-room', caption: 'a grand hotel' },
    ],
    scrapbookNote: 'quiet luxury, old stories',
    edition: 'The Old Money Edit — tennis whites, worn leather and long summers in Europe.',
    outfits: [
      {
        title: 'The Camel Suit',
        text: 'A tailored camel suit over a black silk camisole, gold earrings and loafers. Quietly expensive.',
        image: 'om-outfit-camel-suit',
      },
      {
        title: 'Autumn in the Old Town',
        text: 'A camel coat, a silk scarf and a felt hat — perfect for walks past old stone archways.',
        image: 'om-outfit-trench-arch',
      },
      {
        title: 'Lunch at the Club',
        text: 'A white suit, a wide-brim sun hat and dark sunglasses. Arrive late, leave early.',
        image: 'om-outfit-white-suit',
      },
    ],
    beauty: [
      {
        title: 'A classic red lip',
        text: 'Perfectly lined, satin finish. The rest of the face stays fresh and polished.',
        image: 'om-beauty-red-lip',
      },
      {
        title: 'A signature fragrance',
        text: 'Warm woods, iris and amber — one beautiful bottle you wear for years.',
        image: 'om-beauty-vintage-perfume',
      },
      {
        title: 'Groomed hands',
        text: 'Short almond nails in deep red or sheer nude, and one ring that means something.',
        image: 'om-beauty-manicure',
      },
    ],
    essentials: [
      {
        title: 'A vintage watch',
        text: 'Worn in, never out of style.',
        image: 'om-ess-vintage-watch',
      },
      {
        title: 'Structured handbag',
        text: 'An investment, not an impulse.',
        image: 'om-ess-structured-bag',
      },
      {
        title: 'Tennis racket',
        text: 'Saturdays at the club.',
        image: 'om-ess-tennis-racket',
      },
      {
        title: 'Champagne coupes',
        text: 'For small celebrations, often.',
        image: 'om-ess-champagne',
      },
    ],
    lifestyle: [
      { title: 'Hotel lounges', text: 'Treat yourself to afternoon tea or a mocktail in a beautiful old hotel — it counts as a mini vacation.' },
      { title: 'Classic hobbies', text: 'Tennis lessons, a riding class, or a museum membership. Timeless and good for the soul.' },
      { title: 'Quality over quantity', text: 'Buy fewer, better things and take care of them. A well-loved coat beats ten trendy ones.' },
    ],
    personality: {
      core: 'You know what you like and you are not in a hurry to prove it. You are ambitious with a long-term vision, value real quality, and carry a quiet confidence that makes people trust you.',
      traits: ['Ambitious', 'Sophisticated', 'Confident', 'Timeless'],
    },
    sprinkle: 'a dash of quiet luxury',
  },

  softGirl: {
    id: 'softGirl',
    name: 'Soft Girl',
    title: 'Soft Girl',
    emoji: '🌷',
    tagline: 'Pastel days & sweet little joys',
    description:
      "You're playful, creative, and full of sunshine. You love pastel colors, cute details, picnics with friends, and anything that makes your day a little sweeter.",
    theme: { accent: '#9C89C6', accentSoft: '#E7DDF5', ink: '#5B4C7A', paper: '#FFF7F2' },
    palette: [
      { hex: '#E7DDF5', name: 'Lilac Cloud' },
      { hex: '#F6DCE8', name: 'Cotton Candy' },
      { hex: '#C8D9F0', name: 'Baby Blue Sky' },
      { hex: '#FFF2E8', name: 'Vanilla Cream' },
      { hex: '#B8A8D5', name: 'Lavender Dream' },
    ],
    moodboard: [
      { image: 'sg-lavender-field', caption: 'lavender haze' },
      { image: 'sg-wildflower-twirl', caption: 'spring forever' },
      { image: 'sg-strawberry-cake', caption: 'something sweet' },
      { image: 'sg-flower-shop', caption: 'flower market' },
      { image: 'sg-reading-in-bed', caption: 'one more chapter' },
      { image: 'sg-peach-bedroom', caption: 'my little room' },
      { image: 'sg-orchard-picnic', caption: 'picnic in bloom' },
      { image: 'sg-strawberries-cream', caption: 'strawberries & cream' },
      { image: 'sg-orchard-stroll', caption: 'blossom walks' },
    ],
    scrapbookNote: 'pastel skies & sweet little joys',
    edition: 'The Soft Girl Edit — lavender fields, picnics and pastel afternoons.',
    outfits: [
      {
        title: 'Sweet & Simple',
        text: 'A soft pink shirt, a flowy white skirt and white sneakers. Add a flower clip and go.',
        image: 'sg-outfit-pink-shirt',
      },
      {
        title: 'Cardigan Weather',
        text: 'Pastel knits in pink, peach and cream, layered over a baby tee with a claw clip in your hair.',
        image: 'sg-outfit-pink-knits',
      },
      {
        title: 'Spring Dress Era',
        text: 'A powder-blue sundress, a little cardigan over your shoulders and a basket bag for the farmers market.',
        image: 'sg-outfit-blue-dress',
      },
    ],
    beauty: [
      {
        title: 'Blush & gloss brunch',
        text: 'A pink cream blush, a juicy gloss and a pastry on the side. That is the whole routine.',
        image: 'sg-beauty-brunch-gloss',
      },
      {
        title: 'A tinted lip oil',
        text: 'Sheer strawberry color that is easy to reapply and smells like dessert.',
        image: 'sg-beauty-tint',
      },
      {
        title: 'A little sparkle',
        text: 'Pink glitter gloss or a swipe of shimmer for weekend plans with the girls.',
        image: 'sg-beauty-sparkle',
      },
    ],
    essentials: [
      {
        title: 'Fresh tulips',
        text: 'A new bunch every week.',
        image: 'sg-ess-tulips',
      },
      {
        title: 'Pastel cakes',
        text: 'Strawberries on top, always.',
        image: 'sg-ess-pink-cakes',
      },
      {
        title: 'Pastel accessories',
        text: 'A pink bag, cute glasses, a flower in your hair.',
        image: 'sg-ess-pastel-accessories',
      },
      {
        title: 'Something soft at home',
        text: 'A puffy pink chair for daydreaming.',
        image: 'sg-ess-pastel-decor',
      },
    ],
    lifestyle: [
      { title: 'Picnic season', text: 'Pack strawberries, a cute blanket, and your favorite people. Bonus points for flowers in a jar.' },
      { title: 'Creative afternoons', text: 'Scrapbooking, painting, baking cupcakes, or making friendship bracelets with a playlist on.' },
      { title: 'Little joys journal', text: 'Write down one sweet thing every day — a cloud that looked like a bunny counts.' },
    ],
    personality: {
      core: 'You bring the sunshine wherever you go. You are imaginative, warm, and the first to plan something fun — your friends love how you turn an ordinary afternoon into a memory.',
      traits: ['Creative', 'Playful', 'Cheerful', 'Kind'],
    },
    sprinkle: 'a sprinkle of pastel sweetness',
  },
}
