import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {
  ContactProfileOption,
  ContactProgramOption,
  ContactSection,
} from './components/contact-section';
import {HeroSection} from './components/hero-section';
import {MethodologySection} from './components/methodology-section';
import {ProfilesSection} from './components/profiles-section';
import {ProgramsSection} from './components/programs-section';
import {PurposeSection} from './components/purpose-section';
import {SiteFooter} from './components/site-footer';
import {SiteHeader} from './components/site-header';
import {EcosystemValueAdd, ProgramLevel} from './data/aik-content';

@Component({
  selector: 'app-root',
  imports: [
    SiteHeader,
    HeroSection,
    PurposeSection,
    MethodologySection,
    ProgramsSection,
    ProfilesSection,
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
  readonly selectionTick = signal(0);

  openInstitutionalConsultation(): void {
    this.selectedProfile.set('escuelas');
    this.selectedProgram.set('institucional');
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  onProgramSelected(programId: ProgramLevel['id']): void {
    this.selectedProgram.set(programId);
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  onProfileSelected(profile: 'docentes' | 'jubilados' | 'escuelas'): void {
    this.selectedProfile.set(profile);
    if (profile === 'escuelas') {
      this.selectedProgram.set('institucional');
    } else if (profile === 'jubilados') {
      this.selectedProgram.set('certificaciones');
    } else {
      this.selectedProgram.set('nivel-1');
    }
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  onEcosystemTopicSelected(topic: EcosystemValueAdd['id']): void {
    if (topic === 'jubilados') {
      this.selectedProfile.set('jubilados');
      this.selectedProgram.set('certificaciones');
    } else if (topic === 'certificaciones') {
      this.selectedProfile.set('docentes');
      this.selectedProgram.set('certificaciones');
    } else {
      this.selectedProgram.set('cifraflow');
    }
    this.selectionTick.update((n) => n + 1);
    this.scrollToContact();
  }

  private scrollToContact(): void {
    const target = this.document.getElementById('contacto');
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
