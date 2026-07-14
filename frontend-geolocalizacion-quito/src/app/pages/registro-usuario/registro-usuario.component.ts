import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

import { Usuario } from '../../models/usuario';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-registro-usuario',
  standalone: false,
  templateUrl: './registro-usuario.component.html',
  styleUrl: './registro-usuario.component.css'
})
export class RegistroUsuarioComponent {

  usuario: Usuario = this.crearUsuarioVacio();

  guardando = false;
  mensajeExito = '';
  mensajeError = '';

  constructor(
    private usuarioService: UsuarioService
  ) {}

  private crearUsuarioVacio(): Usuario {
    return {
      nombre: '',
      correo: '',
      password: '',
      rol: 'persona',
      activo: true
    };
  }

  registrar(formulario: NgForm): void {
    this.mensajeExito = '';
    this.mensajeError = '';

    if (formulario.invalid) {
      formulario.control.markAllAsTouched();

      this.mensajeError =
        'Complete correctamente los campos obligatorios.';

      return;
    }

    this.guardando = true;

    this.usuarioService
      .crearUsuario(this.usuario)
      .subscribe({
        next: (respuesta) => {
          console.log('Respuesta POST:', respuesta);

          this.mensajeExito = respuesta.mensaje;
          this.guardando = false;

          this.usuario = this.crearUsuarioVacio();

          formulario.resetForm(this.usuario);
        },
        error: (error: HttpErrorResponse) => {
          console.error('Error POST:', error);

          this.mensajeError =
            error.error?.mensaje ||
            'No fue posible registrar el usuario.';

          this.guardando = false;
        }
      });
  }
}