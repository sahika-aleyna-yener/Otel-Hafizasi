import { AnimatePresence } from 'framer-motion';
import { useHotelStore } from './store/hotelStore';
import { getPersonById } from './data/persons';
import { getEventByYear } from './data/events';
import Timeline from './components/Timeline';
import FloorPlan from './components/FloorPlan';
import PersonCard from './components/PersonCard';
import ChatPanel from './components/ChatPanel';
import SearchBar from './components/SearchBar';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

export default function App() {
  const {
    selectedYear, selectedPersonId, selectedRoomId,
    isChatOpen, isSearchOpen, setIsSearchOpen,
  } = useHotelStore();

  const person = selectedPersonId ? getPersonById(selectedPersonId) : null;
  const event = getEventByYear(selectedYear);

  // Dynamic page title
  const pageTitle = person && selectedRoomId
    ? `Oda ${selectedRoomId} — ${person.name}, ${selectedYear} | Otel Hafızası`
    : `${selectedYear} — ${event?.title ?? 'Pera Palas'} | Otel Hafızası`;

  return (
    <ErrorBoundary>
      {/* React 19 native document title support */}
      <title>{pageTitle}</title>
      <meta
        name="description"
        content={event?.description ?? "Pera Palas'ın 1892-1984 yılları arasındaki tarihi konuklarını interaktif kat planı üzerinde keşfedin."}
      />

      <div
        className="flex flex-col h-screen overflow-hidden"
        style={{ background: 'var(--color-cream)' }}
      >
        {/* ── Header ── */}
        <header
          className="flex-shrink-0 flex items-center justify-between px-6 py-3 border-b border-sepia-200 z-20"
          style={{
            background: 'linear-gradient(180deg, var(--color-sepia-100) 0%, var(--color-cream) 100%)',
            minHeight: '56px',
          }}
        >
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span
              className="text-xl"
              style={{ color: 'var(--color-gold)' }}
              aria-hidden="true"
            >
              ✦
            </span>
            <div>
              <h1
                className="font-display font-semibold text-base md:text-lg leading-none tracking-wider"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-sepia-900)', letterSpacing: '0.15em' }}
              >
                OTEL HAFIZASI
              </h1>
              <p className="font-mono text-[10px] text-sepia-400 tracking-widest mt-0.5">
                PERA PALAS · 1892–1984
              </p>
            </div>
          </div>

          {/* Active year indicator */}
          <div className="hidden md:flex items-center gap-3">
            <div
              className="font-mono text-2xl font-bold"
              style={{ color: 'var(--color-gold)', textShadow: '0 0 20px rgba(212,175,55,0.3)' }}
            >
              {selectedYear}
            </div>
            {event && (
              <div className="text-right hidden lg:block">
                <p className="font-body text-xs text-sepia-600 max-w-[200px] leading-tight">
                  {event.title}
                </p>
              </div>
            )}
          </div>

          {/* Search button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-mono text-sepia-500 border border-sepia-300 hover:border-sepia-500 hover:text-sepia-900 transition-all"
          >
            <span>🔍</span>
            <span className="hidden sm:inline">Ara</span>
            <span
              className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded"
              style={{ background: 'var(--color-sepia-100)', color: 'var(--color-sepia-400)' }}
            >
              ⌘K
            </span>
          </button>
        </header>

        {/* ── Main Layout ── */}
        <div className="flex flex-1 overflow-hidden">

          {/* Left Sidebar — Timeline */}
          <aside
            className="flex-shrink-0 w-44 md:w-48 border-r border-sepia-200 overflow-hidden"
            style={{ background: 'var(--color-sepia-50)' }}
          >
            <Timeline />
          </aside>

          {/* Center — Floor Plan */}
          <main className="flex-1 overflow-hidden flex flex-col min-w-0">
            <FloorPlan />

            {/* Period event summary — bottom strip */}
            {event && (
              <div
                className="flex-shrink-0 px-5 py-3 border-t border-sepia-200"
                style={{ background: 'var(--color-sepia-50)' }}
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs text-sepia-400 flex-shrink-0 mt-0.5">
                    {event.year}
                  </span>
                  <div className="min-w-0">
                    <p
                      className="font-body text-xs text-sepia-600 leading-relaxed line-clamp-2"
                    >
                      {event.istanbulContext}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </main>

          {/* Right Panel — PersonCard */}
          <aside
            className="flex-shrink-0 w-72 md:w-80 lg:w-96 border-l border-sepia-200 overflow-hidden"
            style={{ background: 'var(--color-cream)' }}
          >
            <AnimatePresence mode="wait">
              <PersonCard key={selectedPersonId ?? 'empty'} />
            </AnimatePresence>
          </aside>
        </div>

        {/* ── Overlays ── */}
        <AnimatePresence>
          {isChatOpen && <ChatPanel key="chat" />}
        </AnimatePresence>

        <SearchBar />
      </div>
    </ErrorBoundary>
  );
}
