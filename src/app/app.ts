import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {ContactProfileOption, ContactProgramOption, ContactSection} from './components/contact-section';
import {FormationEcosystemSection} from './components/formation-ecosystem-section';
import {HeroSection} from './components/hero-section';
import {MarketplaceSection} from './components/marketplace-section';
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
    MarketplaceSection,
    SiteFooter,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly document = inject(DOCUMENT);

  readonly activeView = signal<'landing' | 'marketplace'>('landing');
  readonly selectedProfile = signal<ContactProfileOption>('escuelas');
  readonly selectedProgram = signal<ContactProgramOption>('institucional');
  readonly selectedSpecialty = signal<string>('');
  readonly selectionTick = signal(0);

  showMarketplace(): void {
    this.activeView.set('marketplace');
    this.scrollToTop();
  }

  showLanding(): void {
    this.activeView.set('landing');
    this.scrollToTop();
  }

  navigateToSection(href: string): void {
    const id = href.startsWith('#') ? href.slice(1) : href;
    if (this.activeView() !== 'landing') {
      this.activeView.set('landing');
      setTimeout(() => this.scrollToElementId(id), 0);
      return;
    }
    this.scrollToElementId(id);
  }

  openInstitutionalConsultation(): void {
    this.selectedProfile.set('escuelas');
    this.selectedProgram.set('institucional');
    this.selectedSpecialty.set('');
    this.selectionTick.update((n) => n + 1);
    if (this.activeView() !== 'landing') {
      this.activeView.set('landing');
      setTimeout(() => this.scrollToContact(), 0);
      return;
    }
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

  private scrollToTop(): void {
    this.document.defaultView?.scrollTo({top: 0, behavior: 'smooth'});
  }

  private scrollToElementId(id: string): void {
    if (!id || id === 'inicio') {
      this.scrollToTop();
      return;
    }
    const target = this.document.getElementById(id);
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  private scrollToContact(): void {
    const target = this.document.getElementById('contacto');
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }
}
