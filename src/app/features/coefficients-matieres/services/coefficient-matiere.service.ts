import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { CoefficientMatiere } from '../models/coefficient-matiere.model';

@Injectable({
  providedIn: 'root'
})
export class CoefficientMatiereService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/coefficients-matieres`;

  findAll(page: number, size: number): Observable<PageResponse<CoefficientMatiere>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<CoefficientMatiere>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<CoefficientMatiere>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<CoefficientMatiere>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<CoefficientMatiere> {
    return this.http.get<CoefficientMatiere>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<CoefficientMatiere> {
    return this.http.post<CoefficientMatiere>(this.api, payload);
  }

  update(id: number, payload: any): Observable<CoefficientMatiere> {
    return this.http.put<CoefficientMatiere>(`${this.api}/${id}`, payload);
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