import {ChangeDetectionStrategy, Component, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {HERO_IMAGE} from '../data/aik-content';

@Component({
  selector: 'app-hero-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="relative overflow-hidden bg-gradient-to-br from-[#D5E2EC] via-[#E4E9EE] to-[#D4E6DD] border-b border-slate-300/80"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <!-- Unified Hero Visual & Core Concept -->
        <div
          id="proposito"
          class="relative overflow-hidden rounded-2xl border border-slate-300/85 bg-[#E6ECEF] min-h-[480px] lg:min-h-[540px] flex items-center"
        >
          <!-- Editorial 16:9 Photograph with CSS Fallback -->
          <div
            class="absolute inset-0 bg-gradient-to-br from-[#D8E5EF] via-[#E6ECEF] to-[#D8EAE1]"
            aria-hidden="true"
          ></div>

          @if (!imageError()) {
            <img
              [src]="heroImage.src"
              [alt]="heroImage.alt"
              (error)="imageError.set(true)"
              referrerpolicy="no-referrer"
              class="absolute inset-0 h-full w-full object-cover object-center lg:object-right"
            />
          }

          <!-- Measured Luminous Gradient Scrim for 4.5:1+ Text Contrast -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-[#E6ECEF]/96 via-[#E6ECEF]/90 to-[#E6ECEF]/78 lg:bg-gradient-to-r lg:from-[#E6ECEF] lg:via-[#E6ECEF]/94 lg:via-45% lg:to-transparent"
            aria-hidden="true"
          ></div>

          <!-- Foreground Unified Synthesis Copy -->
          <div
            class="relative z-10 w-full max-w-xl lg:max-w-[590px] px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16"
          >
            <p
              class="text-xs sm:text-sm font-medium tracking-wide text-sky-800 mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>AIK Soluciones Estratégicas</span>
              <span class="text-slate-400" aria-hidden="true">|</span>
              <span class="text-emerald-800">El propósito de formar</span>
            </p>

            <h1
              class="font-display font-bold tracking-tight text-slate-950 text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.12] [text-wrap:balance]"
            >
              La formación que renueva, mejora y transforma los ecosistemas educativos.
            </h1>

            <p class="mt-5 text-base sm:text-[17px] leading-[1.65] text-slate-800 max-w-xl">
              Los ecosistemas educativos cambian cuando quienes los sostienen adquieren nuevas
              capacidades para proponer. En AIK ponemos la formación en el centro para que docentes
              y escuelas repiensen su práctica, creen soluciones propias e integren inteligencia
              artificial, software y hardware como herramientas concretas dentro y fuera del aula.
            </p>

            <div class="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#programas"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-3 text-sm sm:text-base font-medium text-white shadow-sm hover:bg-sky-800 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
              >
                <span>Explorar rutas de formación</span>
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px]" aria-hidden="true">
                  arrow_forward
                </mat-icon>
              </a>

              <button
                type="button"
                (click)="requestInstitutionChat.emit()"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-5 py-3 text-sm sm:text-base font-medium text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
              >
                <mat-icon
                  class="!text-[18px] !w-[18px] !h-[18px] text-emerald-700"
                  aria-hidden="true"
                >
                  chat_bubble_outline
                </mat-icon>
                <span>Conversar sobre mi institución</span>
              </button>

              <button
                type="button"
                (click)="openMarketplace.emit()"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-700/35 bg-[#DAE9E1] px-5 py-3 text-sm sm:text-base font-medium text-emerald-950 hover:bg-[#CCE0D5] hover:border-emerald-700/55 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
              >
                <mat-icon
                  class="!text-[18px] !w-[18px] !h-[18px] text-emerald-800"
                  aria-hidden="true"
                >
                  storefront
                </mat-icon>
                <span>Soluciones tangibles y Marketplace</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSection {
  readonly heroImage = HERO_IMAGE;
  readonly imageError = signal(false);
  readonly requestInstitutionChat = output<void>();
  readonly openMarketplace = output<void>();
}
