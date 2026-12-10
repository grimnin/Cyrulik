interface GoogleReview {
  text?: string;
  rating?: number;
  publishTime?: Date;
  authorAttribution: { displayName: string; uri?: string };
}

interface PlacesLibrary {
  Place: new (options: { id: string; requestedLanguage: string }) => {
    reviews?: GoogleReview[];
    fetchFields(options: { fields: string[] }): Promise<unknown>;
  };
}

type MapsWindow = Window & {
  google?: { maps: { importLibrary(name: 'places'): Promise<PlacesLibrary> } };
};

export async function loadPlaces(apiKey: string): Promise<PlacesLibrary> {
  const mapsWindow = window as MapsWindow;
  if (!mapsWindow.google) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      const url = new URL('https://maps.googleapis.com/maps/api/js');
      url.search = new URLSearchParams({ key: apiKey, v: 'weekly', language: 'pl' }).toString();
      script.src = url.href;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Could not load Google Maps'));
      document.head.append(script);
    });
  }
  if (!mapsWindow.google) throw new Error('Google Maps is unavailable');
  return mapsWindow.google.maps.importLibrary('places');
}

export async function getGoogleReviews({ Place }: PlacesLibrary, id: string) {
  const place = new Place({ id, requestedLanguage: 'pl' });
  await place.fetchFields({ fields: ['reviews'] });
  return place.reviews?.slice(0, 5) ?? [];
}

export type { GoogleReview };
