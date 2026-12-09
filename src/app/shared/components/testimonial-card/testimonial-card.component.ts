import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TestimonialItem } from '../../../core/models/site-data.model';

/**
 * Reusable client testimonial blockquote card.
 */
@Component({
  selector: 'app-testimonial-card',
  standalone: true,
  template: `
    <blockquote class="bg-surface border border-outline-subtle rounded-md p-6 flex flex-col justify-between gap-4 h-full">
      <p class="text-body-md text-on-surface-muted">{{ testimonial().quote }}</p>
      <footer class="text-body-sm font-semibold text-deep-navy">{{ testimonial().author }}</footer>
    </blockquote>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialCardComponent {
  readonly testimonial = input.required<TestimonialItem>();
}
