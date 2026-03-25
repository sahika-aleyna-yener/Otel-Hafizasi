// Core domain types for Otel Hafızası

export type RoomState = 'empty' | 'occupied' | 'famous';

export interface Document {
  title: string;
  type: 'photograph' | 'letter' | 'record' | 'newspaper' | 'telegram' | 'diary';
  archiveSource: string;
  url?: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  nationality: string;
  initials: string;
  quote: string;
  quoteSource: string;
  bio: string;
  documents: Document[];
  yearsStayed: number[];
}

export interface Room {
  roomId: string;
  floor: number;
  state: RoomState;
  personId?: string;
  context?: string;
}

export interface RoomYear {
  roomId: string;
  year: number;
  state: RoomState;
  personId?: string;
  context?: string;
}

export interface HistoricalEvent {
  year: number;
  title: string;
  description: string;
  significance: string;
  istanbulContext: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface HotelStore {
  selectedYear: number;
  selectedRoomId: string | null;
  selectedPersonId: string | null;
  activeFloor: number;
  chatMessages: Record<string, ChatMessage[]>;
  isChatOpen: boolean;
  isSearchOpen: boolean;
  searchQuery: string;

  setSelectedYear: (year: number) => void;
  setSelectedRoom: (roomId: string | null) => void;
  setSelectedPerson: (personId: string | null) => void;
  setActiveFloor: (floor: number) => void;
  addChatMessage: (personId: string, message: ChatMessage) => void;
  clearChat: (personId: string) => void;
  setIsChatOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
}
