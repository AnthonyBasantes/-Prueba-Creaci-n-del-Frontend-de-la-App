# Backend de geolocalización de Quito

## Requisitos
- Node.js 20+
- MongoDB Community Server o MongoDB Atlas
- Postman, Insomnia o Thunder Client

## Instalación
```bash
npm install
copy .env.example .env
npm run dev
```

Servidor: `http://localhost:3000`

## Endpoints
| Recurso | Método | URI |
|---|---|---|
| Usuarios | POST | `/api/usuarios` |
| Usuarios | GET | `/api/usuarios` |
| Ubicaciones | POST | `/api/ubicaciones` |
| Ubicaciones | GET | `/api/ubicaciones` |
| Alertas | POST | `/api/alertas` |
| Alertas | GET | `/api/alertas` |

Primero crea un usuario y copia su `_id`. Luego úsalo como `usuarioId` al registrar ubicaciones y alertas.
