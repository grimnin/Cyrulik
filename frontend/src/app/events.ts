import { Component } from '@angular/core';

@Component({
  template: `
    <section class="shell feature-page events-page" aria-labelledby="events-title">
      <h1 id="events-title">Wydarzenia specjalne</h1>
      <div class="event-posts">
        @for (card of cards; track card.image) {
          <article class="event-post">
            <header>
              <img class="event-avatar" src="/images/brand.webp" alt="" width="42" height="42">
              <div><strong>Cyrulik Śląski</strong><small>Przykładowa oferta świąteczna</small></div>
            </header>
            <h2>{{ card.title }}</h2>
            <a class="event-image" [href]="card.image">
              <img [src]="card.image" [alt]="'Karta świąteczna — ' + card.title"
                   width="1080" height="1350" loading="lazy">
            </a>
            <footer>
              <a [href]="card.image" [attr.aria-label]="'Otwórz pełny rozmiar — ' + card.title">
                Otwórz pełny rozmiar
              </a>
            </footer>
          </article>
        }
      </div>
    </section>
  `,
})
export class Events {
  protected readonly cards = [
    { title: 'Dania wigilijne i wypieki', image: '/images/wydarzenia/dania-i-wypieki.png' },
    { title: 'Zestawy wigilijne i obiady świąteczne', image: '/images/wydarzenia/zestawy-swiateczne.png' },
  ];
}
