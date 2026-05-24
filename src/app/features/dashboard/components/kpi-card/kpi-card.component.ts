import { Component, Input, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KpiCard } from '../../../../core/models/dashboard.models';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kpi-card.component.html',
  styleUrls: ['./kpi-card.component.scss']
})
export class KpiCardComponent implements AfterViewInit {
  @Input() card!: KpiCard;
  @ViewChild('sparkCanvas') sparkRef!: ElementRef<SVGSVGElement>;

  ngAfterViewInit(): void {
    this.drawSparkline();
  }

  private drawSparkline(): void {
    const svg = this.sparkRef?.nativeElement;
    if (!svg || !this.card.sparkData?.length) return;
    const data = this.card.sparkData;
    const w = 60, h = 24;
    const mn = Math.min(...data), mx = Math.max(...data);
    const xS = (i: number) => (i / (data.length - 1)) * w;
    const yS = (v: number) => h - ((v - mn) / (mx - mn || 1)) * h * 0.9;
    const pts = data.map((v, i) => `${xS(i)},${yS(v)}`).join(' ');
    const color = this.card.direction === 'up' ? '#10b981' : '#f43f5e';
    svg.innerHTML = `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
}
