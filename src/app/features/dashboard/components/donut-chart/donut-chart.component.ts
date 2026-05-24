import { Component, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './donut-chart.component.html',
  styleUrls: ['./donut-chart.component.scss']
})
export class DonutChartComponent implements AfterViewInit, OnDestroy {
  @ViewChild('donutCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private chartInst?: Chart;

  devices = [
    { label: 'Desktop', val: 48, color: '#3b82f6' },
    { label: 'Mobile',  val: 36, color: '#a855f7' },
    { label: 'Tablet',  val: 16, color: '#14b8a6' },
  ];

  ngAfterViewInit(): void {
    const ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.chartInst = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.devices.map(d => d.label),
        datasets: [{
          data: this.devices.map(d => d.val),
          backgroundColor: this.devices.map(d => d.color),
          borderWidth: 0, hoverOffset: 6
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '72%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1a2235', borderColor: '#253550', borderWidth: 1,
            titleColor: '#8b9ab5', bodyColor: '#e8edf5', padding: 10,
            callbacks: { label: ctx => ` ${ctx.parsed}%` }
          }
        }
      }
    });
  }

  ngOnDestroy(): void { this.chartInst?.destroy(); }
}
