import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { Etablissement } from '../models/etablissement.model';
import { PageResponse } from '../../../../core/models/page-response.model';



@Injectable({
  providedIn: 'root'
})
export class EtablissementService {

  private readonly http = inject(HttpClient);

  private readonly api =
    `${environment.apiUrl}/etablissements`;

  findAll(
    page: number,
    size: number
  ): Observable<PageResponse<Etablissement>> {

    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'nom,asc');

    return this.http.get<PageResponse<Etablissement>>(
      this.api,
      { params }
    );
  }

  search(
    keyword: string,
    page: number,
    size: number
  ): Observable<PageResponse<Etablissement>> {

    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<Etablissement>>(
      `${this.api}/search`,
      { params }
    );
  }

  findById(id: number) {
    return this.http.get<Etablissement>(
      `${this.api}/${id}`
    );
  }

  create(payload: any) {
    return this.http.post<Etablissement>(
      this.api,
      payload
    );
  }

  update(id: number, payload: any) {
    return this.http.put<Etablissement>(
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