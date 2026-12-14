import {ChangeDetectionStrategy, Component, computed, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  ECOSYSTEM_VALUE_ADDS,
  EcosystemValueAdd,
  PROGRAM_LEVELS,
  ProgramLevel,
  TRIAD_TOOLS,
  TriadTool,
} from '../data/aik-content';

type ProgramFilter = 'all' | ProgramLevel['id'];

@Component({
  selector: 'app-formation-ecosystem-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="como-lo-hacemos"
      class="py-16 lg:py-24 bg-[#DDE4EA] border-b border-slate-300/80"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Unified Concrete Header -->
        <div class="max-w-3xl">
          <p class="text-xs font-medium tracking-wide text-slate-600 mb-3">
            01 · Cómo lo hacemos y programas
          </p>
          <h2
            class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
          >
            Herramientas integradas y niveles progresivos para evolucionar desde la práctica
          </h2>
        </div>

        <!-- Part A: Tríada de Herramientas Aplicadas -->
        <div class="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (tool of tools; track tool.id) {
            <article
              [class]="
                'group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ' +
                tool.surfaceClass +
                ' ' +
                (selectedToolId() === tool.id
                  ? 'border-sky-700 ring-2 ring-sky-700/20 shadow-xs'
                  : 'border-slate-300/85 hover:border-slate-400')
              "
            >
              <div
                class="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#D8E5EF] to-[#D8EAE1] border-b border-slate-300/70"
              >
                @if (!failedImages()[tool.id]) {
                  <img
                    [src]="tool.imageUrl"
                    [alt]="tool.imageAlt"
                    (error)="markImageFailed(tool.id)"
                    referrerpolicy="no-referrer"
                    class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                } @else {
                  <div class="flex h-full w-full items-center justify-center p-6 text-center">
                    <span class="font-display text-base font-semibold text-slate-700">
                      {{ tool.title }}
                    </span>
                  </div>
                }
              </div>

              <div class="flex flex-1 flex-col p-6">
                <div class="flex items-center gap-2 text-xs text-slate-600 tabular-nums">
                  <span class="font-semibold text-sky-800">{{ tool.index }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ tool.subtitle }}</span>
                </div>

                <h3 class="mt-2 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950">
                  {{ tool.title }}
                </h3>

                <p class="mt-2.5 text-sm leading-[1.65] text-slate-700 flex-1">
                  {{ tool.description }}
                </p>

                <div class="mt-5 pt-3.5 border-t border-slate-300/75 flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    (click)="selectTool(tool.id)"
                    [attr.aria-pressed]="selectedToolId() === tool.id"
                    class="inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-md py-1"
                    [class.text-sky-700]="selectedToolId() === tool.id"
                    [class.text-slate-700]="selectedToolId() !== tool.id"
                    [class.hover:text-sky-700]="selectedToolId() !== tool.id"
                  >
                    <span>
                      {{
                        selectedToolId() === tool.id
                          ? 'Aplicación en taller activa'
                          : 'Ver aplicación en taller'
                      }}
                    </span>
                    <mat-icon class="!text-[17px] !w-[17px] !h-[17px]" aria-hidden="true">
                      {{ selectedToolId() === tool.id ? 'check' : 'arrow_forward' }}
                    </mat-icon>
                  </button>

                  @if (tool.id === 'hardware') {
                    <button
                      type="button"
                      (click)="openMarketplace.emit()"
                      class="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/35 bg-white/90 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-700 hover:border-emerald-700 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    >
                      <mat-icon class="!text-[15px] !w-[15px] !h-[15px]" aria-hidden="true">
                        storefront
                      </mat-icon>
                      <span>Soluciones tangibles y Marketplace</span>
                    </button>
                  }
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Compact Practical Workshop Strip for Selected Tool -->
        @if (activeTool(); as currentTool) {
          <div class="mt-5 rounded-2xl border border-slate-300/85 bg-[#ECEFF3] px-6 py-5 sm:px-7">
            <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8">
              <div class="lg:max-w-md">
                <p class="text-xs font-medium text-emerald-800 tabular-nums">
                  En taller · {{ currentTool.index }} {{ currentTool.title }}
                </p>
                <p class="mt-1 text-sm leading-relaxed text-slate-700">
                  {{ currentTool.workshopFocus }}
                </p>
              </div>
              <ul class="grid sm:grid-cols-3 gap-4 flex-1 lg:border-l lg:border-slate-200/80 lg:pl-8">
                @for (output of currentTool.practicalOutputs; track output; let idx = $index) {
                  <li class="text-xs sm:text-sm leading-relaxed text-slate-700 font-medium">
                    <span class="block text-xs font-semibold text-sky-700 tabular-nums mb-0.5">
                      0{{ idx + 1 }}
                    </span>
                    {{ output }}
                  </li>
                }
              </ul>
            </div>
          </div>
        }

        <!-- Part B: Tres Niveles Progresivos de Formación -->
        <div id="programas" class="mt-14 pt-12 border-t border-slate-300/80">
          <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div class="max-w-2xl">
              <p class="text-xs font-medium tracking-wide text-emerald-800 mb-2">
                Ruta formativa progresiva
              </p>
              <h3
                class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
              >
                Tres niveles para pasar del criterio a los laboratorios vivos
              </h3>
            </div>

            <!-- Interactive Level Filter Tabs -->
            <div
              role="tablist"
              aria-label="Filtrar programas por nivel"
              class="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#ECEFF3] border border-slate-300/85 p-1 self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeFilter() === 'all'"
                (click)="setFilter('all')"
                class="rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                [class.bg-sky-700]="activeFilter() === 'all'"
                [class.text-white]="activeFilter() === 'all'"
                [class.text-slate-600]="activeFilter() !== 'all'"
                [class.hover:text-slate-950]="activeFilter() !== 'all'"
              >
                Todos los niveles
              </button>

              @for (level of levels; track level.id) {
                <button
                  type="button"
                  role="tab"
                  [attr.aria-selected]="activeFilter() === level.id"
                  (click)="setFilter(level.id)"
                  class="rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                  [class.bg-sky-700]="activeFilter() === level.id"
                  [class.text-white]="activeFilter() === level.id"
                  [class.text-slate-600]="activeFilter() !== level.id"
                  [class.hover:text-slate-950]="activeFilter() !== level.id"
                >
                  {{ level.levelNumber }}
                </button>
              }
            </div>
          </div>

          <div
            class="mt-8 grid gap-6"
            [class.lg:grid-cols-3]="activeFilter() === 'all'"
            [class.max-w-3xl]="activeFilter() !== 'all'"
          >
            @for (level of visibleLevels(); track level.id) {
              <article
                class="flex flex-col justify-between rounded-2xl border border-slate-300/85 bg-[#EDF1F5] p-6 sm:p-7"
              >
                <div>
                  <div class="flex items-center justify-between gap-3 text-xs text-slate-600 tabular-nums">
                    <span class="font-semibold text-sky-800">{{ level.levelNumber }}</span>
                    <span>{{ level.toolsLine }}</span>
                  </div>

                  <h4 class="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950">
                    {{ level.title }}
                  </h4>

                  <p class="mt-1.5 text-sm font-semibold text-emerald-800">
                    {{ level.focusGoal }}
                  </p>

                  <p class="mt-3 text-sm leading-[1.65] text-slate-700">
                    {{ level.summary }}
                  </p>

                  @if (level.motto) {
                    <p class="mt-3 text-xs sm:text-sm font-medium italic text-slate-800">
                      {{ level.motto }}
                    </p>
                  }

                  <ul class="mt-5 space-y-2 pt-4 border-t border-slate-300/70">
                    @for (item of level.deliverables; track item) {
                      <li class="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-slate-700">
                        <mat-icon
                          class="!text-[17px] !w-[17px] !h-[17px] text-emerald-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check_circle_outline
                        </mat-icon>
                        <span>{{ item }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <div class="mt-6 pt-4 border-t border-slate-300/70 flex items-center justify-between gap-3">
                  <span class="text-xs text-slate-600 truncate">{{ level.durationHint }}</span>
                  <button
                    type="button"
                    (click)="onRequestLevel(level.id)"
                    class="inline-flex items-center gap-1.5 rounded-xl bg-white/90 border border-slate-300 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-800 hover:bg-sky-700 hover:border-sky-700 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                  >
                    <span>Solicitar ruta</span>
                    <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">
                      arrow_forward
                    </mat-icon>
                  </button>
                </div>
              </article>
            }
          </div>
        </div>

        <!-- Part C: CifraFlow y Certificaciones Docentes -->
        <div class="mt-10 grid md:grid-cols-2 gap-6">
          @for (addon of valueAdds; track addon.id) {
            <article
              class="flex flex-col justify-between rounded-2xl border border-slate-300/85 p-6 sm:p-7"
              [class.bg-[#EAEFF4]]="addon.id === 'cifraflow'"
              [class.bg-[#D7E7DF]]="addon.id === 'certificaciones'"
            >
              <div>
                <p class="text-xs font-medium text-emerald-800">
                  {{ addon.kicker }}
                </p>
                <h4 class="mt-1.5 font-display text-lg font-bold tracking-tight text-slate-950">
                  {{ addon.title }}
                </h4>
                <p class="mt-2.5 text-sm leading-[1.65] text-slate-700">
                  {{ addon.description }}
                </p>
              </div>

              <div class="mt-5 pt-4 border-t border-slate-300/75 flex flex-wrap items-center justify-between gap-3">
                <p class="text-xs text-slate-600">
                  {{ addon.highlights[0] }}
                </p>
                <button
                  type="button"
                  (click)="onSelectValueAdd(addon.id)"
                  class="inline-flex items-center gap-1.5 text-sm font-medium text-sky-800 hover:text-sky-900 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-md py-1"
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
    </section>
  `,
})
export class FormationEcosystemSection {
  readonly tools: TriadTool[] = TRIAD_TOOLS;
  readonly levels = PROGRAM_LEVELS;
  readonly valueAdds = ECOSYSTEM_VALUE_ADDS;

  readonly selectedToolId = signal<TriadTool['id']>('ia');
  readonly failedImages = signal<Record<string, boolean>>({});
  readonly activeFilter = signal<ProgramFilter>('all');

  readonly selectProgram = output<ProgramLevel['id']>();
  readonly selectEcosystemTopic = output<EcosystemValueAdd['id']>();
  readonly openMarketplace = output<void>();

  readonly activeTool = computed(() =>
    this.tools.find((item) => item.id === this.selectedToolId()),
  );

  readonly visibleLevels = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.levels;
    }
    return this.levels.filter((level) => level.id === filter);
  });

  selectTool(id: TriadTool['id']): void {
    this.selectedToolId.set(id);
  }

  markImageFailed(id: string): void {
    this.failedImages.update((prev) => ({...prev, [id]: true}));
  }

  setFilter(filter: ProgramFilter): void {
    this.activeFilter.set(filter);
  }

  onRequestLevel(id: ProgramLevel['id']): void {
    this.selectProgram.emit(id);
  }

  onSelectValueAdd(id: EcosystemValueAdd['id']): void {
    this.selectEcosystemTopic.emit(id);
  }
}
