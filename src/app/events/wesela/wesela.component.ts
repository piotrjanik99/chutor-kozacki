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

type FeatureIcon = 'people' | 'bed' | 'chef';

@Component({
  selector: 'app-wesela',
  standalone: true,
  imports: [
    RouterLink,
    FooterComponent,
    SectionHeaderComponent,
    ContactModalComponent,
    TranslatePipe,
  ],
  templateUrl: './wesela.component.html',
  styleUrl: './wesela.component.scss'
})
export class WeselaComponent implements AfterViewInit {
  private seo = inject(SeoService);
  private platformId = inject(PLATFORM_ID);
  private scrollService = inject(ScrollService);
  protected languageService = inject(LanguageService);
  @ViewChild('contactModal') contactModal!: ContactModalComponent;
  @ViewChild('weselaTop') weselaTop!: ElementRef;

  private content = {
    title: { pl: 'Wesela w Chutorze', en: 'Weddings at Chutor' },
    subtitle: { pl: 'Wasza historia. Wyjątkowe miejsce.', en: 'Your story. Special place.' },
    infoTitle: { pl: 'Wyjątkowy dzień w sercu Bieszczadów', en: 'An Extraordinary Day in the Heart of the Bieszczady Mountains' },
    infoDescription: {
      pl: 'Wyobraźcie sobie wesele w miejscu, w którym piękno natury spotyka się z ciepłem gościnności. W Chutorze Kozackim tworzymy przestrzeń do świętowania miłości – z dobrą kuchnią, wyjątkową atmosferą i dbałością o szczegóły.',
      en: 'Imagine a wedding in a place where the beauty of nature meets the warmth of hospitality. At Chutor Kozacki, we create a space for celebrating love – with great cuisine, a unique atmosphere, and attention to every detail.'
    },
    ctaButton: { pl: 'Zapytaj o wolny termin', en: 'Ask About an Available Date' },
    highlightsTitle: { pl: 'Miejsce na Wasze wymarzone wesele', en: 'The Place for Your Dream Wedding' },
    highlightsDescription: {
      pl: 'Każde wesele ma swój niepowtarzalny charakter. W Chutorze Kozackim łączymy wyjątkową atmosferę Bieszczadów, piękne wnętrza, doskonałą kuchnię i elastyczne podejście do organizacji przyjęcia.',
      en: 'Every wedding has its own unique character. At Chutor Kozacki, we combine the unique atmosphere of the Bieszczady Mountains, beautiful interiors, excellent cuisine, and a flexible approach to organizing your reception.'
    },
    closingTitle: { pl: 'Wasz niezapomniany dzień. Wasze zasady.', en: 'Your Unforgettable Day. Your Rules.' },
    traitsNote: {
      pl: 'Udane wesele to nie tylko piękna oprawa, ale przede wszystkim swoboda, radość i czas spędzony z bliskimi.',
      en: 'A successful wedding is not just about a beautiful setting, but above all freedom, joy, and time spent with loved ones.'
    },
    tasteTitle: { pl: 'Smaki, które zostają w pamięci', en: 'Flavors That Stay in Memory' },
    menuSubheading: { pl: 'Menu tworzone indywidualnie', en: 'An Individually Created Menu' },
    finalNote: {
      pl: 'Chcemy, aby wspólne biesiadowanie było równie ważną częścią wesela jak muzyka, rozmowy i zabawa.',
      en: 'We want shared feasting to be just as important a part of the wedding as music, conversation, and fun.'
    },
    finalCallToAction: { pl: 'Zaplanujmy Wasz wyjątkowy dzień!', en: "Let's plan your extraordinary day!" },
    offerButton: { pl: 'Zapytaj o ofertę', en: 'Ask About Our Offer' }
  };

  private traitBadgesData: { pl: string, en: string }[] = [
    { pl: 'Indywidualne podejście', en: 'Individual Approach' },
    { pl: 'Przyjęcie po swojemu', en: 'A Reception Your Way' },
    { pl: 'Komfort dla Gości', en: 'Comfort for Guests' }
  ];

  private tasteParagraphsData: { pl: string, en: string }[] = [
    {
      pl: 'Dobre jedzenie to jeden z tych elementów wesela, o których Goście rozmawiają jeszcze długo po zakończeniu przyjęcia. Dlatego w Chutorze przykładamy szczególną wagę do tego, co pojawia się na stołach.',
      en: "Good food is one of those elements of a wedding that guests talk about long after the reception ends. That's why at Chutor we pay special attention to what appears on the tables."
    },
    {
      pl: 'Za naszą kuchnię odpowiada Szef Kuchni Jacek Śliwiński, który łączy regionalne inspiracje, tradycyjne receptury oraz autorskie podejście do smaku.',
      en: 'Our kitchen is run by Head Chef Jacek Śliwiński, who combines regional inspirations, traditional recipes, and his own approach to flavor.'
    }
  ];

  private menuParagraphsData: { pl: string, en: string }[] = [
    {
      pl: 'Weselne menu ustalamy wspólnie, uwzględniając charakter uroczystości, kulinarne upodobania Młodej Pary oraz potrzeby zaproszonych Gości.',
      en: "We determine the wedding menu together, taking into account the character of the celebration, the culinary preferences of the Bride and Groom, and the needs of the invited guests."
    }
  ];

  private closingParagraphsData: { pl: string, en: string }[] = [
    {
      pl: 'Każda para ma własne wyobrażenie o tym wyjątkowym dniu. Jedni marzą o tradycyjnym weselu pełnym muzyki i tańca, inni o kameralnym przyjęciu w gronie najbliższych.',
      en: 'Each couple has their own vision of this special day. Some dream of a traditional wedding full of music and dancing, others of an intimate gathering with their closest family and friends.'
    },
    {
      pl: 'W Chutorze Kozackim jest miejsce na różne pomysły i sposoby świętowania.',
      en: 'At Chutor Kozacki, there is room for different ideas and ways of celebrating.'
    }
  ];

  private featuresData: { icon: FeatureIcon, text: { pl: string, en: string } }[] = [
    { icon: 'people', text: { pl: 'Do 200 gości weselnych', en: 'Up to 200 wedding guests' } },
    { icon: 'bed', text: { pl: 'Noclegi na miejscu', en: 'On-site accommodation' } },
    { icon: 'chef', text: { pl: 'Menu ustalane indywidualnie', en: 'Individually tailored menu' } }
  ];

  private highlightCardsData: { image: string, title: { pl: string, en: string }, description: { pl: string, en: string } }[] = [
    {
      image: '/events/wesela/slub2.png',
      title: { pl: 'Klimatyczne wnętrza, wyjątkowa oprawa', en: 'Atmospheric Interiors, Exceptional Setting' },
      description: {
        pl: 'Drewniane wnętrza Chutoru mają swój niepowtarzalny charakter i tworzą piękną oprawę weselnego przyjęcia. Dekoracje, układ sali i aranżację przestrzeni możemy dopasować do Waszej wizji.',
        en: "Chutor's wooden interiors have a unique character and create a beautiful setting for your wedding reception. We can tailor the decorations, hall layout, and space arrangement to your vision."
      }
    },
    {
      image: '/events/wesela/slub3.png',
      title: { pl: 'Zielone otoczenie i romantyczna altana', en: 'Green Surroundings and a Romantic Gazebo' },
      description: {
        pl: 'Klimatyczna altana, otoczenie zieleni i bliskość bieszczadzkiej natury tworzą piękną scenerię weselnego przyjęcia. To przestrzeń na chwilę wytchnienia, rozmowy z Gośćmi i pamiątkowe zdjęcia.',
        en: "An atmospheric gazebo, lush greenery, and the closeness of Bieszczady nature create a beautiful backdrop for your wedding reception. It's a space for a moment of rest, conversations with guests, and memorable photos."
      }
    },
    {
      image: '/events/wesela/slub4.png',
      title: { pl: 'Kuchnia pełna smaku', en: 'Cuisine Full of Flavor' },
      description: {
        pl: 'Tradycyjne smaki, regionalne inspiracje i indywidualnie ustalane menu. Zadbamy o kulinarną stronę przyjęcia, uwzględniając charakter wydarzenia i preferencje Gości.',
        en: "Traditional flavors, regional inspirations, and an individually tailored menu. We'll take care of the culinary side of your reception, taking into account the character of the event and your guests' preferences."
      }
    },
    {
      image: '/events/wesela/slub5.png',
      title: { pl: 'Wesele z noclegiem', en: 'A Wedding with Accommodation' },
      description: {
        pl: 'Duże zaplecze noclegowe Chutoru ułatwia organizację wesela, szczególnie gdy Goście przyjeżdżają z różnych stron Polski. Zakwaterowanie na miejscu to wygoda i więcej czasu na wspólne świętowanie.',
        en: "Chutor's extensive accommodation facilities make organizing a wedding easier, especially when guests are arriving from different parts of Poland. On-site accommodation means more comfort and more time to celebrate together."
      }
    }
  ];

  title = computed(() => this.content.title[this.languageService.lang()]);
  subtitle = computed(() => this.content.subtitle[this.languageService.lang()]);
  infoTitle = computed(() => this.content.infoTitle[this.languageService.lang()]);
  infoDescription = computed(() => this.content.infoDescription[this.languageService.lang()]);
  ctaButton = computed(() => this.content.ctaButton[this.languageService.lang()]);
  highlightsTitle = computed(() => this.content.highlightsTitle[this.languageService.lang()]);
  highlightsDescription = computed(() => this.content.highlightsDescription[this.languageService.lang()]);
  closingTitle = computed(() => this.content.closingTitle[this.languageService.lang()]);
  closingParagraphs = computed(() => this.closingParagraphsData.map(p => p[this.languageService.lang()]));
  traitsNote = computed(() => this.content.traitsNote[this.languageService.lang()]);
  traitBadges = computed(() => this.traitBadgesData.map(b => b[this.languageService.lang()]));
  tasteTitle = computed(() => this.content.tasteTitle[this.languageService.lang()]);
  tasteParagraphs = computed(() => this.tasteParagraphsData.map(p => p[this.languageService.lang()]));
  menuSubheading = computed(() => this.content.menuSubheading[this.languageService.lang()]);
  menuParagraphs = computed(() => this.menuParagraphsData.map(p => p[this.languageService.lang()]));
  finalNote = computed(() => this.content.finalNote[this.languageService.lang()]);
  finalCallToAction = computed(() => this.content.finalCallToAction[this.languageService.lang()]);
  offerButton = computed(() => this.content.offerButton[this.languageService.lang()]);

  features = computed(() => this.featuresData.map(f => ({
    icon: f.icon,
    text: f.text[this.languageService.lang()]
  })));

  highlightCards = computed(() => this.highlightCardsData.map(c => ({
    image: c.image,
    title: c.title[this.languageService.lang()],
    description: c.description[this.languageService.lang()]
  })));

  constructor() {
    effect(() => {
      const lang = this.languageService.lang();
      const title = this.content.title[lang];
      this.seo.setPageSeo({
        path: '/events/wesela',
        title: `${title} - Chutor Kozacki`,
        description: this.content.infoDescription[lang]
      });
    });
  }

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.scrollService.scrollToTop(this.weselaTop.nativeElement);
  }
}
