import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FooterData } from '../../../core/models/site-data.model';

/**
 * Multi-column site footer driven by JSON configuration.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-deep-navy text-on-surface-dark border-t border-royal-blue/40 py-12 px-6">
      <div class="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-body-sm text-on-surface-dark-muted">
        <div class="col-span-2 md:col-span-1 flex flex-col gap-2">
          <span class="font-headline text-title-md text-pure-white">{{ data().firmName }}</span>
          <span>{{ data().address }}</span>
          <span>{{ data().contact }}</span>
        </div>
        @for (column of data().columns; track column.title) {
          <div class="flex flex-col gap-2">
            <span class="font-label text-label-md text-muted-gold uppercase">{{ column.title }}</span>
            @for (link of column.links; track link.label) {
              @if (link.href) {
                <a [href]="link.href" class="hover:text-pure-white transition-colors">{{ link.label }}</a>
              } @else {
                <span>{{ link.label }}</span>
              }
            }
          </div>
        }
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  readonly data = input.required<FooterData>();
}
