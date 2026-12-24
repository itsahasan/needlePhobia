import { create } from 'zustand';

export const MAX_RATING_COMMENT_LENGTH = 200;

export interface AnonymousRatingInput {
  stars: number;
  comment: string;
}

export interface AnonymousRatingEntry {
  id: string;
  stars: number;
  comment: string;
  submittedAt: string;
}

interface RatingStoreState {
  reviews: AnonymousRatingEntry[];
  addReview: (input: AnonymousRatingInput) => AnonymousRatingEntry | null;
  clearReviews: () => void;
}

function sanitizeComment(rawComment: string): string {
  return rawComment
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, MAX_RATING_COMMENT_LENGTH);
}

/**
 * Volatile, in-memory store for anonymous session feedback.
 * Data is intentionally never persisted to disk or sent over the network
 * so it is cleared when the session ends (OWASP MASVS-STORAGE-1 / PRIVACY-1).
 */
export const useRatingStore = create<RatingStoreState>((set, get) => ({
  reviews: [],
  addReview: ({ stars, comment }) => {
    if (!Number.isFinite(stars) || stars < 1) {
      return null;
    }

    const clampedStars = Math.min(5, Math.max(1, Math.round(stars)));
    const entry: AnonymousRatingEntry = {
      id: `review-${get().reviews.length + 1}`,
      stars: clampedStars,
      comment: sanitizeComment(comment),
      submittedAt: new Date().toISOString(),
    };

    set((state) => ({ reviews: [...state.reviews, entry] }));
    return entry;
  },
  clearReviews: () => set({ reviews: [] }),
}));
