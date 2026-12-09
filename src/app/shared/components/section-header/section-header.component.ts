import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Reusable section heading with optional eyebrow and description.
 */
@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div class="flex flex-col gap-2">
      @if (eyebrow()) {
        <span class="font-label text-label-md uppercase tracking-wider text-gold-text">
          {{ eyebrow() }}
        </span>
      }
      <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
        {{ title() }}
      </h2>
      @if (description()) {
        <p class="text-body-md text-on-surface-muted mt-2">
          {{ description() }}
        </p>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionHeaderComponent {
  readonly eyebrow = input<string | undefined>(undefined);
  readonly title = input.required<string>();
  readonly description = input<string | undefined>(undefined);
}
