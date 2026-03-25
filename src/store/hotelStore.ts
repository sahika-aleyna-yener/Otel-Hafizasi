import { create } from 'zustand';
import type { HotelStore, ChatMessage } from '../types';

export const useHotelStore = create<HotelStore>((set) => ({
  selectedYear: 1923,
  selectedRoomId: null,
  selectedPersonId: null,
  activeFloor: 1,
  chatMessages: {},
  isChatOpen: false,
  isSearchOpen: false,
  searchQuery: '',

  setSelectedYear: (year) =>
    set({ selectedYear: year, selectedRoomId: null, selectedPersonId: null, isChatOpen: false }),

  setSelectedRoom: (roomId) => set({ selectedRoomId: roomId }),

  setSelectedPerson: (personId) =>
    set({ selectedPersonId: personId, isChatOpen: false }),

  setActiveFloor: (floor) => set({ activeFloor: floor }),

  addChatMessage: (personId, message: ChatMessage) =>
    set((state) => ({
      chatMessages: {
        ...state.chatMessages,
        [personId]: [...(state.chatMessages[personId] ?? []), message],
      },
    })),

  clearChat: (personId) =>
    set((state) => ({
      chatMessages: { ...state.chatMessages, [personId]: [] },
    })),

  setIsChatOpen: (open) => set({ isChatOpen: open }),

  setIsSearchOpen: (open) => set({ isSearchOpen: open }),

  setSearchQuery: (query) => set({ searchQuery: query }),
}));
