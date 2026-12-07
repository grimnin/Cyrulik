import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Content, MenuSection } from './content';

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
        <a class="button filled" [href]="links?.orderingUrl ?? 'https://www.pyszne.pl/'">Zamów online <span aria-hidden="true">→</span></a>
        <p class="provider">Przez {{ links?.orderingProvider ?? 'Pyszne.pl' }}</p>
      </div>
    </section>
    @let state = menu();
    @if (state.status === 'ready') {
      <nav class="categories" aria-label="Kategorie menu">
        <div class="shell">
          @for (section of state.sections; track section.id) {
            <a routerLink="/kafeteria" [fragment]="section.id">{{ section.id === 'sezon' ? 'Karta sezonowa' : section.name }}</a>
          }
        </div>
      </nav>
    }
    <section class="shell detail-content" aria-labelledby="menu-title">
      <div class="dessert-photo" role="img" aria-label="Ilustracyjne zdjęcie wypieku"></div>
      <div class="paper">
        <h2 id="menu-title"><i class="motif shaft" aria-hidden="true"></i> Karta</h2>
        <p class="menu-note">Wybrane pozycje z przesłanych kart. Aktualność oferty i cen wymaga potwierdzenia.</p>
        @if (state.status === 'ready') {
          <div class="menu-grid">
            @for (section of state.sections; track section.id) {
              <section [id]="section.id" [class.season]="section.id === 'sezon'">
                <h3>{{ section.name }}</h3>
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
  protected readonly menu = toSignal(
    this.content.loadMenu().pipe(
      map((sections): MenuState => ({ status: 'ready', sections })),
      catchError(() => of<MenuState>({ status: 'error' })),
    ),
    { initialValue: { status: 'loading' } as MenuState },
  );
}
