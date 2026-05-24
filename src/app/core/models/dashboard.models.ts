export interface KpiCard {
  id: string;
  label: string;
  value: string;
  delta: string;
  direction: 'up' | 'down';
  accentColor: 'blue' | 'green' | 'amber' | 'rose';
  sparkData: number[];
}

export interface TrafficSource {
  name: string;
  color: string;
  percentage: number;
  users: number;
}

export interface FunnelStage {
  label: string;
  count: number;
  color: string;
  percentage: number;
}

export interface CategoryRevenue {
  name: string;
  value: number;
  color: string;
}

export interface LiveEvent {
  id: string;
  type: 'purchase' | 'signup' | 'alert' | 'goal';
  name: string;
  action: string;
  color: string;
  bg: string;
  initials: string;
  timestamp: Date;
}

export interface ChartMode {
  key: 'revenue' | 'sessions' | 'both';
  label: string;
}

export type DateRange = '7d' | '30d' | '90d' | '1y';
