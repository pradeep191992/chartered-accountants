import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, shareReplay } from 'rxjs';
import { SiteData } from '../models/site-data.model';

/**
 * Loads and caches site-wide JSON configuration from assets.
 */
@Injectable({
  providedIn: 'root',
})
export class SiteDataService {
  private readonly http = inject(HttpClient);
  private readonly dataUrl = '/assets/data/site-data.json';

  private readonly siteData$: Observable<SiteData> = this.http
    .get<SiteData>(this.dataUrl)
    .pipe(shareReplay(1));

  readonly siteData = toSignal(this.siteData$, { initialValue: null });
}
