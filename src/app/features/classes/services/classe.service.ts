import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Classe } from '../models/classe.model';

@Injectable({
  providedIn: 'root'
})
export class ClasseService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/classes`;

  findAll(page: number, size: number): Observable<PageResponse<Classe>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'libelle,asc');

    return this.http.get<PageResponse<Classe>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Classe>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Classe>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<Classe> {
    return this.http.get<Classe>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Classe> {
    return this.http.post<Classe>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Classe> {
    return this.http.put<Classe>(`${this.api}/${id}`, payload);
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