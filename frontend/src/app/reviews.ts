import { Component } from '@angular/core';
import { businessLinks } from './business-links';

@Component({
  template: `
    <section class="shell feature-page reviews-page" aria-labelledby="reviews-title">
      <header class="reviews-heading">
        <h1 id="reviews-title">Opinie</h1>
        <div class="ornament" aria-hidden="true"><i class="motif rosette"></i></div>
      </header>
      <div class="reviews-venues">
        <section class="reviews-panel" aria-labelledby="salon-reviews">
          <h2 id="salon-reviews">Fryzjerstwo</h2>
          <a class="button filled" [href]="links.salonMaps" target="_blank" rel="noopener noreferrer">
            Znajdź salon w Google Maps
          </a>
          <a class="button" [href]="links.booking" target="_blank" rel="noopener noreferrer">
            Opinie salonu w Booksy
          </a>
        </section>
        <section class="reviews-panel" aria-labelledby="gastro-reviews">
          <h2 id="gastro-reviews">Gastrobar</h2>
          <a class="button filled" [href]="links.gastroMaps" target="_blank" rel="noopener noreferrer">
            Opinie gastrobaru w Google Maps
          </a>
        </section>
      </div>
    </section>
  `,
})
export class Reviews {
  protected readonly links = businessLinks;
}
