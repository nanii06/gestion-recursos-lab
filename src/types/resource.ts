export interface Resource {
  id: string;
  nombre: string;
  categoria: string;
  cantidad: number;
  estado: "Disponible" | "En uso" | "En mantención";
  ubicacion: string;
  responsable?: string;
  fechaRegistro: string;
  descripcion?: string;
}