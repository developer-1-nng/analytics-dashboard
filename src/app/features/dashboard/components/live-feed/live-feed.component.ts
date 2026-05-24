import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { DashboardDataService } from '../../../../core/services/dashboard-data.service';
import { Observable } from 'rxjs';
import { LiveEvent } from '../../../../core/models/dashboard.models';

@Component({
  selector: 'app-live-feed',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './live-feed.component.html',
  styleUrls: ['./live-feed.component.scss']
})
export class LiveFeedComponent {
  private data = inject(DashboardDataService);
  events$: Observable<LiveEvent[]> = this.data.liveEvents$;
  count$: Observable<number>       = this.data.eventCount$;

  trackById(_: number, ev: LiveEvent): string { return ev.id; }
}
