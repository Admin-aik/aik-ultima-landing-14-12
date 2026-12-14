import {ChangeDetectionStrategy, Component, input, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {BRAND_LOGO, NAV_LINKS} from '../data/aik-content';

@Component({
  selector: 'app-site-header',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="sticky top-0 z-40 bg-[#EBF0F4]/95 backdrop-blur-md border-b border-slate-300/80"
    >
      <div
        class="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px]"
      >
        <!-- Zone 1: Brand mark & wordmark (single-line) -->
        <a
          href="#inicio"
          (click)="onNavClick($event, '#inicio')"
          class="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 rounded-md"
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
          class="hidden xl:flex items-center gap-3.5 2xl:gap-4 text-[13px] font-medium text-slate-600"
        >
          @for (item of navLinks; track item.href) {
            <a
              [href]="item.href"
              (click)="onNavClick($event, item.href)"
              class="relative py-1 whitespace-nowrap shrink-0 text-slate-700 hover:text-slate-950 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-sky-700 after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-sm"
            >
              {{ item.label }}
            </a>
          }

          <button
            type="button"
            (click)="onMarketplaceClick()"
            [attr.aria-current]="activeView() === 'marketplace' ? 'page' : null"
            class="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            [class.bg-[#DAE9E1]]="activeView() === 'marketplace'"
            [class.border-emerald-700/45]="activeView() === 'marketplace'"
            [class.text-emerald-950]="activeView() === 'marketplace'"
            [class.bg-white/75]="activeView() !== 'marketplace'"
            [class.border-slate-300]="activeView() !== 'marketplace'"
            [class.text-slate-800]="activeView() !== 'marketplace'"
            [class.hover:bg-[#DAE9E1]]="activeView() !== 'marketplace'"
            [class.hover:text-emerald-950]="activeView() !== 'marketplace'"
          >
            <mat-icon class="!text-[15px] !w-[15px] !h-[15px] text-emerald-800" aria-hidden="true">
              storefront
            </mat-icon>
            <span>Marketplace</span>
          </button>
        </nav>

        <!-- Zone 3: Single Primary Action + Mobile Menu Trigger -->
        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            (click)="onPrimaryCta()"
            class="hidden sm:inline-flex items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-sky-800 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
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
            class="inline-flex xl:hidden items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-50 hover:text-slate-950 transition-colors duration-200 min-w-[44px] min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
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
          class="xl:hidden border-t border-slate-300/80 bg-[#EBF0F4] px-4 sm:px-6 py-4 space-y-1"
        >
          <nav aria-label="Menú móvil" class="flex flex-col gap-1">
            @for (item of navLinks; track item.href) {
              <a
                [href]="item.href"
                (click)="onNavClick($event, item.href); closeMobileMenu()"
                class="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-sky-800 transition-colors min-h-[44px]"
              >
                <span>{{ item.label }}</span>
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-slate-400" aria-hidden="true">
                  chevron_right
                </mat-icon>
              </a>
            }

            <button
              type="button"
              (click)="onMarketplaceClick(); closeMobileMenu()"
              class="flex items-center justify-between rounded-xl border border-emerald-700/30 bg-[#DAE9E1] px-3 py-3 text-sm font-semibold text-emerald-950 hover:bg-[#CCE0D5] transition-colors min-h-[44px] cursor-pointer"
            >
              <span class="inline-flex items-center gap-2">
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-emerald-800" aria-hidden="true">
                  storefront
                </mat-icon>
                <span>Soluciones tangibles y Marketplace</span>
              </span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-emerald-800" aria-hidden="true">
                chevron_right
              </mat-icon>
            </button>
          </nav>

          <div class="pt-3 border-t border-slate-200">
            <button
              type="button"
              (click)="onPrimaryCta(); closeMobileMenu()"
              class="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-3 text-sm font-medium text-white hover:bg-sky-800 transition-colors min-h-[44px] cursor-pointer"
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
  readonly activeView = input<'landing' | 'marketplace'>('landing');
  readonly mobileMenuOpen = signal(false);

  readonly requestInstitutionChat = output<void>();
  readonly openMarketplace = output<void>();
  readonly navigateSection = output<string>();

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  onPrimaryCta(): void {
    this.requestInstitutionChat.emit();
  }

  onMarketplaceClick(): void {
    this.openMarketplace.emit();
  }

  onNavClick(event: Event, href: string): void {
    event.preventDefault();
    this.navigateSection.emit(href);
  }
}
