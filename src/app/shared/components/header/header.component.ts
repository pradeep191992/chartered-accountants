import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HeaderData } from '../../../core/models/site-data.model';
import { ActionButtonComponent } from '../action-button/action-button.component';

/**
 * Sticky site header with brand identity, router navigation, accessible mega-menu, and CTA.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ActionButtonComponent],
  templateUrl: './header.component.html',
  host: {
    class: 'sticky top-0 z-30 block',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  readonly data = input.required<HeaderData>();

  protected readonly megaMenuOpen = signal(false);
  protected readonly mobileMenuOpen = signal(false);

  protected toggleMegaMenu(): void {
    this.megaMenuOpen.update((open) => !open);
  }

  protected closeMegaMenu(): void {
    this.megaMenuOpen.set(false);
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeAllMenus(): void {
    this.megaMenuOpen.set(false);
    this.mobileMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeAllMenus();
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node | null;
    if (target && !this.elementRef.nativeElement.contains(target)) {
      this.closeMegaMenu();
    }
  }
}
