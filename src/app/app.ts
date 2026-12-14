import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {ContactProfileOption, ContactProgramOption, ContactSection} from './components/contact-section';
import {FormationEcosystemSection} from './components/formation-ecosystem-section';
import {HeroSection} from './components/hero-section';
import {RetiredTeachersSection} from './components/retired-teachers-section';
import {SiteFooter} from './components/site-footer';
import {SiteHeader} from './components/site-header';
import {EcosystemValueAdd, ProgramLevel} from './data/aik-content';

@Component({
  selector: 'app-root',
  imports: [
    SiteHeader,
    HeroSection,
    FormationEcosystemSection,
    RetiredTeachersSection,
    ContactSection,
    SiteFooter,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly document = inject(DOCUMENT);

  readonly selectedProfile = signal<ContactProfileOption>('escuelas');
  readonly selectedProgram = signal<ContactProgramOption>('institucional');
  readonly selectedSpecialty = signal<string>('');
  readonly selectionTick = signal(0);

  openInstitutionalConsultation(): void {
    this.selectedProfile.set('escuelas');
    this.selectedProgram.set('institucional');
    this.selectedSpecialty.set('');
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  onProgramSelected(programId: ProgramLevel['id']): void {
    this.selectedProgram.set(programId);
    this.selectedSpecialty.set('');
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  onEcosystemTopicSelected(topic: EcosystemValueAdd['id']): void {
    if (topic === 'certificaciones') {
      this.selectedProfile.set('docentes');
      this.selectedProgram.set('certificaciones');
    } else {
      this.selectedProgram.set('cifraflow');
    }
    this.selectedSpecialty.set('');
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  onRetiredTeacherApply(areaTitle: string): void {
    this.selectedProfile.set('jubilados');
    this.selectedProgram.set('formacion-formadores');
    this.selectedSpecialty.set(areaTitle);
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  private scrollToContact(): void {
    const target = this.document.getElementById('contacto');
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
