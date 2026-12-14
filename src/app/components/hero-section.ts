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
      class="relative overflow-hidden bg-gradient-to-br from-[#F2F6FC] via-[#FAFBFD] to-[#F4F1FA] border-b border-slate-200/70"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div
          class="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FAFBFD] min-h-[520px] lg:min-h-[600px] flex items-center"
        >
          <!-- Editorial 16:9 Photograph with CSS Fallback -->
          <div
            class="absolute inset-0 bg-gradient-to-br from-sky-50 via-[#FAFBFD] to-violet-50"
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
            class="absolute inset-0 bg-gradient-to-t from-[#FAFBFD]/95 via-[#FAFBFD]/88 to-[#FAFBFD]/75 lg:bg-gradient-to-r lg:from-[#FAFBFD] lg:via-[#FAFBFD]/92 lg:via-44% lg:to-transparent"
            aria-hidden="true"
          ></div>

          <!-- Foreground Editorial Copy -->
          <div class="relative z-10 w-full max-w-2xl px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <p
              class="text-xs sm:text-sm font-medium tracking-wide text-blue-700 mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>AIK Soluciones Estratégicas</span>
              <span class="text-slate-300" aria-hidden="true">|</span>
              <span class="text-violet-700">Ecosistemas Educativos en Evolución</span>
            </p>

            <h1
              class="font-display font-bold tracking-tight text-slate-950 text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.12] [text-wrap:balance]"
            >
              La formación que renueva, mejora y transforma los ecosistemas educativos.
            </h1>

            <p
              class="mt-6 text-base sm:text-[17px] leading-[1.65] text-slate-700 max-w-xl"
            >
              Impulsamos a docentes y escuelas a evolucionar desde la práctica. A través de rutas
              formativas diseñadas para crear valor real, integramos y aplicamos inteligencia
              artificial, software y hardware como herramientas al servicio de nuevas ideas, mejores
              dinámicas y comunidades educativas más vivas.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#programas"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm sm:text-base font-medium text-white shadow-sm hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <span>Explorar rutas de formación</span>
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px]" aria-hidden="true">
                  arrow_forward
                </mat-icon>
              </a>

              <button
                type="button"
                (click)="requestInstitutionChat.emit()"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-5 py-3 text-sm sm:text-base font-medium text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-violet-600" aria-hidden="true">
                  chat_bubble_outline
                </mat-icon>
                <span>Conversar sobre mi institución</span>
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
}
