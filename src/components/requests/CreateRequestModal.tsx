"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { Button } from "@/components/ui/Button";
import { useEffect } from "react";

interface CreateRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateRequestModal({ isOpen, onClose }: CreateRequestModalProps) {
  const { addTicket, user } = useAppStore();
  
  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [device, setDevice] = useState("");
  const [issue, setIssue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user?.role === "USER" && user.name) {
      setClientName(user.name);
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !device || !issue) return;
    
    setIsSubmitting(true);
    await addTicket({ clientName, phone, device, issue });
    setIsSubmitting(false);
    
    // reset form
    if (user?.role !== "USER") {
      setClientName("");
    }
    setPhone("");
    setDevice("");
    setIssue("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 p-6"
          >
            <div className="rounded-xl border border-zinc-800 bg-cards shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
                <h2 className="text-xl font-semibold text-zinc-100">Новая заявка</h2>
                <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full h-8 w-8 text-zinc-400">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="clientName" className="text-sm font-medium text-zinc-300">Имя клиента</label>
                  <input
                    id="clientName"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                    disabled={user?.role === "USER"}
                    placeholder="Например: Иван Иванов"
                    className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-accent focus:outline-none disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-zinc-300">Номер телефона</label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    placeholder="+7 (999) 000-00-00"
                    className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="device" className="text-sm font-medium text-zinc-300">Устройство</label>
                  <input
                    id="device"
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    required
                    placeholder="Например: Samsung Galaxy S23"
                    className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-accent focus:outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="issue" className="text-sm font-medium text-zinc-300">Описание поломки</label>
                  <textarea
                    id="issue"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    required
                    rows={4}
                    placeholder="Подробно опишите заявленную неисправность..."
                    className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-accent focus:outline-none resize-none"
                  />
                </div>
                <div className="pt-4 flex justify-end gap-3">
                  <Button type="button" variant="ghost" onClick={onClose} disabled={isSubmitting}>
                    Отмена
                  </Button>
                  <Button type="submit" disabled={isSubmitting} className="gap-2">
                    <Save className="h-4 w-4" />
                    {isSubmitting ? "Сохранение..." : "Сохранить"}
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
