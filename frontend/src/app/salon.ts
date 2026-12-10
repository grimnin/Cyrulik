import { businessLinks } from './business-links';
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
          <dl class="service-prices">
            @for (service of services; track service.name) {
              <div>
                <dt>{{ service.name }}</dt>
                <dd>{{ service.price }} zł</dd>
              </div>
            }
          </dl>
          <p class="service-note">Wybrane usługi. Pełny cennik i dostępne terminy znajdziesz w Booksy.</p>
        </div>
        <img class="cabinet" src="/images/cabinet.webp" alt="Drewniana szafa z szyldem Cyrulika Śląskiego, wizualizacja" width="640" height="440" loading="lazy">
      </div>
      <div class="booking">
        <span aria-hidden="true">✿</span>
        <a class="button" [href]="content.links()?.bookingUrl ?? bookingUrl">Umów wizytę w Booksy <span aria-hidden="true">→</span></a>
        <span aria-hidden="true">✿</span>
      </div>
    </section>
  `,
})
export class Salon {
  protected readonly content = inject(Content);
  protected readonly bookingUrl = businessLinks.booking;
  protected readonly services = [
    { name: 'Strzyżenie męskie', price: 100 },
    { name: 'Strzyżenie i pielęgnacja brody', price: 70 },
    { name: 'Komplet włosy + broda', price: 170 },
    { name: 'Strzyżenie damskie z modelowaniem', price: 170 },
  ];
}
