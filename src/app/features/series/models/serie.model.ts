export interface Serie {
  id: number;
  code: string;
  libelle: string;
  actif: boolean;

  niveauId: number;
  niveauLibelle: string;

  cycleId: number;
  cycleLibelle: string;

  creationDate: string;
  lastModifiedDate: string;
}