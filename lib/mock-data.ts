export type TrendDirection = 'bullish' | 'neutral' | 'bearish';
export type AlertType = 'signal_shift' | 'rising_risk' | 'opportunity';

export interface Insight {
  id: string;
  title: string;
  description: string;
  recommendation: string;
  source: string;
  timestamp: string;
}

export interface RiskSignal {
  id: string;
  title: string;
  description: string;
  severity: 'high' | 'medium' | 'low';
}

export interface Alert {
  id: string;
  type: AlertType;
  title: string;
  description: string;
  timestamp: string;
}

export interface Market {
  id: string;
  name: string;
  symbol: string;
  trendDirection: TrendDirection;
  trendRationale: string;
  insights: Insight[];
  riskSignals: RiskSignal[];
  alerts: Alert[];
}

export const MARKETS: Market[] = [
  {
    id: 'ai-infrastructure',
    name: 'AI Infrastructure',
    symbol: 'AI',
    trendDirection: 'bullish',
    trendRationale: 'Strong demand for GPU capacity and enterprise adoption accelerating',
    insights: [
      {
        id: '1',
        title: 'GPU Capacity Constraints Easing',
        description: 'Major cloud providers report increasing availability of H100/H200 capacity',
        recommendation: 'Monitor pricing pressure on infrastructure providers in Q1 2026',
        source: 'Market Signals',
        timestamp: '2 hours ago',
      },
      {
        id: '2',
        title: 'Enterprise AI Budgets Expanding',
        description: 'Fortune 500 companies allocating 30-40% budget increases to AI initiatives',
        recommendation: 'Favorable tailwind for AI-native SaaS platforms targeting enterprise',
        source: 'Industry Reports',
        timestamp: '5 hours ago',
      },
      {
        id: '3',
        title: 'Open Source Model Competition Intensifying',
        description: 'New open-source models matching proprietary performance, improving accessibility',
        recommendation: 'Consider impact on API-based revenue models; focus on differentiation',
        source: 'Technical Analysis',
        timestamp: '1 day ago',
      },
    ],
    riskSignals: [
      {
        id: 'r1',
        title: 'Rising Regulatory Scrutiny',
        description: 'EU and US regulators expanding AI oversight frameworks',
        severity: 'medium',
      },
      {
        id: 'r2',
        title: 'Geopolitical Chip Supply Risk',
        description: 'Taiwan tensions may impact semiconductor supply chains',
        severity: 'high',
      },
    ],
    alerts: [
      {
        id: 'a1',
        type: 'signal_shift',
        title: 'Signal Shift Detected',
        description: 'GPU availability metrics improved 25% week-over-week',
        timestamp: '3 hours ago',
      },
    ],
  },
  {
    id: 'biotech-genomics',
    name: 'Biotech & Genomics',
    symbol: 'BIO',
    trendDirection: 'neutral',
    trendRationale: 'Mixed signals: strong innovation offset by regulatory and reimbursement headwinds',
    insights: [
      {
        id: '4',
        title: 'Gene Therapy Pipeline Maturing',
        description: '15+ gene therapies expected FDA approvals through 2026, creating near-term catalysts',
        recommendation: 'High-risk/high-reward: vet clinical trial data before entry',
        source: 'Clinical Trials DB',
        timestamp: '12 hours ago',
      },
      {
        id: '5',
        title: 'Medicare Reimbursement Pressure',
        description: 'CMS signaling tougher pricing negotiations for expensive biologics',
        recommendation: 'Caution on revenue growth assumptions; focus on cost-of-goods improvements',
        source: 'Policy Analysis',
        timestamp: '1 day ago',
      },
      {
        id: '6',
        title: 'CRISPR Patent Landscape Evolving',
        description: 'Broader patent protections expected following recent litigation outcomes',
        recommendation: 'Consolidation likely; monitor M&A activity among smaller players',
        source: 'Legal Monitor',
        timestamp: '2 days ago',
      },
    ],
    riskSignals: [
      {
        id: 'r3',
        title: 'Clinical Trial Failures',
        description: 'Recent setbacks in two Phase 3 trials affecting sector sentiment',
        severity: 'high',
      },
      {
        id: 'r4',
        title: 'Manufacturing Scale-up Risk',
        description: 'Gene therapy manufacturing capacity constraints limiting addressable market',
        severity: 'medium',
      },
    ],
    alerts: [
      {
        id: 'a2',
        type: 'rising_risk',
        title: 'Rising Risk Alert',
        description: 'Medicare advisory committee meetings show negative sentiment on pricing',
        timestamp: '6 hours ago',
      },
    ],
  },
  {
    id: 'fintech-payments',
    name: 'Fintech & Payments',
    symbol: 'FT',
    trendDirection: 'bearish',
    trendRationale: 'Rising interest rates curb consumer lending demand; competition from banking incumbents intensifying',
    insights: [
      {
        id: '7',
        title: 'BNPL Market Contraction Accelerating',
        description: 'Delinquency rates spike; multiple platforms pulling back on growth marketing',
        recommendation: 'Avoid new entrants; established players only if unit economics improve',
        source: 'Credit Data',
        timestamp: '4 hours ago',
      },
      {
        id: '8',
        title: 'Traditional Banks Launching Competitive Products',
        description: 'Major US banks entering embedded finance and real-time payments',
        recommendation: 'Fintech winners = infrastructure/B2B plays; consumer lending faces headwinds',
        source: 'Competitive Analysis',
        timestamp: '8 hours ago',
      },
      {
        id: '9',
        title: 'Stablecoin Demand Growing',
        description: 'Enterprise adoption of stablecoins for cross-border B2B payments accelerating',
        recommendation: 'Opportunities in payments infrastructure; regulatory clarity still pending',
        source: 'Market Signals',
        timestamp: '1 day ago',
      },
    ],
    riskSignals: [
      {
        id: 'r5',
        title: 'Regulatory Crackdown Expected',
        description: 'CFPB and Congress targeting BNPL providers for predatory practices',
        severity: 'high',
      },
      {
        id: 'r6',
        title: 'Liquidity Pressure',
        description: 'Tighter credit markets squeeze funding for cash-hungry fintech companies',
        severity: 'high',
      },
    ],
    alerts: [
      {
        id: 'a3',
        type: 'rising_risk',
        title: 'Rising Risk Alert',
        description: 'Fed signals continued rate holds; no near-term rate cuts expected',
        timestamp: '2 hours ago',
      },
      {
        id: 'a4',
        type: 'signal_shift',
        title: 'Signal Shift Detected',
        description: 'Stablecoin transaction volumes up 40% vs. prior quarter',
        timestamp: '5 hours ago',
      },
    ],
  },
];

export const DEFAULT_MARKET = MARKETS[0];
