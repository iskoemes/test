"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, User as UserIcon, Phone, FileText, Calendar, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useAppStore, Ticket } from "@/store/useAppStore";

interface RequestDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket: Ticket | null;
}

export function RequestDetailsModal({ isOpen, onClose, ticket }: RequestDetailsModalProps) {
  const { user, updateTicketStatus, tickets } = useAppStore();

  // Ищем актуальную заявку в сторе, чтобы статус обновлялся мгновенно
  const currentTicket = tickets.find(t => t.id === ticket?.id) || ticket;

  if (!currentTicket) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-zinc-800 bg-cards p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-zinc-100">Заявка {currentTicket.id}</h2>
                <Badge
                  variant={
                    currentTicket.status === "Готово" ? "success" :
                    currentTicket.status === "В работе" ? "warning" : "secondary"
                  }
                >
                  {currentTicket.status}
                </Badge>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full flex-shrink-0">
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
                    <UserIcon className="w-4 h-4" /> Клиент
                  </div>
                  <p className="font-medium text-zinc-100 truncate">{ticket.clientName}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
                    <Phone className="w-4 h-4" /> Телефон
                  </div>
                  <p className="font-medium text-zinc-300 truncate">{ticket.phone || "Не указан"}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-zinc-500 text-sm font-medium mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> Устройство
                  </h3>
                  <div className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200">
                    {ticket.device}
                  </div>
                </div>

                <div>
                  <h3 className="text-zinc-500 text-sm font-medium mb-1 flex items-center gap-1.5">
                    <FileText className="w-4 h-4" /> Описание проблемы
                  </h3>
                  <div className="w-full min-h-[80px] rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 break-words whitespace-pre-wrap">
                    {ticket.issue}
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center gap-1.5 text-zinc-500 text-sm">
                    <Calendar className="w-4 h-4" /> Создана: {new Date(ticket.date).toLocaleString('ru-RU')}
                  </div>
                </div>
              </div>

              {/* Controls for Master */}
              {user?.role === "ADMIN" && (
                <div className="pt-6 mt-4 border-t border-zinc-800">
                  <h3 className="text-zinc-100 text-sm font-medium mb-3">Панель Мастера: Изменить статус</h3>
                  <div className="grid grid-cols-3 gap-2">
                    <Button 
                      variant={currentTicket.status === "Ожидание" ? "default" : "outline"}
                      className={currentTicket.status === "Ожидание" ? "bg-accent text-white" : ""}
                      onClick={() => updateTicketStatus(currentTicket.id, "Ожидание")}
                      disabled={currentTicket.status === "Ожидание"}
                    >
                      Ожидает
                    </Button>
                    <Button 
                      variant={currentTicket.status === "В работе" ? "default" : "outline"}
                      className={currentTicket.status === "В работе" ? "bg-warning text-warning-foreground" : "hover:text-warning border-zinc-700"}
                      onClick={() => updateTicketStatus(currentTicket.id, "В работе")}
                      disabled={currentTicket.status === "В работе"}
                    >
                      В работе
                    </Button>
                    <Button 
                      variant={currentTicket.status === "Готово" ? "default" : "outline"}
                      className={currentTicket.status === "Готово" ? "bg-success text-success-foreground" : "hover:text-success border-zinc-700"}
                      onClick={() => updateTicketStatus(currentTicket.id, "Готово")}
                      disabled={currentTicket.status === "Готово"}
                    >
                      Готово
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
