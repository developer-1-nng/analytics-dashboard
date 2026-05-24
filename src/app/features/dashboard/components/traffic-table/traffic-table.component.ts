import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { TrafficSource } from '../../../../core/models/dashboard.models';

@Component({
  selector: 'app-traffic-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './traffic-table.component.html',
  styleUrls: ['./traffic-table.component.scss']
})
export class TrafficTableComponent {
  sources: TrafficSource[] = inject(DashboardDataService).getTrafficSources();
}
