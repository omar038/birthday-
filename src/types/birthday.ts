export interface WordSearchWord {
  id: string;
  word: string;
  celebrationNote: string;
  /** Ordered [row, col] cells on the grid */
  cells: Array<[number, number]>;
  /** Optional memory thumbnail shown ONLY after the word is discovered */
  photoUrl?: string;
}

export interface PolaroidMemory {
  id: string;
  imageUrl: string;
  title: string;
  dateLabel: string;
  location: string;
  category: 'gifts' | 'ramadan' | 'moments';
  backNote: string;
}

export interface FoodMemory {
  id: string;
  imageUrl: string;
  restaurantName: string;
}

export interface LoveReason {
  id: string;
  number: string;
  title: string;
  body: string;
}

export interface PoemVerse {
  firstHemistich: string;
  secondHemistich: string;
}

export interface FavoriteMessageScreenshot {
  id: string;
  imageUrl: string;
  dateLabel?: string;
}

export interface BirthdayConfig {
  recipientName: string;
  petName: string;
  dateLabel: string;
  metDateLabel: string;
  metStoryText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  drawingBgPrimary: string;
  drawingBgSecondary: string;
  wordGameMemoryPhoto: string;
  ticketSubtitle: string;
  senderSignature: string;
  letterTitle: string;
  letterSalutation: string;
  letterParagraphs: string[];
  poemTitle: string;
  poemVerses: PoemVerse[];
  letterClosing: string;
  cakeWishPrompt: string;
  cakeRevealedMessage: string;
  wordSearchGrid: string[][];
  wordSearchWords: WordSearchWord[];
  polaroids: PolaroidMemory[];
  favoriteMessages: FavoriteMessageScreenshot[];
  foodMemories: FoodMemory[];
  reasons: LoveReason[];
  defaultAudioUrl: string;
  customAudioDataUrl: string | null;
  customAudioName: string | null;
  directorPin: string;
}

export interface QuestProgress {
  ticketTorn: boolean;
  unlockedAct: 1 | 2 | 3 | 4 | 5;
  foundWordIds: string[];
  memoryMatchCompleted?: boolean;
  balloonsCompleted?: boolean;
  flippedPolaroidIds: string[];
  revealedReasonIds: string[];
  extinguishedCandles: number[];
  cakeCompleted: boolean;
  envelopeOpened: boolean;
}
