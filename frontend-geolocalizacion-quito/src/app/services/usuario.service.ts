import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  RespuestaUsuario,
  RespuestaUsuarios,
  Usuario
} from '../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private readonly apiUrl =
    'http://localhost:3000/api/usuarios';

  constructor(private httpClient: HttpClient) {
    console.log('Servicio HTTP de usuarios funcionando');
  }

  obtenerUsuarios(): Observable<RespuestaUsuarios> {
    return this.httpClient.get<RespuestaUsuarios>(
      this.apiUrl
    );
  }

  crearUsuario(
    usuario: Usuario
  ): Observable<RespuestaUsuario> {
    return this.httpClient.post<RespuestaUsuario>(
      this.apiUrl,
      usuario
    );
  }
}