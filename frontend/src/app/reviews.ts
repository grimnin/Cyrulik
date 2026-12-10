import { Component } from '@angular/core';
import { businessLinks } from './business-links';

@Component({
  styles: `
    figure { width: 100%; margin: 0; padding-block: 1rem; border-top: 1px solid #70553c; }
    blockquote { margin: .55rem 0; line-height: 1.55; }
    figcaption, small { color: #d3bda5; }
    .stars { color: #e4b46e; letter-spacing: .12em; }
  `,
  template: `
    <section class="shell feature-page reviews-page" aria-labelledby="reviews-title">
      <header class="reviews-heading">
        <h1 id="reviews-title">Opinie</h1>
        <div class="ornament" aria-hidden="true"><i class="motif rosette"></i></div>
      </header>
      <div class="reviews-venues">
        @for (venue of venues; track venue.title) {
          <section class="reviews-panel" [attr.aria-label]="venue.title">
            <h2>{{ venue.title }}</h2>
            <small>Wybrane opinie · {{ venue.source }}</small>
            @for (review of venue.reviews; track review.author) {
              <figure>
                <span class="stars" aria-label="5 na 5 gwiazdek">★★★★★</span>
                <blockquote>{{ review.text }}</blockquote>
                <figcaption>{{ review.author }} · {{ review.date }}</figcaption>
              </figure>
            }
            <a [href]="venue.url" target="_blank" rel="noopener noreferrer">Więcej opinii · {{ venue.source }}</a>
          </section>
        }
      </div>
    </section>
  `,
})
export class Reviews {
  protected readonly venues = [
    { title: 'Fryzjerstwo', source: 'Booksy', url: businessLinks.booking, reviews: [
      { author: 'Bartek B…', date: '9 grudnia 2026', text: 'Dziekuje za pomoc w uratowaniu koloru! 🔥' },
    ] },
    { title: 'Gastrobar', source: 'Google', url: businessLinks.gastroMaps, reviews: [
      { author: 'Karolina Kapsa', date: '30 listopada 2026', text: 'Świetne, lokalne miejsce. Pyszne jedzenie, duże porcje. Lokal prowadzony z sercem.' },
      { author: 'Patryk Treumann', date: '26 listopada 2026', text: 'Bardzo fajne miejsce na Tauzenie! Zjadłem tu naprawdę dobrze, obsługa była sympatyczna, a w środku jest taki luźny klimat, że aż chce się posiedzieć chwilę dłużej. Chętnie tu wrócę. 😊' },
    ] },
  ];
}
