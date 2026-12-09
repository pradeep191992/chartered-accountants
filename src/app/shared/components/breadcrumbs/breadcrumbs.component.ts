import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbItem } from '../../../core/models/site-data.model';

/**
 * Reusable accessible breadcrumb navigation trail.
 */
@Component({
  selector: 'app-breadcrumbs',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav aria-label="Breadcrumb">
      <ol class="flex items-center gap-2 text-body-sm text-on-surface-dark-muted">
        @for (item of items(); track item.label; let last = $last) {
          <li>
            @if (!last && item.route) {
              <a [routerLink]="item.route" class="hover:text-pure-white transition-colors">
                {{ item.label }}
              </a>
            } @else {
              <span [attr.aria-current]="last ? 'page' : null" class="text-pure-white font-medium">
                {{ item.label }}
              </span>
            }
          </li>
          @if (!last) {
            <li aria-hidden="true">
              <span class="material-symbols-outlined text-[16px]">chevron_right</span>
            </li>
          }
        }
      </ol>
    </nav>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsComponent {
  readonly items = input.required<BreadcrumbItem[]>();
}
