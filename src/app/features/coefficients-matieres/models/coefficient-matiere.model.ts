export interface CoefficientMatiere {
  id: number;
  coefficient: number;
  actif: boolean;

  matiereId: number;
  matiereCode: string;
  matiereLibelle: string;

  niveauId: number;
  niveauLibelle: string;

  serieId: number | null;
  serieLibelle: string | null;

  anneeScolaireId: number;
  anneeScolaireLibelle: string;

  creationDate: string;
  lastModifiedDate: string;
}