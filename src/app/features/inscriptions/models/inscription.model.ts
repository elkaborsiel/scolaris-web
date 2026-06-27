export type StatutInscription =
  | 'BROUILLON'
  | 'INSCRIT'
  | 'TRANSFERE'
  | 'RADIE'
  | 'ANNULE';

export interface Inscription {
  id: number;
  dateInscription: string;
  statut: StatutInscription;
  observation: string;

  eleveId: number;
  eleveMatricule: string;
  eleveNom: string;
  elevePrenom: string;
  eleveGenre: string;

  classeId: number;
  classeCode: string;
  classeLibelle: string;

  serieId: number;
  serieLibelle: string;

  niveauId: number;
  niveauLibelle: string;

  cycleId: number;
  cycleLibelle: string;

  anneeScolaireId: number;
  anneeScolaireLibelle: string;

  etablissementId: number;
  etablissementNom: string;

  creationDate: string;
  lastModifiedDate: string;
}