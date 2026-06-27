import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { StatutEleve } from '../models/statut-eleve.model';

@Injectable({
  providedIn: 'root'
})
export class StatutEleveService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/statuts-eleves`;

  findAll(page: number, size: number): Observable<PageResponse<StatutEleve>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'libelle,asc');

    return this.http.get<PageResponse<StatutEleve>>(this.api, { params });
  }

  findById(id: number): Observable<StatutEleve> {
    return this.http.get<StatutEleve>(`${this.api}/${id}`);
  }
}