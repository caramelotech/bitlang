export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Flashcard = { front: string; back: string };

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  explanation?: string;
};

export type Area = {
  slug: string;
  title: string;
  description: string;
  featured?: boolean;
};

export type BitMeta = {
  /** `<area>/<topic>/<bit>` */
  id: string;
  slug: string;
  index: number;
  title: string;
  objective: string;
  minutes: number;
};

export type Bit = BitMeta & {
  body: string;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
};

export type Topic = {
  /** `<area>/<topic>` */
  id: string;
  slug: string;
  area: string;
  title: string;
  level: Level;
  description: string;
  order: number;
  bits: BitMeta[];
};

export type BitCheckQuestion = QuizQuestion & { level: Level };
