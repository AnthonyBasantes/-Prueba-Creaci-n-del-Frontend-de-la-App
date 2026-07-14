import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { MenuComponent } from './components/menu/menu.component';
import { InicioComponent } from './pages/inicio/inicio.component';
import { RegistroUsuarioComponent } from './pages/registro-usuario/registro-usuario.component';
import { ReporteUsuariosComponent } from './pages/reporte-usuarios/reporte-usuarios.component';
import { MapaSitioComponent } from './pages/mapa-sitio/mapa-sitio.component';

@NgModule({
  declarations: [
    AppComponent,
    MenuComponent,
    InicioComponent,
    RegistroUsuarioComponent,
    ReporteUsuariosComponent,
    MapaSitioComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [
    provideHttpClient()
  ],
  bootstrap: [
    AppComponent
  ]
})
export class AppModule {}