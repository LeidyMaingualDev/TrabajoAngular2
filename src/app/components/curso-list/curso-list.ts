import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursoService } from '../../services/curso';

@Component({
  selector: 'app-curso-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './curso-list.html',
  styleUrl: './curso-list.css'
})
export class CursoListComponent {

  constructor(public cursoService: CursoService) {}

  cambiarEstado(index: number) {
    this.cursoService.cambiarEstado(index);
  }

  eliminarCurso(index: number) {
    this.cursoService.eliminarCurso(index);
  }
}