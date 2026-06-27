import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { ParametreAcademique } from '../models/parametre-academique.model';

@Injectable({
  providedIn: 'root'
})
export class ParametreAcademiqueService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/parametres-academiques`;

  findAll(page: number, size: number): Observable<PageResponse<ParametreAcademique>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'creationDate,desc');

    return this.http.get<PageResponse<ParametreAcademique>>(this.api, { params });
  }

  findById(id: number): Observable<ParametreAcademique> {
    return this.http.get<ParametreAcademique>(`${this.api}/${id}`);
  }

  findByEtablissementAndAnnee(
    etablissementId: number,
    anneeScolaireId: number
  ): Observable<ParametreAcademique> {
    return this.http.get<ParametreAcademique>(
      `${this.api}/etablissement/${etablissementId}/annee/${anneeScolaireId}`
    );
  }

  create(payload: any): Observable<ParametreAcademique> {
    return this.http.post<ParametreAcademique>(this.api, payload);
  }

  update(id: number, payload: any): Observable<ParametreAcademique> {
    return this.http.put<ParametreAcademique>(`${this.api}/${id}`, payload);
  }

  activate(id: number) {
    return this.http.patch(`${this.api}/${id}/activate`, {});
  }

  deactivate(id: number) {
    return this.http.patch(`${this.api}/${id}/deactivate`, {});
  }

  validate(id: number) {
    return this.http.patch(`${this.api}/${id}/validate`, {});
  }

  archive(id: number) {
    return this.http.patch(`${this.api}/${id}/archive`, {});
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}