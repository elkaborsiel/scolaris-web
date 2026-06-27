export interface Classe {
  id: number;
  code: string;
  libelle: string;
  capacite: number;
  actif: boolean;

  serieId: number;
  serieLibelle: string;

  niveauId: number;
  niveauLibelle: string;

  cycleId: number;
  cycleLibelle: string;

  etablissementId: number;
  etablissementNom: string;

  creationDate: string;
  lastModifiedDate: string;
}