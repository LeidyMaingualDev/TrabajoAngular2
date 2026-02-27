import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CursoService } from '../../services/curso';

@Component({
  selector: 'app-curso-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './curso-form.html',
  styleUrl: './curso-form.css'
})
export class CursoFormComponent {

  nombre = '';
  duracion = 0;
  nivel = 'Básico';

  constructor(private cursoService: CursoService) {}

  registrarCurso() {
    if (!this.nombre || this.duracion <= 0) return;

    this.cursoService.agregarCurso({
      nombre: this.nombre,
      duracion: this.duracion,
      nivel: this.nivel as any,
      estado: true
    });

    this.nombre = '';
    this.duracion = 0;
    this.nivel = 'Básico';
  }
}