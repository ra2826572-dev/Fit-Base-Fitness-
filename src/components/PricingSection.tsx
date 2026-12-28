import React from 'react';
import { 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

interface PricingSectionProps {
  onOpenJoin: (planTitle: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenJoin }) => {
  const plans = [
    {
      name: 'Monthly Plan',
      duration: '1 Month',
      price: '4,500',
      monthlyPrice: null,
      badge: null,
      recommended: false,
      features: [
        'Full gym floor access',
        'Locker & hot shower facility',
      ],
    },
    {
      name: 'Quarterly Plan',
      duration: '3 Months',
      price: '12,000',
      monthlyPrice: 'Rs. 4,000 / month',
      badge: 'Save Rs. 1,500',
      recommended: false,
      features: [
        'Full gym floor access',
        'Locker & hot shower facility',
        'Free fitness assessment',
        '1 Free personal coaching session',
        'Priority booking',
      ],
    },
    {
      name: 'Yearly Plan',
      duration: '12 Months',
      price: '40,000',
      monthlyPrice: 'Rs. 3,333 / month',
      badge: 'Save Rs. 14,000',
      recommended: true,
      features: [
        'Full year unlimited access',
        'Locker & hot shower facility',
        'Customized workout guidance',
        'Guest pass privileges',
        'Save Rs. 14,000 vs monthly',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3.5 py-1 rounded-full bg-[#11141C] border border-[#08C9E8]/35 text-[#08C9E8] text-xs font-bold tracking-widest uppercase inline-block mb-3">
            MEMBERSHIP PLANS
          </span>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            SIMPLE PRICING. <span className="text-[#08C9E8]">NO HIDDEN FEES.</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base">
            Choose a plan that fits your schedule and start training at Faisalabad's premier fitness facility.
          </p>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 relative ${
                plan.recommended
                  ? 'bg-[#11141C] border-2 border-[#08C9E8] shadow-2xl shadow-[#08C9E8]/15'
                  : 'bg-[#11141C] border border-zinc-800/90 hover:border-zinc-700'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#08C9E8] text-[#080A10] text-xs font-black uppercase tracking-wider shadow-lg whitespace-nowrap">
                  Recommended Plan
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pt-1">
                  <h3 className="text-xl font-bold font-heading text-white uppercase">
                    {plan.name}
                  </h3>
                  {plan.badge && (
                    <span className="text-[11px] font-bold text-[#08C9E8] bg-[#08C9E8]/10 border border-[#08C9E8]/35 px-2.5 py-1 rounded-md uppercase tracking-wide whitespace-nowrap">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="my-6 pb-6 border-b border-zinc-800">
                  <div className="flex items-start">
                    <span className="text-sm font-bold text-zinc-300 mt-2 mr-1">Rs.</span>
                    <span className="text-5xl font-black font-heading text-white tracking-tight">
                      {plan.price}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm text-zinc-400 block mt-2 font-medium">
                    {plan.monthlyPrice ? `${plan.monthlyPrice} · ${plan.duration}` : '1 month, no commitment'}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 text-sm text-zinc-200">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#08C9E8] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenJoin(`${plan.name} (Rs. ${plan.price})`)}
                className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  plan.recommended
                    ? 'bg-[#08C9E8] text-[#080A10] hover:bg-[#29d6f2] shadow-lg shadow-[#08C9E8]/20'
                    : 'bg-[#080A10] text-white hover:bg-[#08C9E8] hover:text-[#080A10] border border-zinc-700 hover:border-[#08C9E8]'
                }`}
              >
                <span>Join Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center text-xs sm:text-sm text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          * Note: Personal training charges are separate. Joining fee: Rs. 2,000. Prices include all applicable taxes and there are no hidden charges.
        </div>

      </div>
    </section>
  );
};
