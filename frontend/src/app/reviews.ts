import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { getGoogleReviews, loadPlaces, type GoogleReview } from './google-reviews';
import { businessLinks } from './business-links';

@Component({
  imports: [DatePipe],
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
            <small>Google Maps</small>
            @let reviews = venue.reviews();
            @let index = venue.index();
            @if (reviews[index]; as review) {
              <figure aria-live="polite" aria-atomic="true">
                <span class="stars">{{ review.rating }} / 5</span>
                @if (review.text) { <blockquote>{{ review.text }}</blockquote> }
                <figcaption>
                  @if (review.authorAttribution.uri; as uri) {
                    <a [href]="uri" target="_blank" rel="noopener noreferrer">{{ review.authorAttribution.displayName }}</a>
                  } @else { {{ review.authorAttribution.displayName }} }
                  @if (review.publishTime) { · {{ review.publishTime | date:'dd.MM.yyyy' }} }
                </figcaption>
              </figure>
              @if (reviews.length > 1) {
                <div class="review-controls" role="group" [attr.aria-label]="'Przewijanie opinii: ' + venue.title">
                  <button class="button" type="button" (click)="venue.index.set((index + reviews.length - 1) % reviews.length)">← Poprzednia</button>
                  <span>{{ index + 1 }} z {{ reviews.length }}</span>
                  <button class="button" type="button" (click)="venue.index.set((index + 1) % reviews.length)">Następna →</button>
                </div>
              }
            } @else {
              <p role="status">{{ venue.status() }}</p>
            }
            <a [href]="venue.url" target="_blank" rel="noopener noreferrer">Zobacz w Google Maps</a>
          </section>
        }
      </div>
    </section>
  `,
})
export class Reviews {
  protected readonly venues = [
    { title: 'Fryzjerstwo', key: 'salon', url: businessLinks.salonMaps },
    { title: 'Gastrobar', key: 'gastro', url: businessLinks.gastroMaps },
  ].map(venue => ({
    ...venue,
    index: signal(0),
    reviews: signal<GoogleReview[]>([]),
    status: signal('Wczytywanie opinii…'),
  }));

  ngOnInit() {
    void this.loadReviews();
  }

  private async loadReviews() {
    try {
      const response = await fetch('/google-reviews.json');
      if (!response.ok) throw new Error('Missing Google Places configuration');
      const config: { apiKey?: string; salon?: string; gastro?: string } = await response.json();
      if (!config.apiKey) throw new Error('Missing Google Maps browser key');
      const places = await loadPlaces(config.apiKey);
      await Promise.all(this.venues.map(async venue => {
        try {
          const id = venue.key === 'salon' ? config.salon : config.gastro;
          if (!id) throw new Error('Missing Place ID');
          const reviews = await getGoogleReviews(places, id);
          venue.reviews.set(reviews);
          venue.status.set('Google nie udostępnia obecnie opinii dla tego miejsca.');
        } catch {
          venue.status.set('Opinie są chwilowo niedostępne.');
        }
      }));
    } catch {
      this.venues.forEach(venue => venue.status.set('Opinie są chwilowo niedostępne.'));
    }
  }
}
