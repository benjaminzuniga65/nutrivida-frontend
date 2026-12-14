# NutriVida — Frontend React (tercera entrega: integración Full Stack)

Sitio de la Clínica Nutricional NutriVida hecho con React + Vite, conectado al backend Spring Boot (`nutrivida-backend`) mediante **Axios**. El catálogo, el login, el registro, las reservas y el panel de control leen y escriben en **MySQL** a través de la API REST.

## Requisitos
- Node.js 18 o superior
- El backend corriendo en `http://localhost:8080` (ver README de `nutrivida-backend`)

## Cómo ejecutar los 3 componentes (orden recomendado)

| # | Componente | Herramienta | Qué hacer |
|---|---|---|---|
| 1 | Base de datos | XAMPP (phpMyAdmin) o MySQL Server | XAMPP: *Start* en Apache y MySQL, e importar `database/nutrivida_xampp.sql` del backend en <http://localhost/phpmyadmin>. MySQL Server: ejecutar `database/nutrivida.sql` |
| 2 | Backend | IntelliJ IDEA | Abrir `nutrivida-backend`, ejecutar `NutrividaBackendApplication` → <http://localhost:8080/swagger-ui.html> |
| 3 | Frontend | VS Code | Abrir esta carpeta, en la terminal: `npm install` y luego `npm run dev` → <http://localhost:5173> |

```bash
npm install       # instala dependencias (crea la carpeta node_modules)
npm run dev       # servidor de desarrollo en http://localhost:5173
npm test          # pruebas unitarias (Vitest)
npm run coverage  # pruebas + reporte de cobertura (abre coverage/index.html)
npm run build     # compilación de producción
```

**El proyecto se entrega sin `node_modules`** (pesa cientos de MB y está en `.gitignore`). No se pierde nada: `npm install` la vuelve a crear a partir de `package.json`. Si al instalar se genera `package-lock.json`, conviene subirlo también al repositorio.

La URL del backend está en `.env` (`VITE_API_URL=http://localhost:8080/api`). Si se cambia, hay que reiniciar `npm run dev`.

**Si `npm` no se reconoce:** falta instalar Node.js (versión LTS desde nodejs.org); después cierra y vuelve a abrir VS Code.
**Si PowerShell dice que "la ejecución de scripts está deshabilitada":** usa `npm.cmd install` y `npm.cmd run dev`, o ejecuta una vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## Credenciales de prueba (están en MySQL)
| Correo | Contraseña | Rol | Qué puede hacer |
|---|---|---|---|
| admin@duocuc.cl | Admin1234 | ADMIN | Todo lo del USER + Panel de control (planes, reservas, usuarios) |
| paciente@gmail.com | Paciente123 | USER | Reservar planes, ver su perfil y sus reservas |
| camila@gmail.com | Camila1234 | USER | Igual que el anterior |

También puedes registrarte en `/registro`: la cuenta se guarda en MySQL con rol USER.

## Qué cambió en esta entrega
| Antes (entrega 2) | Ahora (entrega 3) |
|---|---|
| Planes en un arreglo en memoria | `GET/POST/PUT/DELETE /api/planes` → MySQL |
| Login contra usuarios en el código | `POST /api/auth/login` → JWT (access + refresh token) |
| Usuarios registrados en localStorage | `POST /api/auth/registro` → MySQL (contraseña con BCrypt) |
| Pago del carrito solo visual | `POST /api/reservas` → reserva guardada con total calculado por el backend |
| Cualquier usuario veía el panel | Panel solo para rol ADMIN (frontend + backend) |
| — | "Mis reservas" en el perfil, gestión de reservas y usuarios en el panel |

## Archivos clave de la integración
```
src/
  api/
    cliente.js        instancia de Axios + interceptores (agrega el token, renueva si expira)
    authApi.js        login, registro, perfil, logout
    planesApi.js      CRUD de planes
    reservasApi.js    crear y listar reservas, cambiar estado
    usuariosApi.js    gestión de usuarios (ADMIN)
  context/
    AuthContext.jsx   sesión global: usuario, esAdmin, iniciarSesion, cerrarSesion
    PlanesContext.jsx catálogo cargado desde la API
  routes/RutaProtegida.jsx   protege rutas por sesión y por rol (rol="ADMIN")
  utils/auth.js     guarda/lee la sesión en localStorage y lee el JWT
  pages/SinPermiso.jsx       pantalla 403 para usuarios sin el rol necesario
```

## Restricciones por rol en la interfaz
| Ruta / acción | Visitante | USER | ADMIN |
|---|---|---|---|
| Inicio, catálogo, detalle | ✔ | ✔ | ✔ |
| Agregar al carrito | ✔ | ✔ | ✔ |
| Confirmar reserva (pagar) | pide iniciar sesión | ✔ | ✔ |
| `/perfil` y "Mis reservas" | → login | ✔ | ✔ |
| `/admin` y enlace "Panel de control" | → login | → `/sin-permiso` (enlace oculto) | ✔ |

## Formularios, responsividad y video
- **Autocompletado:** cada campo indica qué dato debe completar el navegador (`autoComplete="email"`, `given-name`, `tel`, `bday`, `current-password`, `new-password`). El formulario del panel usa `autoComplete="off"`.
- **Sugerencias (`<datalist>`):** el correo propone los dominios aceptados (`benja` → `benja@gmail.com`, `benja@outlook.com`, `benja@duocuc.cl`), el buscador del catálogo sugiere los nombres de los planes y la duración de un plan sugiere 30, 45, 60 o 90 min. Los textos de ayuda bajo los campos explican cada regla.
- **Grilla de Bootstrap (`Row` / `Col`):** catálogo (1 → 2 → 3 columnas), especialidades (1 → 2 → 4), fotos de "Quiénes somos" (1 → 3), detalle del plan (imagen e información lado a lado desde `md`) y peso/estatura en el registro.
- **Video:** va en `public/videos/alimentacion-saludable.mp4`. Si el archivo falta, la página muestra un aviso en vez de un recuadro negro.

## Estructura general
```
src/
  api/  components/ (atoms, molecules, organisms, templates)  context/  data/  hooks/
  pages/ Index, Productos, Producto, Login, Registro, Admin, Carrito, Perfil, SinPermiso, NotFound
  routes/  styles/  tests/  utils/
```
Documentos: `ERS.md`, `plan_de_pruebas.md` y `DOCUMENTO_INTEGRACION.md`.

## Entregables de la evaluación (checklist)
- [ ] Proyecto frontend React comprimido (sin `node_modules`)
- [ ] Proyecto backend Spring Boot comprimido (sin `target`)
- [ ] Scripts de base de datos: `nutrivida-backend/database/nutrivida_xampp.sql` (XAMPP) y `nutrivida.sql` (MySQL Server)
- [ ] Presentación (PPT)
- [ ] Enlace al repositorio GitHub (frontend y backend)
- [ ] Enlace a Trello
- [ ] Instrucciones de ejecución (este README + README del backend)
