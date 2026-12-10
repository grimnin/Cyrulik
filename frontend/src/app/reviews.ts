import { Component, signal } from '@angular/core';
import { businessLinks } from './business-links';

@Component({
  styles: `
    figure { width: 100%; margin: 0; padding-block: 1rem; border-top: 1px solid #70553c; }
    blockquote { margin: .55rem 0; line-height: 1.55; }
    figcaption, small { color: #d3bda5; }
    .review-controls { display: flex; flex-wrap: wrap; align-items: center; gap: .65rem; }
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
            @let index = venue.index();
            @if (venue.reviews[index]; as review) {
              <figure aria-live="polite" aria-atomic="true">
                <span class="stars" aria-label="5 na 5 gwiazdek">★★★★★</span>
                <blockquote>{{ review.text }}</blockquote>
                <figcaption>{{ review.author }} @if (review.date) { · {{ review.date }} }</figcaption>
              </figure>
            }
            <div class="review-controls" role="group" [attr.aria-label]="'Przewijanie opinii: ' + venue.title">
              <button class="button" type="button" (click)="venue.index.set((index + venue.reviews.length - 1) % venue.reviews.length)">← Poprzednia</button>
              <span>{{ index + 1 }} z {{ venue.reviews.length }}</span>
              <button class="button" type="button" (click)="venue.index.set((index + 1) % venue.reviews.length)">Następna →</button>
            </div>
            <a [href]="venue.url" target="_blank" rel="noopener noreferrer">Więcej opinii · {{ venue.source }}</a>
          </section>
        }
      </div>
    </section>
  `,
})
export class Reviews {
  protected readonly venues = [
    { title: 'Fryzjerstwo', source: 'Booksy', url: businessLinks.booking, index: signal(0), reviews: [
      { author: 'Bartek B…', date: '9 grudnia 2026', text: 'Dziekuje za pomoc w uratowaniu koloru! 🔥' },
      { author: 'Małgorzata O…', date: '4 sierpnia 2026', text: 'Świetne cięcie i dobór fryzury. Pani Ola przemiła i bardzo profesjonalna, na pewno tu wrócę 🤗' },
    ] },
    { title: 'Gastrobar', source: 'Google', url: businessLinks.gastroMaps, index: signal(0), reviews: [
      { author: 'Karolina Kapsa', date: '30 listopada 2026', text: 'Świetne, lokalne miejsce. Pyszne jedzenie, duże porcje. Lokal prowadzony z sercem.' },
      { author: 'Patryk Treumann', date: '26 listopada 2026', text: 'Bardzo fajne miejsce na Tauzenie! Zjadłem tu naprawdę dobrze, obsługa była sympatyczna, a w środku jest taki luźny klimat, że aż chce się posiedzieć chwilę dłużej. Chętnie tu wrócę. 😊' },
      { author: 'Paulina Iwanicka', date: '', text: 'Wszystko super, jedzenie pyszne, polecam :)' },
    ] },
  ];
}
