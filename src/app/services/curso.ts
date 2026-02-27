import { Injectable } from '@angular/core';
import { Curso } from '../curso.model';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private cursos: Curso[] = [];

  getCursos(): Curso[] {
    return this.cursos;
  }

  agregarCurso(curso: Curso) {
    this.cursos.push(curso);
  }

  cambiarEstado(index: number) {
    this.cursos[index].estado = !this.cursos[index].estado;
  }

  eliminarCurso(index: number) {
    this.cursos.splice(index, 1);
  }
}