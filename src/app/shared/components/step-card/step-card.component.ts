import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ApproachStep } from '../../../core/models/site-data.model';

/**
 * Reusable numbered process step card.
 */
@Component({
  selector: 'app-step-card',
  standalone: true,
  template: `
    <div class="p-5 rounded-md border border-outline-subtle h-full">
      <span class="font-mono text-mono-sm text-gold-text">{{ step().stepNumber }}</span>
      <h3 class="font-headline text-title-md text-deep-navy mt-1">{{ step().title }}</h3>
      <p class="text-body-sm text-on-surface-muted mt-1">{{ step().description }}</p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepCardComponent {
  readonly step = input.required<ApproachStep>();
}
