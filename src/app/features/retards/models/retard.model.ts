export type StatutJustification =
  | 'NON_JUSTIFIE'
  | 'JUSTIFIE'
  | 'REJETE';

export interface Retard {
  id: number;
  dateRetard: string;
  heureArrivee: string;
  nombreMinutes: number;
  motif: string;
  observation: string;
  actif: boolean;
  statutJustification: StatutJustification;

  eleveId: number;
  eleveMatricule: string;
  eleveNom: string;
  elevePrenom: string;

  classeId: number;
  classeLibelle: string;

  anneeScolaireId: number;
  anneeScolaireLibelle: string;

  creationDate: string;
  lastModifiedDate: string;
}