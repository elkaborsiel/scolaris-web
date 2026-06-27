export type TypeEvaluation =
  | 'DEVOIR'
  | 'COMPOSITION'
  | 'INTERROGATION'
  | 'TP'
  | 'ORAL'
  | 'PROJET'
  | 'EXAMEN';

export type PeriodeEvaluation =
  | 'TRIMESTRE_1'
  | 'TRIMESTRE_2'
  | 'TRIMESTRE_3'
  | 'SEMESTRE_1'
  | 'SEMESTRE_2'
  | 'ANNUEL';

export interface Evaluation {
  id: number;
  libelle: string;
  type: TypeEvaluation;
  periode: PeriodeEvaluation;
  coefficient: number;
  bareme: number;
  dateEvaluation: string;
  actif: boolean;

  matiereId: number;
  matiereLibelle: string;

  classeId: number;
  classeLibelle: string;

  anneeScolaireId: number;
  anneeScolaireLibelle: string;

  creationDate: string;
  lastModifiedDate: string;
}