import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Enseignement } from '../models/enseignement.model';

@Injectable({
  providedIn: 'root'
})
export class EnseignementService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/enseignements`;

  findAll(page: number, size: number): Observable<PageResponse<Enseignement>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Enseignement>>(this.api, { params });
  }

  findById(id: number): Observable<Enseignement> {
    return this.http.get<Enseignement>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Enseignement> {
    return this.http.post<Enseignement>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Enseignement> {
    return this.http.put<Enseignement>(`${this.api}/${id}`, payload);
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

  findByClasseAndAnnee(
    classeId: number,
    anneeScolaireId: number,
    page: number,
    size: number
  ): Observable<PageResponse<Enseignement>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Enseignement>>(
      `${this.api}/classe/${classeId}/annee/${anneeScolaireId}`,
      { params }
    );
  }
}