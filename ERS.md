# Especificación de Requisitos de Software (ERS) — NutriVida v3.0 (Full Stack)

> Actualización del ERS v2.0 (React sin backend). Esta versión integra el frontend React con una API REST en Spring Boot y una base de datos MySQL. Describe **solo lo que está implementado**.

## 1. Introducción
**Propósito:** especificar los requisitos del sistema web de NutriVida, clínica nutricional de Temuco (Región de La Araucanía).
**Alcance:** sitio con catálogo de planes nutricionales, carrito y reservas, registro e inicio de sesión con JWT, perfil del paciente y panel de administración. Los datos se guardan en MySQL a través de la API.
**Definiciones:** *Plan* = servicio nutricional que se vende por sesión (el "producto"). *Reserva* = compra confirmada del carrito. *Access token* = JWT de corta duración. *Refresh token* = token para renovar la sesión.

## 2. Descripción general
- **Usuarios y roles:**
  - *Visitante* (sin sesión): ve el catálogo y arma el carrito.
  - *USER* (paciente): además reserva, ve su perfil y sus reservas.
  - *ADMIN* (administrador): además gestiona planes, todas las reservas y los usuarios.
- **Tecnologías:** React 19, Vite, react-router-dom, React Bootstrap, Axios, Vitest · Spring Boot 3.5, Spring Data JPA, Spring Security, JJWT, springdoc-openapi (Swagger) · MySQL 8.
- **Arquitectura:** cliente React (Atomic Design + contextos) ↔ API REST (controller → service → repository) ↔ MySQL. Ver `DOCUMENTO_INTEGRACION.md`.
- **Restricciones:** ejecución local (MySQL :3306, backend :8080, frontend :5173); pago simulado; no se suben archivos.

## 3. Requisitos funcionales

### 3.1 Navegación y páginas
| ID | Requisito |
|---|---|
| RF-01 | La app tiene 10 rutas: `/`, `/productos`, `/producto/:id`, `/login`, `/registro`, `/carrito`, `/admin`, `/perfil`, `/sin-permiso` y `*` (404). |
| RF-02 | Todas las páginas comparten encabezado con menú y pie de página. La pestaña actual se resalta. |
| RF-03 | "Nosotros", "Especialidades" y "Video" solo aparecen en Inicio. |
| RF-04 | Con sesión, el menú muestra "Mi perfil" (con el rol) y "Cerrar sesión"; "Panel de control" solo para ADMIN. |
| RF-05 | Una URL inexistente, o `/producto/:id` con un id que no existe en la BD, muestra la página 404. |

### 3.2 Catálogo y detalle
| ID | Requisito |
|---|---|
| RF-06 | El catálogo se obtiene de `GET /api/planes` y muestra imagen, especialidad, nombre, descripción, precio y "Ver detalle". Si el backend no responde, se informa. |
| RF-07 | Filtrado dinámico por texto (sin tildes ni mayúsculas), especialidad y "Solo favoritos". |
| RF-08 | Favoritos: marcar/desmarcar planes (catálogo y detalle). |
| RF-09 | El detalle se obtiene de `GET /api/planes/{id}` con especialidad, modalidad, duración, descripción, precio e información adicional desplegable. |
| RF-10 | El detalle permite elegir sesiones (mínimo 1) y muestra el total estimado. |
| RF-11 | "Reservar plan" agrega las sesiones al carrito. |

### 3.3 Carrito y reservas
| ID | Requisito |
|---|---|
| RF-12 | Carrito: agregar (suma sesiones si ya existe), cambiar sesiones (mínimo 1) y quitar planes. |
| RF-13 | El menú muestra el total de sesiones del carrito. |
| RF-14 | Para pagar se exige sesión y un medio de pago. Se envía `POST /api/reservas` con `planId` y `sesiones`; el backend calcula el total con los precios de la BD y guarda la reserva (estado CONFIRMADA). |
| RF-15 | "Mis reservas" (en Mi perfil) lista solo las reservas del usuario (`GET /api/reservas/mias`). |

### 3.4 Autenticación y sesión
| ID | Requisito |
|---|---|
| RF-16 | Login: valida en el navegador y luego en `POST /api/auth/login`; si las credenciales no coinciden muestra "Correo o contraseña incorrectos". |
| RF-17 | El login entrega un access token JWT (15 min) y un refresh token (7 días). |
| RF-18 | La sesión se guarda en `localStorage` (sin contraseña) y se mantiene al recargar; al iniciar la app se revalida con `GET /api/auth/me`. |
| RF-19 | Si el access token expira, el frontend lo renueva automáticamente (`POST /api/auth/refresh`); si no se puede, cierra la sesión. |
| RF-20 | Cerrar sesión borra la sesión local e invalida el refresh token en la BD (`POST /api/auth/logout`). |
| RF-21 | Rutas privadas: `/perfil` exige sesión; `/admin` exige rol ADMIN (un USER va a `/sin-permiso`). Tras iniciar sesión se vuelve a la página solicitada. |
| RF-22 | Registro: crea la cuenta en MySQL con rol USER (`POST /api/auth/registro`); rechaza correos repetidos y menores de 18 años. |
| RF-23 | Mi perfil muestra los datos del usuario, su rol, edad e IMC con clasificación OMS. |

### 3.5 Panel de control (solo ADMIN)
| ID | Requisito |
|---|---|
| RF-24 | CRUD de planes contra la API: crear (`POST`), listar, editar (`PUT`) y eliminar (`DELETE`). Los cambios quedan en MySQL. |
| RF-25 | Los planes nuevos usan la imagen genérica (la asigna el backend). No se permiten nombres repetidos. |
| RF-26 | Listar todas las reservas, cambiar su estado (CONFIRMADA / ATENDIDA / ANULADA) y eliminarlas. |
| RF-27 | Listar usuarios, cambiar su rol (USER ↔ ADMIN) y eliminarlos; el ADMIN no puede quitarse su rol ni eliminarse. |

### 3.6 Tema
| ID | Requisito |
|---|---|
| RF-28 | Tema claro/oscuro con botón en el encabezado; la elección se recuerda en `localStorage`. |

### 3.7 API REST
| ID | Requisito |
|---|---|
| RF-29 | La API expone endpoints REST con GET, POST, PUT y DELETE documentados en Swagger (`/swagger-ui.html`), ejecutables con el botón Authorize. |
| RF-30 | La API responde errores en JSON con `estado`, `mensaje` y, si aplica, `errores` por campo. |

## 4. Validaciones (frontend y backend)
| Formulario | Campo | Regla |
|---|---|---|
| Login y registro | Correo | Dominio `gmail`, `outlook` o `duocuc` con `.com` o `.cl` |
| Login y registro | Contraseña | Mínimo 8 caracteres, una mayúscula, una minúscula y un número |
| Registro | Nombre, apellido | Solo letras y espacios |
| Registro | Teléfono | 8 a 12 dígitos, `+` opcional |
| Registro | Fecha de nacimiento | Fecha válida; edad mínima 18 años |
| Registro | Especialidad, modalidad, objetivo | Obligatorios |
| Registro | Peso / estatura | 30–300 kg / 100–250 cm |
| Registro | Alergias | Opcional, máximo 150 caracteres |
| Plan | Nombre / descripción | 3–60 / 10–200 caracteres |
| Plan | Precio por sesión | Entero entre $1.000 y $500.000 |
| Plan | Duración | Entero entre 15 y 120 minutos |
| Plan | Especialidad y modalidad | Obligatorias |
| Plan | Información adicional | Opcional, máximo 300 caracteres |
| Reserva | Medio de pago | `debito`, `credito` o `transferencia` |
| Reserva | Sesiones por plan | 1 a 20 |

Las reglas se repiten en el backend (Bean Validation); el frontend muestra el mensaje bajo cada campo y el backend responde 400 si se intenta saltar.

## 5. Requisitos no funcionales
| ID | Requisito |
|---|---|
| RNF-01 | **Fidelidad visual:** se conservan paleta, tipografía y estructura del diseño original. |
| RNF-02 | **Responsividad:** menú colapsable, grilla adaptable, tablas con desplazamiento horizontal. |
| RNF-03 | **Modularidad:** Atomic Design en React; capas controller/service/repository en Spring Boot. |
| RNF-04 | **Accesibilidad básica:** textos alternativos, etiquetas asociadas, `role="alert"` en errores. |
| RNF-05 | **Seguridad:** contraseñas con BCrypt; JWT firmado HS512 de 15 min; refresh token revocable con rotación; reglas por rol en el backend (401/403); CORS limitado al frontend; precios calculados en el servidor. |
| RNF-06 | **Persistencia:** toda operación del panel, registro y reservas queda en MySQL. |
| RNF-07 | **Calidad:** pruebas unitarias con Vitest y pruebas de integración con JUnit + MockMvc (ver `plan_de_pruebas.md`). |
| RNF-08 | **Documentación:** Swagger/OpenAPI, README de cada proyecto y documento de integración. |

## 6. Limitaciones conocidas
- El pago es simulado (no hay pasarela real ni envío de correos).
- El carrito y los favoritos viven en memoria del navegador (se pierden al recargar).
- Los tokens se guardan en `localStorage`; una cookie `HttpOnly` para el refresh token sería más estricta frente a XSS.
- Ejecución solo en local (sin despliegue en la nube).
