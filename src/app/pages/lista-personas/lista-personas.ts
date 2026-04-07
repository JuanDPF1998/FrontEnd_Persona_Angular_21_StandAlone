import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PersonaServices } from '../../core/services/persona-services';
import { RouterLink } from "@angular/router"; //Paso 2: Este se agrega para el boton de agegar un nuevo registr
import { Persona } from '../../models/Persona';
// y es oara el boton de nuevo registro, redireccionamiento

@Component({
  selector: 'app-lista-personas',
  standalone: true,
  imports: [CommonModule, RouterLink], //Pso 2: Agregamos igual RouterLink
  templateUrl: './lista-personas.html',
  styleUrl: './lista-personas.css',
})
export class ListaPersonas implements OnInit { //Implementamos OnInit para probar
  //private personaService = inject(PersonaServices);

  //usamos variables normales en lugar de respource
  personas: Persona[] = [];
  cargando = true;
  error = '';

  constructor(private personaService: PersonaServices, private cdr: ChangeDetectorRef){} //Usamos el constructor en lugar de Inject

  ngOnInit() {
    console.log('Iniciando carga de datos...');
    //Probamos con HttpClient directamente
    this.personaService.listarConHttp().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        this.personas = data;
        this.cargando = false;
        console.log('Cargando despues de asignar:', this.cargando);
        //Forzar deteccion de cambios
        this.cdr.detectChanges();
      },
      error: (err) =>{
        console.error('Error completo:', err);
        this.error = err.message;
        this.cargando = false;
        this.cdr.detectChanges();//aqui tambien
      },
    });
  }
  eliminar(id: number, nombre: string): void{
    if(confirm(`¿Estas seguro de eliminar a ${nombre}?`)){
      //Actualmente la lista INMEDIATAMENTE (optimista)
      this.personas = this.personas.filter(p => p.id !== id);
      //Luego hacer la petición al backend
      this.personaService.eliminar(id).subscribe({
        next : () => {
          console.log("Eliminando del backend");
        },
        error: (err) => {
          console.error('Error al eliminar: ', err);
          //Si hay error, volver a agregar la persona a la lista
          alert('Error al eliminar, recarga la pagina');
        }
      })
    }
  }
}
  //readonly listarResource = this.personaService.listarResource;

