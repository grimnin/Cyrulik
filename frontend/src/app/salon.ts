import { Component, inject } from '@angular/core';
import { Content } from './content';

@Component({
  template: `
    <section class="hero salon-hero">
      <div class="shell hero-copy">
        <h1>Sztuka dobrego <em>rzemiosła</em></h1>
        <div class="ornament left" aria-hidden="true"><i class="motif mining"></i></div>
      </div>
    </section>
    <section class="shell detail-content" aria-labelledby="services-title">
      <div class="service-layout">
        <div class="paper service-card">
          <h2 id="services-title"><i class="motif shaft" aria-hidden="true"></i> Cennik usług</h2>
          <p>Aktualny cennik czeka na potwierdzenie.</p>
          <div class="service-rules" aria-hidden="true"></div>
        </div>
        <img class="cabinet" src="/images/cabinet.webp" alt="Drewniana szafa z szyldem Cyrulika Śląskiego, wizualizacja" width="640" height="440" loading="lazy">
      </div>
      <div class="booking">
        <span aria-hidden="true">✿</span>
        <a class="button" [href]="content.links()?.bookingUrl ?? 'https://booksy.com/pl-pl/'">Umów wizytę w Booksy <span aria-hidden="true">→</span></a>
        <span aria-hidden="true">✿</span>
      </div>
    </section>
  `,
})
export class Salon {
  protected readonly content = inject(Content);
}
