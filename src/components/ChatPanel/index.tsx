import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHotelStore } from '../../store/hotelStore';
import { getPersonById } from '../../data/persons';
import { getRoomsForYear } from '../../data/rooms';
import { sendChatMessage } from '../../api/claude';
import { analytics } from '../../analytics/tracker';
import type { ChatMessage } from '../../types';

const QUICK_QUESTIONS = [
  'Bu odada ne kadar kaldınız?',
  'O günlerde İstanbul nasıldı?',
  'Pera Palas hakkında ne düşünürsünüz?',
  'O dönemde sizi en çok ne etkiledi?',
];

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function ChatPanel() {
  const {
    selectedPersonId, selectedYear, selectedRoomId,
    isChatOpen, setIsChatOpen,
    chatMessages, addChatMessage, clearChat,
  } = useHotelStore();

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const person = selectedPersonId ? getPersonById(selectedPersonId) : null;
  const messages: ChatMessage[] = person ? (chatMessages[person.id] ?? []) : [];

  const roomData = selectedRoomId
    ? getRoomsForYear(selectedYear).find((r) => r.roomId === selectedRoomId)
    : null;

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input when opened
  useEffect(() => {
    if (isChatOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isChatOpen]);

  // Send opening greeting when first opened
  useEffect(() => {
    if (isChatOpen && person && messages.length === 0) {
      const greeting: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: `Pera Palas, ${selectedYear}. ${person.name.split(' ').pop() ?? person.name} olarak odanızı bekliyorum... Ne bilmek istersiniz?`,
        timestamp: Date.now(),
      };
      addChatMessage(person.id, greeting);
    }
  }, [isChatOpen, person?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const sendMessage = async (text: string) => {
    if (!person || !text.trim() || isLoading) return;
    setError(null);

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    };
    addChatMessage(person.id, userMsg);
    setInput('');
    setIsLoading(true);

    analytics.chatMessageSent(person.name, messages.length);

    try {
      const history = messages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .slice(-8) // last 8 messages for context
        .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }));

      const response = await sendChatMessage({
        question: text.trim(),
        personName: person.name,
        year: selectedYear,
        roomContext: roomData?.context ?? '',
        history,
      });

      const assistantMsg: ChatMessage = {
        id: generateId(),
        role: 'assistant',
        content: response.answer,
        timestamp: Date.now(),
      };
      addChatMessage(person.id, assistantMsg);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bağlantı hatası oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!isChatOpen || !person) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-stretch justify-end"
      style={{ backgroundColor: 'rgba(26,15,10,0.6)' }}
      onClick={(e) => { if (e.target === e.currentTarget) setIsChatOpen(false); }}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className="w-full max-w-md flex flex-col"
        style={{ background: 'var(--color-dark)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex-shrink-0 flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: 'rgba(212,175,55,0.2)' }}
        >
          <div>
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: 'var(--color-gold)' }}
              />
              <span
                className="font-display font-semibold"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-gold)' }}
              >
                {person.name}
              </span>
            </div>
            <p
              className="text-xs mt-0.5 font-mono"
              style={{ color: 'rgba(212,175,55,0.5)' }}
            >
              Oda {selectedRoomId} · {selectedYear}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => { clearChat(person.id); }}
              className="text-xs font-mono transition-colors"
              style={{ color: 'rgba(212,175,55,0.5)' }}
              title="Yeni sohbet"
            >
              Yeni ↺
            </button>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-xl leading-none transition-colors"
              style={{ color: 'rgba(212,175,55,0.5)' }}
              aria-label="Kapat"
            >
              ×
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2.5 rounded text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'text-right'
                    : 'italic'
                }`}
                style={{
                  fontFamily: 'var(--font-body)',
                  background: msg.role === 'user'
                    ? 'rgba(245,237,216,0.12)'
                    : 'rgba(212,175,55,0.08)',
                  color: msg.role === 'user'
                    ? 'var(--color-sepia-100)'
                    : 'var(--color-sepia-200)',
                  border: msg.role === 'assistant'
                    ? '1px solid rgba(212,175,55,0.15)'
                    : '1px solid rgba(245,237,216,0.1)',
                }}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div
                className="px-4 py-3 rounded"
                style={{
                  background: 'rgba(212,175,55,0.08)',
                  border: '1px solid rgba(212,175,55,0.15)',
                }}
              >
                <div className="flex gap-1.5 items-center">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Error */}
          {error && (
            <div
              className="text-xs px-3 py-2 rounded font-mono"
              style={{ background: 'rgba(180,40,40,0.2)', color: '#ff8080', border: '1px solid rgba(180,40,40,0.3)' }}
            >
              ⚠ {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick questions */}
        {messages.length <= 2 && (
          <div
            className="flex-shrink-0 px-4 pb-2 flex flex-wrap gap-1.5"
            style={{ borderTop: '1px solid rgba(212,175,55,0.1)', paddingTop: '0.5rem' }}
          >
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                disabled={isLoading}
                className="text-xs px-3 py-1 rounded-full transition-all duration-150 disabled:opacity-40"
                style={{
                  fontFamily: 'var(--font-body)',
                  background: 'rgba(212,175,55,0.08)',
                  color: 'rgba(212,175,55,0.7)',
                  border: '1px solid rgba(212,175,55,0.2)',
                }}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex-shrink-0 flex gap-2 px-4 py-3"
          style={{ borderTop: '1px solid rgba(212,175,55,0.15)' }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Sorunuzu yazın…"
            disabled={isLoading}
            className="flex-1 px-3 py-2 text-sm outline-none transition-all disabled:opacity-50"
            style={{
              fontFamily: 'var(--font-body)',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(212,175,55,0.2)',
              color: 'var(--color-sepia-100)',
            }}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="px-4 py-2 text-sm font-mono transition-all duration-200 disabled:opacity-40"
            style={{
              background: 'var(--color-gold)',
              color: 'var(--color-dark)',
            }}
          >
            →
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
