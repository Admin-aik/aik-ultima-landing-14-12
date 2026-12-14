import {ChangeDetectionStrategy, Component, computed, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  ECOSYSTEM_VALUE_ADDS,
  EcosystemValueAdd,
  PROGRAM_LEVELS,
  ProgramLevel,
} from '../data/aik-content';

type ProgramFilter = 'all' | ProgramLevel['id'];

@Component({
  selector: 'app-programs-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="programas" class="py-20 lg:py-28 bg-white border-b border-slate-200/70">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Header & Interactive Filter Controls -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div class="max-w-2xl">
            <p class="text-xs font-medium tracking-wide text-slate-500 mb-3">
              03 · Programas de formación
            </p>
            <h2
              class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
            >
              Tres niveles progresivos para evolucionar desde la práctica
            </h2>
            <p class="mt-4 text-base sm:text-[17px] leading-relaxed text-slate-600">
              Una arquitectura formativa gradual que acompaña desde la renovación del criterio
              pedagógico hasta la consolidación de laboratorios vivos en la institución.
            </p>
          </div>

          <!-- Interactive Level Filter Tabs -->
          <div
            role="tablist"
            aria-label="Filtrar programas por nivel"
            class="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeFilter() === 'all'"
              (click)="setFilter('all')"
              class="rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              [class.bg-white]="activeFilter() === 'all'"
              [class.text-slate-950]="activeFilter() === 'all'"
              [class.shadow-sm]="activeFilter() === 'all'"
              [class.text-slate-600]="activeFilter() !== 'all'"
              [class.hover:text-slate-900]="activeFilter() !== 'all'"
            >
              Todos los niveles
            </button>

            @for (level of levels; track level.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeFilter() === level.id"
                (click)="setFilter(level.id)"
                class="rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                [class.bg-white]="activeFilter() === level.id"
                [class.text-blue-700]="activeFilter() === level.id"
                [class.shadow-sm]="activeFilter() === level.id"
                [class.text-slate-600]="activeFilter() !== level.id"
                [class.hover:text-slate-900]="activeFilter() !== level.id"
              >
                {{ level.levelNumber }}
              </button>
            }
          </div>
        </div>

        <!-- Progressive Levels Grid -->
        <div
          class="mt-12 grid gap-6"
          [class.lg:grid-cols-3]="activeFilter() === 'all'"
          [class.lg:grid-cols-1]="activeFilter() !== 'all'"
        >
          @for (level of visibleLevels(); track level.id) {
            <article
              class="flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-all duration-200"
              [class.bg-[#F4F7FC]]="level.id === 'nivel-1'"
              [class.bg-white]="level.id === 'nivel-2'"
              [class.bg-[#F6F4FC]]="level.id === 'nivel-3'"
              [class.border-blue-500]="selectedDetailId() === level.id"
              [class.ring-2]="selectedDetailId() === level.id"
              [class.ring-blue-600/15]="selectedDetailId() === level.id"
              [class.border-slate-200/85]="selectedDetailId() !== level.id"
            >
              <div>
                <div class="flex items-center justify-between gap-4 text-xs text-slate-500 tabular-nums">
                  <span class="font-semibold text-blue-700">{{ level.levelNumber }}</span>
                  <span>{{ level.durationHint }}</span>
                </div>

                <h3 class="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                  {{ level.title }}
                </h3>

                <p class="mt-2 text-sm font-semibold text-violet-700">
                  {{ level.focusGoal }}
                </p>

                <p class="mt-4 text-sm sm:text-[15px] leading-[1.65] text-slate-600">
                  {{ level.summary }}
                </p>

                @if (level.motto) {
                  <p class="mt-4 text-sm font-medium italic text-slate-800">
                    {{ level.motto }}
                  </p>
                }
              </div>

              <div class="mt-7 pt-5 border-t border-slate-200/80 space-y-4">
                <p class="text-xs font-medium text-slate-500">
                  {{ level.toolsLine }}
                </p>

                <div class="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    (click)="inspectLevel(level.id)"
                    class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md py-1"
                  >
                    <span>
                      {{
                        selectedDetailId() === level.id ? 'Detalle seleccionado' : 'Ver alcance'
                      }}
                    </span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                      {{ selectedDetailId() === level.id ? 'check' : 'visibility' }}
                    </mat-icon>
                  </button>

                  <button
                    type="button"
                    (click)="onRequestLevel(level.id)"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-300 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-800 hover:bg-slate-50 hover:border-blue-400 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <span>Solicitar ruta</span>
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">
                      arrow_forward
                    </mat-icon>
                  </button>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Detailed Scope Inspector for Selected Level -->
        @if (selectedLevel(); as current) {
          <div
            class="mt-8 rounded-2xl border border-slate-200/90 bg-[#FAFBFD] px-6 py-7 sm:px-8 sm:py-8"
          >
            <div class="grid lg:grid-cols-12 gap-8 items-center">
              <div class="lg:col-span-5">
                <p class="text-xs font-medium text-blue-700 tabular-nums">
                  Detalle de ruta · {{ current.levelNumber }}
                </p>
                <h3 class="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-950">
                  {{ current.title }}
                </h3>
                <p class="mt-2.5 text-sm leading-relaxed text-slate-600">
                  <span class="font-semibold text-slate-800">Dirigido a:</span>
                  {{ current.idealFor }}.
                </p>
              </div>

              <div class="lg:col-span-7">
                <p class="text-xs font-semibold tracking-wide text-slate-500 mb-3">
                  Resultados formativos clave
                </p>
                <ul class="grid sm:grid-cols-3 gap-5">
                  @for (item of current.deliverables; track item) {
                    <li class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                      <mat-icon
                        class="!text-[18px] !w-[18px] !h-[18px] text-blue-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        check_circle_outline
                      </mat-icon>
                      <span>{{ item }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>
          </div>
        }

        <!-- Ecosistema Ampliado y Valor Agregado -->
        <div class="mt-14 pt-12 border-t border-slate-200/80">
          <div class="max-w-2xl">
            <p class="text-xs font-medium tracking-wide text-violet-700 mb-2">
              Ecosistema ampliado y valor agregado
            </p>
            <h3 class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
              CifraFlow: Educación financiera gamificada, certificaciones y propósito continuo
            </h3>
          </div>

          <div class="mt-8 grid md:grid-cols-3 gap-6">
            @for (addon of valueAdds; track addon.id) {
              <article
                class="flex flex-col justify-between rounded-2xl border border-slate-200/85 p-6 sm:p-7"
                [class.bg-[#F3F7FD]]="addon.id === 'cifraflow'"
                [class.bg-white]="addon.id === 'certificaciones'"
                [class.bg-[#F5F3FB]]="addon.id === 'jubilados'"
              >
                <div>
                  <p class="text-xs font-medium text-blue-700">
                    {{ addon.kicker }}
                  </p>
                  <h4 class="mt-2 font-display text-lg font-bold tracking-tight text-slate-950">
                    {{ addon.title }}
                  </h4>
                  <p class="mt-3 text-sm leading-[1.65] text-slate-600">
                    {{ addon.description }}
                  </p>

                  <ul class="mt-5 space-y-2.5 pt-4 border-t border-slate-200/75">
                    @for (point of addon.highlights; track point) {
                      <li class="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-slate-700">
                        <mat-icon
                          class="!text-[17px] !w-[17px] !h-[17px] text-blue-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check_circle_outline
                        </mat-icon>
                        <span>{{ point }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="mt-6 pt-4 border-t border-slate-200/75">
                  <button
                    type="button"
                    (click)="onSelectValueAdd(addon.id)"
                    class="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md py-1"
                  >
                    <span>{{ addon.ctaLabel }}</span>
                    <mat-icon class="!text-[17px] !w-[17px] !h-[17px]" aria-hidden="true">
                      arrow_forward
                    </mat-icon>
                  </button>
                </div>
              </article>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProgramsSection {
  readonly levels = PROGRAM_LEVELS;
  readonly valueAdds = ECOSYSTEM_VALUE_ADDS;
  readonly activeFilter = signal<ProgramFilter>('all');
  readonly selectedDetailId = signal<ProgramLevel['id']>('nivel-1');
  readonly selectProgram = output<ProgramLevel['id']>();
  readonly selectEcosystemTopic = output<EcosystemValueAdd['id']>();

  readonly visibleLevels = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.levels;
    }
    return this.levels.filter((level) => level.id === filter);
  });

  readonly selectedLevel = computed(() =>
    this.levels.find((level) => level.id === this.selectedDetailId()),
  );

  setFilter(filter: ProgramFilter): void {
    this.activeFilter.set(filter);
    if (filter !== 'all') {
      this.selectedDetailId.set(filter);
    }
  }

  inspectLevel(id: ProgramLevel['id']): void {
    this.selectedDetailId.set(id);
  }

  onRequestLevel(id: ProgramLevel['id']): void {
    this.selectedDetailId.set(id);
    this.selectProgram.emit(id);
  }

  onSelectValueAdd(id: EcosystemValueAdd['id']): void {
    this.selectEcosystemTopic.emit(id);
  }
}
