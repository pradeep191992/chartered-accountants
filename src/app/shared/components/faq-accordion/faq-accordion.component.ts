import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FaqItem } from '../../../core/models/site-data.model';

/**
 * Reusable accessible FAQ accordion list using native details/summary elements.
 */
@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  template: `
    <div class="divide-y divide-outline-subtle border border-outline-subtle rounded">
      @for (faq of items(); track faq.question) {
        <details class="p-4" [attr.open]="faq.defaultOpen ? '' : null">
          <summary class="font-title text-title-md text-deep-navy cursor-pointer">
            {{ faq.question }}
          </summary>
          <p class="text-body-sm text-on-surface-muted mt-2">{{ faq.answer }}</p>
        </details>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqAccordionComponent {
  readonly items = input.required<FaqItem[]>();
}
