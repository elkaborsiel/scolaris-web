import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { PageResponse } from '../../../core/models/page-response.model';
import { Note } from '../models/note.model';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/notes`;

  findAll(page: number, size: number): Observable<PageResponse<Note>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Note>>(this.api, { params });
  }

  findById(id: number): Observable<Note> {
    return this.http.get<Note>(`${this.api}/${id}`);
  }

  findByEleve(eleveId: number, page: number, size: number): Observable<PageResponse<Note>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Note>>(`${this.api}/eleve/${eleveId}`, { params });
  }

  findByEvaluation(evaluationId: number, page: number, size: number): Observable<PageResponse<Note>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Note>>(`${this.api}/evaluation/${evaluationId}`, { params });
  }

  findByClasseAndAnnee(
    classeId: number,
    anneeScolaireId: number,
    page: number,
    size: number
  ): Observable<PageResponse<Note>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Note>>(
      `${this.api}/classe/${classeId}/annee/${anneeScolaireId}`,
      { params }
    );
  }

  create(payload: any): Observable<Note> {
    return this.http.post<Note>(this.api, payload);
  }

  update(id: number, payload: any): Observable<Note> {
    return this.http.put<Note>(`${this.api}/${id}`, payload);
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