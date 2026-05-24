import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { DateRange } from '../../../../core/models/dashboard.models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  private data = inject(DashboardDataService);

  activeRange$: Observable<DateRange> = this.data.dateRange$;
  ranges: DateRange[] = ['7d', '30d', '90d', '1y'];

  setRange(range: DateRange): void {
    this.data.setDateRange(range);
  }
}
