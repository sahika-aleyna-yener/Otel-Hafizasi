import { motion } from 'framer-motion';
import { useHotelStore } from '../../store/hotelStore';
import { historicalEvents } from '../../data/events';
import { analytics } from '../../analytics/tracker';

export default function Timeline() {
  const { selectedYear, setSelectedYear } = useHotelStore();

  const handleSelect = (year: number) => {
    setSelectedYear(year);
    analytics.periodChanged(year);
  };

  return (
    <nav className="flex flex-col h-full overflow-y-auto py-4">
      {/* Header */}
      <div className="px-4 mb-6">
        <div className="font-mono text-[10px] text-sepia-400 uppercase tracking-[0.2em] mb-1">
          Dönemler
        </div>
        <div className="ornament-divider">
          <span className="text-sepia-300 text-xs">✦</span>
        </div>
      </div>

      {/* Timeline items */}
      <ol className="relative flex flex-col gap-1 px-3">
        {/* Vertical line */}
        <div
          className="absolute left-[22px] top-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(to bottom, transparent, var(--color-sepia-300, #D4B878) 10%, var(--color-sepia-300, #D4B878) 90%, transparent)' }}
        />

        {historicalEvents.map((event, idx) => {
          const isActive = event.year === selectedYear;
          const isPast = event.year < selectedYear;

          return (
            <motion.li
              key={event.year}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08 }}
            >
              <motion.button
                onClick={() => handleSelect(event.year)}
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className={`
                  relative flex items-start gap-3 w-full text-left px-2 py-3 rounded
                  transition-colors duration-200
                  ${isActive
                    ? 'text-sepia-900'
                    : isPast
                    ? 'text-sepia-400 hover:text-sepia-700'
                    : 'text-sepia-500 hover:text-sepia-700'
                  }
                `}
              >
                {/* Timeline dot */}
                <span
                  className={`
                    relative z-10 mt-0.5 flex-shrink-0 rounded-full border-2 transition-all duration-300
                    ${isActive
                      ? 'w-3.5 h-3.5 border-gold bg-gold'
                      : 'w-2.5 h-2.5 border-sepia-300 bg-cream hover:border-sepia-500'
                    }
                  `}
                  style={isActive ? {
                    boxShadow: '0 0 0 3px rgba(212,175,55,0.25)',
                  } : undefined}
                />

                <span className="flex flex-col gap-0.5 min-w-0">
                  {/* Year */}
                  <span
                    className={`
                      font-mono text-sm font-bold leading-none
                      ${isActive ? 'text-gold' : ''}
                    `}
                  >
                    {event.year}
                  </span>

                  {/* Title */}
                  <span
                    className={`
                      font-body text-xs leading-tight
                      ${isActive ? 'opacity-100' : 'opacity-70'}
                    `}
                  >
                    {event.title.split(':')[0]}
                  </span>
                </span>

                {/* Active indicator */}
                {isActive && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute left-0 inset-y-0 w-0.5 rounded-full bg-gold"
                  />
                )}
              </motion.button>
            </motion.li>
          );
        })}
      </ol>

      {/* Footer ornament */}
      <div className="mt-auto px-4 pt-6">
        <div className="ornament-divider">
          <span className="text-sepia-300 text-xs">✦</span>
        </div>
        <p className="font-body text-[10px] text-sepia-400 italic text-center mt-2 leading-tight">
          1892 — 1984
        </p>
      </div>
    </nav>
  );
}
