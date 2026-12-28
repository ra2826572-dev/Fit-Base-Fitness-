import React from 'react';

export const TimetableSection: React.FC = () => {
  const schedule = [
    {
      category: 'General Gym Access (Men)',
      timing: '6:00 AM – 12:00 AM (Daily)',
      details: 'Full floor access, all equipment, free weights & cardio bays.',
      status: 'Open Daily',
    },
    {
      category: 'Dedicated Ladies Timing',
      timing: 'Contact Front Desk for Slots',
      details: 'Private, secure environment with female trainers available upon request.',
      status: 'Special Slots',
    },
    {
      category: 'Personal Training Sessions',
      timing: 'By Appointment (Flexible)',
      details: '1-on-1 coaching scheduled around your work and daily availability.',
      status: 'Bookable',
    },
    {
      category: 'Group Conditioning & HIIT',
      timing: 'Evening Sessions (6 PM & 8 PM)',
      details: 'High-energy metabolic conditioning and strength circuits.',
      status: 'Daily Active',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#080A10] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="section-kicker mb-3">Timetable & Schedule</div>
          <h2 className="text-3xl sm:text-4xl font-black font-heading text-white uppercase tracking-tight">
            Train On Your <span className="text-[#08C9E8]">Own Schedule.</span>
          </h2>
          <p className="mt-3 text-zinc-300 text-sm sm:text-base">
            Open 18 hours daily, 365 days a year with structured sessions for all fitness levels.
          </p>
        </div>

        {/* Timetable List */}
        <div className="max-w-4xl mx-auto bg-[#11141C] border border-zinc-800/90 rounded-2xl overflow-hidden shadow-xl">
          <div className="divide-y divide-zinc-800/80">
            {schedule.map((item, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-900/40 transition-colors"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-bold font-heading text-white uppercase">
                    {item.category}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {item.details}
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0 num-tabular">
                  <span className="text-sm font-bold text-[#08C9E8] whitespace-nowrap">
                    {item.timing}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wide whitespace-nowrap">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
