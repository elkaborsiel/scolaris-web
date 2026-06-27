import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Matiere } from '../models/matiere.model';

@Injectable({
  providedIn: 'root'
})
export class MatiereService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/matieres`;

  findAll(page: number, size: number): Observable<PageResponse<Matiere>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'libelle,asc');

    return this.http.get<PageResponse<Matiere>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Matiere>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Matiere>>(
      `${this.api}/search`,
      { params }
    );
  }

  findById(id: number): Observable<Matiere> {
    return this.http.get<Matiere>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Matiere> {
    return this.http.post<Matiere>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Matiere> {
    return this.http.put<Matiere>(
      `${this.api}/${id}`,
      payload
    );
  }

  activate(id: number) {
    return this.http.patch(
      `${this.api}/${id}/activate`,
      {}
    );
  }

  deactivate(id: number) {
    return this.http.patch(
      `${this.api}/${id}/deactivate`,
      {}
    );
  }

  delete(id: number) {
    return this.http.delete(
      `${this.api}/${id}`
    );
  }
}