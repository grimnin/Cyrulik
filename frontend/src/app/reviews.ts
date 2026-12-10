import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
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
            <small>Wybrane opinie · {{ venue.source }}</small>
            @let index = venue.index();
            @if (venue.reviews[index]; as review) {
              <figure aria-live="polite" aria-atomic="true">
                <span class="stars" aria-label="5 na 5 gwiazdek">★★★★★</span>
                @if (review.text) { <blockquote>{{ review.text }}</blockquote> }
                <figcaption>{{ review.author }} @if (review.date) { · {{ review.date | date:'dd.MM.yyyy' }} }</figcaption>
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
      { author: "Bartek B…", date: "2026-12-09", text: "Dziekuje za pomoc w uratowaniu koloru! 🔥" },
      { author: "Agnieszka K…", date: "2026-12-06", text: "Pani Karina. Świetny fachowiec i człowiek. Polecam!" },
      { author: "Łukasz K…", date: "2026-12-04", text: "Było super 🥰" },
      { author: "Małgorzata O…", date: "2026-08-04", text: "Świetne cięcie i dobór fryzury. Pani Ola przemiła i bardzo profesjonalna, na pewno tu wrócę 🤗" },
      { author: "Aleksandra G…", date: "2026-05-06", text: "Pełen profesjonalizm 😊" },
      { author: "Monika S…", date: "2026-01-23", text: "Profesjonalna obsługa, przemiła atmosfera itp.\nOd lat chodzę do fryzjerki p.Soni, co mogę powiedzieć prawdziwa perełka w świecie fryzjerstwa! A oto efekty każdej wizyty." },
      { author: "Bartosz Z…", date: "2025-10-02", text: "cud miód malina 😁😁" },
      { author: "Lucyna S…", date: "2024-07-24", text: "Fajne cięcie, usluga zgodna z założeniem. Polecam Panią Ole :)" },
      { author: "KLAUDIA H…", date: "2024-04-30", text: "Bardzo dziękujemy i serdecznie polecamy !" },
      { author: "Szymon B…", date: "2024-04-13", text: "Bardzo dobra kawa, miła obsługa, po prostu A klasa, najwyższy poziom usługi. Z jednej strony nie pospałem na fotelu, ale u Wojtka pełen profesjonalizm sztuki barberskiej łączy się ze standupem, więc nie dość że wesoło to „fryzurka FRESZ”. Jak będę następnym razem w Katowicach to na pewno wpadnę, ekhm… zajdę świadomie 😁💪" },
    ] },
    { title: 'Gastrobar', source: 'Google', url: businessLinks.gastroMaps, index: signal(0), reviews: [
      { text: "Świetne, lokalne miejsce. Pyszne jedzenie, duże porcje. Lokal prowadzony z sercem.", author: "Karolina Kapsa", date: "2026-11-30" },
      { text: "Bardzo fajne miejsce na Tauzenie! Zjadłem tu naprawdę dobrze, obsługa była sympatyczna, a w środku jest taki luźny klimat, że aż chce się posiedzieć chwilę dłużej. Chętnie tu wrócę. 😊", author: "Patryk Treumann", date: "2026-11-26" },
      { text: "Wszystko super, jedzenie pyszne, polecam :)", author: "Paulina Iwanicka", date: "2026-11-15" },
      { text: "Świetne jedzenie , miła obsługa ,bardzo dobry klimat👍", author: "Daniel Kalinowski", date: "2026-11-15" },
      { author: "Aurelia Dancewicz", date: "", text: "Kameralna pizzeria, moja córka zjadła pizze dlatego 5*, bo to wyraz uznania kiedy mowi, ze smakuje :) nalesniki klasyczne smaczne, ale tak naprawdę klimat jaki nam towarzyszył - cisza, odpowiednia muzyka pozwolił dzisiaj zwolnić i to na tyle, ze mogliśmy wszyscy odpocząć dodam, ze to nie najlepsza pizza jaka jedliśmy, ale właściciel zatrudnia personel, czasy trudne wiec 5* za klimat :)." },
      { author: "Ola Rokicka", date: "", text: "Pizza może nie do końca w naszym stylu jeśli chodzi o ciasto (i tak smaczna) ale cała reszta zdecydowanie na plus Klimat miejsca super, wystrój, klimatyczny ogródek i balkonik robią robotę. Bardzo smaczne kluski, a dodatkowy plus za możliwość wypicia piwa kraftowego Obsługa przesympatyczna, a co dla nas bardzo ważne lokal jest pet friendly i bez problemu można wejść z pieskiem do środka Chętnie wrócimy z Holi! ‍ Edit: odchorowane po Marghericie z sosem czosnkowym (nieświeże składniki?), piwo po terminie przydatności." },
      { author: "Martyna Kosmalska", date: "", text: "Pyszne jedzenie, zamówiliśmy pizzę, roladkę z kluskami, rosół, piwo bezalkoholowe i lemoniadę. Najedliśmy się pod korek a byliśmy po półmaratonie. Wyszło 135 zł więc bardzo fajnie! Kelner i chyba pan właściciel na luzie i bez kija w tyłku. Bardzo fajny wystrój, jak kiedyś będziemy w okolicy to znów wpadniemy :)." },
      { author: "Filip Głowacki", date: "", text: "" },
      { author: "Shekko", date: "", text: "Dobre to było ale w menu powinno być info, że danie jest z chilli." },
      { author: "Przemysław Langner", date: "", text: "Ok :)." },
    ] },
  ];
}
