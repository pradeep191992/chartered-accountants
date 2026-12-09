import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AccentVariant, ServiceItem } from '../../../core/models/site-data.model';

/**
 * Reusable practice-area service card supporting both compact and detailed overview layouts.
 */
@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article
      class="border border-outline-subtle rounded-md p-6 h-full flex flex-col justify-between gap-4 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-royal-blue/50"
      [class]="cardClasses()">
      <div>
        <h3 class="font-headline text-title-lg mb-2" [class]="titleColorClass()">
          {{ service().title }}
        </h3>
        <p class="text-body-sm text-on-surface-muted">{{ service().description }}</p>
      </div>
      @if (service().ctaLabel) {
        <a
          [routerLink]="service().ctaRoute || '/services'"
          class="font-label text-label-md text-royal-blue hover:text-deep-navy transition-colors">
          {{ service().ctaLabel }}
        </a>
      }
    </article>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceCardComponent {
  readonly service = input.required<ServiceItem>();
  readonly accent = input<AccentVariant>('navy');
  readonly surface = input<'white' | 'subtle'>('subtle');
  readonly topBorderAccent = input<AccentVariant | undefined>(undefined);
  readonly titleTone = input<'accent' | 'navy'>('accent');

  protected readonly cardClasses = computed(() => {
    const bg = this.surface() === 'white' ? 'bg-surface' : 'bg-surface-subtle';
    const effectiveTop = this.service().topAccent ?? this.topBorderAccent();
    const borderTopMap: Record<AccentVariant, string> = {
      navy: 'border-t-4 border-t-deep-navy',
      blue: 'border-t-4 border-t-royal-blue',
      gold: 'border-t-4 border-t-muted-gold',
    };
    const topBorder = effectiveTop ? borderTopMap[effectiveTop] : '';
    return `${bg} ${topBorder}`.trim();
  });

  protected readonly titleColorClass = computed(() => {
    if (this.titleTone() === 'navy') {
      return 'text-deep-navy';
    }
    return this.accent() === 'blue' ? 'text-royal-blue' : 'text-deep-navy';
  });
}
