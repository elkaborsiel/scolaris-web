import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Absence } from '../models/absence.model';

@Injectable({
  providedIn: 'root'
})
export class AbsenceService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/absences`;

  findAll(page: number, size: number): Observable<PageResponse<Absence>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'dateAbsence,desc');

    return this.http.get<PageResponse<Absence>>(this.api, { params });
  }

  findById(id: number): Observable<Absence> {
    return this.http.get<Absence>(`${this.api}/${id}`);
  }

  findByEleve(eleveId: number, page: number, size: number): Observable<PageResponse<Absence>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Absence>>(`${this.api}/eleve/${eleveId}`, { params });
  }

  findByClasseAndAnnee(
    classeId: number,
    anneeScolaireId: number,
    page: number,
    size: number
  ): Observable<PageResponse<Absence>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Absence>>(
      `${this.api}/classe/${classeId}/annee/${anneeScolaireId}`,
      { params }
    );
  }

  create(payload: any): Observable<Absence> {
    return this.http.post<Absence>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Absence> {
    return this.http.put<Absence>(`${this.api}/${id}`, payload);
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