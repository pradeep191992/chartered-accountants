import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JourneyTrack } from '../../../core/models/site-data.model';

/**
 * Reusable client pathway card for Business or Individual advisory tracks.
 */
@Component({
  selector: 'app-journey-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article
      class="h-full bg-surface border border-outline-subtle border-t-4 rounded-md p-8 flex flex-col justify-between gap-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg"
      [class]="topBorderClass()">
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <span class="font-label text-label-md uppercase" [class]="accentTextClass()">
            {{ track().badge }}
          </span>
          <span
            class="material-symbols-outlined text-[24px]"
            [class]="accentTextClass()"
            aria-hidden="true">
            {{ track().icon }}
          </span>
        </div>
        <h3 class="font-headline text-headline-md text-deep-navy">{{ track().title }}</h3>
        <p class="text-body-md text-on-surface-muted">{{ track().description }}</p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-body-sm text-on-surface pt-2">
          @for (item of track().items; track item) {
            <li>• {{ item }}</li>
          }
        </ul>
      </div>
      <a
        [routerLink]="track().ctaRoute"
        [queryParams]="track().ctaQueryParams"
        class="inline-flex items-center gap-2 font-label text-label-lg pt-4 border-t border-outline-subtle transition-colors"
        [class]="ctaLinkClass()">
        <span>{{ track().ctaLabel }}</span>
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
      </a>
    </article>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JourneyCardComponent {
  readonly track = input.required<JourneyTrack>();

  protected readonly topBorderClass = computed(() =>
    this.track().accent === 'navy' ? 'border-t-deep-navy' : 'border-t-royal-blue'
  );

  protected readonly accentTextClass = computed(() =>
    this.track().accent === 'navy' ? 'text-deep-navy' : 'text-royal-blue'
  );

  protected readonly ctaLinkClass = computed(() =>
    this.track().accent === 'navy'
      ? 'text-deep-navy hover:text-royal-blue'
      : 'text-royal-blue hover:text-deep-navy'
  );
}
