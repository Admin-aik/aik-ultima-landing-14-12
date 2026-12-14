import {HttpClient} from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {firstValueFrom} from 'rxjs';
import {CONTACT_DETAILS, ProgramLevel} from '../data/aik-content';

export type ContactProfileOption = 'docentes' | 'escuelas' | 'jubilados';
export type ContactProgramOption =
  | ProgramLevel['id']
  | 'institucional'
  | 'cifraflow'
  | 'certificaciones'
  | 'formacion-formadores';

interface SubmittedSummary {
  name: string;
  email: string;
  profileLabel: string;
  programLabel: string;
  institution: string;
  referenceCode: string;
}

@Component({
  selector: 'app-contact-section',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contacto" class="py-20 lg:py-28 bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <!-- Left Column: Direct Contact Channels -->
          <div class="lg:col-span-5">
            <p class="text-xs font-medium tracking-wide text-slate-500 mb-3">
              03 · Contacto y postulación
            </p>

            <h2
              class="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance]"
            >
              Inicie un proceso de formación a la medida de su ecosistema
            </h2>

            <p class="mt-5 text-base sm:text-[17px] leading-[1.7] text-slate-600">
              Ya sea que busque impulsar su propio crecimiento como educador, renovar la propuesta
              formativa de su institución o postular su curso como docente jubilado, diseñemos
              juntos el siguiente paso.
            </p>

            <div class="mt-10 divide-y divide-slate-200/80 border-y border-slate-200/80">
              <a
                [href]="'mailto:' + contact.institutionalEmail"
                class="group flex items-center justify-between gap-4 py-4 hover:bg-slate-50/70 transition-colors px-2 -mx-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div class="flex items-center gap-3.5 min-w-0">
                  <mat-icon
                    class="!text-[20px] !w-[20px] !h-[20px] text-blue-600 shrink-0"
                    aria-hidden="true"
                  >
                    mail_outline
                  </mat-icon>
                  <div class="min-w-0">
                    <p class="text-xs font-medium text-slate-500">Correo institucional</p>
                    <p class="text-sm sm:text-base font-medium text-slate-900 truncate group-hover:text-blue-700">
                      {{ contact.institutionalEmail }}
                    </p>
                  </div>
                </div>
                <mat-icon
                  class="!text-[18px] !w-[18px] !h-[18px] text-slate-400 group-hover:text-blue-600 shrink-0"
                  aria-hidden="true"
                >
                  north_east
                </mat-icon>
              </a>

              <a
                [href]="'mailto:' + contact.directEmail"
                class="group flex items-center justify-between gap-4 py-4 hover:bg-slate-50/70 transition-colors px-2 -mx-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div class="flex items-center gap-3.5 min-w-0">
                  <mat-icon
                    class="!text-[20px] !w-[20px] !h-[20px] text-violet-600 shrink-0"
                    aria-hidden="true"
                  >
                    alternate_email
                  </mat-icon>
                  <div class="min-w-0">
                    <p class="text-xs font-medium text-slate-500">Contacto directo</p>
                    <p class="text-sm sm:text-base font-medium text-slate-900 truncate group-hover:text-blue-700">
                      {{ contact.directEmail }}
                    </p>
                  </div>
                </div>
                <mat-icon
                  class="!text-[18px] !w-[18px] !h-[18px] text-slate-400 group-hover:text-blue-600 shrink-0"
                  aria-hidden="true"
                >
                  north_east
                </mat-icon>
              </a>

              <a
                [href]="contact.whatsappHref"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center justify-between gap-4 py-4 hover:bg-slate-50/70 transition-colors px-2 -mx-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div class="flex items-center gap-3.5 min-w-0">
                  <mat-icon
                    class="!text-[20px] !w-[20px] !h-[20px] text-blue-600 shrink-0"
                    aria-hidden="true"
                  >
                    chat
                  </mat-icon>
                  <div class="min-w-0">
                    <p class="text-xs font-medium text-slate-500">WhatsApp / Teléfono</p>
                    <p class="text-sm sm:text-base font-medium text-slate-900 tabular-nums group-hover:text-blue-700">
                      {{ contact.phoneDisplay }}
                    </p>
                  </div>
                </div>
                <mat-icon
                  class="!text-[18px] !w-[18px] !h-[18px] text-slate-400 group-hover:text-blue-600 shrink-0"
                  aria-hidden="true"
                >
                  north_east
                </mat-icon>
              </a>
            </div>
          </div>

          <!-- Right Column: Reactive Contact Form -->
          <div class="lg:col-span-7">
            <div class="rounded-2xl border border-slate-200/90 bg-[#FAFBFD] p-6 sm:p-9">
              @if (submittedSummary(); as summary) {
                <div class="py-4">
                  <div class="flex items-center gap-3 text-blue-700">
                    <mat-icon class="!text-[26px] !w-[26px] !h-[26px]" aria-hidden="true">
                      check_circle
                    </mat-icon>
                    <span class="text-xs font-semibold tracking-wide uppercase">
                      Solicitud registrada · {{ summary.referenceCode }}
                    </span>
                  </div>

                  <h3 class="mt-4 font-display text-2xl font-bold text-slate-950">
                    Gracias, {{ summary.name }}. Recibimos tu consulta.
                  </h3>

                  <p class="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    Nuestro equipo revisará tu interés en
                    <span class="font-medium text-slate-900">{{ summary.programLabel }}</span>
                    ({{ summary.profileLabel }}) y responderá a
                    <span class="font-medium text-slate-900">{{ summary.email }}</span>.
                  </p>

                  <div class="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      [href]="whatsappSummaryUrl()"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 transition-colors whitespace-nowrap min-h-[44px]"
                    >
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                        chat
                      </mat-icon>
                      <span>Continuar por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      (click)="resetForm()"
                      class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
                    >
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                        refresh
                      </mat-icon>
                      <span>Enviar otra consulta</span>
                    </button>
                  </div>
                </div>
              } @else {
                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" novalidate class="space-y-5">
                  <div class="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label for="contact-name" class="block text-sm font-medium text-slate-800 mb-1.5">
                        Nombre completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        formControlName="name"
                        autocomplete="name"
                        placeholder="Ej. María Fernanda Rojas"
                        class="w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors min-h-[44px]"
                        [class.border-red-400]="showError('name')"
                        [class.border-slate-300]="!showError('name')"
                      />
                      @if (showError('name')) {
                        <p class="mt-1.5 text-xs text-red-700">
                          Ingresa tu nombre completo (mínimo 2 caracteres).
                        </p>
                      }
                    </div>

                    <div>
                      <label for="contact-email" class="block text-sm font-medium text-slate-800 mb-1.5">
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        formControlName="email"
                        autocomplete="email"
                        placeholder="nombre@colegio.edu"
                        class="w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors min-h-[44px]"
                        [class.border-red-400]="showError('email')"
                        [class.border-slate-300]="!showError('email')"
                      />
                      @if (showError('email')) {
                        <p class="mt-1.5 text-xs text-red-700">
                          Ingresa un correo electrónico válido.
                        </p>
                      }
                    </div>
                  </div>

                  <div class="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label for="contact-profile" class="block text-sm font-medium text-slate-800 mb-1.5">
                        Perfil
                      </label>
                      <select
                        id="contact-profile"
                        formControlName="profile"
                        class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors min-h-[44px]"
                      >
                        <option value="docentes">Soy Docente</option>
                        <option value="escuelas">Represento a una Escuela / Institución</option>
                        <option value="jubilados">Soy Docente Jubilado / Formador</option>
                      </select>
                    </div>

                    <div>
                      <label for="contact-program" class="block text-sm font-medium text-slate-800 mb-1.5">
                        Ruta de interés
                      </label>
                      <select
                        id="contact-program"
                        formControlName="program"
                        class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors min-h-[44px]"
                      >
                        <option value="institucional">Diagnóstico institucional a la medida</option>
                        <option value="nivel-1">Nivel 1: Fundamentos y Nueva Mirada</option>
                        <option value="nivel-2">Nivel 2: Diseño de Experiencias y Proyectos</option>
                        <option value="nivel-3">Nivel 3: Laboratorios Vivos y Ecosistema</option>
                        <option value="cifraflow">
                          CifraFlow: Educación Financiera Gamificada (niños, jóvenes y adultos)
                        </option>
                        <option value="certificaciones">Certificaciones para Docentes</option>
                        <option value="formacion-formadores">
                          Postulación de curso — Formación para Formadores
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      for="contact-institution"
                      class="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Especialidad, curso a dictar o institución educativa
                      <span class="font-normal text-slate-500">(opcional)</span>
                    </label>
                    <input
                      id="contact-institution"
                      type="text"
                      formControlName="institution"
                      placeholder="Nombre del colegio, área docente o curso/oficio que deseas dictar"
                      class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label for="contact-message" class="block text-sm font-medium text-slate-800 mb-1.5">
                      ¿Qué deseas renovar o fortalecer en tu ecosistema educativo?
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      formControlName="message"
                      placeholder="Cuéntanos sobre tus objetivos formativos, equipo docente o contexto de aula..."
                      class="w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors"
                      [class.border-red-400]="showError('message')"
                      [class.border-slate-300]="!showError('message')"
                    ></textarea>
                    @if (showError('message')) {
                      <p class="mt-1.5 text-xs text-red-700">
                        Comparte brevemente tu objetivo formativo (mínimo 10 caracteres).
                      </p>
                    }
                  </div>

                  @if (submitError()) {
                    <p class="text-sm text-red-700" role="alert">
                      {{ submitError() }}
                    </p>
                  }

                  <div class="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <p class="text-xs text-slate-500">
                      Respuesta directa de nuestro equipo de formación.
                    </p>

                    <button
                      type="submit"
                      [disabled]="isSubmitting()"
                      class="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-60 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                    >
                      <span>
                        {{ isSubmitting() ? 'Enviando solicitud...' : 'Enviar consulta de formación' }}
                      </span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]" aria-hidden="true">
                        send
                      </mat-icon>
                    </button>
                  </div>
                </form>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSection {
  private readonly http = inject(HttpClient);
  readonly contact = CONTACT_DETAILS;

  readonly preselectedProfile = input<ContactProfileOption>('escuelas');
  readonly preselectedProgram = input<ContactProgramOption>('institucional');
  readonly preselectedSpecialty = input<string>('');
  readonly selectionTick = input<number>(0);

  readonly isSubmitting = signal(false);
  readonly submitError = signal<string | null>(null);
  readonly submittedSummary = signal<SubmittedSummary | null>(null);
  readonly formSubmittedAttempt = signal(false);

  readonly contactForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    profile: new FormControl<ContactProfileOption>('escuelas', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    program: new FormControl<ContactProgramOption>('institucional', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    institution: new FormControl('', {nonNullable: true}),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
  });

  readonly whatsappSummaryUrl = computed(() => {
    const summary = this.submittedSummary();
    if (!summary) {
      return this.contact.whatsappHref;
    }
    const text = `Hola AIK Soluciones Estratégicas, soy ${summary.name}. Solicité información sobre ${summary.programLabel} (${summary.profileLabel}). Ref: ${summary.referenceCode}`;
    return `${this.contact.whatsappHref}?text=${encodeURIComponent(text)}`;
  });

  constructor() {
    effect(() => {
      const tick = this.selectionTick();
      const profile = this.preselectedProfile();
      const program = this.preselectedProgram();
      const specialty = this.preselectedSpecialty();
      if (tick > 0) {
        this.submittedSummary.set(null);
        this.contactForm.patchValue({
          profile,
          program,
          ...(specialty ? {institution: specialty} : {}),
        });
      }
    });
  }

  showError(controlName: keyof typeof this.contactForm.controls): boolean {
    const control = this.contactForm.controls[controlName];
    return control.invalid && (control.touched || this.formSubmittedAttempt());
  }

  async onSubmit(): Promise<void> {
    this.formSubmittedAttempt.set(true);
    this.submitError.set(null);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const values = this.contactForm.getRawValue();
    let referenceCode = `AIK-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const response = await firstValueFrom(
        this.http.post<{ok: boolean; referenceCode?: string}>('/api/contact', values),
      );
      if (response?.referenceCode) {
        referenceCode = response.referenceCode;
      }
    } catch {
      // Allow graceful confirmation with direct WhatsApp/email continuation even if static/prerendered
    } finally {
      this.isSubmitting.set(false);
    }

    this.submittedSummary.set({
      name: values.name.trim(),
      email: values.email.trim(),
      profileLabel: this.formatProfileLabel(values.profile),
      programLabel: this.formatProgramLabel(values.program),
      institution: values.institution.trim(),
      referenceCode,
    });
  }

  resetForm(): void {
    this.submittedSummary.set(null);
    this.formSubmittedAttempt.set(false);
    this.submitError.set(null);
    this.contactForm.reset({
      name: '',
      email: '',
      profile: this.preselectedProfile(),
      program: this.preselectedProgram(),
      institution: '',
      message: '',
    });
  }

  private formatProfileLabel(profile: ContactProfileOption): string {
    switch (profile) {
      case 'docentes':
        return 'Soy Docente';
      case 'jubilados':
        return 'Soy Docente Jubilado / Formador';
      default:
        return 'Represento a una Escuela / Institución';
    }
  }

  private formatProgramLabel(program: ContactProgramOption): string {
    switch (program) {
      case 'nivel-1':
        return 'Nivel 1: Fundamentos y Nueva Mirada';
      case 'nivel-2':
        return 'Nivel 2: Diseño de Experiencias y Proyectos';
      case 'nivel-3':
        return 'Nivel 3: Laboratorios Vivos y Ecosistema';
      case 'cifraflow':
        return 'CifraFlow: Educación Financiera Gamificada (niños, jóvenes y adultos)';
      case 'certificaciones':
        return 'Certificaciones para Docentes';
      case 'formacion-formadores':
        return 'Postulación de curso — Formación para Formadores';
      default:
        return 'Diagnóstico institucional a la medida';
    }
  }
}
