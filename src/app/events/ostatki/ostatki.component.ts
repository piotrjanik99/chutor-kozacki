import {AfterViewInit, Component, ElementRef, PLATFORM_ID, ViewChild, computed, effect, inject} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {RouterLink} from '@angular/router';
import {FooterComponent} from "../../footer/footer.component";
import {SectionHeaderComponent} from "../../section-header/section-header.component";
import {ContactModalComponent} from "../../contact-modal/contact-modal.component";
import {SeoService} from "../../services/seo.service";
import {TranslatePipe} from "../../pipes/translate.pipe";
import {LanguageService} from "../../services/language.service";
import {ScrollService} from "../../services/scroll.service";

@Component({
  selector: 'app-ostatki',
  standalone: true,
  imports: [
    RouterLink,
    FooterComponent,
    SectionHeaderComponent,
    ContactModalComponent,
    TranslatePipe,
  ],
  templateUrl: './ostatki.component.html',
  styleUrl: './ostatki.component.scss'
})
export class OstatkiComponent implements AfterViewInit {
  private seo = inject(SeoService);
  private platformId = inject(PLATFORM_ID);
  private scrollService = inject(ScrollService);
  protected languageService = inject(LanguageService);
  @ViewChild('contactModal') contactModal!: ContactModalComponent;
  @ViewChild('ostatkiTop') ostatkiTop!: ElementRef;

  private content = {
    title: { pl: 'Ostatki w Chutorze', en: 'Shrovetide at Chutor' },
    subtitle: { pl: 'Ostatnia noc karnawału', en: 'The last night of carnival' },
    badge: { pl: 'Już wkrótce', en: 'Coming soon' },
    teaser: {
      pl: 'Szykujemy karnawałowy bal pełen muzyki, tańca i kuchni kresowej, zanim karnawał pożegnamy do przyszłego roku. Szczegóły oferty pojawią się tutaj niebawem.',
      en: "We're preparing a carnival ball full of music, dancing, and borderland cuisine before we bid farewell to carnival until next year. The offer details will appear here soon."
    },
    notify: {
      pl: 'Chcesz wiedzieć pierwszy? Napisz do nas, a damy Ci znać, gdy tylko ruszą zapisy.',
      en: "Want to be the first to know? Message us and we'll let you know as soon as registration opens."
    }
  };

  title = computed(() => this.content.title[this.languageService.lang()]);
  subtitle = computed(() => this.content.subtitle[this.languageService.lang()]);
  badge = computed(() => this.content.badge[this.languageService.lang()]);
  teaser = computed(() => this.content.teaser[this.languageService.lang()]);
  notify = computed(() => this.content.notify[this.languageService.lang()]);

  constructor() {
    effect(() => {
      const lang = this.languageService.lang();
      const title = this.content.title[lang];
      this.seo.setPageSeo({
        path: '/events/ostatki',
        title: `${title} - Chutor Kozacki`,
        description: this.content.teaser[lang]
      });
    });
  }

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.scrollService.scrollToTop(this.ostatkiTop.nativeElement);
  }
}
