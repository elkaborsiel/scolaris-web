import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Niveau } from '../models/niveau.model';

@Injectable({
  providedIn: 'root'
})
export class NiveauService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/niveaux`;

  findAll(page: number, size: number): Observable<PageResponse<Niveau>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'ordreAffichage,asc');

    return this.http.get<PageResponse<Niveau>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Niveau>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Niveau>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<Niveau> {
    return this.http.get<Niveau>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Niveau> {
    return this.http.post<Niveau>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Niveau> {
    return this.http.put<Niveau>(`${this.api}/${id}`, payload);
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