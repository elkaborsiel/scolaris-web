import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { EleveParent, ParentTuteur } from '../models/parent-tuteur.model';

@Injectable({
  providedIn: 'root'
})
export class ParentTuteurService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/parents-tuteurs`;

  findAll(page: number, size: number): Observable<PageResponse<ParentTuteur>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'nom,asc');

    return this.http.get<PageResponse<ParentTuteur>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<ParentTuteur>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<ParentTuteur>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<ParentTuteur> {
    return this.http.get<ParentTuteur>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<ParentTuteur> {
    return this.http.post<ParentTuteur>(this.api, payload);
  }

  update(id: number, payload: any): Observable<ParentTuteur> {
    return this.http.put<ParentTuteur>(`${this.api}/${id}`, payload);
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

  attachToEleve(payload: any): Observable<EleveParent> {
    return this.http.post<EleveParent>(`${this.api}/rattacher-eleve`, payload);
  }

  findParentsByEleve(eleveId: number): Observable<EleveParent[]> {
    return this.http.get<EleveParent[]>(`${this.api}/eleve/${eleveId}`);
  }

  findElevesByParent(parentTuteurId: number): Observable<EleveParent[]> {
    return this.http.get<EleveParent[]>(`${this.api}/${parentTuteurId}/eleves`);
  }

  detachFromEleve(eleveParentId: number) {
    return this.http.delete(`${this.api}/rattachement/${eleveParentId}`);
  }
}