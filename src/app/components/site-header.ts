import {ChangeDetectionStrategy, Component, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {BRAND_LOGO, NAV_LINKS} from '../data/aik-content';

@Component({
  selector: 'app-site-header',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-slate-200/80"
    >
      <div
        class="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px]"
      >
        <!-- Zone 1: Brand mark & wordmark (single-line) -->
        <a
          href="#inicio"
          class="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 rounded-md"
        >
          <img
            [src]="brandLogo.src"
            [alt]="brandLogo.alt"
            referrerpolicy="no-referrer"
            class="h-9 w-9 sm:h-10 sm:w-10 object-contain mix-blend-multiply shrink-0"
          />
          <span>AIK Soluciones Estratégicas</span>
        </a>

        <!-- Zone 2: Clean single-line navigation links (Desktop) -->
        <nav
          aria-label="Navegación principal"
          class="hidden xl:flex items-center gap-4 2xl:gap-5 text-[13px] 2xl:text-sm font-medium text-slate-600"
        >
          @for (item of navLinks; track item.href) {
            <a
              [href]="item.href"
              class="relative py-1 whitespace-nowrap shrink-0 text-slate-600 hover:text-slate-950 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-blue-600 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <!-- Zone 3: Single Primary Action + Mobile Menu Trigger -->
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            (click)="onPrimaryCta()"
            class="hidden sm:inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <span>Conversar sobre mi institución</span>
            <mat-icon class="!text-[18px] !w-[18px] !h-[18px] leading-none" aria-hidden="true">
              arrow_forward
            </mat-icon>
          </button>

          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-label="Abrir menú de navegación"
            class="inline-flex xl:hidden items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors duration-200 min-w-[44px] min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <mat-icon aria-hidden="true">
              {{ mobileMenuOpen() ? 'close' : 'menu' }}
            </mat-icon>
          </button>
        </div>
      </div>

      <!-- Responsive Mobile / Tablet Navigation Drawer -->
      @if (mobileMenuOpen()) {
        <div
          class="xl:hidden border-t border-slate-200/80 bg-white px-4 sm:px-6 py-4 space-y-1"
        >
          <nav aria-label="Menú móvil" class="flex flex-col gap-1">
            @for (item of navLinks; track item.href) {
              <a
                [href]="item.href"
                (click)="closeMobileMenu()"
                class="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700 transition-colors min-h-[44px]"
              >
                <span>{{ item.label }}</span>
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-slate-400" aria-hidden="true">
                  chevron_right
                </mat-icon>
              </a>
            }
          </nav>

          <div class="pt-3 border-t border-slate-100">
            <button
              type="button"
              (click)="onPrimaryCta(); closeMobileMenu()"
              class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors min-h-[44px] cursor-pointer"
            >
              <span>Conversar sobre mi institución</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                arrow_forward
              </mat-icon>
            </button>
          </div>
        </div>
      }
    </header>
  `,
})
export class SiteHeader {
  readonly brandLogo = BRAND_LOGO;
  readonly navLinks = NAV_LINKS;
  readonly mobileMenuOpen = signal(false);
  readonly requestInstitutionChat = output<void>();

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  onPrimaryCta(): void {
    this.requestInstitutionChat.emit();
  }
}
