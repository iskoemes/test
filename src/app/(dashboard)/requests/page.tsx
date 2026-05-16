"use client";

import { useState } from "react";
import { useAppStore, Ticket } from "@/store/useAppStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CreateRequestModal } from "@/components/requests/CreateRequestModal";
import { RequestDetailsModal } from "@/components/requests/RequestDetailsModal";
import { motion } from "framer-motion";
import { Plus, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { cn } from "@/utils/cn";

const TABS = [
  { id: "All", label: "Все заявки" },
  { id: "Ожидание", label: "Ожидают" },
  { id: "В работе", label: "В работе" },
  { id: "Готово", label: "Завершено" },
];

export default function RequestsPage() {
  const { tickets, searchQuery, user } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [activeTab, setActiveTab] = useState("All");

  const displayTickets = user?.role === "USER" ? tickets.filter(t => t.clientName === user.name) : tickets;

  const filteredTickets = displayTickets.filter(
    (t) => {
      const matchesSearch = t.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            t.device.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTab = activeTab === "All" || t.status === activeTab;
      return matchesSearch && matchesTab;
    }
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Заявки</h1>
          <p className="text-zinc-400">Список всех заявок на ремонт техники.</p>
        </div>
        <Button className="gap-2 shrink-0" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          <span>Новая заявка</span>
        </Button>
      </div>

      <div className="flex items-center space-x-1 rounded-lg bg-zinc-900/50 p-1 w-max">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "relative px-4 py-1.5 text-sm font-medium rounded-md transition-colors",
              activeTab === tab.id ? "text-zinc-100" : "text-zinc-400 hover:text-zinc-200"
            )}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-zinc-800 rounded-md"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-zinc-800 bg-cards overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-900/50 text-zinc-400 border-b border-zinc-800">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">ID заявки</th>
                <th scope="col" className="px-6 py-4 font-medium">Клиент</th>
                <th scope="col" className="px-6 py-4 font-medium">Устройство</th>
                <th scope="col" className="px-6 py-4 font-medium">Статус</th>
                <th scope="col" className="px-6 py-4 font-medium">Дата создания</th>
                <th scope="col" className="px-6 py-4 font-medium text-right">Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket, index) => (
                <motion.tr
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={ticket.id}
                  onClick={() => setSelectedTicket(ticket)}
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4 font-medium text-accent">
                    <Link href={`/requests/${ticket.id}`}>{ticket.id}</Link>
                  </td>
                  <td className="px-6 py-4 text-zinc-100 font-medium hover:underline">
                    <Link href={`/clients/${encodeURIComponent(ticket.clientName)}`}>{ticket.clientName}</Link>
                  </td>
                  <td className="px-6 py-4 text-zinc-300">{ticket.device}</td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        ticket.status === "Готово" ? "success" :
                        ticket.status === "В работе" ? "warning" : "secondary"
                      }
                    >
                      {ticket.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {new Date(ticket.date).toLocaleDateString('ru-RU')}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </td>
                </motion.tr>
              ))}
              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-zinc-500">
                    Заявок не найдено.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <CreateRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <RequestDetailsModal isOpen={!!selectedTicket} onClose={() => setSelectedTicket(null)} ticket={selectedTicket} />
    </div>
  );
}
