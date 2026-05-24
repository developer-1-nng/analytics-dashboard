import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { inject } from '@angular/core';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { ChartMode } from '../../../../core/models/dashboard.models';

Chart.register(...registerables);

@Component({
  selector: 'app-main-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './main-chart.component.html',
  styleUrls: ['./main-chart.component.scss']
})
export class MainChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('chartCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private data = inject(DashboardDataService);
  private chartInst?: Chart;

  modes: ChartMode[] = [
    { key: 'revenue',  label: 'Revenue'  },
    { key: 'sessions', label: 'Sessions' },
    { key: 'both',     label: 'Both'     }
  ];
  activeMode: ChartMode['key'] = 'revenue';

  ngAfterViewInit(): void {
    this.buildChart();
  }

  switchMode(mode: ChartMode['key']): void {
    this.activeMode = mode;
    this.buildChart();
  }

  private buildChart(): void {
    const ctx = this.canvasRef.nativeElement.getContext('2d')!;
    if (this.chartInst) this.chartInst.destroy();

    const { labels, revenueData, sessionsData } = this.data;
    const datasets: any[] = [];

    if (this.activeMode !== 'sessions') {
      datasets.push({
        label: 'Revenue', data: revenueData,
        borderColor: '#3b82f6', backgroundColor: 'rgba(59,130,246,0.08)',
        fill: true, tension: 0.4, pointRadius: 0, pointHoverRadius: 5,
        pointHoverBackgroundColor: '#3b82f6', borderWidth: 2
      });
    }
    if (this.activeMode !== 'revenue') {
      datasets.push({
        label: 'Sessions', data: sessionsData,
        borderColor: '#06b6d4', backgroundColor: 'rgba(6,182,212,0.06)',
        fill: true, tension: 0.4, pointRadius: 0, pointHoverRadius: 5,
        pointHoverBackgroundColor: '#06b6d4', borderWidth: 2,
        yAxisID: this.activeMode === 'both' ? 'y1' : 'y'
      });
    }

    this.chartInst = new Chart(ctx, {
      type: 'line',
      data: { labels, datasets },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a2235', borderColor: '#253550', borderWidth: 1,
            titleColor: '#8b9ab5', bodyColor: '#e8edf5', padding: 10,
            callbacks: {
              label: ctx => ctx.dataset.label === 'Revenue'
                ? ` $${ctx.parsed.y?.toLocaleString() ?? ""}`
                : ` ${ctx.parsed.y?.toLocaleString() ?? ""} sessions`
            }
          }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a6a85', font: { size: 10 }, maxTicksLimit: 8 } },
          y: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#5a6a85', font: { size: 10 }, callback: (v: any) => this.activeMode !== 'sessions' ? '$' + Math.round(+v / 1000) + 'k' : v },
            position: 'left'
          },
          ...(this.activeMode === 'both' ? {
            y1: { grid: { display: false }, ticks: { color: '#5a6a85', font: { size: 10 } }, position: 'right' }
          } : {})
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.chartInst?.destroy();
  }
}
