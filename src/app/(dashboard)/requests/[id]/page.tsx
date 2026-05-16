"use client";

import { useAppStore } from "@/store/useAppStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { ArrowLeft, Edit, Smartphone, User, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { use } from "react";
import { notFound } from "next/navigation";

export default function RequestDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { tickets, updateTicketStatus, user } = useAppStore();
  
  const ticket = tickets.find(t => t.id === id);

  if (!ticket) {
    return notFound();
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link href="/requests">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Заявка {ticket.id}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Edit className="w-4 h-4" />Изменить
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Описание проблемы</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-300 text-lg">{ticket.issue}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>История статусов</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 border-l-2 border-zinc-800 ml-3 pl-6 relative">
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-accent border-2 border-cards" />
                  <p className="text-sm text-zinc-100 font-medium">Заявка создана</p>
                  <p className="text-xs text-zinc-500">{new Date(ticket.date).toLocaleString('ru-RU')}</p>
                </div>
                {ticket.status !== "Ожидание" && (
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-warning border-2 border-cards" />
                    <p className="text-sm text-zinc-100 font-medium">Взято в работу</p>
                  </div>
                )}
                {ticket.status === "Готово" && (
                  <div className="relative">
                    <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-success border-2 border-cards" />
                    <p className="text-sm text-zinc-100 font-medium">Ремонт завершен</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Информация</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-3">
                <Badge 
                  variant={
                    ticket.status === "Готово" ? "success" :
                    ticket.status === "В работе" ? "warning" : "secondary"
                  }
                  className="w-full justify-center text-sm py-1"
                >
                  {ticket.status}
                </Badge>
              </div>

              <div className="space-y-4 mt-6">
                <div className="flex items-center gap-3 text-sm">
                  <User className="w-4 h-4 text-zinc-500" />
                  <span className="text-zinc-300">{ticket.clientName}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Smartphone className="w-4 h-4 text-zinc-500" />
                  <span className="text-zinc-300">{ticket.device}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock className="w-4 h-4 text-zinc-500" />
                  <span className="text-zinc-300">{new Date(ticket.date).toLocaleDateString('ru-RU')}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {user?.role === "ADMIN" && (
            <Card>
              <CardHeader>
                <CardTitle>Управление статусом</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button 
                  variant={ticket.status === "Ожидание" ? "default" : "outline"}
                  className={ticket.status === "Ожидание" ? "bg-accent/20 text-accent hover:bg-accent/30 border-none" : "justify-start"}
                  onClick={() => updateTicketStatus(ticket.id, "Ожидание")}
                  disabled={ticket.status === "Ожидание"}
                >
                  Ожидает
                </Button>
                <Button 
                  variant={ticket.status === "В работе" ? "default" : "outline"}
                  className={ticket.status === "В работе" ? "bg-warning/20 text-warning hover:bg-warning/30 border-none" : "justify-start"}
                  onClick={() => updateTicketStatus(ticket.id, "В работе")}
                  disabled={ticket.status === "В работе"}
                >
                  В работе
                </Button>
                <Button 
                  variant={ticket.status === "Готово" ? "default" : "outline"}
                  className={ticket.status === "Готово" ? "bg-success/20 text-success hover:bg-success/30 border-none" : "justify-start"}
                  onClick={() => updateTicketStatus(ticket.id, "Готово")}
                  disabled={ticket.status === "Готово"}
                >
                  Завершено
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </motion.div>
  );
}
