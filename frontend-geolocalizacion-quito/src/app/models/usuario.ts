export interface Usuario {
  _id?: string;
  nombre: string;
  correo: string;
  password?: string;
  rol: 'admin' | 'persona';
  activo?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface RespuestaUsuarios {
  total: number;
  datos: Usuario[];
}

export interface RespuestaUsuario {
  mensaje: string;
  datos: Usuario;
}