import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EnquiryFormConfig } from '../../../core/models/site-data.model';

/**
 * Reusable sticky enquiry form card with reactive validation and confirmation state.
 */
@Component({
  selector: 'app-enquiry-form-card',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <aside class="bg-deep-navy text-pure-white rounded-lg p-7 flex flex-col gap-4">
      <span class="font-label text-label-md uppercase text-muted-gold">{{ config().eyebrow }}</span>
      <h2 class="font-headline text-headline-sm">{{ config().title }}</h2>
      <p class="text-body-sm text-on-surface-dark-muted">{{ config().description }}</p>

      @if (submitted()) {
        <div class="rounded bg-surface/10 border border-muted-gold/50 p-4 text-body-sm text-pure-white">
          {{ config().successMessage }}
        </div>
      } @else {
        <form [formGroup]="form" (ngSubmit)="onSubmit()" class="flex flex-col gap-3" novalidate>
          <input
            type="text"
            formControlName="fullName"
            [placeholder]="config().namePlaceholder"
            class="rounded border border-royal-blue bg-surface text-on-surface px-3.5 py-2.5 text-body-sm" />
          <input
            type="email"
            formControlName="email"
            [placeholder]="config().emailPlaceholder"
            class="rounded border border-royal-blue bg-surface text-on-surface px-3.5 py-2.5 text-body-sm" />
          <textarea
            rows="3"
            formControlName="requirement"
            [placeholder]="config().requirementPlaceholder"
            class="rounded border border-royal-blue bg-surface text-on-surface px-3.5 py-2.5 text-body-sm"></textarea>
          <button
            type="submit"
            [disabled]="form.invalid"
            class="w-full py-3 rounded bg-muted-gold text-deep-navy font-label text-label-lg mt-1 hover:bg-gold-tint disabled:opacity-60 transition-colors">
            {{ config().submitLabel }}
          </button>
        </form>
      }
    </aside>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnquiryFormCardComponent {
  private readonly fb = inject(FormBuilder);

  readonly config = input.required<EnquiryFormConfig>();
  protected readonly submitted = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    fullName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    requirement: ['', Validators.required],
  });

  constructor() {
    effect(
      () => {
        this.config();
        this.submitted.set(false);
        this.form.reset();
      },
      { allowSignalWrites: true }
    );
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.set(true);
  }
}
