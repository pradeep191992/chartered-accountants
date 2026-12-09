import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ButtonVariant } from '../../../core/models/site-data.model';

/**
 * Reusable action button or anchor link with Executive Navy / Muted Gold variants.
 */
@Component({
  selector: 'app-action-button',
  standalone: true,
  template: `
    @if (href()) {
      <a [href]="href()" [class]="buttonClasses()">
        {{ label() }}
      </a>
    } @else {
      <button type="button" [class]="buttonClasses()" (click)="clicked.emit()">
        {{ label() }}
      </button>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActionButtonComponent {
  readonly label = input.required<string>();
  readonly href = input<string | undefined>(undefined);
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<'md' | 'lg'>('lg');
  readonly clicked = output<void>();

  protected readonly buttonClasses = computed(() => {
    const base =
      'inline-flex items-center justify-center rounded font-label text-label-lg transition-colors shrink-0';
    const padding = this.size() === 'md' ? 'px-5 py-2.5' : 'px-6 py-3.5';
    const theme =
      this.variant() === 'primary'
        ? 'bg-muted-gold text-deep-navy hover:bg-gold-tint'
        : 'border border-on-surface-dark-muted text-pure-white hover:bg-royal-blue/30';

    return `${base} ${padding} ${theme}`;
  });
}
