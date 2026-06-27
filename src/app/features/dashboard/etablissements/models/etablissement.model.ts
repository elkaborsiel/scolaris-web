export interface Etablissement {

  id: number;

  code: string;

  nom: string;

  sigle: string;

  email: string;

  telephone: string;

  adresse: string;

  ville: string;

  province: string;

  siteWeb: string;

  type: string;

  actif: boolean;

  creationDate: string;

  lastModifiedDate: string;
}