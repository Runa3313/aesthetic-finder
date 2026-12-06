import type { AestheticId } from './aesthetics'
import type { PhotoKey } from './images'

export type CardStyle = 'photo' | 'palette' | 'words'

export interface AnswerOption {
  /** Stable id, e.g. "q1-a". */
  id: string
  letter: 'A' | 'B' | 'C' | 'D'
  label: string
  /** Which aesthetic this answer points to (1 point each). */
  aesthetic: AestheticId
  image?: PhotoKey
  colors?: string[]
  words?: string[]
}

export interface Question {
  id: string
  title: string
  subtitle: string
  style: CardStyle
  options: AnswerOption[]
}

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    title: 'Your dream weekend?',
    subtitle: 'No plans, no alarms. What are we doing?',
    style: 'photo',
    options: [
      { id: 'q1-a', letter: 'A', label: 'Shopping, matcha, and cute cafes', aesthetic: 'coquette', image: 'quiz-q1a-cute-cafe' },
      { id: 'q1-b', letter: 'B', label: 'A slow morning, skincare, and a cozy day at home', aesthetic: 'cleanGirl', image: 'quiz-q1b-slow-morning' },
      { id: 'q1-c', letter: 'C', label: 'Brunch at a fancy hotel and exploring the city', aesthetic: 'oldMoney', image: 'quiz-q1c-hotel-brunch' },
      { id: 'q1-d', letter: 'D', label: 'A picnic, flowers, and spending time with friends', aesthetic: 'softGirl', image: 'quiz-q1d-picnic' },
    ],
  },
  {
    id: 'q2',
    title: 'Pick your color palette',
    subtitle: 'The colors you would happily wear every day.',
    style: 'palette',
    options: [
      { id: 'q2-a', letter: 'A', label: 'Baby pink, cream, and blush', aesthetic: 'coquette', colors: ['#F5D6DF', '#FFF4F0', '#E8B7C5', '#C9A5B0'] },
      { id: 'q2-b', letter: 'B', label: 'White, beige, and soft neutrals', aesthetic: 'cleanGirl', colors: ['#FFFFFF', '#F4EFE6', '#D9D0C2', '#B8A99A'] },
      { id: 'q2-c', letter: 'C', label: 'Chocolate brown, black, and ivory', aesthetic: 'oldMoney', colors: ['#3F3029', '#222222', '#F2EBDD', '#806C56'] },
      { id: 'q2-d', letter: 'D', label: 'Lavender, pastel blue, and soft pink', aesthetic: 'softGirl', colors: ['#E7DDF5', '#C8D9F0', '#F6DCE8', '#B8A8D5'] },
    ],
  },
  {
    id: 'q3',
    title: 'Your dream outfit?',
    subtitle: "If your closet could only hold one look…",
    style: 'photo',
    options: [
      { id: 'q3-a', letter: 'A', label: 'Bows, mini skirts, lace, and ballet flats', aesthetic: 'coquette', image: 'quiz-q3a-lace-dress' },
      { id: 'q3-b', letter: 'B', label: 'Simple basics, oversized shirts, and gold jewelry', aesthetic: 'cleanGirl', image: 'quiz-q3b-simple-basics' },
      { id: 'q3-c', letter: 'C', label: 'Tailored blazer, elegant trousers, and a designer bag', aesthetic: 'oldMoney', image: 'quiz-q3c-tailored-blazer' },
      { id: 'q3-d', letter: 'D', label: 'Cute cardigans, flowy skirts, and sneakers', aesthetic: 'softGirl', image: 'quiz-q3d-pastel-set' },
    ],
  },
  {
    id: 'q4',
    title: 'Your ideal accessory?',
    subtitle: 'The finishing touch you never leave without.',
    style: 'photo',
    options: [
      { id: 'q4-a', letter: 'A', label: 'Pearl earrings and a ribbon hair bow', aesthetic: 'coquette', image: 'quiz-q4a-pearl-hair' },
      { id: 'q4-b', letter: 'B', label: 'Minimal gold jewelry and a leather tote', aesthetic: 'cleanGirl', image: 'quiz-q4b-dainty-gold' },
      { id: 'q4-c', letter: 'C', label: 'A classic watch and a structured handbag', aesthetic: 'oldMoney', image: 'quiz-q4c-leather-bag' },
      { id: 'q4-d', letter: 'D', label: 'A cute charm bracelet and a pastel phone case', aesthetic: 'softGirl', image: 'quiz-q4d-cute-charm' },
    ],
  },
  {
    id: 'q5',
    title: 'Choose your ideal place',
    subtitle: 'Close your eyes. Where do you feel most like you?',
    style: 'photo',
    options: [
      { id: 'q5-a', letter: 'A', label: 'A romantic Parisian cafe', aesthetic: 'coquette', image: 'quiz-q5a-paris-cafe' },
      { id: 'q5-b', letter: 'B', label: 'A minimal matcha cafe', aesthetic: 'cleanGirl', image: 'quiz-q5b-matcha-cafe' },
      { id: 'q5-c', letter: 'C', label: 'A luxurious hotel lounge', aesthetic: 'oldMoney', image: 'quiz-q5c-hotel-hall' },
      { id: 'q5-d', letter: 'D', label: 'A flower-filled garden', aesthetic: 'softGirl', image: 'quiz-q5d-wisteria-garden' },
    ],
  },
  {
    id: 'q6',
    title: 'Which describes your personality?',
    subtitle: 'Be honest — your best friend would agree.',
    style: 'words',
    options: [
      { id: 'q6-a', letter: 'A', label: 'Romantic, dreamy, and feminine', aesthetic: 'coquette', words: ['romantic', 'dreamy', 'feminine'] },
      { id: 'q6-b', letter: 'B', label: 'Calm, organized, and effortless', aesthetic: 'cleanGirl', words: ['calm', 'organized', 'effortless'] },
      { id: 'q6-c', letter: 'C', label: 'Ambitious, sophisticated, and confident', aesthetic: 'oldMoney', words: ['ambitious', 'sophisticated', 'confident'] },
      { id: 'q6-d', letter: 'D', label: 'Creative, playful, and cheerful', aesthetic: 'softGirl', words: ['creative', 'playful', 'cheerful'] },
    ],
  },
]
