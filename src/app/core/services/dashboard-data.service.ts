import { Injectable } from '@angular/core';
import { BehaviorSubject, interval, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  KpiCard, TrafficSource, FunnelStage,
  CategoryRevenue, LiveEvent, DateRange
} from '../models/dashboard.models';

@Injectable({ providedIn: 'root' })
export class DashboardDataService {

  private readonly COLORS = {
    blue: '#3b82f6', cyan: '#06b6d4', green: '#10b981',
    amber: '#f59e0b', rose: '#f43f5e', purple: '#a855f7',
    teal: '#14b8a6', orange: '#f97316'
  };

  private _dateRange$ = new BehaviorSubject<DateRange>('30d');
  private _eventCount$ = new BehaviorSubject<number>(247);
  private _liveEvents$ = new BehaviorSubject<LiveEvent[]>([]);
  private _selectedCategory$ = new BehaviorSubject<number | null>(null);

  dateRange$ = this._dateRange$.asObservable();
  eventCount$ = this._eventCount$.asObservable();
  liveEvents$ = this._liveEvents$.asObservable();
  selectedCategory$ = this._selectedCategory$.asObservable();

  readonly DAYS = 30;
  readonly labels: string[];
  readonly revenueData: number[];
  readonly sessionsData: number[];

  constructor() {
    this.labels = this.buildLabels(this.DAYS);
    this.revenueData = this.genSeries(this.DAYS, 4200, 800, 15);
    this.sessionsData = this.genSeries(this.DAYS, 1200, 300, 8);

    // Seed initial events
    for (let i = 0; i < 5; i++) this.addLiveEvent();

    // RxJS stream: emit new event every 2.8s
    interval(2800).subscribe(() => this.addLiveEvent());
  }

  setDateRange(range: DateRange): void {
    this._dateRange$.next(range);
  }

  setSelectedCategory(idx: number | null): void {
    this._selectedCategory$.next(idx);
  }

  getKpiCards(): Observable<KpiCard[]> {
    return this._dateRange$.pipe(
      map(range => {
        const m = this.rangeMultiplier(range);
        const totalRev = this.revenueData.reduce((a, b) => a + b, 0);
        return [
          {
            id: 'revenue', label: 'Total Revenue',
            value: `$${(totalRev * m / 1000).toFixed(1)}k`,
            delta: '↑ 12.4%', direction: 'up', accentColor: 'blue',
            sparkData: this.revenueData.slice(-10)
          },
          {
            id: 'users', label: 'Active Users',
            value: Math.round(24381 * m).toLocaleString(),
            delta: '↑ 8.7%', direction: 'up', accentColor: 'green',
            sparkData: this.genSeries(10, 800, 200, 5)
          },
          {
            id: 'cvr', label: 'Conversion Rate',
            value: '3.8%', delta: '↓ 0.3%', direction: 'down', accentColor: 'amber',
            sparkData: this.genSeries(10, 38, 5, -0.5).map(v => +(v / 10).toFixed(1))
          },
          {
            id: 'churn', label: 'Churn Rate',
            value: '1.2%', delta: '↓ 0.1%', direction: 'down', accentColor: 'rose',
            sparkData: this.genSeries(10, 12, 2, -0.2).map(v => +(v / 10).toFixed(1))
          }
        ] as KpiCard[];
      })
    );
  }

  getTrafficSources(): TrafficSource[] {
    return [
      { name: 'Organic Search', color: this.COLORS.green,  percentage: 38, users: 9263 },
      { name: 'Direct',         color: this.COLORS.blue,   percentage: 24, users: 5851 },
      { name: 'Referral',       color: this.COLORS.purple, percentage: 18, users: 4389 },
      { name: 'Social',         color: this.COLORS.amber,  percentage: 13, users: 3169 },
      { name: 'Email',          color: this.COLORS.cyan,   percentage: 7,  users: 1706 },
    ];
  }

  getFunnelStages(): FunnelStage[] {
    return [
      { label: 'Visitors',   count: 24381, color: this.COLORS.blue,   percentage: 100 },
      { label: 'Engaged',    count: 14629, color: this.COLORS.cyan,   percentage: 60  },
      { label: 'Leads',      count: 6095,  color: this.COLORS.purple, percentage: 25  },
      { label: 'Prospects',  count: 2438,  color: this.COLORS.amber,  percentage: 10  },
      { label: 'Converted',  count: 927,   color: this.COLORS.green,  percentage: 3.8 },
    ];
  }

  getCategoryRevenue(): CategoryRevenue[] {
    return [
      { name: 'SaaS',        value: 48200, color: this.COLORS.blue   },
      { name: 'E-Commerce',  value: 39400, color: this.COLORS.purple },
      { name: 'Analytics',   value: 31700, color: this.COLORS.cyan   },
      { name: 'Mobile',      value: 27300, color: this.COLORS.green  },
      { name: 'Enterprise',  value: 22800, color: this.COLORS.amber  },
      { name: 'API',         value: 18500, color: this.COLORS.rose   },
    ];
  }

  private addLiveEvent(): void {
    const events = [
      { type: 'purchase' as const, actions: ['New purchase', 'Subscription started', 'Upgrade to Pro'], color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
      { type: 'signup'   as const, actions: ['New user signed up', 'Account created', 'Trial started'],  color: '#3b82f6', bg: 'rgba(59,130,246,0.15)'  },
      { type: 'alert'    as const, actions: ['API limit warning', 'Error spike detected', 'Latency up'], color: '#f59e0b', bg: 'rgba(245,158,11,0.15)'   },
      { type: 'goal'     as const, actions: ['Goal completed', 'Milestone reached', 'Target exceeded'],  color: '#a855f7', bg: 'rgba(168,85,247,0.15)'   },
    ];
    const names = ['Alex K', 'Sarah M', 'James L', 'Priya S', 'Omar R', 'Chen W', 'Emma D', 'Luca F', 'Yuki T', 'Maria G'];

    const ev   = events[Math.floor(Math.random() * events.length)];
    const name = names[Math.floor(Math.random() * names.length)];
    const newEvent: LiveEvent = {
      id: Date.now().toString(),
      type: ev.type,
      name,
      action: ev.actions[Math.floor(Math.random() * ev.actions.length)],
      color: ev.color,
      bg: ev.bg,
      initials: name.split(' ').map(n => n[0]).join(''),
      timestamp: new Date()
    };

    const current = this._liveEvents$.getValue();
    this._liveEvents$.next([newEvent, ...current].slice(0, 6));
    this._eventCount$.next(this._eventCount$.getValue() + 1);
  }

  private genSeries(len: number, base: number, variance: number, trend = 0): number[] {
    let v = base;
    return Array.from({ length: len }, () => {
      v += (Math.random() - 0.45) * variance + trend;
      return Math.max(0, Math.round(v));
    });
  }

  private buildLabels(len: number): string[] {
    return Array.from({ length: len }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - len + i + 1);
      return d.toLocaleDateString('en', { month: 'short', day: 'numeric' });
    });
  }

  private rangeMultiplier(range: DateRange): number {
    return { '7d': 0.25, '30d': 1, '90d': 3, '1y': 12 }[range];
  }
}
