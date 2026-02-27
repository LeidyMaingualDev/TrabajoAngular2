import { Component } from '@angular/core';
import { CursoFormComponent } from './components/curso-form/curso-form';
import { CursoListComponent } from './components/curso-list/curso-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CursoFormComponent, CursoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}