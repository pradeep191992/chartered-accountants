import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TrustIndicator } from '../../../core/models/site-data.model';

/**
 * Floating 4-column trust indicator strip.
 */
@Component({
  selector: 'app-trust-strip',
  standalone: true,
  template: `
    <section class="bg-surface-subtle pb-12 px-6">
      <div class="max-w-7xl mx-auto -mt-10 relative z-10">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-surface border border-outline-subtle rounded-lg p-6 shadow-md">
          @for (indicator of indicators(); track indicator.label) {
            <div class="flex flex-col gap-1 border-l-2 border-muted-gold pl-4">
              <span
                class="font-headline text-headline-sm text-deep-navy"
                [class.tabular-nums]="indicator.tabularNums">
                {{ indicator.value }}
              </span>
              <span class="text-body-sm text-on-surface-muted">{{ indicator.label }}</span>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrustStripComponent {
  readonly indicators = input.required<TrustIndicator[]>();
}
