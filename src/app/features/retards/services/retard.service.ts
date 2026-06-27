import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Retard } from '../models/retard.model';

@Injectable({
  providedIn: 'root'
})
export class RetardService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/retards`;

  findAll(page: number, size: number): Observable<PageResponse<Retard>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'dateRetard,desc');

    return this.http.get<PageResponse<Retard>>(this.api, { params });
  }

  findById(id: number): Observable<Retard> {
    return this.http.get<Retard>(`${this.api}/${id}`);
  }

  findByEleve(eleveId: number, page: number, size: number): Observable<PageResponse<Retard>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Retard>>(`${this.api}/eleve/${eleveId}`, { params });
  }

  findByClasseAndAnnee(
    classeId: number,
    anneeScolaireId: number,
    page: number,
    size: number
  ): Observable<PageResponse<Retard>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Retard>>(
      `${this.api}/classe/${classeId}/annee/${anneeScolaireId}`,
      { params }
    );
  }

  create(payload: any): Observable<Retard> {
    return this.http.post<Retard>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Retard> {
    return this.http.put<Retard>(`${this.api}/${id}`, payload);
  }

  justify(id: number) {
    return this.http.patch(`${this.api}/${id}/justify`, {});
  }

  reject(id: number) {
    return this.http.patch(`${this.api}/${id}/reject`, {});
  }

  activate(id: number) {
    return this.http.patch(`${this.api}/${id}/activate`, {});
  }

  deactivate(id: number) {
    return this.http.patch(`${this.api}/${id}/deactivate`, {});
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}