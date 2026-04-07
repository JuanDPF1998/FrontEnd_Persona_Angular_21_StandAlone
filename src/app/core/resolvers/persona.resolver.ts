import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PersonaServices } from '../services/persona-services';
import { Persona } from '../../models/Persona';

//Esta funcion se ejecuta ANTES de mostrar el componente 
export const personaResolver: ResolveFn<Persona> = (route) => {
    const personaService = inject(PersonaServices);
    const id = route.paramMap.get('id'); // ¿La url tiene el id?

    if(id){
        // ES EDICIÓN: Traemos la persona del backend 
        return personaService.obtenerPorId(+id);
    }else{
        // ES CREACIÓN: devolvemos una persona vacía 
        return {
            id: undefined,
            nombre: '',
            apellidos: '',
            direccion: '',
            correo: '',
            telefono: '',
        };
    }
};