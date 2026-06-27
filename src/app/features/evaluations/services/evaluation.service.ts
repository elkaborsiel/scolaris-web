import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Evaluation } from '../models/evaluation.model';

@Injectable({
  providedIn: 'root'
})
export class EvaluationService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/evaluations`;

  findAll(page: number, size: number): Observable<PageResponse<Evaluation>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'dateEvaluation,desc');

    return this.http.get<PageResponse<Evaluation>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<Evaluation>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Evaluation>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<Evaluation> {
    return this.http.get<Evaluation>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<Evaluation> {
    return this.http.post<Evaluation>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Evaluation> {
    return this.http.put<Evaluation>(`${this.api}/${id}`, payload);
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