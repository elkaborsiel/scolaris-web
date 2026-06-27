import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { BulletinClasse, BulletinEleve, PeriodeEvaluation } from '../models/bulletin.model';

@Injectable({
  providedIn: 'root'
})
export class BulletinService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/bulletins`;

  calculerBulletinEleve(
    eleveId: number,
    anneeScolaireId: number,
    periode: PeriodeEvaluation
  ): Observable<BulletinEleve> {
    return this.http.get<BulletinEleve>(
      `${this.api}/eleve/${eleveId}/annee/${anneeScolaireId}/periode/${periode}`
    );
  }

  calculerBulletinClasse(
    classeId: number,
    anneeScolaireId: number,
    periode: PeriodeEvaluation
  ): Observable<BulletinClasse> {
    return this.http.get<BulletinClasse>(
      `${this.api}/classe/${classeId}/annee/${anneeScolaireId}/periode/${periode}`
    );
  }
}