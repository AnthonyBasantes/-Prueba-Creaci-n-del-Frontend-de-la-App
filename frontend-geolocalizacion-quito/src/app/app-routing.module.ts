import { NgModule } from '@angular/core';
import {
  RouterModule,
  Routes
} from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio.component';
import { RegistroUsuarioComponent } from './pages/registro-usuario/registro-usuario.component';
import { ReporteUsuariosComponent } from './pages/reporte-usuarios/reporte-usuarios.component';
import { MapaSitioComponent } from './pages/mapa-sitio/mapa-sitio.component';

const routes: Routes = [
  {
    path: '',
    component: InicioComponent
  },
  {
    path: 'registro',
    component: RegistroUsuarioComponent
  },
  {
    path: 'reporte',
    component: ReporteUsuariosComponent
  },
  {
    path: 'mapa-sitio',
    component: MapaSitioComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [
    RouterModule
  ]
})
export class AppRoutingModule {}