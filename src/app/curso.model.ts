export interface Curso {
  nombre: string;
  duracion: number;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado';
  estado: boolean; // activo o inactivo
}