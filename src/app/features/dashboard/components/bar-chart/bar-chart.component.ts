import { Component, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { inject } from '@angular/core';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { Subscription } from 'rxjs';
Chart.register(...registerables);

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bar-chart.component.html',
  styleUrls: ['./bar-chart.component.scss']
})
export class BarChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('barCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private data = inject(DashboardDataService);
  private chartInst?: Chart;
  private sub?: Subscription;

  categories = this.data.getCategoryRevenue();
  selectedIdx: number | null = null;
  filterLabel = 'Showing all categories';

  ngAfterViewInit(): void {
    this.buildChart();
    this.sub = this.data.selectedCategory$.subscribe(idx => {
      this.selectedIdx = idx;
      this.filterLabel = idx !== null
        ? `Filtered: ${this.categories[idx].name} — $${this.categories[idx].value.toLocaleString()}`
        : 'Showing all categories';
      this.updateColors();
    });
  }

  private buildChart(): void {
    const ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.chartInst = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.categories.map(c => c.name),
        datasets: [{
          label: 'Revenue',
          data: this.categories.map(c => c.value),
          backgroundColor: this.categories.map(c => c.color + 'cc'),
          borderColor: this.categories.map(c => c.color),
          borderWidth: 1.5,
          borderRadius: 4,
          hoverBackgroundColor: this.categories.map(c => c.color),
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, indexAxis: 'y',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a2235', borderColor: '#253550', borderWidth: 1,
            titleColor: '#8b9ab5', bodyColor: '#e8edf5', padding: 10,
            callbacks: { label: ctx => ` $${ctx.parsed.x?.toLocaleString() ?? ""}` }
          }
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#5a6a85', font: { size: 10 }, callback: (v: any) => '$' + Math.round(+v / 1000) + 'k' } },
          y: { grid: { display: false }, ticks: { color: '#8b9ab5', font: { size: 11 } } }
        },
        onClick: (_, els) => {
          const idx = els.length ? els[0].index : null;
          this.data.setSelectedCategory(idx === this.selectedIdx ? null : idx);
        }
      }
    });
  }

  private updateColors(): void {
    if (!this.chartInst) return;
    const ds = this.chartInst.data.datasets[0] as any;
    ds.backgroundColor = this.categories.map((c, i) =>
      this.selectedIdx === null || i === this.selectedIdx ? c.color + 'cc' : c.color + '33'
    );
    this.chartInst.update();
  }

  ngOnDestroy(): void { this.chartInst?.destroy(); this.sub?.unsubscribe(); }
}
