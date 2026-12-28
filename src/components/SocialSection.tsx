import React from 'react';
import { Instagram, Facebook, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export const SocialSection: React.FC = () => {
  const feedImages = [
    {
      img: GYM_INFO.images.hero,
      tag: '#FitBaseFaisalabad',
      caption: 'Late night training energy on Canal Road. Doors open till midnight!',
      likes: '142',
      comments: '18',
    },
    {
      img: GYM_INFO.images.strength,
      tag: '#StrengthTraining',
      caption: 'Heavy dumbbell rows & Olympic power racks built for true progression.',
      likes: '198',
      comments: '24',
    },
    {
      img: GYM_INFO.images.cardio,
      tag: '#CardioZone',
      caption: 'High-stamina conditioning floor in full air-conditioned comfort.',
      likes: '165',
      comments: '12',
    },
    {
      img: GYM_INFO.images.about,
      tag: '#FitnessCommunity',
      caption: 'Consistency is built with the right guidance and right community.',
      likes: '230',
      comments: '31',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="section-kicker mb-3">Stay Connected</div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white tracking-tight uppercase">
            Follow The <span className="text-[#08C9E8]">Fit Base</span> Journey
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base max-w-xl mx-auto">
            Stay connected with Fit Base Fitness Center for workouts, fitness motivation, gym updates and more.
          </p>

          {/* Social Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={GYM_INFO.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8]/60 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors"
              id="social-btn-instagram"
            >
              <Instagram className="w-4 h-4 text-[#08C9E8]" />
              <span>Instagram · @fitbasefitnesscenter</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
            </a>

            <a
              href={GYM_INFO.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8]/60 text-white font-bold text-xs sm:text-sm flex items-center gap-2 transition-colors"
              id="social-btn-facebook"
            >
              <Facebook className="w-4 h-4 text-[#08C9E8]" />
              <span>Facebook · Fit Base Faisalabad</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
            </a>
          </div>
        </div>

        {/* Photo Feed Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {feedImages.map((post, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden bg-[#11141C] border border-zinc-800 hover:border-[#08C9E8]/45 transition-colors shadow-xl aspect-[4/5]"
            >
              <img
                src={post.img}
                alt={post.caption}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A10] via-[#080A10]/35 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute inset-0 p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-[#08C9E8]">
                    {post.tag}
                  </span>
                  <Instagram className="w-4 h-4 text-white/85" />
                </div>

                <div>
                  <p className="text-xs sm:text-sm text-zinc-100 line-clamp-2 leading-relaxed">
                    {post.caption}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center gap-4 text-xs text-zinc-300 font-medium num-tabular">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-[#08C9E8]" />
                      {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5 text-[#08C9E8]" />
                      {post.comments}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
