import { Injectable } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Persona } from '../../models/Persona';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PersonaServices {
  private apiUrl = 'http://localhost:7575/personas';

  /*Paso 1: Metodo listar
  public listarResource = httpResource<Persona[]>(() =>({
    url: `${this.apiUrl}/listar`,
    method: 'GET',
  }));
*/
  //Paso 2: Inyectamos HttpClient para el POST
  constructor(private http: HttpClient){} // <-- añadir el constructor

    //Paso 1: Metodo listar
  listarConHttp(): Observable<Persona[]>{
    return this.http.get<Persona[]>(`${this.apiUrl}/listar`);
  }
  
  // Paso 2: Obtener una persona por ID (para editar)
  obtenerPorId(id: number): Observable<Persona>{
    return this.http.get<Persona>(`${this.apiUrl}/listar/${id}`);
  }
  //Paso 2.1: Metodo para rear una persona (POST)
  crearPersona(persona: Persona): Observable<Persona>{
    return this.http.post<Persona>(`${this.apiUrl}/registrar`, persona);
  }
  // Paso 2.2 : Actualizar persona existente (PUT)
  actualizar(id: number, persona: Persona): Observable<Persona>{
    return this.http.put<Persona>(`${this.apiUrl}/modificar/${id}`, persona);
  }
  // Paso 3.0  : Eliminar persona existente (DELETE)
  eliminar(id: number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/eliminar/${id}`);
  }
}
