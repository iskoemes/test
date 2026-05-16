"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Wrench, Settings, Search, Bell } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAppStore } from "@/store/useAppStore";
import { motion } from "framer-motion";

const navItems = [
  { name: "Дашборд", href: "/", icon: LayoutDashboard },
  { name: "Заявки", href: "/requests", icon: Wrench },
  { name: "Настройки", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen } = useAppStore();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 240 : 80 }}
      className="hidden md:flex flex-col h-screen border-r border-zinc-800 bg-cards overflow-hidden shrink-0"
    >
      <div className="flex h-16 items-center px-4 mb-4">
        <Wrench className="h-8 w-8 text-accent shrink-0" />
        {sidebarOpen && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="ml-3 font-bold text-lg whitespace-nowrap text-zinc-100"
          >
            Repair<span className="text-accent">Pro</span>
          </motion.span>
        )}
      </div>

      <nav className="flex-1 space-y-2 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center rounded-lg px-3 py-2.5 my-1 transition-all group relative",
                isActive
                  ? "bg-accent/10 text-accent font-medium"
                  : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-100"
              )}
            >
              <item.icon className={cn("h-5 w-5 shrink-0 transition-transform", isActive ? "scale-110" : "group-hover:scale-110")} />
              
              {sidebarOpen && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-3 whitespace-nowrap"
                >
                  {item.name}
                </motion.span>
              )}
            </Link>
          );
        })}
      </nav>
    </motion.aside>
  );
}
