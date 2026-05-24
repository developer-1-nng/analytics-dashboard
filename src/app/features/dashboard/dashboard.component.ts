import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { DashboardDataService } from '../../core/services/dashboard-data.service';
import { KpiCard } from '../../core/models/dashboard.models';

import { NavbarComponent }       from './components/navbar/navbar.component';
import { KpiCardComponent }      from './components/kpi-card/kpi-card.component';
import { MainChartComponent }    from './components/main-chart/main-chart.component';
import { DonutChartComponent }   from './components/donut-chart/donut-chart.component';
import { BarChartComponent }     from './components/bar-chart/bar-chart.component';
import { TrafficTableComponent } from './components/traffic-table/traffic-table.component';
import { FunnelComponent }       from './components/funnel/funnel.component';
import { LiveFeedComponent }     from './components/live-feed/live-feed.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, AsyncPipe,
    NavbarComponent, KpiCardComponent, MainChartComponent,
    DonutChartComponent, BarChartComponent, TrafficTableComponent,
    FunnelComponent, LiveFeedComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  private data = inject(DashboardDataService);
  kpiCards$!: Observable<KpiCard[]>;

  ngOnInit(): void {
    this.kpiCards$ = this.data.getKpiCards();
  }
}
