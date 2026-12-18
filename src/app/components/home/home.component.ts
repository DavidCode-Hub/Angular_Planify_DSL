import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Task } from '../../model/Task';
import { PipeTresPuntos } from '../../pipes/truncate.pipe';
import { TasklistComponent } from '../task/tasklist/tasklist.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent {

  contador=signal(0)
  sumarContador(){
    this.contador.update((value)=>{return value+1})
  }
  
  restarContador(){
    this.contador.update((value)=>{return value-1})
  }

  resetearContador(){
    this.contador.set(0)
  }


  obtenerSuma() {
    let a = 2, b = 3;
    return a + b;
  }
  tasks: Task[] = [

    {
      id: 'task-001',
      title: 'Preparar presentación de Angular',
      description: 'Crear diapositivas sobre componentes, servicios y rutas.',
      priority: 'high',
      status: 'in-progress',
      createdAt: '2026-04-07T09:00:00',
      dueAt: '2026-04-10T18:00:00'
    },
    {
      id: 'task-002',
      title: 'Corregir prácticas de alumnos',
      description: 'Revisar los ejercicios de Angular entregados por el grupo.',
      priority: 'high',
      status: 'pending',
      createdAt: '2026-04-07T10:30:00',
      dueAt: '2026-04-09T23:59:00'
    },
    {
      id: 'task-003',
      title: 'Comprar material escolar',
      description: 'Adquirir cuadernos, rotuladores y carpetas.',
      priority: 'medium',
      status: 'completed',
      createdAt: '2026-04-06T17:00:00',
      dueAt: '2026-04-08T14:00:00'
    },
    {
      id: 'task-004',
      title: 'Preparar examen trimestral',
      description: 'Diseñar preguntas sobre componentes, servicios y formularios reactivos.',
      priority: 'high',
      status: 'pending',
      createdAt: '2026-04-07T11:15:00',
      dueAt: '2026-04-15T09:00:00'
    },
    {
      id: 'task-005',
      title: 'Actualizar contenido de Planify',
      description: 'Añadir módulo de categorías y pruebas de visualización.',
      priority: 'low',
      status: 'completed',
      createdAt: '2026-04-05T08:45:00',
      dueAt: '2026-04-12T20:00:00'
    }
  ];


}
