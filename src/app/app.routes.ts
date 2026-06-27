import { Routes } from '@angular/router';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';
import { Dashboard } from './features/dashboard/dashboard';
import { EtablissementList } from './features/etablissements/pages/etablissement-list/etablissement-list';
import { EtablissementForm } from './features/etablissements/pages/etablissement-form/etablissement-form';
import { CycleList } from './features/cycles/pages/cycle-list/cycle-list';
import { CycleForm } from './features/cycles/pages/cycle-form/cycle-form';
import { NiveauList } from './features/niveaux/pages/niveau-list/niveau-list';
import { NiveauForm } from './features/niveaux/pages/niveau-form/niveau-form';
import { SerieList } from './features/series/pages/serie-list/serie-list';
import { SerieForm } from './features/series/pages/serie-form/serie-form';
import { ClasseList } from './features/classes/pages/classe-list/classe-list';
import { ClasseForm } from './features/classes/pages/classe-form/classe-form';
import { EleveList } from './features/eleves/pages/eleve-list/eleve-list';
import { EleveForm } from './features/eleves/pages/eleve-form/eleve-form';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { PageResponse } from './core/models/page-response.model';
import { ParentTuteur, EleveParent } from './features/parents-tuteurs/models/parent-tuteur.model';
import { ParentTuteurForm } from './features/parents-tuteurs/pages/parent-tuteur-form/parent-tuteur-form';
import { ParentTuteurList } from './features/parents-tuteurs/pages/parent-tuteur-list/parent-tuteur-list';
import { AttachParentEleve } from './features/parents-tuteurs/pages/attach-parent-eleve/attach-parent-eleve';
import { InscriptionList } from './features/inscriptions/pages/inscription-list/inscription-list';
import { InscriptionForm } from './features/inscriptions/pages/inscription-form/inscription-form';
import { MatiereList } from './features/matieres/pages/matiere-list/matiere-list';
import { MatiereForm } from './features/matieres/pages/matiere-form/matiere-form';
import { EnseignementList } from './features/enseignements/pages/enseignement-list/enseignement-list';
import { EnseignementForm } from './features/enseignements/pages/enseignement-form/enseignement-form';
import { EnseignantList } from './features/enseignants/pages/enseignant-list/enseignant-list';
import { EnseignantForm } from './features/enseignants/pages/enseignant-form/enseignant-form';
import { CoefficientMatiereList } from './features/coefficients-matieres/pages/coefficient-matiere-list/coefficient-matiere-list';
import { CoefficientMatiereForm } from './features/coefficients-matieres/pages/coefficient-matiere-form/coefficient-matiere-form';
import { EvaluationList } from './features/evaluations/pages/evaluation-list/evaluation-list';
import { EvaluationForm } from './features/evaluations/pages/evaluation-form/evaluation-form';
import { NoteList } from './features/notes/pages/note-list/note-list';
import { NoteForm } from './features/notes/pages/note-form/note-form';
import { BulletinEleve } from './features/bulletins/pages/bulletin-eleve/bulletin-eleve';
import { BulletinClasse } from './features/bulletins/pages/bulletin-classe/bulletin-classe';
import { TableauHonneur } from './features/bulletins/pages/tableau-honneur/tableau-honneur';
import { ReleveNotes } from './features/bulletins/pages/releve-notes/releve-notes';
import { StatistiquesMatieres } from './features/bulletins/pages/statistiques-matieres/statistiques-matieres';
import { PalmaresEtablissement } from './features/bulletins/pages/palmares-etablissement/palmares-etablissement';
import { AbsenceList } from './features/absences/pages/absence-list/absence-list';
import { AbsenceForm } from './features/absences/pages/absence-form/absence-form';
import { RetardList } from './features/retards/pages/retard-list/retard-list';
import { RetardForm } from './features/retards/pages/retard-form/retard-form';
import { ParametreAcademiqueList } from './features/parametres-academiques/pages/parametre-academique-list/parametre-academique-list';
import { ParametreAcademiqueForm } from './features/parametres-academiques/pages/parametre-academique-form/parametre-academique-form';

@Injectable({
  providedIn: 'root'
})
export class ParentTuteurService {

  private readonly http = inject(HttpClient);
  private readonly api = `${environment.apiUrl}/parents-tuteurs`;

  findAll(page: number, size: number): Observable<PageResponse<ParentTuteur>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'nom,asc');

    return this.http.get<PageResponse<ParentTuteur>>(this.api, { params });
  }

  search(keyword: string, page: number, size: number): Observable<PageResponse<ParentTuteur>> {
    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<ParentTuteur>>(`${this.api}/search`, { params });
  }

  findById(id: number): Observable<ParentTuteur> {
    return this.http.get<ParentTuteur>(`${this.api}/${id}`);
  }

  create(payload: any): Observable<ParentTuteur> {
    return this.http.post<ParentTuteur>(this.api, payload);
  }

  update(id: number, payload: any): Observable<ParentTuteur> {
    return this.http.put<ParentTuteur>(`${this.api}/${id}`, payload);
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

  attachToEleve(payload: any): Observable<EleveParent> {
    return this.http.post<EleveParent>(`${this.api}/rattacher-eleve`, payload);
  }

  findParentsByEleve(eleveId: number): Observable<EleveParent[]> {
    return this.http.get<EleveParent[]>(`${this.api}/eleve/${eleveId}`);
  }

  findElevesByParent(parentTuteurId: number): Observable<EleveParent[]> {
    return this.http.get<EleveParent[]>(`${this.api}/${parentTuteurId}/eleves`);
  }

  detachFromEleve(eleveParentId: number) {
    return this.http.delete(`${this.api}/rattachement/${eleveParentId}`);
  }
}

export const routes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'etablissements',
        component: EtablissementList
      },
      {
        path: 'etablissements/new',
        component: EtablissementForm
      },
      {
        path: 'etablissements/:id/edit',
        component: EtablissementForm
      },
      {
        path: 'cycles',
        component: CycleList
      },
      {
        path: 'cycles/new',
        component: CycleForm
      },
      {
        path: 'cycles/:id/edit',
        component: CycleForm
      },
      {
        path: 'niveaux',
        component: NiveauList
      },
      {
        path: 'niveaux/new',
        component: NiveauForm
      },
      {
        path: 'niveaux/:id/edit',
        component: NiveauForm
      },
      {
        path: 'series',
        component: SerieList
      },
      {
        path: 'series/new',
        component: SerieForm
      },
      {
        path: 'series/:id/edit',
        component: SerieForm
      },
      {
        path: 'classes',
        component: ClasseList
      },
      {
        path: 'classes/new',
        component: ClasseForm
      },
      {
        path: 'classes/:id/edit',
        component: ClasseForm
      },
      {
        path: 'eleves',
        component: EleveList
      },
      {
        path: 'eleves/new',
        component: EleveForm
      },
      {
        path: 'eleves/:id/edit',
        component: EleveForm
      },
      {
        path: 'parents-tuteurs',
        component: ParentTuteurList
      },
      {
        path: 'parents-tuteurs/new',
        component: ParentTuteurForm
      },
      {
        path: 'parents-tuteurs/:id/edit',
        component: ParentTuteurForm
      },
      {
        path: 'parents-tuteurs/rattacher-eleve',
        component: AttachParentEleve
      },
      {
        path: 'inscriptions',
        component: InscriptionList
      },
      {
        path: 'inscriptions/new',
        component: InscriptionForm
      },
      {
        path: 'inscriptions/:id/edit',
        component: InscriptionForm
      },
      {
        path: 'matieres',
        component: MatiereList
      },
      {
        path: 'matieres/new',
        component: MatiereForm
      },
      {
        path: 'matieres/:id/edit',
        component: MatiereForm
      },
      {
        path: 'enseignements',
        component: EnseignementList
      },
      {
        path: 'enseignements/new',
        component: EnseignementForm
      },
      {
        path: 'enseignements/:id/edit',
        component: EnseignementForm
      },
      {
        path: 'enseignants',
        component: EnseignantList
      },
      {
        path: 'enseignants/new',
        component: EnseignantForm
      },
      {
        path: 'enseignants/:id/edit',
        component: EnseignantForm
      },
      {
        path: 'coefficients-matieres',
        component: CoefficientMatiereList
      },
      {
        path: 'coefficients-matieres/new',
        component: CoefficientMatiereForm
      },
      {
        path: 'coefficients-matieres/:id/edit',
        component: CoefficientMatiereForm
      },
      {
        path: 'evaluations',
        component: EvaluationList
      },
      {
        path: 'evaluations/new',
        component: EvaluationForm
      },
      {
        path: 'evaluations/:id/edit',
        component: EvaluationForm
      },
      {
        path: 'notes',
        component: NoteList
      },
      {
        path: 'notes/new',
        component: NoteForm
      },
      {
        path: 'notes/:id/edit',
        component: NoteForm
      },
      {
        path: 'bulletins/eleve',
        component: BulletinEleve
      },
      {
        path: 'bulletins/classe',
        component: BulletinClasse
      },
      {
        path: 'bulletins/tableau-honneur',
        component: TableauHonneur
      }, {
        path: 'bulletins/releve-notes',
        component: ReleveNotes
      },
      {
        path: 'bulletins/statistiques-matieres',
        component: StatistiquesMatieres
      },
      {
        path: 'bulletins/palmares-etablissement',
        component: PalmaresEtablissement
      },
      {
        path: 'absences',
        component: AbsenceList
      },
      {
        path: 'absences/new',
        component: AbsenceForm
      },
      {
        path: 'absences/:id/edit',
        component: AbsenceForm
      },
      {
        path: 'retards',
        component: RetardList
      },
      {
        path: 'retards/new',
        component: RetardForm
      },
      {
        path: 'retards/:id/edit',
        component: RetardForm
      },
      {
        path: 'parametres-academiques',
        component: ParametreAcademiqueList
      },
      {
        path: 'parametres-academiques/new',
        component: ParametreAcademiqueForm
      },
      {
        path: 'parametres-academiques/:id/edit',
        component: ParametreAcademiqueForm
      }

    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];