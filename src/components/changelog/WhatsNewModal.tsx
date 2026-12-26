'use client';

import React from 'react';
import { ChangelogRelease } from '@/data/changelog';
import { CheckCircle2, Eye, Sparkles, X } from 'lucide-react';

interface WhatsNewModalProps {
  isOpen: boolean;
  release: ChangelogRelease;
  onDismiss: () => void;
  onShowSpotlight: () => void;
}

export const WhatsNewModal: React.FC<WhatsNewModalProps> = ({
  isOpen,
  release,
  onDismiss,
  onShowSpotlight,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
        {/* Topo */}
        <div className="px-5 py-4 bg-avi-green text-white flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-emerald-200 text-[11px] font-bold">
              <Sparkles className="w-3 h-3" />
              <span>Novidade • v{release.version}</span>
            </div>
            <h3 className="font-bold text-base sm:text-lg leading-tight">{release.title}</h3>
            <p className="text-xs text-emerald-100/90">{release.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 shrink-0"
            title="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Lista de Novidades */}
        <div className="p-5 space-y-3">
          {release.highlights.map((item) => (
            <div
              key={item.title}
              className="p-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-avi-green shrink-0 mt-0.5" />
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-xs sm:text-sm text-gray-900">
                    {item.title}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Rodapé */}
        <div className="px-5 py-3.5 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onDismiss}
            className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-200/70 rounded-xl transition-colors"
          >
            Agora não
          </button>

          {release.targetElementId && (
            <button
              type="button"
              onClick={onShowSpotlight}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-avi-green hover:bg-avi-green-light active:scale-95 rounded-xl shadow-sm transition-all"
            >
              <Eye className="w-3.5 h-3.5 text-emerald-300" />
              <span>Ver na tela</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
