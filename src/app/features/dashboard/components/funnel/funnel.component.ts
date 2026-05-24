import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { FunnelStage } from '../../../../core/models/dashboard.models';

@Component({
  selector: 'app-funnel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './funnel.component.html',
  styleUrls: ['./funnel.component.scss']
})
export class FunnelComponent {
  stages: FunnelStage[] = inject(DashboardDataService).getFunnelStages();
}
