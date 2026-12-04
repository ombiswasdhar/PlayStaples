import React, { useEffect, useMemo, useState } from 'react';
import { Check, Star } from 'lucide-react';
import {
  getProductReviews,
  type ProductDetailData,
  type ProductReviewItem,
} from '../data/productDetails';

type ReviewSortOption = 'recent' | 'highest' | 'lowest' | 'photos';

const SORT_LABELS: Record<ReviewSortOption, string> = {
  recent: 'Most Recent',
  highest: 'Highest Rated',
  lowest: 'Lowest Rated',
  photos: 'With Photos',
};

const RATING_LEVELS: readonly (5 | 4 | 3 | 2 | 1)[] = [5, 4, 3, 2, 1];

interface RatingStarsProps {
  rating: number;
  sizeClass?: string;
}

/** Solid borderless golden-yellow stars supporting fractional summary scores. */
const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  sizeClass = 'w-4 h-4',
}) => (
  <div
    className="inline-flex items-center gap-1 shrink-0"
    aria-label={`${rating} out of 5 stars`}
  >
    {[1, 2, 3, 4, 5].map((n) => {
      const fillRatio = Math.max(0, Math.min(1, rating - (n - 1)));
      return (
        <span key={n} className={`relative inline-block ${sizeClass}`}>
          <Star
            className="block size-full text-black/15 fill-black/15"
            stroke="none"
            strokeWidth={0}
          />
          {fillRatio > 0 && (
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${Math.round(fillRatio * 100)}%` }}
            >
              <Star
                className={`block ${sizeClass} text-[#ffb900] fill-[#ffb900]`}
                stroke="none"
                strokeWidth={0}
              />
            </span>
          )}
        </span>
      );
    })}
  </div>
);

interface ProductReviewsSectionProps {
  detail: ProductDetailData;
  reviewsHeading: string;
  writeReviewLabel: string;
  onOpenLightbox: (src: string) => void;
}

/**
 * Asymmetric editorial customer reviews band styled to match PlayStaples'
 * 1px bordered grid, typography, yellow/red accents, and collector voice.
 */
export const ProductReviewsSection: React.FC<ProductReviewsSectionProps> = ({
  detail,
  reviewsHeading,
  writeReviewLabel,
  onOpenLightbox,
}) => {
  const [userReviewsByProduct, setUserReviewsByProduct] = useState<
    Record<string, ProductReviewItem[]>
  >({});
  const [sortBy, setSortBy] = useState<ReviewSortOption>('recent');
  const [starFilter, setStarFilter] = useState<number | null>(null);
  const [reviewComposerOpen, setReviewComposerOpen] = useState(false);
  const [publishedNotice, setPublishedNotice] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newRating, setNewRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [newText, setNewText] = useState('');

  // Reset active filters and inline composer whenever switching to another vehicle page
  useEffect(() => {
    setStarFilter(null);
    setSortBy('recent');
    setReviewComposerOpen(false);
    setPublishedNotice(false);
  }, [detail.product.id]);

  const baseReviews = useMemo(() => getProductReviews(detail), [detail]);
  const reviews = useMemo(
    () => [
      ...(userReviewsByProduct[detail.product.id] ?? []),
      ...baseReviews,
    ],
    [userReviewsByProduct, detail.product.id, baseReviews],
  );

  const avgNumeric = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const displayAvgRating = avgNumeric.toFixed(1);

  const starCounts = useMemo(() => {
    const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const item of reviews) {
      counts[item.rating] = (counts[item.rating] ?? 0) + 1;
    }
    return counts;
  }, [reviews]);

  const reviewsWithPhotos = useMemo(
    () => reviews.filter((r) => Boolean(r.photo)),
    [reviews],
  );

  const displayedReviews = useMemo(() => {
    let list = [...reviews];
    if (starFilter !== null) {
      list = list.filter((r) => r.rating === starFilter);
    }
    if (sortBy === 'photos') {
      list = list.filter((r) => Boolean(r.photo));
    }
    switch (sortBy) {
      case 'highest':
        return list.sort((a, b) => b.rating - a.rating || b.timestamp - a.timestamp);
      case 'lowest':
        return list.sort((a, b) => a.rating - b.rating || b.timestamp - a.timestamp);
      case 'photos':
      case 'recent':
      default:
        return list.sort((a, b) => b.timestamp - a.timestamp);
    }
  }, [reviews, starFilter, sortBy]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const author = newAuthor.trim() || 'Collector';
    const text = newText.trim();
    if (!text) return;

    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newEntry: ProductReviewItem = {
      id: `rev-user-${Date.now()}`,
      author,
      location: newLocation.trim() || undefined,
      verified: false,
      title: newTitle.trim() || `${detail.headerTitle} note`,
      dateLabel,
      timestamp: Date.now(),
      rating: newRating,
      text,
    };

    setUserReviewsByProduct((prev) => ({
      ...prev,
      [detail.product.id]: [newEntry, ...(prev[detail.product.id] ?? [])],
    }));
    setStarFilter(null);
    setSortBy('recent');
    setNewTitle('');
    setNewAuthor('');
    setNewLocation('');
    setNewRating(5);
    setNewText('');
    setReviewComposerOpen(false);
    setPublishedNotice(true);
  };

  const resetFilters = () => {
    setStarFilter(null);
    setSortBy('recent');
  };

  return (
    <section
      aria-label="Customer reviews"
      data-nav-surface="light"
      className="relative z-10 -mt-[1px] w-full bg-white text-black border-t border-b border-black"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Summary & Histogram Column */}
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-black bg-white px-5 sm:px-8 lg:px-10 py-6 sm:py-8 lg:py-9">
          <div className={reviewComposerOpen ? '' : 'lg:sticky lg:top-[84px]'}>
            <p className="font-rajdhani font-semibold text-xs tracking-[2.4px] uppercase text-[#7a7a6e]">
              {detail.headerTitle}
            </p>
            <h2 className="font-barlow font-black text-3xl sm:text-[38px] leading-[0.98] tracking-tight text-black uppercase mt-1.5">
              {reviewsHeading}
            </h2>

            {/* Score & Real Review Count */}
            <div className="mt-6 pb-6 border-b border-black/15 flex items-end justify-between gap-4">
              <div className="flex items-baseline gap-1.5">
                <span className="font-noka font-bold text-5xl sm:text-[56px] leading-[0.88] text-black tabular-nums">
                  {displayAvgRating}
                </span>
                <span className="font-rajdhani font-semibold text-base text-[#7a7a6e]">
                  / 5
                </span>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <RatingStars rating={avgNumeric} sizeClass="w-4 h-4" />
                <p className="font-rajdhani font-semibold text-xs sm:text-sm uppercase tracking-[1px] text-black/75 leading-none">
                  Based on {reviews.length}{' '}
                  {reviews.length === 1 ? 'review' : 'reviews'}
                </p>
              </div>
            </div>

            {/* Interactive 5-Star Breakdown Bars */}
            <div className="mt-6 space-y-2">
              {RATING_LEVELS.map((level) => {
                const count = starCounts[level] ?? 0;
                const pct =
                  reviews.length > 0
                    ? Math.round((count / reviews.length) * 100)
                    : 0;
                const isSelected = starFilter === level;
                const canFilter = count > 0;
                return (
                  <button
                    key={level}
                    type="button"
                    disabled={!canFilter && !isSelected}
                    onClick={() =>
                      setStarFilter((prev) => (prev === level ? null : level))
                    }
                    className={`w-full flex items-center gap-2.5 py-1 text-left transition-opacity ${
                      canFilter || isSelected
                        ? 'cursor-pointer hover:opacity-85'
                        : 'cursor-default'
                    }`}
                  >
                    <span
                      className={`w-12 shrink-0 font-rajdhani font-semibold text-xs uppercase tracking-[1px] ${
                        isSelected
                          ? 'text-black underline underline-offset-4'
                          : canFilter
                            ? 'text-black/80'
                            : 'text-black/35'
                      }`}
                    >
                      {level} {level === 1 ? 'star' : 'stars'}
                    </span>

                    <span
                      className={`flex-1 h-[9px] border bg-white overflow-hidden transition-colors ${
                        isSelected ? 'border-[#9e9e9e]' : 'border-[#d4d4d4]'
                      }`}
                    >
                      <span
                        className="block h-full bg-[#ffb900] transition-[width] duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </span>

                    <span
                      className={`w-6 text-right shrink-0 font-rajdhani font-semibold text-xs tabular-nums ${
                        canFilter || isSelected ? 'text-black/75' : 'text-black/35'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {starFilter !== null && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setStarFilter(null)}
                  className="font-rajdhani font-semibold text-xs uppercase tracking-[1.4px] text-black underline underline-offset-4 hover:text-[#ff5159] transition-colors cursor-pointer"
                >
                  Show all ratings
                </button>
              </div>
            )}

            <button
              type="button"
              aria-expanded={reviewComposerOpen}
              aria-controls="inline-review-composer"
              onClick={() => {
                setPublishedNotice(false);
                setReviewComposerOpen((prev) => !prev);
              }}
              className={`mt-7 w-full h-[46px] border border-black font-barlow font-bold text-sm tracking-[2px] uppercase flex items-center justify-center transition-colors cursor-pointer ${
                reviewComposerOpen
                  ? 'bg-white text-black hover:bg-black hover:text-white'
                  : 'bg-black hover:bg-[#ff5159] text-white'
              }`}
            >
              {writeReviewLabel}
            </button>

            {publishedNotice && !reviewComposerOpen && (
              <p className="mt-3 font-outfit text-xs text-black/80">
                Review published. Your note now appears at the top of the list.
              </p>
            )}

            {/* Inline Write a Review Typing Section */}
            {reviewComposerOpen && (
              <form
                id="inline-review-composer"
                onSubmit={handleSubmitReview}
                aria-label="Write a review form"
                className="mt-4 border border-black bg-white p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/15">
                  <span className="font-rajdhani font-semibold text-xs uppercase tracking-[1.6px] text-black">
                    Your review
                  </span>
                  <button
                    type="button"
                    onClick={() => setReviewComposerOpen(false)}
                    className="font-rajdhani font-medium text-xs uppercase tracking-[1.2px] text-[#525252] hover:text-black underline underline-offset-4 cursor-pointer"
                  >
                    Close
                  </button>
                </div>

                <div>
                  <label className="block font-barlow font-bold text-xs uppercase tracking-[1.6px] text-black mb-2">
                    Rating
                  </label>
                  <div className="flex items-center gap-1.5">
                    {([1, 2, 3, 4, 5] as const).map((r) => {
                      const active = r <= newRating;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setNewRating(r)}
                          aria-label={`Rate ${r} stars`}
                          className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                        >
                          <Star
                            stroke="none"
                            strokeWidth={0}
                            className={`w-5 h-5 ${
                              active
                                ? 'text-[#ffb900] fill-[#ffb900]'
                                : 'text-black/15 fill-black/15 hover:fill-[#ffb900]/55'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  <div>
                    <label
                      htmlFor="review-author"
                      className="block font-barlow font-bold text-xs uppercase tracking-[1.6px] text-black mb-1"
                    >
                      Name
                    </label>
                    <input
                      id="review-author"
                      type="text"
                      required
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="Rohan Kulkarni"
                      className="w-full border border-black px-3 py-2 font-outfit text-sm text-black bg-white focus:outline-none focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="review-location"
                      className="block font-barlow font-bold text-xs uppercase tracking-[1.6px] text-black mb-1"
                    >
                      City (optional)
                    </label>
                    <input
                      id="review-location"
                      type="text"
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      placeholder="Mumbai"
                      className="w-full border border-black px-3 py-2 font-outfit text-sm text-black bg-white focus:outline-none focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-title"
                    className="block font-barlow font-bold text-xs uppercase tracking-[1.6px] text-black mb-1"
                  >
                    Headline
                  </label>
                  <input
                    id="review-title"
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Heavy alloy base and smooth finish"
                    className="w-full border border-black px-3 py-2 font-outfit text-sm text-black bg-white focus:outline-none focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-body"
                    className="block font-barlow font-bold text-xs uppercase tracking-[1.6px] text-black mb-1"
                  >
                    Notes
                  </label>
                  <textarea
                    id="review-body"
                    required
                    rows={3}
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Share how this vehicle looks on your desk or plays on track..."
                    className="w-full border border-black px-3 py-2 font-outfit text-sm text-black bg-white focus:outline-none focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-black text-white hover:bg-[#ff5159] border border-black py-3 font-barlow font-bold text-sm uppercase tracking-[2px] transition-colors cursor-pointer"
                >
                  Publish review
                </button>
              </form>
            )}
          </div>
        </aside>

        {/* Right Review Stream Column */}
        <div className="lg:col-span-8 bg-white flex flex-col min-w-0">
          {/* Toolbar with Inline Sort Links */}
          <div className="px-5 sm:px-8 lg:px-10 py-4 sm:py-5 border-b border-black flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Sort reviews"
              className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2"
            >
              {(Object.keys(SORT_LABELS) as ReviewSortOption[]).map((opt) => {
                const isActive = sortBy === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSortBy(opt)}
                    className={`font-rajdhani text-sm sm:text-[16px] leading-[1.2] transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'font-bold text-black underline underline-offset-4'
                        : 'font-medium text-[#525252] hover:text-black hover:underline underline-offset-4'
                    }`}
                  >
                    {SORT_LABELS[opt]}
                  </button>
                );
              })}
            </div>

            {(starFilter !== null || sortBy !== 'recent') && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-rajdhani font-medium text-sm sm:text-[15px] leading-[1.2] text-[#525252] hover:text-black underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                Reset
              </button>
            )}
          </div>

          {/* Buyer Photo Gallery Shelf */}
          {reviewsWithPhotos.length > 0 && starFilter === null && (
            <div className="px-5 sm:px-8 lg:px-10 py-4 sm:py-5 border-b border-black/15 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <span className="font-rajdhani font-semibold text-xs uppercase tracking-[1.6px] text-[#7a7a6e] shrink-0">
                Customer photos ({reviewsWithPhotos.length})
              </span>
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:overflow-x-auto no-scrollbar">
                {reviewsWithPhotos.map((item) => (
                  <button
                    key={`thumb-${item.id}`}
                    type="button"
                    onClick={() => item.photo && onOpenLightbox(item.photo)}
                    aria-label={`Inspect photo uploaded by ${item.author}`}
                    className="size-[72px] shrink-0 border border-black overflow-hidden bg-white cursor-zoom-in group"
                  >
                    <img
                      alt={`${detail.product.name} photo by ${item.author}`}
                      src={item.photo}
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Editorial Reviews Feed */}
          {displayedReviews.length > 0 ? (
            <div className="divide-y divide-black/15">
              {displayedReviews.map((review) => (
                <article
                  key={review.id}
                  className="px-5 sm:px-8 lg:px-10 py-6 sm:py-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <RatingStars rating={review.rating} sizeClass="w-3.5 h-3.5" />
                    <span className="font-rajdhani font-medium text-xs uppercase tracking-[1px] text-[#7a7a6e] tabular-nums shrink-0">
                      {review.dateLabel}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-barlow font-bold text-lg sm:text-xl leading-tight text-black uppercase tracking-tight">
                        {review.title}
                      </h3>

                      <p className="font-outfit text-[15px] leading-[1.68] text-black/85 mt-2 max-w-[66ch]">
                        {review.text}
                      </p>

                      <div className="mt-3.5 flex flex-wrap items-center gap-x-3.5 gap-y-1">
                        <span className="font-rajdhani font-bold text-sm uppercase tracking-[0.8px] text-black">
                          {review.author}
                        </span>
                        {review.location && (
                          <span className="font-outfit text-xs text-[#7a7a6e]">
                            {review.location}
                          </span>
                        )}
                        {review.verified && (
                          <span className="inline-flex items-center gap-1 font-rajdhani font-semibold text-xs uppercase tracking-[1.2px] text-black/75">
                            <Check className="w-3 h-3" />
                            <span>Verified buyer</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {review.photo && (
                      <button
                        type="button"
                        onClick={() => review.photo && onOpenLightbox(review.photo)}
                        aria-label={`Inspect photo uploaded by ${review.author}`}
                        className="w-full max-w-[220px] sm:w-40 h-28 shrink-0 border border-black overflow-hidden bg-white cursor-zoom-in group text-left"
                      >
                        <img
                          alt={`Customer photo by ${review.author}`}
                          src={review.photo}
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="px-5 sm:px-8 lg:px-10 py-14 flex flex-col items-start gap-3">
              <p className="font-outfit text-[15px] text-black/75">
                No reviews match this filter yet.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="font-rajdhani font-medium text-[15px] leading-[1.2] text-black hover:text-[#ff5159] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Show all reviews
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
