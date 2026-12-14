import {ChangeDetectionStrategy, Component, computed, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  FORMADORES_STEPS,
  RETIRED_TEACHER_IMAGE,
  TRADE_CATEGORIES,
  TradeCategory,
} from '../data/aik-content';

type CategoryFilter = 'all' | TradeCategory['id'];

@Component({
  selector: 'app-retired-teachers-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="docentes-jubilados"
      class="py-20 lg:py-28 bg-gradient-to-b from-[#D7E6DF] via-[#E0E6EB] to-[#D6E3EC] border-b border-slate-300/85"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Editorial 2-Column Hero for Retired Teachers -->
        <div class="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div class="lg:col-span-6 flex flex-col justify-center">
            <p class="text-xs sm:text-sm font-medium tracking-wide text-emerald-800 mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Red de Saberes y Experiencia</span>
              <span class="text-slate-400" aria-hidden="true">|</span>
              <span class="text-sky-800">Formación para Formadores</span>
            </p>

            <h2
              class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.16] [text-wrap:balance]"
            >
              Tu experiencia no se jubila: se transforma en una nueva fuente de impacto e ingresos.
            </h2>

            <p class="mt-6 text-base sm:text-[17px] leading-[1.7] text-slate-700">
              En AIK creemos que quienes dedicaron su vida a enseñar poseen el activo más valioso
              de cualquier ecosistema educativo: el criterio pedagógico y el dominio práctico del
              saber. Creamos una plataforma de formación y proyección diseñada para que docentes
              jubilados actualicen su metodología con herramientas actuales, estructuren sus propios
              programas y moneticen sus conocimientos enseñando a nuevas generaciones, equipos y
              comunidades.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                (click)="onPostularCurso()"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-5 py-3 text-sm sm:text-base font-medium text-white shadow-sm hover:bg-sky-800 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
              >
                <span>Quiero postular mi curso como Docente Jubilado</span>
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                  arrow_forward
                </mat-icon>
              </button>

              <a
                href="#como-funciona-plataforma"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-5 py-3 text-sm sm:text-base font-medium text-slate-800 hover:bg-white hover:border-slate-400 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-emerald-700" aria-hidden="true">
                  route
                </mat-icon>
                <span>Conocer cómo funciona la plataforma</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div
              class="relative h-full min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-2xl border border-slate-300/90 bg-gradient-to-br from-[#D8EAE1] via-[#E8EDF1] to-[#D8E5EF]"
            >
              @if (!imageError()) {
                <img
                  [src]="workshopImage.src"
                  [alt]="workshopImage.alt"
                  (error)="imageError.set(true)"
                  referrerpolicy="no-referrer"
                  class="h-full w-full object-cover"
                />
              } @else {
                <div class="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <p class="font-display text-lg font-semibold text-slate-800">
                    Formación para Formadores AIK
                  </p>
                  <p class="mt-2 max-w-sm text-sm text-slate-600">
                    Docentes jubilados compartiendo saberes prácticos en talleres vivos y digitales.
                  </p>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- 4-Step Workflow: Cómo funciona la ruta Formación para Formadores -->
        <div
          id="como-funciona-plataforma"
          class="mt-16 pt-12 border-t border-slate-300/80"
        >
          <div class="max-w-2xl">
            <p class="text-xs font-medium tracking-wide text-slate-600 mb-2">
              Ruta paso a paso
            </p>
            <h3 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
              Cómo funciona la ruta Formación para Formadores
            </h3>
          </div>

          <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (item of steps; track item.step) {
              <div class="rounded-2xl border border-slate-300/85 bg-[#EDF1F4] p-6">
                <span class="font-display text-sm font-bold text-emerald-800 tabular-nums">
                  Paso {{ item.step }}
                </span>
                <h4 class="mt-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-slate-950">
                  {{ item.title }}
                </h4>
                <p class="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {{ item.description }}
                </p>
              </div>
            }
          </div>
        </div>

        <!-- Interactive Dropdown Menu: Cursos y Oficios que puedes dictar en nuestra Plataforma -->
        <div class="mt-16 pt-12 border-t border-slate-300/80">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div class="max-w-2xl">
              <p class="text-xs font-medium tracking-wide text-sky-800 mb-2">
                Áreas de enseñanza y certificación
              </p>
              <h3 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
                Cursos y Oficios que puedes dictar en nuestra Plataforma
              </h3>
              <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                Selecciona una categoría en el menú para desplegar las áreas y cursos disponibles e
                iniciar tu postulación.
              </p>
            </div>
          </div>

          <!-- Category Dropdown Trigger Menu -->
          <div
            role="toolbar"
            aria-label="Desplegar cursos y oficios por categoría"
            class="mt-7 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EDF1F4] border border-slate-300/85 p-1.5"
          >
            <button
              type="button"
              [attr.aria-expanded]="activeCategory() === 'all'"
              (click)="toggleCategory('all')"
              class="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              [class.bg-sky-700]="activeCategory() === 'all'"
              [class.text-white]="activeCategory() === 'all'"
              [class.text-slate-600]="activeCategory() !== 'all'"
              [class.hover:bg-slate-50]="activeCategory() !== 'all'"
              [class.hover:text-slate-950]="activeCategory() !== 'all'"
            >
              <span>Todas las áreas</span>
              <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">
                {{ activeCategory() === 'all' ? 'expand_less' : 'expand_more' }}
              </mat-icon>
            </button>

            @for (cat of categories; track cat.id) {
              <button
                type="button"
                [attr.aria-expanded]="activeCategory() === cat.id"
                (click)="toggleCategory(cat.id)"
                class="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                [class.bg-sky-700]="activeCategory() === cat.id"
                [class.text-white]="activeCategory() === cat.id"
                [class.text-slate-600]="activeCategory() !== cat.id"
                [class.hover:bg-slate-50]="activeCategory() !== cat.id"
                [class.hover:text-slate-950]="activeCategory() !== cat.id"
              >
                <span>{{ cat.shortLabel }}</span>
                <mat-icon class="!text-[15px] !w-[15px] !h-[15px] opacity-75" aria-hidden="true">
                  {{ activeCategory() === cat.id ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>
            }
          </div>

          <!-- Unfolded Menu Panel (Only rendered when a menu category is expanded) -->
          @if (activeCategory() !== null) {
            <div
              role="region"
              aria-label="Áreas y cursos desplegados"
              class="mt-3 rounded-2xl border border-slate-300/90 bg-[#EDF1F4] shadow-md p-5 sm:p-7"
            >
              <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-300/70">
                <p class="text-xs sm:text-sm font-medium text-slate-700">
                  @if (activeCategory() === 'all') {
                    <span>Mostrando todas las áreas y cursos disponibles (6 áreas)</span>
                  } @else {
                    <span>Área seleccionada · Cursos disponibles para postulación</span>
                  }
                </p>

                <button
                  type="button"
                  (click)="closeMenu()"
                  class="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white/85 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-white hover:text-slate-950 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  <span>Ocultar áreas</span>
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">
                    close
                  </mat-icon>
                </button>
              </div>

              <div
                class="grid gap-6"
                [class.md:grid-cols-2]="activeCategory() === 'all'"
                [class.lg:grid-cols-3]="activeCategory() === 'all'"
                [class.max-w-2xl]="activeCategory() !== 'all'"
              >
                @for (category of visibleCategories(); track category.id) {
                  <article
                    class="flex flex-col justify-between rounded-2xl border border-slate-300/80 bg-[#E2E8EE] p-6 sm:p-7"
                  >
                    <div>
                      <p class="text-xs font-semibold text-emerald-800 tabular-nums">
                        Área {{ category.index }}
                      </p>
                      <h4 class="mt-2 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950">
                        {{ category.title }}
                      </h4>

                      <ul class="mt-5 space-y-2.5 pt-4 border-t border-slate-200/75">
                        @for (course of category.courses; track course) {
                          <li class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                            <mat-icon
                              class="!text-[18px] !w-[18px] !h-[18px] text-emerald-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              check_circle_outline
                            </mat-icon>
                            <span>{{ course }}</span>
                          </li>
                        }
                      </ul>
                    </div>

                    <div class="mt-6 pt-4 border-t border-slate-200/75">
                      <button
                        type="button"
                        (click)="onPostularArea(category.title)"
                        class="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-sky-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-md py-1"
                      >
                        <span>Postular curso en esta área</span>
                        <mat-icon class="!text-[17px] !w-[17px] !h-[17px]" aria-hidden="true">
                          arrow_forward
                        </mat-icon>
                      </button>
                    </div>
                  </article>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class RetiredTeachersSection {
  readonly workshopImage = RETIRED_TEACHER_IMAGE;
  readonly steps = FORMADORES_STEPS;
  readonly categories = TRADE_CATEGORIES;
  readonly imageError = signal(false);
  readonly activeCategory = signal<CategoryFilter | null>(null);

  readonly applyCourse = output<string>();

  readonly visibleCategories = computed(() => {
    const selected = this.activeCategory();
    if (!selected) {
      return [];
    }
    if (selected === 'all') {
      return this.categories;
    }
    return this.categories.filter((cat) => cat.id === selected);
  });

  toggleCategory(category: CategoryFilter): void {
    this.activeCategory.update((current) => (current === category ? null : category));
  }

  closeMenu(): void {
    this.activeCategory.set(null);
  }

  onPostularCurso(): void {
    this.applyCourse.emit('');
  }

  onPostularArea(areaTitle: string): void {
    this.applyCourse.emit(areaTitle);
  }
}
