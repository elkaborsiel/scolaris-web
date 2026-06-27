import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { DashboardResponse, PeriodeEvaluation } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/dashboard`;

  getDashboard(
    anneeScolaireId: number,
    periode: PeriodeEvaluation
  ): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(
      `${this.api}/annee/${anneeScolaireId}/periode/${periode}`
    );
  }
}