import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHotelStore } from '../../store/hotelStore';
import { persons } from '../../data/persons';
import { historicalEvents } from '../../data/events';
import { roomYearData } from '../../data/rooms';
import { analytics } from '../../analytics/tracker';

interface SearchResult {
  type: 'person' | 'period';
  label: string;
  sublabel: string;
  personId?: string;
  year?: number;
  roomId?: string;
}

function searchAll(query: string): SearchResult[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  const results: SearchResult[] = [];

  // Search persons
  for (const person of persons) {
    if (
      person.name.toLowerCase().includes(q) ||
      person.role.toLowerCase().includes(q) ||
      person.nationality.toLowerCase().includes(q)
    ) {
      // Find their most famous room
      const roomEntry = roomYearData.find(
        (r) => r.personId === person.id && r.state === 'famous',
      );
      results.push({
        type: 'person',
        label: person.name,
        sublabel: roomEntry ? `Oda ${roomEntry.roomId} · ${roomEntry.year}` : person.role,
        personId: person.id,
        year: roomEntry?.year,
        roomId: roomEntry?.roomId,
      });
    }
  }

  // Search periods
  for (const event of historicalEvents) {
    if (
      String(event.year).includes(q) ||
      event.title.toLowerCase().includes(q) ||
      event.description.toLowerCase().includes(q)
    ) {
      results.push({
        type: 'period',
        label: String(event.year),
        sublabel: event.title,
        year: event.year,
      });
    }
  }

  // Search by room number
  if (/^\d{3}$/.test(query.trim())) {
    const roomNum = query.trim();
    const found = roomYearData.filter((r) => r.roomId === roomNum);
    for (const r of found) {
      if (r.personId) {
        const p = persons.find((p) => p.id === r.personId);
        if (p) {
          results.push({
            type: 'person',
            label: `Oda ${roomNum}`,
            sublabel: `${p.name} · ${r.year}`,
            personId: p.id,
            year: r.year,
            roomId: roomNum,
          });
        }
      }
    }
  }

  return results.slice(0, 8);
}

export default function SearchBar() {
  const {
    isSearchOpen, setIsSearchOpen,
    setSelectedYear, setSelectedRoom, setSelectedPerson,
    setActiveFloor,
  } = useHotelStore();

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [showFamous, setShowFamous] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [setIsSearchOpen]);

  // Focus input when open
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  const handleQueryChange = (q: string) => {
    setQuery(q);
    const res = searchAll(q);
    setResults(res);
    if (q.trim()) analytics.searchPerformed(q);
  };

  const handleSelect = (result: SearchResult) => {
    if (result.year) setSelectedYear(result.year);
    if (result.roomId) {
      setSelectedRoom(result.roomId);
      const floor = parseInt(result.roomId[0]);
      if (!isNaN(floor)) setActiveFloor(floor);
    }
    if (result.personId) setSelectedPerson(result.personId);
    setIsSearchOpen(false);
  };

  const famousResults: SearchResult[] = showFamous
    ? persons.map((p) => {
        const entry = roomYearData.find((r) => r.personId === p.id && r.state === 'famous');
        return {
          type: 'person' as const,
          label: p.name,
          sublabel: entry ? `Oda ${entry.roomId} · ${entry.year}` : p.role,
          personId: p.id,
          year: entry?.year,
          roomId: entry?.roomId,
        };
      })
    : [];

  const displayResults = query ? results : famousResults;

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4"
          style={{ backgroundColor: 'rgba(26,15,10,0.7)', backdropFilter: 'blur(4px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setIsSearchOpen(false); }}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="w-full max-w-lg overflow-hidden"
            style={{
              background: 'var(--color-cream)',
              border: '1px solid var(--color-sepia-200)',
              boxShadow: '0 20px 60px rgba(26,15,10,0.4)',
            }}
          >
            {/* Input row */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-sepia-200">
              <span className="text-sepia-400 text-sm">🔍</span>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Konuk adı, yıl veya oda numarası…"
                className="flex-1 bg-transparent outline-none text-sm text-sepia-900 placeholder-sepia-400"
                style={{ fontFamily: 'var(--font-body)' }}
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-xs font-mono text-sepia-400 hover:text-sepia-700"
              >
                ESC
              </button>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-sepia-100">
              <button
                onClick={() => setShowFamous(!showFamous)}
                className={`text-xs font-mono px-2 py-0.5 rounded-sm transition-all ${
                  showFamous
                    ? 'bg-dark text-gold'
                    : 'text-sepia-500 border border-sepia-300 hover:border-sepia-500'
                }`}
              >
                ★ Tüm Ünlü Konuklar
              </button>
              <span className="text-sepia-300 text-xs">|</span>
              <span className="text-xs text-sepia-400 font-mono">⌘K</span>
            </div>

            {/* Results */}
            {displayResults.length > 0 ? (
              <ul className="py-1 max-h-64 overflow-y-auto">
                {displayResults.map((r, i) => (
                  <li key={i}>
                    <button
                      onClick={() => handleSelect(r)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-sepia-100 transition-colors"
                    >
                      <span className="text-base">
                        {r.type === 'person' ? '👤' : '📅'}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-body text-sepia-900 truncate">
                          {r.label}
                        </span>
                        <span className="block text-xs font-mono text-sepia-400 truncate">
                          {r.sublabel}
                        </span>
                      </span>
                      <span className="text-sepia-300 text-xs">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : query ? (
              <div className="px-4 py-6 text-center">
                <p className="font-body text-sm text-sepia-400 italic">
                  Bu dönemde kayıt bulunamadı.
                </p>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
