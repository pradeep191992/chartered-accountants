import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BreadcrumbItem, CtaAction } from '../../../core/models/site-data.model';
import { ActionButtonComponent } from '../action-button/action-button.component';
import { BreadcrumbsComponent } from '../breadcrumbs/breadcrumbs.component';

/**
 * Reusable Executive Navy hero banner shared across Home, Services Overview, and Service Detail pages.
 */
@Component({
  selector: 'app-page-hero',
  standalone: true,
  imports: [BreadcrumbsComponent, ActionButtonComponent],
  template: `
    <section class="bg-deep-navy text-on-surface-dark px-6" [class]="paddingClass()">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 flex flex-col" [class]="actions().length ? 'gap-6' : 'gap-4'">
          @if (breadcrumbs().length) {
            <app-breadcrumbs [items]="breadcrumbs()" />
          }
          @if (eyebrow()) {
            <span class="font-label text-label-md uppercase tracking-widest text-muted-gold">
              {{ eyebrow() }}
            </span>
          }
          <h1 class="font-display text-display-lg-mobile lg:text-display-lg text-pure-white text-balance">
            {{ headline() }}
          </h1>
          <p class="text-body-lg text-on-surface-dark-muted max-w-prose text-pretty">
            {{ description() }}
          </p>
          @if (actions().length) {
            <div class="flex flex-wrap items-center gap-4 pt-2">
              @for (action of actions(); track action.label) {
                <app-action-button
                  [label]="action.label"
                  [href]="action.href"
                  [variant]="action.variant" />
              }
            </div>
          }
        </div>
        <div class="lg:col-span-5">
          <div class="rounded-lg overflow-hidden border border-muted-gold/40 shadow-2xl">
            <img
              [src]="imageSrc()"
              [alt]="imageAlt()"
              class="w-full object-cover"
              [class]="imageAspectClass()" />
          </div>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageHeroComponent {
  readonly breadcrumbs = input<BreadcrumbItem[]>([]);
  readonly eyebrow = input<string | undefined>(undefined);
  readonly headline = input.required<string>();
  readonly description = input.required<string>();
  readonly actions = input<CtaAction[]>([]);
  readonly imageSrc = input.required<string>();
  readonly imageAlt = input.required<string>();
  readonly imageAspect = input<'4/3' | '16/9'>('4/3');
  readonly spacing = input<'home' | 'compact'>('compact');

  protected readonly paddingClass = computed(() =>
    this.spacing() === 'home' ? 'pt-16 pb-24' : 'py-14'
  );

  protected readonly imageAspectClass = computed(() =>
    this.imageAspect() === '16/9' ? 'aspect-[16/9]' : 'aspect-[4/3]'
  );
}
