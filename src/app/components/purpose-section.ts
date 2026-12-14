import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {PURPOSE_IMAGE} from '../data/aik-content';

@Component({
  selector: 'app-purpose-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="proposito" class="py-20 lg:py-28 bg-white border-b border-slate-200/70">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <!-- Text Column -->
          <div class="lg:col-span-6 flex flex-col justify-center">
            <p class="text-xs font-medium tracking-wide text-slate-500 mb-3">
              01 · Fundamento formativo
            </p>

            <h2
              class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
            >
              El propósito de formar
            </h2>

            <p class="mt-6 text-base sm:text-[17px] leading-[1.7] text-slate-600">
              Los ecosistemas educativos cambian cuando las personas que los sostienen adquieren
              nuevas perspectivas y capacidades para proponer. En AIK ponemos la formación en el
              centro: acompañamos a educadores e instituciones para que repiensen su quehacer,
              mejoren sus procesos y abran nuevas oportunidades de crecimiento dentro y fuera del
              aula. Dentro de este proceso formativo, la inteligencia artificial, el software y el
              hardware dejan de ser recursos aislados y se convierten en medios prácticos que cada
              docente y cada escuela aprende a aplicar para dar forma a sus propias soluciones.
            </p>

            <dl
              class="mt-10 grid sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200/80"
            >
              <div>
                <dt class="font-display text-sm font-semibold text-slate-900">
                  Personas en el centro
                </dt>
                <dd class="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Docentes y directivos con mayor criterio y capacidad de propuesta.
                </dd>
              </div>
              <div>
                <dt class="font-display text-sm font-semibold text-slate-900">
                  Integración práctica
                </dt>
                <dd class="mt-1.5 text-sm leading-relaxed text-slate-600">
                  IA, software y hardware al servicio de cada experiencia de aula.
                </dd>
              </div>
              <div>
                <dt class="font-display text-sm font-semibold text-slate-900">
                  Soluciones propias
                </dt>
                <dd class="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Iniciativas educativas reales con identidad y continuidad institucional.
                </dd>
              </div>
            </dl>
          </div>

          <!-- Editorial Documentary Photo Column -->
          <div class="lg:col-span-6">
            <div
              class="relative h-full min-h-[340px] sm:min-h-[400px] overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-sky-50 via-white to-violet-50"
            >
              @if (!imageError()) {
                <img
                  [src]="purposeImage.src"
                  [alt]="purposeImage.alt"
                  (error)="imageError.set(true)"
                  referrerpolicy="no-referrer"
                  class="h-full w-full object-cover"
                />
              } @else {
                <div class="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <p class="font-display text-lg font-semibold text-slate-800">
                    Taller formativo AIK
                  </p>
                  <p class="mt-2 max-w-sm text-sm text-slate-600">
                    Educadores y equipos directivos colaborando para renovar el ecosistema educativo.
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PurposeSection {
  readonly purposeImage = PURPOSE_IMAGE;
  readonly imageError = signal(false);
}
