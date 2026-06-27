import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Eleve } from '../models/eleve.model';

@Injectable({
  providedIn: 'root'
})
export class EleveService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/eleves`;

  findAll(page: number, size: number): Observable<PageResponse<Eleve>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'nom,asc');

    return this.http.get<PageResponse<Eleve>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Eleve>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Eleve>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<Eleve> {
    return this.http.get<Eleve>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Eleve> {
    return this.http.post<Eleve>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Eleve> {
    return this.http.put<Eleve>(`${this.api}/${id}`, payload);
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

  findAllSimple() {
    return this.findAll(0, 1000);
  }
}