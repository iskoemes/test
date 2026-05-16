"use client";

import { useAppStore } from "@/store/useAppStore";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Wrench, User, Shield, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function SettingsPage() {
  const { user } = useAppStore();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-100">Настройки аккаунта</h1>
        <p className="text-zinc-400">Управление вашим профилем и параметрами системы.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-accent" />
              Ваш профиль
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
              <span className="text-sm text-zinc-500">Имя</span>
              <p className="text-zinc-100 font-medium">{user?.name}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm text-zinc-500">Email</span>
              <p className="text-zinc-100 font-medium">{user?.email}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm text-zinc-500">Роль в системе</span>
              <div className="flex items-center gap-2 mt-1">
                {user?.role === "ADMIN" ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning/20 text-warning">
                    <Shield className="h-3 w-3" /> Администратор (Мастер)
                  </span>
                ) : (
                  <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-800 text-zinc-300">
                    Пользователь (Клиент)
                  </span>
                )}
              </div>
            </div>
            
            <Button variant="outline" className="w-full mt-4">
              Изменить пароль
            </Button>
          </CardContent>
        </Card>

        {user?.role === "ADMIN" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-accent" />
                Настройки мастерской
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-100">Прием новых заявок</p>
                  <p className="text-xs text-zinc-500">Разрешить клиентам отправлять заявки</p>
                </div>
                <div className="h-6 w-11 rounded-full bg-accent relative cursor-pointer">
                  <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white transition-all"></div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
                <div>
                  <p className="text-sm font-medium text-zinc-100">Уведомления</p>
                  <p className="text-xs text-zinc-500">Звуковой сигнал при новой заявке</p>
                </div>
                <div className="h-6 w-11 rounded-full bg-accent relative cursor-pointer">
                  <div className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white transition-all"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-zinc-400">
            <Info className="h-5 w-5" />
            О Системе
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-500 text-sm">
            Версия продукта: 1.0.0 (MVP)<br/>
            Сборка: 2026.05.16 <br/><br/>
            Система использует локальное хранилище для данных (db.json) и Zustand Persist для сохранения сессии.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
