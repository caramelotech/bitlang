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

/** content/tips.json: página de dicas (/tips/). */
export type Resource = {
  name: string;
  url: string;
  /** Idioma em que o conteúdo é apresentado */
  language: "en" | "pt";
  description: string;
};

export type Tips = {
  routine: {
    title: string;
    credit: { label: string; url: string };
    steps: { minutes: number; title: string; text: string }[];
    short: string;
  };
  tips: { title: string; text: string; cta?: { label: string; href: string } }[];
  youtube: Resource[];
  podcasts: Resource[];
};
