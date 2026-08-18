import React from 'react';

interface NotificationCardProps {
  title?: string;
  description?: string;
  enabled?: boolean;
  onToggle?: () => void;
}

export function NotificationCard({
  title = "Notificação de Pedido",
  description = "Enviar mensagem automática via WhatsApp ao receber um novo pedido.",
  enabled = true,
  onToggle
}: NotificationCardProps) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between hover:border-stone-300 transition-all">
      <div className="space-y-1 pr-4">
        <h4 className="text-xs font-bold text-stone-800">{title}</h4>
        <p className="text-[11px] text-stone-500 leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ease-in-out shrink-0 ${
          enabled ? 'bg-rose-500 justify-end' : 'bg-stone-300 justify-start'
        }`}
      >
        <div className="bg-white w-4 h-4 rounded-full shadow-md transform transition-transform" />
      </button>
    </div>
  );
}

export default NotificationCard;