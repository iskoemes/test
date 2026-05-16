"use client";

import { useState } from "react";
import { useAppStore, Ticket } from "@/store/useAppStore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { RequestDetailsModal } from "@/components/requests/RequestDetailsModal";
import { CopyCheck, ClipboardList, Clock, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { tickets, searchQuery, user } = useAppStore();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  if (user?.role === "USER") {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Добро пожаловать, {user.name}!</h1>
        <p className="text-zinc-400">Перейдите во вкладку "Заявки", чтобы отследить статус ремонта или создать новую заявку.</p>
      </div>
    );
  }

  const filteredTickets = tickets.filter(
    (t) =>
      t.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.device.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const inProgress = tickets.filter(t => t.status === "В работе").length;
  const pending = tickets.filter(t => t.status === "Ожидание").length;
  const completed = tickets.filter(t => t.status === "Готово").length;

  const stats = [
    { title: "Всего заявок", value: tickets.length, icon: ClipboardList, color: "text-blue-500" },
    { title: "В работе", value: inProgress, icon: Clock, color: "text-warning" },
    { title: "Завершено", value: completed, icon: CheckCircle2, color: "text-success" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Обзор</h1>
        <p className="text-zinc-400">Статистика по сервис-центру за последний месяц.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-zinc-400">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-zinc-100 mt-8 mb-4">
        Последние обновления
      </h2>
      
      <div className="flex flex-col gap-3">
        {filteredTickets.slice(0, 5).map((ticket, i) => (
          <motion.div
            key={ticket.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 + 0.3 }}
            onClick={() => setSelectedTicket(ticket)}
            className="flex items-center justify-between p-4 rounded-xl border border-zinc-800 bg-cards hover:bg-zinc-800/40 transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-zinc-800/50">
                <CopyCheck className="w-5 h-5 text-zinc-400" />
              </div>
              <div>
                <p className="font-medium text-zinc-100">{ticket.device}</p>
                <p className="text-sm text-zinc-400">{ticket.clientName} • {ticket.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-zinc-500 hidden sm:block">
                {new Date(ticket.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
              </span>
              <Badge
                variant={
                  ticket.status === "Готово" ? "success" :
                  ticket.status === "В работе" ? "warning" : "secondary"
                }
              >
                {ticket.status}
              </Badge>
            </div>
          </motion.div>
        ))}
      </div>
      <RequestDetailsModal isOpen={!!selectedTicket} onClose={() => setSelectedTicket(null)} ticket={selectedTicket} />
    </div>
  );
}
