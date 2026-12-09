import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Reusable bordered surface panel with section heading and projected content.
 */
@Component({
  selector: 'app-content-panel',
  standalone: true,
  template: `
    <div class="bg-surface border border-outline-subtle rounded-md p-8 flex flex-col gap-5">
      <h2 class="font-headline text-headline-md text-deep-navy">{{ title() }}</h2>
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContentPanelComponent {
  readonly title = input.required<string>();
}
