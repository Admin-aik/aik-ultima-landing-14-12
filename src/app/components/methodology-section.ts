import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {TRIAD_TOOLS, TriadTool} from '../data/aik-content';

@Component({
  selector: 'app-methodology-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="como-lo-hacemos"
      class="py-20 lg:py-28 bg-[#F6F8FC] border-b border-slate-200/70"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Section Heading -->
        <div class="max-w-3xl">
          <p class="text-xs font-medium tracking-wide text-slate-500 mb-3">
            02 · Cómo lo hacemos
          </p>
          <h2
            class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
          >
            Tres herramientas integradas dentro de cada experiencia formativa
          </h2>
          <p class="mt-4 text-base sm:text-[17px] leading-relaxed text-slate-600">
            Cada ruta combina criterio pedagógico con herramientas concretas para que docentes e
            instituciones pasen de explorar la tecnología a diseñar propuestas propias.
          </p>
        </div>

        <!-- Photographic Triad Grid -->
        <div class="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          @for (tool of tools; track tool.id) {
            <article
              [class]="
                'group flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ' +
                tool.surfaceClass +
                ' ' +
                (selectedId() === tool.id
                  ? 'border-blue-500 ring-2 ring-blue-600/15 shadow-sm'
                  : 'border-slate-200/85 hover:border-slate-300')
              "
            >
              <!-- 4:3 Clean Photograph -->
              <div
                class="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-sky-50 to-violet-50 border-b border-slate-200/70"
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

              <!-- Card Body -->
              <div class="flex flex-1 flex-col p-6 sm:p-7">
                <div class="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span class="font-semibold text-blue-700">{{ tool.index }}</span>
                  <span aria-hidden="true">·</span>
                  <span>{{ tool.subtitle }}</span>
                </div>

                <h3 class="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-950">
                  {{ tool.title }}
                </h3>

                <p class="mt-3 text-sm sm:text-[15px] leading-[1.65] text-slate-600 flex-1">
                  {{ tool.description }}
                </p>

                <div class="mt-6 pt-4 border-t border-slate-200/75">
                  <button
                    type="button"
                    (click)="selectTool(tool.id)"
                    [attr.aria-pressed]="selectedId() === tool.id"
                    class="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md py-1"
                    [class.text-blue-700]="selectedId() === tool.id"
                    [class.text-slate-700]="selectedId() !== tool.id"
                    [class.hover:text-blue-700]="selectedId() !== tool.id"
                  >
                    <span>
                      {{
                        selectedId() === tool.id
                          ? 'Viendo aplicación práctica'
                          : 'Ver aplicación en taller'
                      }}
                    </span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                      {{ selectedId() === tool.id ? 'expand_less' : 'arrow_forward' }}
                    </mat-icon>
                  </button>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- Interactive Workshop Focus Panel (Zero Nested Cards) -->
        @if (activeTool(); as current) {
          <div
            class="mt-8 rounded-2xl border border-slate-200/90 bg-white px-6 py-7 sm:px-8 sm:py-8"
          >
            <div class="grid lg:grid-cols-12 gap-8 items-start">
              <div class="lg:col-span-5">
                <p class="text-xs font-medium text-violet-700 mb-2 tabular-nums">
                  Aplicación en la formación · {{ current.index }}
                </p>
                <h3 class="font-display text-xl font-bold text-slate-950">
                  {{ current.title }}
                </h3>
                <p class="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                  {{ current.workshopFocus }}
                </p>
              </div>

              <div
                class="lg:col-span-7 lg:border-l lg:border-slate-200/80 lg:pl-8 grid sm:grid-cols-3 gap-5"
              >
                @for (output of current.practicalOutputs; track output; let idx = $index) {
                  <div>
                    <span class="text-xs font-semibold text-blue-700 tabular-nums">
                      0{{ idx + 1 }}
                    </span>
                    <p class="mt-1.5 text-sm leading-relaxed text-slate-700 font-medium">
                      {{ output }}
                    </p>
                  </div>
                }
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
})
export class MethodologySection {
  readonly tools: TriadTool[] = TRIAD_TOOLS;
  readonly selectedId = signal<TriadTool['id']>('ia');
  readonly failedImages = signal<Record<string, boolean>>({});

  readonly activeTool = computed(() =>
    this.tools.find((item) => item.id === this.selectedId()),
  );

  selectTool(id: TriadTool['id']): void {
    this.selectedId.set(id);
  }

  markImageFailed(id: string): void {
    this.failedImages.update((prev) => ({...prev, [id]: true}));
  }
}
