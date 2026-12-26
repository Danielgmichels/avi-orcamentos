export interface ChangelogHighlight {
  title: string;
  description: string;
  tag: string;
}

export interface ChangelogRelease {
  version: string;
  date: string;
  title: string;
  subtitle: string;
  targetElementId?: string;
  spotlightTitle?: string;
  spotlightDescription?: string;
  highlights: ChangelogHighlight[];
}

export const CHANGELOG_STORAGE_KEY = 'avi_seen_release_version';

export const RELEASES: ChangelogRelease[] = [
  {
    version: '1.3.0',
    date: '26 Dez 2026',
    title: 'Separação de Custos e Lucro',
    subtitle: 'Mais clareza para acompanhar o ganho real da AVI Alumínios.',
    targetElementId: 'cost-profit-panel',
    spotlightTitle: 'Novo painel: Custo vs Lucro',
    spotlightDescription:
      'Aqui você acompanha quanto foi gasto com materiais, qual foi o seu lucro na mão de obra e a margem em porcentagem.',
    highlights: [
      {
        tag: 'Dashboard',
        title: 'Custos Totais e Lucros Totais',
        description:
          'Veja o total gasto com materiais separado do seu lucro líquido de mão de obra, com barra proporcional.',
      },
      {
        tag: 'Interativo',
        title: 'Integrado aos filtros',
        description:
          'Ao tocar em Recebido, Aprovados ou Aguardando confirmação, os custos e lucros se ajustam na hora.',
      },
      {
        tag: 'Recibos',
        title: 'Custo opcional em recibos avulsos',
        description:
          'Ao emitir um recibo direto sem orçamento, você pode informar o custo de material só para controle interno (não sai no PDF).',
      },
    ],
  },
];

export const CURRENT_RELEASE = RELEASES[0];
