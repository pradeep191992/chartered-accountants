import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteDataService } from '../../core/services/site-data.service';
import { CtaBannerComponent } from '../../shared/components/cta-banner/cta-banner.component';
import { JourneyCardComponent } from '../../shared/components/journey-card/journey-card.component';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { StepCardComponent } from '../../shared/components/step-card/step-card.component';
import { TestimonialCardComponent } from '../../shared/components/testimonial-card/testimonial-card.component';
import { TrustStripComponent } from '../../shared/components/trust-strip/trust-strip.component';

/**
 * Executive Navy homepage composed from reusable shared building blocks and JSON data.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    PageHeroComponent,
    TrustStripComponent,
    SectionHeaderComponent,
    JourneyCardComponent,
    ServiceCardComponent,
    StepCardComponent,
    TestimonialCardComponent,
    CtaBannerComponent,
  ],
  templateUrl: './home.component.html',
  host: {
    class: 'block animate-surface-enter',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly siteDataService = inject(SiteDataService);
  private readonly titleService = inject(Title);

  protected readonly siteData = this.siteDataService.siteData;
  protected readonly activeCategoryIndex = signal(0);

  protected readonly activeCategory = computed(() => {
    const categories = this.siteData()?.coreServices.categories ?? [];
    return categories[this.activeCategoryIndex()] ?? categories[0] ?? null;
  });

  constructor() {
    effect(() => {
      const data = this.siteData();
      if (data?.pageTitle) {
        this.titleService.setTitle(data.pageTitle);
      }
    });
  }

  protected selectCategory(index: number): void {
    this.activeCategoryIndex.set(index);
  }
}
