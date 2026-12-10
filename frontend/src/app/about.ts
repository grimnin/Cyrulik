import { Component } from '@angular/core';

@Component({
  template: `
    <section class="shell history" aria-labelledby="o-nas-title">
      <div>
        <h1 id="o-nas-title">Poznaj historię Cyrulika Śląskiego</h1>
        <p>Cyrulik Śląski powstał ze scalenia dwóch naszych pasji – zamiłowania do fryzjerstwa oraz tradycji i dziedzictwa kulturowego Śląska.</p>
      </div>
      <section id="kontakt" class="contact-card" aria-labelledby="kontakt-title">
        <h2 id="kontakt-title">Kontakt</h2>
        <address>
          <div class="contact-row">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
            <div>
              <a class="contact-location" href="https://www.google.com/maps/search/?api=1&amp;query=Cyrulik+%C5%9Al%C4%85ski%2C+Boles%C5%82awa+Chrobrego+29%2C+Katowice">
                ul. Bolesława Chrobrego 29<br>40-881 Katowice
              </a>
              <p>Osiedle Tysiąclecia</p>
            </div>
          </div>
          <div class="contact-row">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 3 2 5-2 2c1 3 3 5 6 6l2-2 5 2v3c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2h3Z"/></svg>
            <a href="tel:+48510843190">510 843 190</a>
          </div>
          <div class="contact-row">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/></svg>
            <a href="mailto:kontakt@cyrulikslaski.pl">kontakt&#64;cyrulikslaski.pl</a>
          </div>
        </address>
      </section>
    </section>
  `,
})
export class About {}
