import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { AnneeScolaire } from '../models/annee-scolaire.model';

@Injectable({
  providedIn: 'root'
})
export class AnneeScolaireService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/annees-scolaires`;

  findAll(page: number, size: number): Observable<PageResponse<AnneeScolaire>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'dateDebut,desc');

    return this.http.get<PageResponse<AnneeScolaire>>(this.api, { params });
  }

  findById(id: number): Observable<AnneeScolaire> {
    return this.http.get<AnneeScolaire>(`${this.api}/${id}`);
  }
}