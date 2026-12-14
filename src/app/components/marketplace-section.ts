import {ChangeDetectionStrategy, Component, computed, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {
  MARKETPLACE_CONTACT,
  MARKETPLACE_ITEMS,
  MarketplaceCategory,
  MarketplaceItem,
} from '../data/aik-content';

type MarketplaceFilter = 'all' | MarketplaceCategory;

interface FilterOption {
  id: MarketplaceFilter;
  label: string;
}

@Component({
  selector: 'app-marketplace-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      aria-label="Soluciones tangibles y Marketplace AIK"
      class="py-12 lg:py-16 bg-gradient-to-b from-[#D5E2EC] via-[#DDE4EA] to-[#D7E6DF] min-h-[75vh]"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Breadcrumb / Back Navigation -->
        <div class="mb-6">
          <button
            type="button"
            (click)="backToLanding.emit()"
            class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-[#EDF1F4] px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-800 hover:bg-white hover:text-sky-800 transition-colors cursor-pointer whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
          >
            <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
              arrow_back
            </mat-icon>
            <span>Volver a AIK Soluciones Estratégicas</span>
          </button>
        </div>

        <!-- Marketplace Header + Direct Tech Service Card -->
        <div class="grid lg:grid-cols-12 gap-8 items-stretch">
          <div
            class="lg:col-span-8 rounded-2xl border border-slate-300/85 bg-[#E6ECEF] p-6 sm:p-9 flex flex-col justify-center"
          >
            <p class="text-xs sm:text-sm font-medium tracking-wide text-sky-800 mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Soluciones Tangibles y Marketplace</span>
              <span class="text-slate-400" aria-hidden="true">|</span>
              <span class="text-emerald-800">Equipamiento y Servicio Técnico</span>
            </p>

            <h1
              class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15] [text-wrap:balance]"
            >
              Tablets, Mini PC, soluciones interactivas y Servicio Técnico especializado
            </h1>

            <p class="mt-4 text-base sm:text-[17px] leading-[1.65] text-slate-800 max-w-2xl">
              Equipa tus aulas, espacios de trabajo o uso personal con dispositivos confiables y
              respaldo técnico directo. Selecciona los equipos o servicios que necesitas para
              recibir atención inmediata.
            </p>
          </div>

          <aside
            class="lg:col-span-4 rounded-2xl border border-slate-300/90 bg-[#DAE9E1] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center gap-2 text-emerald-800">
                <mat-icon class="!text-[20px] !w-[20px] !h-[20px]" aria-hidden="true">
                  support_agent
                </mat-icon>
                <span class="text-xs font-semibold uppercase tracking-wide">
                  Atención directa Marketplace y Servicio Técnico
                </span>
              </div>

              <p class="mt-3 font-display text-2xl sm:text-[26px] font-bold tracking-tight text-slate-950 tabular-nums">
                {{ contact.phoneDisplay }}
              </p>

              <p class="mt-2 text-sm leading-relaxed text-slate-700">
                Cotización de Tablets, Mini PC, equipamiento de aulas y soporte técnico preventivo o
                correctivo.
              </p>
            </div>

            <div class="mt-6 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <a
                [href]="contact.whatsappHref"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-sky-800 transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                  chat
                </mat-icon>
                <span>Escribir por WhatsApp</span>
              </a>

              <a
                [href]="contact.phoneHref"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/90 px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-white transition-colors whitespace-nowrap min-h-[44px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px] text-emerald-800" aria-hidden="true">
                  call
                </mat-icon>
                <span>Llamar al {{ contact.phoneDisplay }}</span>
              </a>
            </div>
          </aside>
        </div>

        <!-- Category Filter Bar -->
        <div
          role="tablist"
          aria-label="Filtrar catálogo del marketplace"
          class="mt-8 flex flex-wrap items-center justify-between gap-4"
        >
          <div
            class="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#EDF1F4] border border-slate-300/85 p-1.5"
          >
            @for (tab of filterOptions; track tab.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeFilter() === tab.id"
                (click)="setFilter(tab.id)"
                class="rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                [class.bg-sky-700]="activeFilter() === tab.id"
                [class.text-white]="activeFilter() === tab.id"
                [class.text-slate-700]="activeFilter() !== tab.id"
                [class.hover:bg-white/70]="activeFilter() !== tab.id"
                [class.hover:text-slate-950]="activeFilter() !== tab.id"
              >
                {{ tab.label }}
              </button>
            }
          </div>

          <p class="text-xs sm:text-sm text-slate-700 font-medium tabular-nums">
            Mostrando {{ visibleItems().length }} soluciones disponibles
          </p>
        </div>

        <!-- Active Quote Cart Banner -->
        @if (selectedItems().length > 0) {
          <div
            class="mt-5 rounded-2xl border border-sky-700/35 bg-[#ECEFF3] px-5 py-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <p class="text-sm font-bold text-slate-950">
                Lista de solicitud ({{ selectedItems().length }}
                {{ selectedItems().length === 1 ? 'elemento' : 'elementos' }})
              </p>
              <p class="mt-0.5 text-xs sm:text-sm text-slate-700">
                {{ selectedSummaryText() }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                [href]="bundleWhatsappHref()"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-sky-800 transition-colors whitespace-nowrap min-h-[42px]"
              >
                <mat-icon class="!text-[17px] !w-[17px] !h-[17px]" aria-hidden="true">
                  send
                </mat-icon>
                <span>Solicitar cotización al {{ contact.phoneDisplay }}</span>
              </a>

              <button
                type="button"
                (click)="clearSelection()"
                class="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[42px] cursor-pointer"
              >
                <span>Limpiar</span>
              </button>
            </div>
          </div>
        }

        <!-- Catalog Cards Grid -->
        <div class="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (item of visibleItems(); track item.id) {
            <article
              [class]="
                'flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 ' +
                item.surfaceClass +
                ' ' +
                (isSelected(item.id)
                  ? 'border-sky-700 ring-2 ring-sky-700/20'
                  : 'border-slate-300/85 hover:border-slate-400')
              "
            >
              <div>
                <div class="flex items-center justify-between gap-3">
                  <span class="text-xs font-semibold text-emerald-800">
                    {{ item.categoryLabel }}
                  </span>
                  <mat-icon
                    class="!text-[22px] !w-[22px] !h-[22px] text-sky-800 shrink-0"
                    aria-hidden="true"
                  >
                    {{ item.icon }}
                  </mat-icon>
                </div>

                <h2 class="mt-3 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950">
                  {{ item.name }}
                </h2>

                <p class="mt-1 text-xs sm:text-sm font-medium text-sky-800">
                  {{ item.subtitle }}
                </p>

                <p class="mt-3 text-sm leading-[1.65] text-slate-700">
                  {{ item.description }}
                </p>

                <ul class="mt-5 space-y-2 pt-4 border-t border-slate-300/75">
                  @for (spec of item.specs; track spec) {
                    <li class="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-slate-800">
                      <mat-icon
                        class="!text-[17px] !w-[17px] !h-[17px] text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        check_circle_outline
                      </mat-icon>
                      <span>{{ spec }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="mt-6 pt-4 border-t border-slate-300/75 flex flex-wrap items-center justify-between gap-2.5">
                <button
                  type="button"
                  (click)="toggleItemSelection(item.id)"
                  [attr.aria-pressed]="isSelected(item.id)"
                  class="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                  [class.bg-sky-700]="isSelected(item.id)"
                  [class.border-sky-700]="isSelected(item.id)"
                  [class.text-white]="isSelected(item.id)"
                  [class.bg-white/90]="!isSelected(item.id)"
                  [class.border-slate-300]="!isSelected(item.id)"
                  [class.text-slate-800]="!isSelected(item.id)"
                  [class.hover:bg-white]="!isSelected(item.id)"
                >
                  <mat-icon class="!text-[16px] !w-[16px] !h-[16px]" aria-hidden="true">
                    {{ isSelected(item.id) ? 'check' : 'add_shopping_cart' }}
                  </mat-icon>
                  <span>{{ isSelected(item.id) ? 'Agregado' : 'Agregar' }}</span>
                </button>

                <a
                  [href]="buildSingleItemWhatsappUrl(item)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-sky-800 hover:text-sky-950 transition-colors whitespace-nowrap py-1"
                >
                  <span>{{ item.ctaLabel }}</span>
                  <mat-icon class="!text-[17px] !w-[17px] !h-[17px]" aria-hidden="true">
                    arrow_forward
                  </mat-icon>
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class MarketplaceSection {
  readonly contact = MARKETPLACE_CONTACT;
  readonly items = MARKETPLACE_ITEMS;

  readonly filterOptions: FilterOption[] = [
    {id: 'all', label: 'Todo el catálogo'},
    {id: 'tablets', label: 'Tablets'},
    {id: 'minipc', label: 'Mini PC'},
    {id: 'interactivos', label: 'Pantallas y Mesas Táctiles'},
    {id: 'servicio-tecnico', label: 'Servicio Técnico'},
  ];

  readonly activeFilter = signal<MarketplaceFilter>('all');
  readonly selectedIds = signal<string[]>([]);
  readonly backToLanding = output<void>();

  readonly visibleItems = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return this.items;
    }
    return this.items.filter((item) => item.category === filter);
  });

  readonly selectedItems = computed(() => {
    const ids = new Set(this.selectedIds());
    return this.items.filter((item) => ids.has(item.id));
  });

  readonly selectedSummaryText = computed(() =>
    this.selectedItems()
      .map((item) => item.name)
      .join(' · '),
  );

  readonly bundleWhatsappHref = computed(() => {
    const names = this.selectedItems()
      .map((item) => `- ${item.name}`)
      .join('\n');
    const text = `Hola AIK Soluciones Tangibles, me interesa cotizar / consultar:\n${names}`;
    return `${this.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
  });

  setFilter(filter: MarketplaceFilter): void {
    this.activeFilter.set(filter);
  }

  isSelected(id: string): boolean {
    return this.selectedIds().includes(id);
  }

  toggleItemSelection(id: string): void {
    this.selectedIds.update((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  clearSelection(): void {
    this.selectedIds.set([]);
  }

  buildSingleItemWhatsappUrl(item: MarketplaceItem): string {
    const text = `Hola AIK Soluciones Tangibles, deseo información sobre: ${item.name}.`;
    return `${this.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
  }
}
