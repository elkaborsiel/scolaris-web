import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Enseignant } from '../models/enseignant.model';

@Injectable({
  providedIn: 'root'
})
export class EnseignantService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/enseignants`;

  findAll(page: number, size: number): Observable<PageResponse<Enseignant>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'nom,asc');

    return this.http.get<PageResponse<Enseignant>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Enseignant>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Enseignant>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<Enseignant> {
    return this.http.get<Enseignant>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Enseignant> {
    return this.http.post<Enseignant>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Enseignant> {
    return this.http.put<Enseignant>(`${this.api}/${id}`, payload);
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