export interface DashboardSummary {
  totalEleves: number;
  totalElevesActifs: number;
  totalEnseignants: number;
  totalClasses: number;
  totalInscriptions: number;
  moyenneGeneraleEcole: number;
}

export interface DashboardGenreStats {
  genre: string;
  effectif: number;
}

export interface DashboardClasseStats {
  classeId: number;
  classeLibelle: string;
  effectif: number;
  moyenneClasse: number;
}

export interface DashboardTopEleve {
  eleveId: number;
  matricule: string;
  nom: string;
  prenom: string;
  classeLibelle: string;
  moyenneGenerale: number;
  rang: number;
}

export interface DashboardAlert {
  elevesSansInscription: number;
  classesSansEnseignement: number;
  matieresSansCoefficient: number;
  evaluationsSansNotes: number;
}

export interface DashboardResponse {
  summary: DashboardSummary;
  repartitionGenres: DashboardGenreStats[];
  repartitionClasses: DashboardClasseStats[];
  topEleves: DashboardTopEleve[];
  alertes: DashboardAlert;
}

export type PeriodeEvaluation =
  | 'TRIMESTRE_1'
  | 'TRIMESTRE_2'
  | 'TRIMESTRE_3'
  | 'SEMESTRE_1'
  | 'SEMESTRE_2'
  | 'ANNUEL';