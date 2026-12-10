import { Component } from '@angular/core';

@Component({
  template: `
    <section class="shell feature-page" aria-labelledby="events-title">
      <h1 id="events-title">Wydarzenia specjalne</h1>
      <h2>Przykładowe karty świąteczne</h2>
      <div class="event-cards">
        @for (card of cards; track card.image) {
          <figure>
            <a [href]="card.image">
              <img [src]="card.image" alt="" width="1080" height="1350">
              <span>{{ card.title }} · Otwórz pełny rozmiar</span>
            </a>
          </figure>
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
