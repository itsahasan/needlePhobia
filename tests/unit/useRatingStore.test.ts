import {
  MAX_RATING_COMMENT_LENGTH,
  useRatingStore,
} from '../../src/store/useRatingStore';

describe('useRatingStore', () => {
  beforeEach(() => {
    useRatingStore.getState().clearReviews();
  });

  it('stores anonymous ratings in memory and sanitizes comments', () => {
    const entry = useRatingStore.getState().addReview({
      stars: 5,
      comment: '  Loved the\n\tblue balloons!  ',
    });

    expect(entry).not.toBeNull();
    expect(entry?.stars).toBe(5);
    expect(entry?.comment).toBe('Loved the  blue balloons!');
    expect(useRatingStore.getState().reviews).toHaveLength(1);
  });

  it('rejects invalid star ratings and clamps values above 5', () => {
    expect(
      useRatingStore.getState().addReview({ stars: 0, comment: 'Too low' }),
    ).toBeNull();
    expect(
      useRatingStore
        .getState()
        .addReview({ stars: Number.NaN, comment: 'Invalid' }),
    ).toBeNull();

    const clamped = useRatingStore.getState().addReview({
      stars: 9,
      comment: 'x'.repeat(250),
    });

    expect(clamped?.stars).toBe(5);
    expect(clamped?.comment).toHaveLength(MAX_RATING_COMMENT_LENGTH);
  });

  it('clears all in-memory reviews when clearReviews is called', () => {
    useRatingStore.getState().addReview({ stars: 4, comment: 'Calming' });
    expect(useRatingStore.getState().reviews).toHaveLength(1);

    useRatingStore.getState().clearReviews();
    expect(useRatingStore.getState().reviews).toEqual([]);
  });
});
