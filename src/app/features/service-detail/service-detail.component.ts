import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AccentVariant } from '../../core/models/site-data.model';
import { SiteDataService } from '../../core/services/site-data.service';
import { ContentPanelComponent } from '../../shared/components/content-panel/content-panel.component';
import { EnquiryFormCardComponent } from '../../shared/components/enquiry-form-card/enquiry-form-card.component';
import { FaqAccordionComponent } from '../../shared/components/faq-accordion/faq-accordion.component';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';

/**
 * Service Detail page driven by route slug and JSON configuration.
 */
@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [
    RouterLink,
    PageHeroComponent,
    ContentPanelComponent,
    FaqAccordionComponent,
    EnquiryFormCardComponent,
  ],
  templateUrl: './service-detail.component.html',
  host: {
    class: 'block animate-surface-enter',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceDetailComponent {
  private readonly siteDataService = inject(SiteDataService);
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);

  private readonly paramMap = toSignal(this.route.paramMap, { initialValue: null });

  protected readonly detailData = computed(() => {
    const detailsMap = this.siteDataService.siteData()?.serviceDetails;
    if (!detailsMap) {
      return null;
    }
    const slug = this.paramMap()?.get('slug') ?? '';
    return detailsMap[slug] ?? Object.values(detailsMap)[0] ?? null;
  });

  constructor() {
    effect(() => {
      const data = this.detailData();
      if (data?.pageTitle) {
        this.titleService.setTitle(data.pageTitle);
      }
    });
  }

  protected audienceBorderClass(accent: AccentVariant): string {
    const borderMap: Record<AccentVariant, string> = {
      navy: 'border-t-deep-navy',
      blue: 'border-t-royal-blue',
      gold: 'border-t-muted-gold',
    };
    return borderMap[accent];
  }
}
