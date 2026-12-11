import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';

export interface MenuItem {
  name: string;
  description?: string;
  price?: number;
  priceLabel?: string;
  image?: string;
}

export interface MenuSection {
  id: string;
  name: string;
  items: MenuItem[];
  note?: string;
}

interface ExternalLinks {
  orderingUrl: string;
  orderingProvider: string;
  bookingUrl: string;
}

@Injectable({ providedIn: 'root' })
export class Content {
  private readonly http = inject(HttpClient);

  readonly links = toSignal(
    this.http.get<ExternalLinks>('/api/links').pipe(catchError(() => this.http.get<ExternalLinks>('/snapshot/links.json').pipe(catchError(() => of(null))))),
    {
      initialValue: null,
    },
  );

  loadMenu() {
    return this.http.get<MenuSection[]>('/api/menu').pipe(
      catchError(() => this.http.get<MenuSection[]>('/snapshot/menu.json')),
    );
  }
}
