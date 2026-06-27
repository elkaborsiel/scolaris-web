import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Inscription } from '../models/inscription.model';

@Injectable({
  providedIn: 'root'
})
export class InscriptionService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/inscriptions`;

  findAll(page: number, size: number): Observable<PageResponse<Inscription>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'dateInscription,desc');

    return this.http.get<PageResponse<Inscription>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Inscription>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Inscription>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<Inscription> {
    return this.http.get<Inscription>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Inscription> {
    return this.http.post<Inscription>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Inscription> {
    return this.http.put<Inscription>(`${this.api}/${id}`, payload);
  }

  cancel(id: number) {
    return this.http.patch(`${this.api}/${id}/cancel`, {});
  }

  transfer(id: number, newClasseId: number) {
    return this.http.patch(`${this.api}/${id}/transfer/${newClasseId}`, {});
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }

  findByEleve(eleveId: number, page: number, size: number): Observable<PageResponse<Inscription>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Inscription>>(`${this.api}/eleve/${eleveId}`, { params });
  }
}