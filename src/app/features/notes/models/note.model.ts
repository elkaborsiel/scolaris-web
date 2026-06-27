export interface Note {
  id: number;
  valeur: number;
  appreciation: string;
  absent: boolean;
  actif: boolean;

  eleveId: number;
  eleveMatricule: string;
  eleveNom: string;
  elevePrenom: string;

  evaluationId: number;
  evaluationLibelle: string;
  typeEvaluation: string;
  periodeEvaluation: string;
  bareme: number;
  coefficientEvaluation: number;

  matiereId: number;
  matiereLibelle: string;

  classeId: number;
  classeLibelle: string;

  anneeScolaireId: number;
  anneeScolaireLibelle: string;

  creationDate: string;
  lastModifiedDate: string;
}