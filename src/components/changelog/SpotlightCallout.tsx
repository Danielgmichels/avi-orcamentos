'use client';

import React from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';

interface SpotlightCalloutProps {
  stepLabel?: string;
  title: string;
  description: string;
  onPrev?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  onSkip?: () => void;
}

export const SpotlightCallout: React.FC<SpotlightCalloutProps> = ({
  stepLabel,
  title,
  description,
  onPrev,
  onNext,
  nextLabel = 'Entendi',
  onSkip,
}) => {
  const isFinalStep = !nextLabel.includes('Próximo');

  return (
    <div className="mt-2 p-3 rounded-xl bg-avi-green text-white flex flex-col gap-2.5 shadow-lg">
      <div className="space-y-0.5 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-200">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{title}</span>
          </div>
          {stepLabel && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-emerald-100 shrink-0">
              {stepLabel}
            </span>
          )}
        </div>
        <p className="text-xs text-white/95 leading-relaxed">{description}</p>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/15">
        <div>
          {onSkip && (
            <button
              type="button"
              onClick={onSkip}
              className="text-[11px] font-semibold text-emerald-200 hover:text-white transition-colors"
            >
              Fechar tour
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-xs transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>Voltar</span>
            </button>
          )}

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white text-avi-green-dark font-bold text-xs hover:bg-emerald-50 transition-colors shadow-sm"
            >
              <span>{nextLabel}</span>
              {isFinalStep ? (
                <Check className="w-3.5 h-3.5" />
              ) : (
                <ArrowRight className="w-3.5 h-3.5" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
