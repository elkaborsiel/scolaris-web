import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Cycle } from '../models/cycle.model';

@Injectable({
  providedIn: 'root'
})
export class CycleService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/cycles`;

  findAll(page: number, size: number): Observable<PageResponse<Cycle>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'ordreAffichage,asc');

    return this.http.get<PageResponse<Cycle>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Cycle>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Cycle>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<Cycle> {
    return this.http.get<Cycle>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Cycle> {
    return this.http.post<Cycle>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Cycle> {
    return this.http.put<Cycle>(`${this.api}/${id}`, payload);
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