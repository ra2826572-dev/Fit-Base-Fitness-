import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Navigation, Flame } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface MobileStickyBarProps {
  onOpenJoin: () => void;
  onOpenDirections: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenJoin }) => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#080A10]/95 border-t border-zinc-800/90 backdrop-blur-xl px-2.5 pt-2 pb-safe shadow-2xl">
      <div className="grid grid-cols-3 gap-2">
        {/* Call Button */}
        <a
          href={`tel:${GYM_INFO.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#11141C] border border-zinc-800 text-zinc-100 active:bg-zinc-800 transition-colors min-h-[44px]"
          id="mobile-sticky-call"
        >
          <Phone className="w-4 h-4 text-[#08C9E8] shrink-0" />
          <span className="text-xs font-bold tracking-wide">CALL</span>
        </a>

        {/* Location Link */}
        <Link
          to="/location"
          className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-[#11141C] border border-zinc-800 text-zinc-100 active:bg-zinc-800 transition-colors min-h-[44px]"
          id="mobile-sticky-directions"
        >
          <Navigation className="w-4 h-4 text-[#08C9E8] shrink-0" />
          <span className="text-xs font-bold tracking-wide">LOCATION</span>
        </Link>

        {/* Join Now CTA */}
        <button
          onClick={onOpenJoin}
          className="btn-primary-athletic flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl font-extrabold min-h-[44px] cursor-pointer"
          id="mobile-sticky-join"
        >
          <Flame className="w-4 h-4 shrink-0 relative z-10" />
          <span className="text-xs font-extrabold tracking-wide relative z-10">JOIN NOW</span>
        </button>
      </div>
    </div>
  );
};
