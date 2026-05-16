"use client";

import { useAppStore } from "@/store/useAppStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, User as UserIcon, Mail, Star } from "lucide-react";
import Link from "next/link";
import { use } from "react";

export default function ClientProfilePage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = use(params);
  const clientName = decodeURIComponent(name);
  const { tickets } = useAppStore();
  
  const clientTickets = tickets.filter(t => t.clientName === clientName);
  const totalSpent = clientTickets.length * 1500; // Mock calculation

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex items-center gap-4 mb-6">
        <Link href="/requests">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Профиль клиента</h1>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <div className="flex flex-col items-center text-center">
              <div className="h-24 w-24 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-4">
                <UserIcon className="h-10 w-10" />
              </div>
              <CardTitle className="text-xl">{clientName}</CardTitle>
              <Badge variant="secondary" className="mt-2 text-xs">Постоянный клиент</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">Телефон</span>
              <span className="text-zinc-300 font-medium">+7 (999) 000-00-00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500">Email</span>
              <span className="text-zinc-300 font-medium">client@example.com</span>
            </div>
            <div className="flex justify-between text-sm border-t border-zinc-800 pt-4">
              <span className="text-zinc-500">LTV (Прибыль)</span>
              <span className="text-success font-medium">₽ {totalSpent}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>История обращений ({clientTickets.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {clientTickets.length > 0 ? (
              <div className="space-y-3">
                {clientTickets.map(ticket => (
                  <div key={ticket.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-zinc-900 border border-zinc-800">
                    <div className="mb-2 sm:mb-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Link href={`/requests/${ticket.id}`} className="font-medium text-accent hover:underline">
                          {ticket.id}
                        </Link>
                        <span className="text-zinc-500 text-xs">• {new Date(ticket.date).toLocaleDateString('ru-RU')}</span>
                      </div>
                      <p className="text-sm text-zinc-300">{ticket.device}</p>
                      <p className="text-xs text-zinc-500 truncate max-w-xs">{ticket.issue}</p>
                    </div>
                    <div>
                      <Badge 
                        variant={
                          ticket.status === "Готово" ? "success" :
                          ticket.status === "В работе" ? "warning" : "secondary"
                        }
                      >
                        {ticket.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-zinc-500">
                Заявок не найдено
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
