import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
    <section class="hero home-hero">
      <div class="shell hero-copy">
        <h1><span>Dwie pasje.</span> <em>Jedno miejsce.</em></h1>
        <div class="ornament home-ornament" aria-hidden="true">
          <i class="motif shaft"></i>
          <i class="motif mining"></i>
          <i class="motif rosette"></i>
        </div>
        <p>Tradycja, rzemiosło i smak Śląska.</p>
      </div>
    </section>
    <section class="shell gateways" aria-label="Oferta">
      <article class="gateway cafe-gateway">
        <h2>Kafeteria</h2>
        <p>Smaki i aromaty</p>
        <a class="button" routerLink="/kafeteria">Poznaj menu <span aria-hidden="true">→</span></a>
      </article>
      <article class="gateway salon-gateway">
        <h2>Fryzjerstwo</h2>
        <p>Sztuka rzemiosła</p>
        <a class="button" routerLink="/fryzjerstwo">Poznaj usługi <span aria-hidden="true">→</span></a>
      </article>
    </section>
    <section class="shell history">
      <div id="o-nas">
        <h2>Poznaj historię Cyrulika Śląskiego</h2>
        <p>Cyrulik Śląski powstał ze scalenia dwóch naszych pasji – zamiłowania do fryzjerstwa oraz tradycji i dziedzictwa kulturowego Śląska.</p>
      </div>
      <div id="kontakt">
        <h2>Kontakt</h2>
        <p>Adres i godziny otwarcia czekają na potwierdzenie.</p>
      </div>
    </section>
  `,
})
export class Home {}
