import { motion, AnimatePresence } from 'framer-motion';
import { useHotelStore } from '../../store/hotelStore';
import { getPersonById } from '../../data/persons';
import { getRoomsForYear } from '../../data/rooms';
import { analytics } from '../../analytics/tracker';
import type { Document } from '../../types';

const docTypeIcon: Record<Document['type'], string> = {
  photograph: '📷',
  letter: '✉️',
  record: '📋',
  newspaper: '📰',
  telegram: '⚡',
  diary: '📓',
};

export default function PersonCard() {
  const {
    selectedPersonId, selectedRoomId, selectedYear,
    setSelectedPerson, setSelectedRoom, setIsChatOpen,
  } = useHotelStore();

  const person = selectedPersonId ? getPersonById(selectedPersonId) : null;

  const roomData = selectedRoomId
    ? getRoomsForYear(selectedYear).find((r) => r.roomId === selectedRoomId)
    : null;

  const handleClose = () => {
    setSelectedPerson(null);
    setSelectedRoom(null);
  };

  const handleOpenChat = () => {
    if (person) {
      setIsChatOpen(true);
      analytics.chatStarted(person.name);
    }
  };

  const handleShare = async () => {
    if (!person || !selectedRoomId) return;
    const text = `Pera Palas'ta oda ${selectedRoomId}'de kim kaldı? ${selectedYear} yılına gidelim... — Otel Hafızası`;
    if (navigator.share) {
      await navigator.share({ title: 'Otel Hafızası', text });
    } else {
      await navigator.clipboard.writeText(text);
      // Could add a toast notification here
    }
  };

  return (
    <AnimatePresence>
      {person && (
        <motion.aside
          key={person.id}
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="h-full flex flex-col overflow-hidden border-l border-sepia-200 bg-cream"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          {/* ── Header ── */}
          <div
            className="flex-shrink-0 px-5 py-4 border-b border-sepia-200"
            style={{ background: 'linear-gradient(180deg, var(--color-sepia-100) 0%, var(--color-cream) 100%)' }}
          >
            <div className="flex items-start justify-between mb-3">
              {/* Close */}
              <button
                onClick={handleClose}
                className="text-sepia-400 hover:text-sepia-700 transition-colors text-xl leading-none"
                aria-label="Kapat"
              >
                ×
              </button>
              {/* Share */}
              <button
                onClick={handleShare}
                className="text-sepia-400 hover:text-sepia-700 transition-colors text-xs font-mono uppercase tracking-wider"
              >
                Paylaş ↗
              </button>
            </div>

            {/* Initials + name */}
            <div className="flex items-center gap-4">
              <div
                className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold border-2"
                style={{
                  fontFamily: 'var(--font-display)',
                  background: 'var(--color-gold)',
                  borderColor: '#B8960A',
                  color: 'var(--color-dark)',
                  boxShadow: '0 2px 8px rgba(212,175,55,0.35)',
                }}
              >
                {person.initials}
              </div>
              <div>
                <h2
                  className="font-display text-lg font-semibold leading-tight text-sepia-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {person.name}
                </h2>
                <p className="text-xs text-sepia-500 mt-0.5 font-body">{person.role}</p>
              </div>
            </div>

            {/* Room + year badge */}
            {selectedRoomId && (
              <div className="flex gap-2 mt-3">
                <span className="font-mono text-xs px-2 py-0.5 bg-dark text-gold rounded-sm">
                  Oda {selectedRoomId}
                </span>
                <span className="font-mono text-xs px-2 py-0.5 bg-sepia-200 text-sepia-700 rounded-sm">
                  {selectedYear}
                </span>
              </div>
            )}
          </div>

          {/* ── Scrollable content ── */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {/* Quote */}
            <section>
              <blockquote
                className="italic text-base leading-relaxed text-sepia-800 border-l-2 pl-3"
                style={{ borderColor: 'var(--color-gold)', fontFamily: 'var(--font-body)' }}
              >
                "{person.quote}"
              </blockquote>
              <p className="text-xs text-sepia-400 mt-1.5 font-mono">— {person.quoteSource}</p>
            </section>

            <div className="ornament-divider">
              <span className="text-sepia-300 text-xs">✦</span>
            </div>

            {/* Room context */}
            {roomData?.context && (
              <section>
                <h3 className="font-mono text-[10px] uppercase tracking-widest text-sepia-500 mb-2">
                  Bu Odada Ne Oldu?
                </h3>
                <p className="text-sm leading-relaxed text-sepia-700" style={{ fontFamily: 'var(--font-body)' }}>
                  {roomData.context}
                </p>
              </section>
            )}

            {/* Bio */}
            <section>
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-sepia-500 mb-2">
                Dönem Bağlamı
              </h3>
              <p className="text-sm leading-relaxed text-sepia-700" style={{ fontFamily: 'var(--font-body)' }}>
                {person.bio}
              </p>
            </section>

            <div className="ornament-divider">
              <span className="text-sepia-300 text-xs">✦</span>
            </div>

            {/* Documents */}
            <section>
              <h3 className="font-mono text-[10px] uppercase tracking-widest text-sepia-500 mb-2">
                Belgeler ve Kaynaklar
              </h3>
              <ul className="space-y-1.5">
                {person.documents.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs">
                    <span className="text-base leading-none">{docTypeIcon[doc.type]}</span>
                    <span className="flex-1">
                      <span className="font-body text-sepia-800">{doc.title}</span>
                      <br />
                      <span className="text-sepia-400 font-mono text-[10px]">{doc.archiveSource}</span>
                    </span>
                    <a
                      href={doc.url ?? '#'}
                      className="text-sepia-500 hover:text-gold transition-colors whitespace-nowrap"
                      onClick={(e) => !doc.url && e.preventDefault()}
                    >
                      Arşiv →
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* ── Chat CTA ── */}
          <div className="flex-shrink-0 px-5 py-4 border-t border-sepia-200">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenChat}
              className="w-full py-3 font-display text-sm font-semibold tracking-wide transition-all duration-200"
              style={{
                fontFamily: 'var(--font-display)',
                background: 'var(--color-dark)',
                color: 'var(--color-gold)',
                border: '1px solid rgba(212,175,55,0.3)',
              }}
            >
              {person.name.split(' ')[0]} ile Konuş
            </motion.button>
          </div>
        </motion.aside>
      )}

      {/* Empty state */}
      {!person && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="h-full flex flex-col items-center justify-center px-6 text-center"
        >
          <div
            className="w-16 h-16 rounded-full border-2 border-sepia-200 flex items-center justify-center mb-4 text-2xl"
            style={{ color: 'var(--color-sepia-300, #D4B878)' }}
          >
            ✦
          </div>
          <p className="font-display text-lg text-sepia-400 italic leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
            Bir oda seçin
          </p>
          <p className="font-body text-xs text-sepia-300 mt-2">
            Tarihi konukları keşfetmek için kat planında altın odaları tıklayın.
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
