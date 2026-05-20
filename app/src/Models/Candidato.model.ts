export interface Candidato {
  posicion: number;
  nombre: string;
  vicepresidente: string;
  partido: string;
}

export interface Eleccion {
  id: string;
  nombre: string;
  fecha: string;
  candidatos: Candidato[];
}
