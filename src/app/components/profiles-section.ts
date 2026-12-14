import {ChangeDetectionStrategy, Component, computed, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {PROFILE_TRACKS, ProfileTrack} from '../data/aik-content';

@Component({
  selector: 'app-profiles-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="perfiles"
      class="py-20 lg:py-28 bg-gradient-to-b from-[#F4F7FC] to-[#F7F5FC] border-b border-slate-200/70"
    >
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <!-- Section Header + Segmented Switcher -->
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div class="max-w-2xl">
            <p class="text-xs font-medium tracking-wide text-slate-500 mb-3">
              04 · Para docentes y escuelas
            </p>
            <h2
              class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
            >
              Rutas pensadas para cada etapa de la comunidad educativa
            </h2>
          </div>

          <!-- Interactive Profile Toggle -->
          <div
            role="tablist"
            aria-label="Seleccionar perfil: Docentes, Docentes Jubilados o Escuelas"
            class="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white border border-slate-200/90 p-1 shadow-xs self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeProfile() === 'docentes'"
              (click)="setProfile('docentes')"
              class="inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              [class.bg-blue-600]="activeProfile() === 'docentes'"
              [class.text-white]="activeProfile() === 'docentes'"
              [class.text-slate-600]="activeProfile() !== 'docentes'"
              [class.hover:text-slate-950]="activeProfile() !== 'docentes'"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                person_outline
              </mat-icon>
              <span>Para Docentes</span>
            </button>

            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeProfile() === 'jubilados'"
              (click)="setProfile('jubilados')"
              class="inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              [class.bg-blue-600]="activeProfile() === 'jubilados'"
              [class.text-white]="activeProfile() === 'jubilados'"
              [class.text-slate-600]="activeProfile() !== 'jubilados'"
              [class.hover:text-slate-950]="activeProfile() !== 'jubilados'"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                workspace_premium
              </mat-icon>
              <span>Docentes Jubilados</span>
            </button>

            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeProfile() === 'escuelas'"
              (click)="setProfile('escuelas')"
              class="inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              [class.bg-blue-600]="activeProfile() === 'escuelas'"
              [class.text-white]="activeProfile() === 'escuelas'"
              [class.text-slate-600]="activeProfile() !== 'escuelas'"
              [class.hover:text-slate-950]="activeProfile() !== 'escuelas'"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                account_balance
              </mat-icon>
              <span>Para Escuelas</span>
            </button>
          </div>
        </div>

        <!-- Active Profile Spotlight -->
        @if (currentTrack(); as track) {
          <div
            class="mt-10 rounded-2xl border border-slate-200/90 bg-white p-7 sm:p-10 lg:p-12 shadow-xs"
          >
            <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div class="lg:col-span-6">
                <p class="text-xs font-semibold tracking-wide text-violet-700 mb-3">
                  {{ track.label }} · {{ track.audienceTag }}
                </p>

                <h3
                  class="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-snug [text-wrap:balance]"
                >
                  {{ track.headline }}
                </h3>

                <p class="mt-5 text-base leading-[1.7] text-slate-600">
                  {{ track.description }}
                </p>

                <div class="mt-8">
                  <button
                    type="button"
                    (click)="onSelectProfileCta(track.id)"
                    class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span>{{ track.ctaLabel }}</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                      arrow_forward
                    </mat-icon>
                  </button>
                </div>
              </div>

              <div class="lg:col-span-6 lg:border-l lg:border-slate-200/80 lg:pl-10 space-y-6">
                <p class="text-xs font-semibold tracking-wide text-slate-500">
                  Claves de esta ruta
                </p>

                @for (point of track.keyPoints; track point.title; let idx = $index) {
                  <div
                    class="flex items-start gap-4"
                    [class.pt-6]="idx > 0"
                    [class.border-t]="idx > 0"
                    [class.border-slate-100]="idx > 0"
                  >
                    <mat-icon
                      class="!text-[22px] !w-[22px] !h-[22px] text-blue-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle_outline
                    </mat-icon>
                    <div>
                      <h4 class="font-display text-base font-semibold text-slate-950">
                        {{ point.title }}
                      </h4>
                      <p class="mt-1 text-sm leading-relaxed text-slate-600">
                        {{ point.detail }}
                      </p>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        }

        <!-- Side-by-Side Quick Comparison Row -->
        <div class="mt-8 grid md:grid-cols-3 gap-6">
          <button
            type="button"
            class="w-full text-left rounded-2xl border p-6 sm:p-7 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            [class.bg-white]="activeProfile() === 'docentes'"
            [class.border-blue-300]="activeProfile() === 'docentes'"
            [class.bg-white/60]="activeProfile() !== 'docentes'"
            [class.border-slate-200/80]="activeProfile() !== 'docentes'"
            (click)="setProfile('docentes')"
          >
            <div class="flex items-center justify-between gap-4">
              <h4 class="font-display text-base font-bold text-slate-900">
                Para Docentes
              </h4>
              <span class="text-xs font-medium text-blue-700">
                {{ activeProfile() === 'docentes' ? 'Seleccionado' : 'Explorar' }}
              </span>
            </div>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">
              {{ tracks.docentes.headline }}
            </p>
          </button>

          <button
            type="button"
            class="w-full text-left rounded-2xl border p-6 sm:p-7 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            [class.bg-white]="activeProfile() === 'jubilados'"
            [class.border-blue-300]="activeProfile() === 'jubilados'"
            [class.bg-white/60]="activeProfile() !== 'jubilados'"
            [class.border-slate-200/80]="activeProfile() !== 'jubilados'"
            (click)="setProfile('jubilados')"
          >
            <div class="flex items-center justify-between gap-4">
              <h4 class="font-display text-base font-bold text-slate-900">
                Docentes Jubilados
              </h4>
              <span class="text-xs font-medium text-violet-700">
                {{ activeProfile() === 'jubilados' ? 'Seleccionado' : 'Explorar' }}
              </span>
            </div>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">
              {{ tracks.jubilados.headline }}
            </p>
          </button>

          <button
            type="button"
            class="w-full text-left rounded-2xl border p-6 sm:p-7 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            [class.bg-white]="activeProfile() === 'escuelas'"
            [class.border-blue-300]="activeProfile() === 'escuelas'"
            [class.bg-white/60]="activeProfile() !== 'escuelas'"
            [class.border-slate-200/80]="activeProfile() !== 'escuelas'"
            (click)="setProfile('escuelas')"
          >
            <div class="flex items-center justify-between gap-4">
              <h4 class="font-display text-base font-bold text-slate-900">
                Para Escuelas
              </h4>
              <span class="text-xs font-medium text-blue-700">
                {{ activeProfile() === 'escuelas' ? 'Seleccionado' : 'Explorar' }}
              </span>
            </div>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">
              {{ tracks.escuelas.headline }}
            </p>
          </button>
        </div>
      </div>
    </section>
  `,
})
export class ProfilesSection {
  readonly tracks = PROFILE_TRACKS;
  readonly activeProfile = signal<'docentes' | 'jubilados' | 'escuelas'>('docentes');
  readonly selectProfile = output<'docentes' | 'jubilados' | 'escuelas'>();

  readonly currentTrack = computed<ProfileTrack>(
    () => this.tracks[this.activeProfile()],
  );

  setProfile(profile: 'docentes' | 'jubilados' | 'escuelas'): void {
    this.activeProfile.set(profile);
  }

  onSelectProfileCta(profile: 'docentes' | 'jubilados' | 'escuelas'): void {
    this.selectProfile.emit(profile);
  }
}
