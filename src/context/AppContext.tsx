import React, { createContext, useContext, useMemo, useState } from 'react';
import { nannies as seedNannies } from '@/data/nannies';
import { initialChats } from '@/data/mockChats';
import { Booking, Chat, ChatMessage, Nanny, ParentProfile, UserRole } from '@/types';

interface PendingBookingDraft {
  nannyId: string;
  date: string;
  startTime: string;
  endTime: string;
  hours: number;
  address: string;
  kidsCount: number;
  notes: string;
  totalCost: number;
  serviceFee: number;
}

interface AppContextValue {
  isAuthenticated: boolean;
  role: UserRole | null;
  parentProfile: ParentProfile | null;
  nannies: Nanny[];
  bookings: Booking[];
  chats: Chat[];
  pendingBooking: PendingBookingDraft | null;
  setRole: (role: UserRole) => void;
  registerParent: (profile: ParentProfile) => void;
  registerNanny: (name: string) => void;
  logout: () => void;
  setPendingBooking: (draft: PendingBookingDraft) => void;
  confirmBooking: () => Booking | null;
  sendMessage: (chatId: string, text: string) => void;
  getChatForNanny: (nannyId: string) => Chat;
  getNannyById: (id: string) => Nanny | undefined;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRoleState] = useState<UserRole | null>(null);
  const [parentProfile, setParentProfile] = useState<ParentProfile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [pendingBooking, setPendingBookingState] = useState<PendingBookingDraft | null>(null);

  const setRole = (r: UserRole) => setRoleState(r);

  const registerParent = (profile: ParentProfile) => {
    setParentProfile(profile);
    setRoleState('parent');
    setIsAuthenticated(true);
  };

  const registerNanny = (_name: string) => {
    setRoleState('nanny');
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setRoleState(null);
    setParentProfile(null);
  };

  const setPendingBooking = (draft: PendingBookingDraft) => setPendingBookingState(draft);

  const confirmBooking = (): Booking | null => {
    if (!pendingBooking) return null;
    const booking: Booking = {
      id: `b${Date.now()}`,
      status: 'confirmada',
      ...pendingBooking,
    };
    setBookings((prev) => [booking, ...prev]);
    setPendingBookingState(null);
    return booking;
  };

  const getChatForNanny = (nannyId: string): Chat => {
    const existing = chats.find((c) => c.nannyId === nannyId);
    if (existing) return existing;
    const nanny = seedNannies.find((n) => n.id === nannyId);
    const newChat: Chat = {
      id: `c${Date.now()}`,
      nannyId,
      nannyName: nanny?.name ?? 'Niñera',
      nannyAvatar: nanny?.avatar ?? '👩',
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    return newChat;
  };

  const sendMessage = (chatId: string, text: string) => {
    const newMessage: ChatMessage = {
      id: `m${Date.now()}`,
      sender: 'me',
      text,
      timestamp: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit' }),
    };
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, messages: [...c.messages, newMessage] } : c))
    );

    setTimeout(() => {
      setChats((prev) =>
        prev.map((c) =>
          c.id === chatId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: `m${Date.now() + 1}`,
                    sender: 'them' as const,
                    text: 'Perfecto, quedamos así 😊',
                    timestamp: new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit' }),
                  },
                ],
              }
            : c
        )
      );
    }, 1200);
  };

  const getNannyById = (id: string) => seedNannies.find((n) => n.id === id);

  const value = useMemo(
    () => ({
      isAuthenticated,
      role,
      parentProfile,
      nannies: seedNannies,
      bookings,
      chats,
      pendingBooking,
      setRole,
      registerParent,
      registerNanny,
      logout,
      setPendingBooking,
      confirmBooking,
      sendMessage,
      getChatForNanny,
      getNannyById,
    }),
    [isAuthenticated, role, parentProfile, bookings, chats, pendingBooking]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}
