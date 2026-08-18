import React, { useState } from 'react';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'WARNING' | 'INFO' | 'SUCCESS' | 'URGENT';
}

interface NotificationCenterProps {
  notifications: NotificationItem[];
  onMarkAsRead?: (id: string) => void;
  onClearAll?: () => void;
}

export function NotificationCenter({
  notifications,
  onMarkAsRead,
  onClearAll,
}: NotificationCenterProps) {
  const [filter, setFilter] = useState<'ALL' | 'UNREAD'>('ALL');

  const filteredList = notifications.filter((item) => {
    if (filter === 'UNREAD') return !item.read;
    return true;
  });

  const getNotificationIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'URGENT':
        return '🚨';
      case 'WARNING':
        return '⚠️';
      case 'SUCCESS':
        return '✅';
      case 'INFO':
      default:
        return '🔔';
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-stone-800">🔔 Central de Notificações</h3>
          <span className="bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
            {notifications.filter((n) => !n.read).length}
          </span>
        </div>

        {onClearAll && notifications.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-stone-400 hover:text-rose-600 transition-colors"
          >
            Limpar todas
          </button>
        )}
      </div>

      {/* Filtros rápidos */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilter('ALL')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
            filter === 'ALL'
              ? 'bg-stone-800 text-white'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          Todas ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('UNREAD')}
          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
            filter === 'UNREAD'
              ? 'bg-stone-800 text-white'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          Não lidas ({notifications.filter((n) => !n.read).length})
        </button>
      </div>

      {/* Lista de Alertas */}
      {filteredList.length === 0 ? (
        <div className="p-8 text-center bg-stone-50 rounded-xl border border-dashed border-stone-200 text-xs text-stone-400">
          Nenhuma notificação encontrada.
        </div>
      ) : (
        <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
          {filteredList.map((item) => (
            <div
              key={item.id}
              onClick={() => onMarkAsRead && onMarkAsRead(item.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                item.read
                  ? 'bg-stone-50/50 border-stone-200 opacity-70'
                  : 'bg-rose-50/30 border-rose-200 hover:bg-rose-50/60'
              }`}
            >
              <span className="text-xl shrink-0 mt-0.5">{getNotificationIcon(item.type)}</span>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h5 className={`text-xs font-bold ${item.read ? 'text-stone-700' : 'text-stone-900'}`}>
                    {item.title}
                  </h5>
                  <span className="text-[10px] text-stone-400 font-medium whitespace-nowrap">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-[11px] text-stone-600 leading-snug">{item.message}</p>
              </div>

              {!item.read && (
                <span className="w-2 h-2 bg-rose-500 rounded-full shrink-0 mt-1.5" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotificationCenter;