# FullStack III - Frontend Angular

Interfaz de usuario desarrollada con Angular para la asignatura FullStack III (Actividad 3.2). Implementa el flujo de autenticación y visualización de perfil consumiendo el microservicio backend.

---

## Tecnologías

| Tecnología | Versión | Descripción |
|---|---|---|
| Angular | 21.x | Framework frontend SPA |
| TypeScript | ~5.x | Lenguaje tipado |
| Angular Router | - | Navegación entre páginas |
| ReactiveFormsModule | - | Formularios con validaciones |
| HttpClient | - | Comunicación con el backend |

---

## Requisitos previos

- **Node.js** >= 18.x — [Descargar aquí](https://nodejs.org/)
- **npm** >= 9.x (viene incluido con Node.js)
- **Angular CLI** >= 21.x

```bash
npm install -g @angular/cli
```

Para verificar instalaciones:

```bash
node --version
npm --version
ng version
```

> El backend debe estar corriendo en `http://localhost:8080` antes de iniciar el frontend.

---

## Instalación

### 1. Ingresar a la carpeta del proyecto

```bash
cd front-angular
```

### 2. Instalar dependencias

```bash
npm install
```

---

## Ejecución

```bash
ng serve
```

La aplicación quedará disponible en:

```
http://localhost:4200
```

---

## Páginas de la aplicación

| Ruta | Componente | Auth requerida |
|---|---|---|
| `/login` | Login | No |
| `/profile` | Mi Perfil | Sí (redirige a `/login` si no hay sesión) |

### Flujo de uso

1. Abrir `http://localhost:4200` — redirige automáticamente a `/login`
2. Ingresar email y contraseña de un usuario registrado en el backend
3. Tras login exitoso, se redirige a la página **Mi Perfil**
4. En Mi Perfil se muestran los datos del usuario obtenidos desde el backend
5. Al hacer clic en **Cerrar sesión** se llama al endpoint `POST /logout` y se vuelve al login

---

## Estructura del proyecto

```
front-angular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/          # Formulario de login con validaciones
│   │   │   └── profile/        # Página Mi Perfil
│   │   ├── guards/
│   │   │   └── auth-guard.ts   # Protege rutas privadas
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts  # Inyecta Bearer token en cada request
│   │   ├── models/
│   │   │   └── user.model.ts   # Interfaces User y LoginResponse
│   │   ├── services/
│   │   │   └── auth.ts         # Lógica de login, logout y getProfile
│   │   └── app.routes.ts       # Definición de rutas
│   └── index.html
├── package.json
└── README.md
```

---

## Credenciales de prueba

Las credenciales deben estar registradas en el backend. Consultar con el equipo encargado del microservicio.
