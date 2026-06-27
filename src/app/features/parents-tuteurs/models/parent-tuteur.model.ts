export interface ParentTuteur {
  id: number;
  nom: string;
  prenom: string;
  telephone: string;
  telephoneSecondaire: string;
  email: string;
  profession: string;
  adresse: string;
  actif: boolean;

  etablissementId: number;
  etablissementNom: string;

  creationDate: string;
  lastModifiedDate: string;
}

export type TypeLienParente =
  | 'PERE'
  | 'MERE'
  | 'TUTEUR'
  | 'ONCLE'
  | 'TANTE'
  | 'FRERE'
  | 'SOEUR'
  | 'AUTRE';

export interface EleveParent {
  id: number;

  eleveId: number;
  eleveMatricule: string;
  eleveNom: string;
  elevePrenom: string;

  parentTuteurId: number;
  parentNom: string;
  parentPrenom: string;
  parentTelephone: string;
  parentEmail: string;

  lienParente: TypeLienParente;
  contactPrincipal: boolean;
  autoriseRetrait: boolean;
  contactUrgence: boolean;

  creationDate: string;
}