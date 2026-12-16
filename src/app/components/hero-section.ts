import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {HERO_BANNER_SLIDES} from '../data/aik-content';

@Component({
  selector: 'app-hero-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="relative overflow-hidden bg-gradient-to-br from-[#D5E2EC] via-[#E4E9EE] to-[#D4E6DD] border-b border-slate-300/80"
    >
      <div id="proposito" class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        <!-- Official aiksoluciones.com 5-Scene Interactive Banner Slider -->
        <div
          class="select-none space-y-3"
          (mouseenter)="isHovered.set(true)"
          (mouseleave)="isHovered.set(false)"
        >
          <div
            class="relative w-full rounded-2xl overflow-hidden border border-slate-300/90 shadow-lg bg-slate-900 aspect-[16/9] sm:aspect-[16/8] min-h-[280px] max-h-[520px] group"
          >
            @for (slide of slides; track slide.id; let i = $index) {
              <div
                class="absolute inset-0 transition-opacity duration-700 ease-in-out"
                [class.opacity-100]="currentIndex() === i"
                [class.opacity-0]="currentIndex() !== i"
                [class.pointer-events-none]="currentIndex() !== i"
              >
                <img
                  [src]="slide.src"
                  [alt]="slide.alt"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover object-[center_28%] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
            }

            <!-- Autoplay & Scene Counter Controls -->
            <div
              class="absolute top-3.5 right-3.5 z-20 flex items-center gap-2 rounded-xl bg-slate-950/75 backdrop-blur-md border border-white/20 px-3 py-1.5 text-xs text-white shadow-md"
            >
              <button
                type="button"
                (click)="toggleAutoPlay()"
                [attr.aria-label]="isAutoPlay() ? 'Pausar presentación' : 'Reanudar presentación'"
                class="p-0.5 rounded-md hover:bg-white/20 transition-colors cursor-pointer flex items-center justify-center"
              >
                <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">
                  {{ isAutoPlay() ? 'pause' : 'play_arrow' }}
                </mat-icon>
              </button>
              <span class="font-medium tabular-nums">
                Escena {{ currentIndex() + 1 }} / {{ slides.length }}
              </span>
            </div>

            <!-- Previous / Next Controls -->
            <button
              type="button"
              (click)="prevSlide()"
              aria-label="Escena anterior"
              class="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-xl bg-slate-950/70 hover:bg-slate-950/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-all cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <mat-icon aria-hidden="true">chevron_left</mat-icon>
            </button>

            <button
              type="button"
              (click)="nextSlide()"
              aria-label="Escena siguiente"
              class="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-xl bg-slate-950/70 hover:bg-slate-950/90 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-all cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <mat-icon aria-hidden="true">chevron_right</mat-icon>
            </button>

            <!-- Subtle Progress Bar -->
            <div class="absolute bottom-0 left-0 right-0 h-1 bg-black/30 z-20">
              <div
                class="h-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-100 ease-linear"
                [style.width.%]="slideProgress()"
              ></div>
            </div>
          </div>

          <!-- 5-Thumbnail Interactive Strip -->
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 pt-0.5">
            @for (slide of slides; track slide.id; let i = $index) {
              <button
                type="button"
                (click)="goToSlide(i)"
                [attr.aria-pressed]="currentIndex() === i"
                class="relative rounded-xl overflow-hidden border aspect-[16/8] transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                [class.border-sky-700]="currentIndex() === i"
                [class.ring-2]="currentIndex() === i"
                [class.ring-sky-700]="currentIndex() === i"
                [class.opacity-100]="currentIndex() === i"
                [class.shadow-md]="currentIndex() === i"
                [class.border-slate-300]="currentIndex() !== i"
                [class.opacity-75]="currentIndex() !== i"
                [class.hover:opacity-100]="currentIndex() !== i"
              >
                <img
                  [src]="slide.src"
                  [alt]="slide.alt"
                  referrerpolicy="no-referrer"
                  class="w-full h-full object-cover object-[center_25%] group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                  aria-hidden="true"
                ></div>
                @if (currentIndex() === i) {
                  <div class="absolute top-0 left-0 right-0 h-1 bg-sky-600 z-10"></div>
                }
                <div
                  class="absolute bottom-1.5 left-2.5 right-2.5 text-[11px] sm:text-xs font-semibold text-white truncate text-left drop-shadow-sm"
                >
                  {{ slide.shortLabel }}
                </div>
              </button>
            }
          </div>
        </div>

        <!-- Unified Purpose Headline + Active Scene Card -->
        <div class="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div class="lg:col-span-7">
            <p
              class="text-xs sm:text-sm font-medium tracking-wide text-sky-800 mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1"
            >
              <span>AIK Soluciones Estratégicas</span>
              <span class="text-slate-400" aria-hidden="true">|</span>
              <span class="text-emerald-800">El propósito de formar</span>
            </p>

            <h1
              class="font-display font-bold tracking-tight text-slate-950 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] [text-wrap:balance]"
            >
              La formación que renueva, mejora y transforma los ecosistemas educativos.
            </h1>

            <p class="mt-4 text-base sm:text-[17px] leading-[1.65] text-slate-800 max-w-2xl">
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
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-5 py-3 text-sm sm:text-base font-medium text-slate-800 hover:bg-white hover:border-slate-400 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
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

          <!-- Active Banner Scene Details Card -->
          <div class="lg:col-span-5">
            @if (activeSlide(); as slide) {
              <div
                class="rounded-2xl border border-slate-300/90 bg-[#EDF1F4] p-6 sm:p-7 shadow-sm"
              >
                <div class="flex items-center justify-between gap-3 text-xs">
                  <span class="font-semibold text-sky-800">{{ slide.shortLabel }}</span>
                  <span class="text-slate-600 tabular-nums">
                    Escena {{ currentIndex() + 1 }} de {{ slides.length }}
                  </span>
                </div>

                <p class="mt-1 text-xs font-medium text-emerald-800">
                  {{ slide.category }}
                </p>

                <h2 class="mt-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950 leading-snug">
                  {{ slide.title }}
                </h2>

                <p class="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {{ slide.subtitle }}
                </p>

                <div class="mt-4 pt-4 border-t border-slate-300/75">
                  <p class="text-[11px] uppercase tracking-wider font-semibold text-slate-600 mb-2.5">
                    Enfoque pedagógico en escena
                  </p>
                  <ul class="grid grid-cols-2 gap-2">
                    @for (point of slide.highlights; track point) {
                      <li class="flex items-start gap-1.5 text-xs font-medium text-slate-800">
                        <mat-icon
                          class="!text-[16px] !w-[16px] !h-[16px] text-emerald-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check
                        </mat-icon>
                        <span>{{ point }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="mt-5 pt-4 border-t border-slate-300/75 flex items-center justify-between gap-3">
                  <span class="text-xs text-slate-600">¿Deseas llevar esta dinámica a tu centro?</span>
                  <button
                    type="button"
                    (click)="requestInstitutionChat.emit()"
                    class="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-sky-800 hover:text-sky-950 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Ver propuesta</span>
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">
                      arrow_forward
                    </mat-icon>
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSection {
  private readonly destroyRef = inject(DestroyRef);

  readonly slides = HERO_BANNER_SLIDES;
  readonly currentIndex = signal(0);
  readonly isAutoPlay = signal(true);
  readonly isHovered = signal(false);
  readonly slideProgress = signal(0);

  readonly requestInstitutionChat = output<void>();
  readonly openMarketplace = output<void>();

  readonly activeSlide = computed(() => this.slides[this.currentIndex()] ?? this.slides[0]);

  constructor() {
    afterNextRender(() => {
      const tickMs = 100;
      const durationMs = 6000;
      const stepPct = (tickMs / durationMs) * 100;

      const timer = setInterval(() => {
        if (!this.isAutoPlay() || this.isHovered()) {
          return;
        }
        const nextPct = this.slideProgress() + stepPct;
        if (nextPct >= 100) {
          this.slideProgress.set(0);
          this.currentIndex.update((idx) => (idx + 1) % this.slides.length);
        } else {
          this.slideProgress.set(nextPct);
        }
      }, tickMs);

      this.destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  prevSlide(): void {
    this.slideProgress.set(0);
    this.currentIndex.update((idx) => (idx - 1 + this.slides.length) % this.slides.length);
  }

  nextSlide(): void {
    this.slideProgress.set(0);
    this.currentIndex.update((idx) => (idx + 1) % this.slides.length);
  }

  goToSlide(index: number): void {
    this.slideProgress.set(0);
    this.currentIndex.set(index);
  }

  toggleAutoPlay(): void {
    this.isAutoPlay.update((active) => !active);
  }
}
