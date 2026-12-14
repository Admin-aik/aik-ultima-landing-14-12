import {ChangeDetectionStrategy, Component} from '@angular/core';
import {BRAND_LOGO, CONTACT_DETAILS, NAV_LINKS} from '../data/aik-content';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-slate-200/80 bg-[#F6F8FC] py-12 lg:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-12 gap-8 items-start">
          <div class="md:col-span-5">
            <a
              href="#inicio"
              class="inline-flex items-center gap-3 font-display text-lg font-bold tracking-tight text-slate-950"
            >
              <img
                [src]="brandLogo.src"
                [alt]="brandLogo.alt"
                referrerpolicy="no-referrer"
                class="h-12 w-12 object-contain mix-blend-multiply shrink-0"
              />
              <span>AIK Soluciones Estratégicas</span>
            </a>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 max-w-sm">
              Formación aplicada que integra inteligencia artificial, software y hardware para
              renovar y transformar los ecosistemas educativos.
            </p>
          </div>

          <nav aria-label="Navegación de pie de página" class="md:col-span-4 flex flex-col gap-2.5">
            @for (link of navLinks; track link.href) {
              <a
                [href]="link.href"
                class="text-sm text-slate-600 hover:text-slate-950 transition-colors w-fit"
              >
                {{ link.label }}
              </a>
            }
          </nav>

          <div class="md:col-span-3 space-y-2 text-sm text-slate-600">
            <p class="font-medium text-slate-900">{{ contact.domain }}</p>
            <p>
              <a
                [href]="'mailto:' + contact.institutionalEmail"
                class="hover:text-blue-700 transition-colors"
              >
                {{ contact.institutionalEmail }}
              </a>
            </p>
            <p>
              <a
                [href]="'mailto:' + contact.directEmail"
                class="hover:text-blue-700 transition-colors"
              >
                {{ contact.directEmail }}
              </a>
            </p>
            <p>
              <a
                [href]="contact.whatsappHref"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-blue-700 transition-colors tabular-nums"
              >
                {{ contact.phoneDisplay }}
              </a>
            </p>
          </div>
        </div>

        <div
          class="mt-10 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500"
        >
          <p>© 2026 AIK Soluciones Estratégicas. Todos los derechos reservados.</p>
          <p>Formación docente e institucional · IA · Software · Hardware STEAM</p>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  readonly brandLogo = BRAND_LOGO;
  readonly navLinks = NAV_LINKS;
  readonly contact = CONTACT_DETAILS;
}
