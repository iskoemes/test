import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TicketStatus = "Ожидание" | "В работе" | "Готово";

export interface Ticket {
  id: string;
  clientName: string;
  phone?: string;
  device: string;
  issue: string;
  status: TicketStatus;
  date: string;
}

export interface User {
  name: string;
  email: string;
  role: "ADMIN" | "USER";
}

interface AppState {
  // Auth State
  user: User | null;
  login: (user: User) => void;
  logout: () => void;

  // UI State
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;

  // Data & Backend
  tickets: Ticket[];
  searchQuery: string;
  isLoading: boolean;
  
  // Actions
  setSearchQuery: (query: string) => void;
  fetchTickets: () => Promise<void>;
  addTicket: (ticket: Omit<Ticket, "id" | "date" | "status">) => Promise<void>;
  updateTicketStatus: (id: string, status: TicketStatus) => Promise<void>;
  deleteTicket: (id: string) => Promise<void>;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),

      sidebarOpen: true,
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      tickets: [],
      searchQuery: "",
      isLoading: false,

      setSearchQuery: (query) => set({ searchQuery: query }),

      fetchTickets: async () => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/requests");
          if (res.ok) {
            const data = await res.json();
            set({ tickets: data });
          }
        } catch (e) {
          console.error(e);
        } finally {
          set({ isLoading: false });
        }
      },

      addTicket: async (ticketData) => {
        try {
          const res = await fetch("/api/requests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(ticketData),
          });
          if (res.ok) {
            await get().fetchTickets();
          }
        } catch (e) {
          console.error(e);
        }
      },

      updateTicketStatus: async (id, status) => {
        const previousTickets = get().tickets;
        set({
          tickets: previousTickets.map((t) => (t.id === id ? { ...t, status } : t)),
        });

        try {
          const res = await fetch(`/api/requests/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status }),
          });
          if (!res.ok) {
            throw new Error("Failed to update on server");
          }
        } catch (e) {
          console.error(e);
          set({ tickets: previousTickets });
        }
      },

      deleteTicket: async (id) => {
         // TODO:
      },
    }),
    {
      name: "repair-app-storage",
      partialize: (state) => ({ user: state.user, sidebarOpen: state.sidebarOpen }),
    }
  )
);

