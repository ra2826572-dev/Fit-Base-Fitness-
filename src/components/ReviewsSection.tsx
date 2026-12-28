import React from 'react';
import { Star, ExternalLink } from 'lucide-react';
import { REVIEWS_DATA, GYM_INFO } from '../data/gymData';

interface MarqueeReviewItem {
  id: string;
  author: string;
  subtitle: string;
  initials: string;
  rating: number;
  text: string;
  category: string;
  source: string;
}

const TOP_ROW_REVIEWS: MarqueeReviewItem[] = [
  {
    id: REVIEWS_DATA[0].id,
    author: REVIEWS_DATA[0].author,
    subtitle: REVIEWS_DATA[0].role || 'Fit Base Member',
    initials: REVIEWS_DATA[0].initials,
    rating: REVIEWS_DATA[0].rating,
    text: REVIEWS_DATA[0].text,
    category: 'Beginner Coaching',
    source: 'Google',
  },
  {
    id: REVIEWS_DATA[1].id,
    author: REVIEWS_DATA[1].author,
    subtitle: REVIEWS_DATA[1].role || 'Fitness Enthusiast',
    initials: REVIEWS_DATA[1].initials,
    rating: REVIEWS_DATA[1].rating,
    text: REVIEWS_DATA[1].text,
    category: 'Equipment & Staff',
    source: 'Google',
  },
  {
    id: REVIEWS_DATA[2].id,
    author: REVIEWS_DATA[2].author,
    subtitle: REVIEWS_DATA[2].role || 'Strength Athlete',
    initials: REVIEWS_DATA[2].initials,
    rating: REVIEWS_DATA[2].rating,
    text: REVIEWS_DATA[2].text,
    category: 'AC & Environment',
    source: 'Google',
  },
];

const BOTTOM_ROW_REVIEWS: MarqueeReviewItem[] = [
  {
    id: 'story-usman',
    author: 'Usman Ali',
    subtitle: '6 Months Training · Canal Rd',
    initials: 'UA',
    rating: 5,
    text: 'Consistent heavy lifting at Fit Base and proper coaching helped me pack solid muscle and change my physique.',
    category: 'Muscle Building',
    source: 'Member',
  },
  {
    id: 'story-bilal',
    author: 'Bilal Ahmed',
    subtitle: '4 Months Training · Canal Rd',
    initials: 'BA',
    rating: 5,
    text: 'Lost 12kg with strict cardio discipline and the supportive environment here. Best gym on Canal Road.',
    category: 'Fat Loss Program',
    source: 'Member',
  },
  {
    id: 'story-ali',
    author: 'Ali Raza',
    subtitle: '5 Months Training · Canal Rd',
    initials: 'AR',
    rating: 5,
    text: 'Great climate control and respectful environment. Achieved incredible strength and stamina gains.',
    category: 'Strength & Tone',
    source: 'Member',
  },
];

const ReviewCard: React.FC<{ item: MarqueeReviewItem }> = ({ item }) => (
  <article className="w-[310px] sm:w-[370px] shrink-0 rounded-2xl bg-[#11141C] border border-zinc-800/90 hover:border-[#08C9E8]/55 p-6 flex flex-col justify-between gap-4 transition-colors duration-200 shadow-lg">
    <div>
      {/* Header: Avatar + Name/Subtitle + Source Tag */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-[#080A10] border border-[#08C9E8]/35 flex items-center justify-center text-xs font-bold text-[#08C9E8] shrink-0">
            {item.initials}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-white font-heading truncate">
              {item.author}
            </h3>
            <p className="text-xs text-zinc-400 truncate">
              {item.subtitle}
            </p>
          </div>
        </div>
        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider shrink-0">
          {item.source}
        </span>
      </div>

      {/* Stars */}
      <div className="flex items-center gap-1 text-[#08C9E8] mt-4 mb-3" aria-label={`${item.rating} out of 5 stars`}>
        {[...Array(item.rating)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-[#08C9E8]" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-sm text-zinc-200 leading-relaxed line-clamp-3">
        "{item.text}"
      </p>
    </div>

    {/* Bottom Row: Category Chip & City */}
    <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-3">
      <span className="px-2.5 py-1 rounded-md bg-[#08C9E8]/10 border border-[#08C9E8]/25 text-[#08C9E8] text-xs font-semibold truncate">
        {item.category}
      </span>
      <span className="text-xs text-zinc-400 shrink-0">Faisalabad</span>
    </div>
  </article>
);

export const ReviewsSection: React.FC = () => {
  const topTrack = [...TOP_ROW_REVIEWS, ...TOP_ROW_REVIEWS, ...TOP_ROW_REVIEWS, ...TOP_ROW_REVIEWS];
  const bottomTrack = [...BOTTOM_ROW_REVIEWS, ...BOTTOM_ROW_REVIEWS, ...BOTTOM_ROW_REVIEWS, ...BOTTOM_ROW_REVIEWS];

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-[#080A10] border-t border-zinc-800/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="section-kicker mb-3">Member Feedback</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-white uppercase tracking-tight">
            What Our <span className="text-[#08C9E8]">Members Say</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base num-tabular">
            4.8★ rating across {GYM_INFO.totalReviews} Google reviews on West Canal Road, Faisalabad.
          </p>
        </div>
      </div>

      {/* Dual-Row Infinite Horizontal Marquee */}
      <div className="max-w-[1600px] mx-auto space-y-5 marquee-mask">
        {/* Row 1: Scrolls Left */}
        <div className="marquee-row overflow-hidden py-1">
          <div className="animate-marquee-left gap-5 pr-5">
            {topTrack.map((item, idx) => (
              <ReviewCard key={`top-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Scrolls Right */}
        <div className="marquee-row overflow-hidden py-1">
          <div className="animate-marquee-right gap-5 pr-5">
            {bottomTrack.map((item, idx) => (
              <ReviewCard key={`bottom-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Compact Google Review Action Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex flex-wrap items-center justify-center gap-3.5">
        <a
          href={GYM_INFO.address.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary-athletic min-h-[46px] px-6 py-3 rounded-xl font-extrabold text-sm flex items-center gap-2 cursor-pointer"
        >
          <span className="relative z-10">Read All Reviews on Google</span>
          <ExternalLink className="w-4 h-4 relative z-10" />
        </a>
        <a
          href={GYM_INFO.address.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[46px] px-6 py-3 rounded-xl bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8]/60 text-zinc-200 hover:text-white font-bold text-sm transition-colors cursor-pointer flex items-center justify-center"
        >
          Write a Review
        </a>
      </div>
    </section>
  );
};
