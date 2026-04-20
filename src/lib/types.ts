// Shared TypeScript types for Memora web app

export interface User {
  id: string;
  email: string;
  display_name?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Deck {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  totalCards: number;
  dueCards: number;
  newCards: number;
  archivedCards: number;
  lastReviewedAt?: string;
}

export interface Card {
  id: string;
  deck_id: string;
  user_id: string;
  front: string;
  back: string;
  source_url?: string;
  source_context?: string;
  part_of_speech?: string;
  archived: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  status?: 'new' | 'learning' | 'reviewed' | 'due' | 'archived';
  due_at?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CardSchedule {
  card_id: string;
  stability: number;
  difficulty: number;
  due: string;
  state: 'new' | 'learning' | 'review' | 'relearning';
  last_review?: string;
  reps: number;
  lapses: number;
}

export interface ReviewLog {
  id: string;
  card_id: string;
  user_id: string;
  rating: 1 | 2 | 3 | 4;
  reviewed_at: string;
  scheduled_for: string;
  review_duration_ms?: number;
}

export interface StudySession {
  deck_id?: string;
  cards: Card[];
  totalDue: number;
  totalNew: number;
  sessionId?: string;
}

export interface ReviewGrade {
  cardId: string;
  grade: 'again' | 'hard' | 'good' | 'easy';
  reviewedAt?: string;
}

export interface Stats {
  dueToday: number;
  newToday: number;
  totalDecks: number;
  totalCards: number;
  currentStreak: number;
}

export interface CreateDeckInput {
  name: string;
  description?: string;
}

export interface UpdateDeckInput {
  name?: string;
  description?: string;
}

export interface CreateCardInput {
  front: string;
  back: string;
  part_of_speech?: string;
  source_url?: string;
  source_context?: string;
}

export interface UpdateCardInput {
  front?: string;
  back?: string;
  part_of_speech?: string;
  source_url?: string;
  source_context?: string;
  archived?: boolean;
}

export type CardStatusFilter =
  | 'all'
  | 'new'
  | 'due'
  | 'learning'
  | 'reviewed'
  | 'archived';
