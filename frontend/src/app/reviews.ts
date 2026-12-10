import { Component, signal } from '@angular/core';

@Component({
  template: `
    <section class="shell feature-page reviews-page" aria-labelledby="reviews-title">
      <header class="reviews-heading">
        <h1 id="reviews-title">Opinie</h1>
        <div class="ornament" aria-hidden="true"><i class="motif rosette"></i></div>
      </header>
      <div class="reviews-panel">
        <div class="reviews-actions">
          <a class="button filled"
             href="https://www.google.com/maps/search/?api=1&amp;query=Cyrulik+%C5%9Al%C4%85ski%2C+Boles%C5%82awa+Chrobrego+29%2C+Katowice"
             target="_blank" rel="noopener noreferrer">Opinie w Google Maps</a>
          <button class="button" type="button" [attr.aria-expanded]="showWidget()"
                  aria-controls="reviews-embed" (click)="showWidget.update(visible => !visible)">
            {{ showWidget() ? 'Ukryj widżet' : 'Pokaż opinie tutaj' }}
          </button>
        </div>
        <div id="reviews-embed">
          @if (showWidget()) {
            <iframe
              class="reviews-widget"
              title="Opinie o Cyruliku Śląskim"
              src="https://reviewswidget.app/g/b9fff5fb-e5f1-4f9c-99a0-ed6c0006ae02"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              referrerpolicy="no-referrer"
            ></iframe>
          }
        </div>
      </div>
    </section>
  `,
})
export class Reviews {
  protected readonly showWidget = signal(false);
}
