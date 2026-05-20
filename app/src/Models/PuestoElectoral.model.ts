export interface Mesa {
  numero: number;
  documentos: string[];
}

export interface Puesto {
  numero: string;
  nombre: string;
  direccion: string;
  mesas: Mesa[];
}

export interface Zona {
  numero: string;
  puestos: Puesto[];
}
