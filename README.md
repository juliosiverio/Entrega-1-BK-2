# Entrega 1 - E-commerce con CRUD de Usuarios y Autenticación JWT

## Requisitos

- Node.js
- MongoDB (local o Atlas)

## Instalación

```bash
npm install
```

## Configuración

Copia `.env.example` a `.env` y ajusta las variables:

```
PORT=8080
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=tuClaveSecreta
JWT_EXPIRES_IN=1h
```

## Ejecutar

```bash
npm run dev
```

## Poblar base de datos

```bash
npm run populate
```

## Endpoints API

### Usuarios (CRUD)
- `POST /api/users` - Crear usuario
- `GET /api/users` - Listar usuarios
- `GET /api/users/:uid` - Obtener usuario
- `PUT /api/users/:uid` - Actualizar usuario
- `DELETE /api/users/:uid` - Eliminar usuario

### Sesiones
- `POST /api/sessions/register` - Registro
- `POST /api/sessions/login` - Login (devuelve JWT)
- `GET /api/sessions/current` - Usuario actual (Header: `Authorization: Bearer <token>`)

### Ejemplo de uso

1. Registrar: `POST /api/sessions/register` con body `{ first_name, last_name, email, age, password }`
2. Login: `POST /api/sessions/login` con `{ email, password }` → obtener `token`
3. Current: `GET /api/sessions/current` con header `Authorization: Bearer <token>`
