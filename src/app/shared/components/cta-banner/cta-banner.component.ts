import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ContactCtaData } from '../../../core/models/site-data.model';
import { ActionButtonComponent } from '../action-button/action-button.component';

/**
 * Full-width Executive Navy call-to-action banner.
 */
@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [ActionButtonComponent],
  template: `
    <section [id]="sectionId()" class="bg-deep-navy text-on-surface-dark py-16 px-6">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div class="flex flex-col gap-2">
          <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-pure-white">
            {{ data().title }}
          </h2>
          <p class="text-body-md text-on-surface-dark-muted">{{ data().description }}</p>
        </div>
        <app-action-button
          [label]="data().cta.label"
          [href]="data().cta.href"
          [variant]="data().cta.variant" />
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaBannerComponent {
  readonly data = input.required<ContactCtaData>();
  readonly sectionId = input<string>('contact');
}
