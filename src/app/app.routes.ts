import { Routes } from '@angular/router';
import { ListaPersonas } from './pages/lista-personas/lista-personas';
import { Crearoeditar } from './pages/crearoeditar/crearoeditar';
import { personaResolver } from './core/resolvers/persona.resolver';

export const routes: Routes = [
    {path: '', redirectTo: '/personas', pathMatch: 'full'}, //PASO 1,
    {path: 'listar', component: ListaPersonas},         //PASO 1.

    {
        path: 'personas/crear', // Para nueva persona (SIN id)
        component: Crearoeditar,
        resolve: { persona: personaResolver}
    },
    {
        path: 'personas/editar/:id',
        component:Crearoeditar,
        resolve: {persona: personaResolver}
    }
];
