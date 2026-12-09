import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ServiceFilterOption } from '../../core/models/site-data.model';
import { SiteDataService } from '../../core/services/site-data.service';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';

type FilterId = ServiceFilterOption['id'];

/**
 * Services Overview page displaying Business and Individual practice areas with category filtering.
 */
@Component({
  selector: 'app-services-overview',
  standalone: true,
  imports: [PageHeroComponent, ServiceCardComponent],
  templateUrl: './services-overview.component.html',
  host: {
    class: 'block animate-surface-enter',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesOverviewComponent {
  private readonly siteDataService = inject(SiteDataService);
  private readonly titleService = inject(Title);
  private readonly route = inject(ActivatedRoute);

  private readonly queryParams = toSignal(this.route.queryParamMap, { initialValue: null });

  protected readonly overviewData = computed(
    () => this.siteDataService.siteData()?.servicesOverview ?? null
  );
  protected readonly activeFilter = signal<FilterId>('all');

  protected readonly visibleGroups = computed(() => {
    const groups = this.overviewData()?.groups ?? [];
    const filter = this.activeFilter();
    return filter === 'all' ? groups : groups.filter((group) => group.id === filter);
  });

  constructor() {
    effect(() => {
      const data = this.overviewData();
      if (data?.pageTitle) {
        this.titleService.setTitle(data.pageTitle);
      }
    });

    effect(
      () => {
        const category = this.queryParams()?.get('category');
        if (category === 'business' || category === 'individual' || category === 'all') {
          this.activeFilter.set(category);
        }
      },
      { allowSignalWrites: true }
    );
  }

  protected setFilter(filter: FilterId): void {
    this.activeFilter.set(filter);
  }
}
