import { businessLinks } from './business-links';
import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Content, MenuSection } from './content';

type MenuState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; sections: MenuSection[] };

@Component({
  imports: [CurrencyPipe, RouterLink],
  styles: `.season-section-link { display: inline-block; margin: .25rem .9rem .65rem 0; }`,
  template: `
    @if (!seasonal) {
    <section class="hero cafe-hero">
      <div class="shell hero-copy">
        <h1>Smaki <em>i aromaty</em></h1>
        <div class="ornament left" aria-hidden="true"><i class="motif mining"></i></div>
        @let links = content.links();
        <a class="button filled" [href]="links?.orderingUrl ?? orderUrl">Zamów online <span aria-hidden="true">→</span></a>
        <p class="provider">Przez {{ links?.orderingProvider ?? 'Pyszne.pl' }}</p>
      </div>
    </section>
    }
    @let state = menu();
    @if (!seasonal && state.status === 'ready') {
      <nav class="categories" aria-label="Kategorie menu">
        <div class="shell">
          <a routerLink="/kafeteria" fragment="dania" [attr.aria-current]="category() === 'dania' ? 'true' : null"><i class="category-icon dish" aria-hidden="true"></i>Dania</a>
          <a routerLink="/kafeteria" fragment="pizza" [attr.aria-current]="category() === 'pizza' ? 'true' : null"><i class="category-icon pizza" aria-hidden="true"></i>Pizza</a>
          <a routerLink="/kafeteria" fragment="desery" [attr.aria-current]="category() === 'desery' ? 'true' : null"><i class="category-icon dessert" aria-hidden="true"></i>Desery</a>
          <a routerLink="/kafeteria" fragment="napoje" [attr.aria-current]="category() === 'napoje' ? 'true' : null"><i class="category-icon cup" aria-hidden="true"></i>Napoje</a>
        </div>
      </nav>
    }
    <section class="shell detail-content" aria-labelledby="menu-title">
      <a class="season-link" [routerLink]="seasonal ? '/kafeteria' : '/kafeteria/karta-sezonowa'"
         [fragment]="seasonal ? 'menu-title' : undefined">
        {{ seasonal ? '← Wróć do karty głównej' : 'Zobacz kartę sezonową →' }}
      </a>
      <div class="paper cafe-paper">
        <h2 id="menu-title"><i class="motif shaft" aria-hidden="true"></i> {{ seasonal ? 'Karta sezonowa · Jesień' : 'Karta główna' }}</h2>
        @if (seasonal) {
          <nav aria-label="Sekcje karty sezonowej">
            @for (section of visibleSections(); track section.id) {
              <a class="season-section-link" routerLink="/kafeteria/karta-sezonowa" [fragment]="section.id">{{ section.name }}</a>
            }
          </nav>
        } @else if (category() && category() !== 'menu-title') {
          <a routerLink="/kafeteria" fragment="menu-title">Pokaż całą kartę</a>
        }

        @if (state.status === 'ready') {
          <div class="menu-grid">
            @for (section of visibleSections(); track section.id) {
              <section [id]="section.id">
                @if (section.name) { <h3>{{ section.name }}</h3> }
                @if (section.note) { <p class="menu-note">{{ section.note }}</p> }
                <ul class="menu-list">
                  @for (item of section.items; track item.name) {
                    <li>
                      @if (item.image) {
                        <img [src]="item.image" alt="" width="90" height="66" loading="lazy">
                      }
                      <div><strong>{{ item.name }}</strong>
                        @if (item.description) { <p>{{ item.description }}</p> }
                      </div>
                      @if (item.priceLabel) {
                        <span class="price">{{ item.priceLabel }}</span>
                      } @else if (item.price !== undefined) {
                        <span class="price">{{ item.price | currency:'PLN':'zł':'1.0-2':'pl' }}</span>
                      }
                    </li>
                  }
                </ul>
              </section>
            }
          </div>
          @if (seasonal) {
            <p class="menu-note">W czwartki wypiekamy swojskie cynamonki.</p>
            <p>W niedziele zapraszamy na śląski łobiod: rolada, kluski i modro kapusta.</p>
          } @else {
            <p class="menu-note">Zapytaj w lokalu o menu niedzielne i ofertę przyjęć okolicznościowych.</p>
          }
        } @else if (state.status === 'error') {
          <p role="status">Menu jest chwilowo niedostępne.</p>
        } @else {
          <p role="status">Wczytywanie menu…</p>
        }
      </div>
    </section>
  `,
})
export class Cafe {
  protected readonly content = inject(Content);
  protected readonly orderUrl = businessLinks.ordering;
  protected readonly menu = toSignal(
    this.content.loadMenu().pipe(
      map((sections): MenuState => ({ status: 'ready', sections })),
      catchError(() => of<MenuState>({ status: 'error' })),
    ),
    { initialValue: { status: 'loading' } as MenuState },
  );
  private readonly route = inject(ActivatedRoute);
  protected readonly seasonal = this.route.snapshot.data['seasonal'] === true;
  protected readonly category = toSignal(this.route.fragment, { initialValue: null });
  protected readonly visibleSections = computed(() => {
    const state = this.menu();
    if (state.status !== 'ready') return [];
    const sections = state.sections.filter(({ id }) => id.startsWith('sezon-') === this.seasonal);
    const category = this.category();
    if (this.seasonal || !category) return sections;
    const matching = sections.filter(({ id }) => id === category || id.startsWith(category + '-'));
    return matching.length ? matching : sections;
  });
}
