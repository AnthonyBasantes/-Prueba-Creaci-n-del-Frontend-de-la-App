import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize, timeout } from 'rxjs';

import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-reporte-usuarios',
  standalone: false,
  templateUrl: './reporte-usuarios.component.html',
  styleUrl: './reporte-usuarios.component.css'
})
export class ReporteUsuariosComponent implements OnInit {

  usuarios: Usuario[] = [];
  cargando = false;
  mensajeError = '';

  constructor(
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    this.obtenerUsuarios();
  }

  obtenerUsuarios(): void {
    this.cargando = true;
    this.mensajeError = '';

    this.usuarioService
      .obtenerUsuarios()
      .pipe(
        timeout(10000),
        finalize(() => {
          this.cargando = false;
        })
      )
      .subscribe({
        next: (respuesta) => {
          console.log('Respuesta GET:', respuesta);

          this.usuarios = respuesta?.datos ?? [];
        },

        error: (error: HttpErrorResponse) => {
          console.error('Error al consultar usuarios:', error);

          if (error.status === 0) {
            this.mensajeError =
              'No se pudo conectar con el backend. Verifique que Express esté activo en el puerto 3000.';
          } else {
            this.mensajeError =
              error.error?.mensaje ||
              'No fue posible consultar los usuarios.';
          }
        }
      });
  }
}