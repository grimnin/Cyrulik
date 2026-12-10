import { businessLinks } from './business-links';
import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Content, MenuItem, MenuSection } from './content';

type MenuState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; sections: MenuSection[] };

@Component({
  imports: [CurrencyPipe, RouterLink],
  template: `
    <section class="hero cafe-hero">
      <div class="shell hero-copy">
        <h1>Smaki <em>i aromaty</em></h1>
        <div class="ornament left" aria-hidden="true"><i class="motif mining"></i></div>
        @let links = content.links();
        <a class="button filled" [href]="links?.orderingUrl ?? orderUrl">Zamów online <span aria-hidden="true">→</span></a>
        <p class="provider">Przez {{ links?.orderingProvider ?? 'Pyszne.pl' }}</p>
      </div>
    </section>
    @let state = menu();
    @if (state.status === 'ready') {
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
      <div class="dessert-photo" role="img" aria-label="Ilustracyjne zdjęcie wypieku"></div>
      <div class="paper cafe-paper">
        <h2 id="menu-title"><i class="motif shaft" aria-hidden="true"></i> Karta</h2>

        @if (state.status === 'ready') {
          <div class="menu-grid">
            @for (section of visibleSections(); track section.id) {
              <section [id]="section.id">
                @if (section.name) { <h3>{{ section.name }}</h3> }
                <ul class="menu-list">
                  @for (item of section.items; track item.name) {
                    <li>
                      @if (item.image) {
                        <img [src]="item.image" alt="" width="90" height="66" loading="lazy">
                      }
                      <div><strong>{{ item.name }}</strong>
                        @if (item.description) { <p>{{ item.description }}</p> }
                      </div>
                      @if (item.price !== undefined) {
                        <span class="price">{{ item.price | currency:'PLN':'zł':'1.0-2':'pl' }}</span>
                      }
                    </li>
                  }
                </ul>
              </section>
            }
          </div>
          <p class="menu-note">Wybrane pozycje z przesłanych kart. Aktualność oferty i cen wymaga potwierdzenia.</p>
        } @else if (state.status === 'error') {
          <p role="status">Menu jest chwilowo niedostępne.</p>
        } @else {
          <p role="status">Wczytywanie menu…</p>
        }
      </div>
      @if (state.status === 'ready') {
        <a class="season-link" routerLink="/kafeteria" [fragment]="category() === 'sezon' ? 'menu-title' : 'sezon'">
          <span aria-hidden="true">❧</span>
          {{ category() === 'sezon' ? 'Wróć do menu standardowego' : 'Karta sezonowa' }}
          <span aria-hidden="true">❧</span>
        </a>
      }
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
  protected readonly category = toSignal(inject(ActivatedRoute).fragment, { initialValue: null });
  protected readonly visibleSections = computed<MenuSection[]>(() => {
    const state = this.menu();
    if (state.status !== 'ready') return [];
    const category = this.category();
    const matching = state.sections.filter(({ id }) =>
      id === category || (category === 'napoje' && id === 'koktajle'),
    );
    if (matching.length) return matching;

    const featured: MenuItem[] = [];
    for (const [sectionId, itemName] of [
      ['sezon', 'Jesienne vege kluski'],
      ['desery', 'Domowa beza z czereśniami i migdałami'],
      ['napoje', 'Lemoniada domowa'],
    ]) {
      const entry = state.sections.find(({ id }) => id === sectionId)
        ?.items.find(({ name }) => name === itemName);
      if (entry) featured.push(entry);
    }
    return [{ id: 'wybrane', name: '', items: featured }];
  });
}
