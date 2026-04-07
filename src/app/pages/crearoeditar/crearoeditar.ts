import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink, Router} from '@angular/router';
import { PersonaServices } from '../../core/services/persona-services';
import { Persona } from '../../models/Persona';

@Component({
  selector: 'app-crearoeditar',
  standalone: true,
  // Importante: ReactiveFormsModule es para formulartios reactivos 
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './crearoeditar.html',
  styleUrl: './crearoeditar.css',
})
export class Crearoeditar implements OnInit{
  // Propiedades del componente 
  personaForm!: FormGroup; //EL FORMULARIO
  esEdicion = false;       //¿ES EDICION O CREACION?
  idPersona?: number;      //GUARDAMOS EL ID SI ES EDICION
  cargando = false;        //PARA EL BOTON GUARDAR
  error = ''               //Mensaje de error

  constructor(
    private fb: FormBuilder,        //PARA CONSTRUIR EL FORMULARIO
    private route: ActivatedRoute,  // PARA LEER LOS DATOS DEL RESOLVER
    private router: Router,         // PARA NAVEGAR
    private personaService: PersonaServices
  )
  {}
  ngOnInit(): void {
    // 1. Crear la estructura del formulario 
    this.crearFormulario();

    // 2. Obtener los datos que nos trajo el resolver
    const persona = this.route.snapshot.data['persona'] as Persona;

    // 3. Si la persona tiene ID, estamos en MODO EDICION 

    if(persona && persona.id){
      this.esEdicion = true;
      this.idPersona = persona.id;
      this.personaForm.patchValue(persona);
    }
    // si no tiene ID, modo creacion (formulario vacio)
  }
    //Crear el formulario con validaciones 
    private crearFormulario(): void{
      this.personaForm = this.fb.group({
        nombre: ['', [Validators.required, Validators.maxLength(50)]],
      apellidos: ['', [Validators.required, Validators.maxLength(50)]],
      direccion: ['', [Validators.required, Validators.maxLength(100)]],
      correo: ['', [Validators.required, Validators.email, Validators.maxLength(50)]],
      telefono: ['', [Validators.pattern('^[0-9]{10,12}$')]]
    });
  }
  // GETTER para acceder facilmente a los campos en el HTML
  get f(){
    return this.personaForm.controls;
  }
  //Metodo para guardar (crear o actualizar
  guardar(): void{
    //si el formulario es invalido, mostramos errores
    if(this.personaForm.invalid){
      this.personaForm.markAllAsTouched();
      return;
    }
    this.cargando = true;
    this.error = '';
  
  //Datos del formulario
  const personaData = this.personaForm.value;
  
  //Decidir que peticion hacer
  let peticion;
  if(this.esEdicion){
    //Modo creacion: actualizar
    peticion = this.personaService.actualizar(this.idPersona!, personaData);

  }else{
    //Modo creacion: crear nueva
    peticion = this.personaService.crearPersona(personaData);
  }
  //Ejecutar la peticion
  peticion.subscribe({
    next: () => {
      this.cargando = false;
      this.router.navigate(['/listar']); // Volver a la lista 
    },
    error: (err) => {
      console.error('Error:', err);
      this.error = 'Error al guardar, Intente de nuevo.';
      this.cargando = false;
    }
  });
}
  //Cncelar y volver a a la lista 
  cancelar(): void{
    this.router.navigate(['/listar']);
  }
}
