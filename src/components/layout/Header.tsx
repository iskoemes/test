"use client";

import { Bell, LogOut, Menu, Search, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAppStore } from "@/store/useAppStore";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function Header() {
  const { toggleSidebar, searchQuery, setSearchQuery, fetchTickets, user, logout } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-zinc-800 bg-cards/80 backdrop-blur-md px-4 md:px-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="md:flex hidden text-zinc-400">
          <Menu className="h-5 w-5" />
        </Button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Поиск по клиенту или технике..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-64 md:w-80 rounded-md border border-zinc-800 bg-zinc-900/50 pl-9 pr-4 text-sm outline-none transition-all focus:border-accent focus:bg-zinc-900"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative text-zinc-400">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent" />
        </Button>
        <div className="flex items-center gap-3 ml-2 border-l border-zinc-800 pl-4">
          <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-accent">
            <UserIcon className="h-4 w-4" />
          </div>
          <span className="text-sm font-medium hidden sm:block text-zinc-100">{user?.name || "Менеджер"}</span>
          <Button variant="ghost" size="icon" onClick={handleLogout} className="text-zinc-500 hover:text-red-400 ml-1">
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}

