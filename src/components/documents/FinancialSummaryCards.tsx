'use client';

import React from 'react';
import { CheckCircle2, Clock, FileCheck, Sparkles, TrendingUp, Wrench, X } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';
import {
  FinancialSummary,
  getCostAndProfitForFilter,
  StatusFilterValue,
} from '@/utils/documentStats';

interface FinancialSummaryCardsProps {
  summary: FinancialSummary;
  statusFilter: StatusFilterValue;
  onToggleStatusFilter: (status: 'PAGO' | 'APROVADO' | 'PENDENTE') => void;
  isSpotlightActive?: boolean;
  spotlightTitle?: string;
  spotlightDescription?: string;
  onDismissSpotlight?: () => void;
}

export const FinancialSummaryCards: React.FC<FinancialSummaryCardsProps> = ({
  summary,
  statusFilter,
  onToggleStatusFilter,
  isSpotlightActive = false,
  spotlightTitle,
  spotlightDescription,
  onDismissSpotlight,
}) => {
  const cards = [
    {
      status: 'PAGO' as const,
      label: 'Recebido',
      title: 'Filtrar por orçamentos/recibos quitados',
      value: summary.totalPago,
      subtitle: `${summary.docsPago.length} ${summary.docsPago.length === 1 ? 'quitado' : 'quitados'}`,
      Icon: CheckCircle2,
      activeBoxClass: 'bg-emerald-50/80 border-emerald-500 ring-2 ring-emerald-500 shadow-sm',
      idleBoxClass: 'bg-white border-gray-200 hover:border-emerald-300 hover:shadow-sm',
      labelClass: 'text-emerald-800',
      valueClass: 'text-gray-900',
      iconClass: statusFilter === 'PAGO' ? 'text-emerald-600' : 'text-emerald-500',
      badgeClass: 'text-emerald-700 bg-emerald-100',
    },
    {
      status: 'APROVADO' as const,
      label: 'Aprovados',
      title: 'Filtrar por orçamentos aprovados (a executar)',
      value: summary.totalAprovado,
      subtitle: `${summary.docsAprovadoPendentes.length} a executar`,
      Icon: FileCheck,
      activeBoxClass: 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500 shadow-sm',
      idleBoxClass: 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-sm',
      labelClass: 'text-blue-800',
      valueClass: 'text-blue-700',
      iconClass: statusFilter === 'APROVADO' ? 'text-blue-600' : 'text-blue-500',
      badgeClass: 'text-blue-700 bg-blue-100',
    },
    {
      status: 'PENDENTE' as const,
      label: 'Aguardando confirmação',
      title: 'Filtrar por propostas pendentes em análise',
      value: summary.totalPendente,
      subtitle: `${summary.docsPendente.length} em análise`,
      Icon: Clock,
      activeBoxClass: 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-500 shadow-sm',
      idleBoxClass: 'bg-white border-gray-200 hover:border-amber-300 hover:shadow-sm',
      labelClass: 'text-amber-800',
      valueClass: 'text-amber-600',
      iconClass: statusFilter === 'PENDENTE' ? 'text-amber-600' : 'text-amber-500',
      badgeClass: 'text-amber-700 bg-amber-100',
    },
  ];

  const { cost, profit, total, contextLabel } = getCostAndProfitForFilter(summary, statusFilter);
  const costPercent = total > 0 ? Math.round((cost / total) * 100) : 0;
  const profitPercent = total > 0 ? 100 - costPercent : 0;

  return (
    <div className="space-y-2.5 sm:space-y-3">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {cards.map((card) => {
          const isActive = statusFilter === card.status;
          const Icon = card.Icon;

          return (
            <button
              key={card.status}
              type="button"
              onClick={() => onToggleStatusFilter(card.status)}
              title={card.title}
              className={`p-2.5 sm:p-4 rounded-2xl border text-left transition-all relative overflow-hidden group active:scale-[0.98] ${
                isActive ? card.activeBoxClass : card.idleBoxClass
              }`}
            >
              <div className="flex items-center justify-between text-gray-500 text-[11px] sm:text-xs mb-1">
                <span className={`font-semibold truncate ${card.labelClass}`}>{card.label}</span>
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${card.iconClass}`} />
              </div>
              <div
                className={`text-xs sm:text-lg md:text-xl font-black truncate ${card.valueClass}`}
                title={formatCurrency(card.value)}
              >
                {formatCurrency(card.value)}
              </div>
              <div className="flex items-center justify-between mt-1">
                <p className="text-[10px] sm:text-[11px] text-gray-500 truncate">{card.subtitle}</p>
                {isActive && (
                  <span
                    className={`hidden sm:inline-block text-[9px] font-bold px-1 rounded shrink-0 ${card.badgeClass}`}
                  >
                    Filtrado
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Backdrop escuro quando o spotlight estiver ativo */}
      {isSpotlightActive && (
        <div
          onClick={onDismissSpotlight}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[1px] animate-in fade-in duration-150"
        />
      )}

      {/* Separação Custo x Lucro */}
      <div
        id="cost-profit-panel"
        className={`bg-white rounded-2xl border p-3 sm:p-4 space-y-2.5 transition-all ${
          isSpotlightActive
            ? 'relative z-50 border-avi-orange ring-4 ring-avi-orange/70 shadow-2xl'
            : 'border-gray-200 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
            Custo vs Lucro
          </span>
          <span className="text-[11px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
            {contextLabel}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {/* Custos Totais */}
          <div className="p-2.5 sm:p-3 rounded-xl bg-orange-50/60 border border-orange-200/80">
            <div className="flex items-center justify-between text-[11px] font-semibold text-orange-800 mb-1">
              <span className="truncate">Custos Totais</span>
              <Wrench className="w-3.5 h-3.5 text-avi-orange shrink-0" />
            </div>
            <div
              className="text-sm sm:text-lg font-black text-gray-900 truncate"
              title={formatCurrency(cost)}
            >
              {formatCurrency(cost)}
            </div>
            <p className="text-[10px] sm:text-[11px] text-gray-500 mt-0.5 truncate">
              Material ({costPercent}% do total)
            </p>
          </div>

          {/* Lucros Totais */}
          <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
            <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-800 mb-1">
              <span className="truncate">Lucros Totais</span>
              <TrendingUp className="w-3.5 h-3.5 text-avi-green shrink-0" />
            </div>
            <div
              className="text-sm sm:text-lg font-black text-avi-green truncate"
              title={formatCurrency(profit)}
            >
              {formatCurrency(profit)}
            </div>
            <p className="text-[10px] sm:text-[11px] text-gray-500 mt-0.5 truncate">
              Mão de obra ({profitPercent}% margem)
            </p>
          </div>
        </div>

        {/* Barra proporcional */}
        <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden flex">
          {total > 0 ? (
            <>
              <div
                className="h-full bg-avi-orange transition-all duration-300"
                style={{ width: `${costPercent}%` }}
                title={`Custos: ${costPercent}%`}
              />
              <div
                className="h-full bg-avi-green transition-all duration-300"
                style={{ width: `${profitPercent}%` }}
                title={`Lucro: ${profitPercent}%`}
              />
            </>
          ) : (
            <div className="h-full w-full bg-gray-200" />
          )}
        </div>

        {/* Balão explicativo do Spotlight */}
        {isSpotlightActive && (
          <div className="mt-2 p-3 rounded-xl bg-avi-green text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-lg">
            <div className="space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-200">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{spotlightTitle || 'Novidade no painel'}</span>
              </div>
              {spotlightDescription && (
                <p className="text-xs text-white/95 leading-relaxed">{spotlightDescription}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onDismissSpotlight}
              className="px-3.5 py-1.5 rounded-lg bg-white text-avi-green-dark font-bold text-xs hover:bg-emerald-50 transition-colors shrink-0 self-end sm:self-center"
            >
              Entendi
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface StatusFilterBannerProps {
  statusFilter: StatusFilterValue;
  resultCount: number;
  onClear: () => void;
}

const FILTER_META: Record<
  Exclude<StatusFilterValue, 'TODOS'>,
  { label: string; pillClass: string }
> = {
  PAGO: { label: 'RECEBIDO / PAGO', pillClass: 'bg-emerald-100 text-emerald-800' },
  APROVADO: { label: 'APROVADO', pillClass: 'bg-blue-100 text-blue-800' },
  PENDENTE: { label: 'AGUARDANDO CONFIRMAÇÃO', pillClass: 'bg-amber-100 text-amber-800' },
};

export const StatusFilterBanner: React.FC<StatusFilterBannerProps> = ({
  statusFilter,
  resultCount,
  onClear,
}) => {
  if (statusFilter === 'TODOS') return null;
  const meta = FILTER_META[statusFilter];

  return (
    <div className="flex items-center justify-between bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs">
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-gray-500">Filtrando por status:</span>
        <span className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${meta.pillClass}`}>
          {meta.label}
        </span>
        <span className="text-gray-400">
          ({resultCount} {resultCount === 1 ? 'encontrado' : 'encontrados'})
        </span>
      </div>
      <button
        type="button"
        onClick={onClear}
        className="flex items-center gap-1 text-[11px] font-semibold text-gray-500 hover:text-red-600 transition-colors shrink-0 ml-2"
      >
        <X className="w-3.5 h-3.5" />
        <span>Limpar filtro</span>
      </button>
    </div>
  );
};
