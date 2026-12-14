# Documento de integración — NutriVida Full Stack

**Asignatura:** DSY1104 Desarrollo FullStack II · **Evaluación Parcial 3**
**Proyecto:** Clínica Nutricional NutriVida (Temuco)
**Componentes:** MySQL 8 · Spring Boot 3.5 (IntelliJ) · React 19 + Vite (VS Code)

---

## 1. Arquitectura general

```mermaid
flowchart LR
    U[Navegador<br/>React :5173] -- "HTTP + JSON (Axios)<br/>Authorization: Bearer JWT" --> C
    subgraph Backend Spring Boot :8080
        F[JwtAuthFilter] --> S[SecurityConfig<br/>reglas por rol]
        S --> C[Controllers REST]
        C --> SV[Services<br/>lógica de negocio]
        SV --> R[Repositories JPA]
    end
    R -- "SQL (Hibernate)" --> DB[(MySQL<br/>nutrivida_db)]
    SW[Swagger UI] --> C
```

| Capa | Responsabilidad | Ejemplo |
|---|---|---|
| React (pages / components) | Mostrar datos y capturar acciones del usuario | `Admin.jsx`, `Carrito.jsx` |
| `src/api/*.js` (Axios) | Hacer las peticiones HTTP | `planesApi.crearPlan(plan)` → `POST /api/planes` |
| Controller | Recibir el JSON, validarlo (`@Valid`) y devolver el código HTTP | `PlanController` |
| Service | Reglas de negocio y transacciones | `ReservaService.crear` calcula el total |
| Repository | Consultas a la BD sin escribir SQL | `PlanRepository.existsByNombreIgnoreCase` |
| MySQL | Persistencia | tablas `planes`, `reservas`... |

---

## 2. Backend conectado a la base de datos (IE3.1.1)

**Conexión:** `application.properties` define `spring.datasource.url=jdbc:mysql://localhost:3306/nutrivida_db`, usuario y clave. Hibernate (`ddl-auto=update`) usa las tablas creadas por `database/nutrivida.sql`; si faltan las crea, nunca borra datos.

**Modelo de datos:**

```mermaid
erDiagram
    USUARIOS ||--o{ RESERVAS : hace
    RESERVAS ||--|{ DETALLES_RESERVA : contiene
    PLANES ||--o{ DETALLES_RESERVA : "se reserva en"
    USUARIOS ||--o{ REFRESH_TOKENS : "tiene sesiones"
    USUARIOS {
        bigint id PK
        varchar correo UK
        varchar contrasena "hash BCrypt"
        varchar rol "USER o ADMIN"
    }
    PLANES {
        bigint id PK
        varchar nombre
        int precio
        varchar categoria
        int duracion
    }
    RESERVAS {
        bigint id PK
        bigint usuario_id FK
        datetime fecha
        int total
        varchar estado
    }
    DETALLES_RESERVA {
        bigint id PK
        bigint reserva_id FK
        bigint plan_id FK "NULL si el plan se elimino"
        varchar nombre_plan
        int precio_sesion
        int sesiones
    }
    REFRESH_TOKENS {
        bigint id PK
        varchar token UK
        bigint usuario_id FK
        datetime expiracion
    }
```

**Lógica de negocio (requisitos del cliente):**

| Regla | Dónde |
|---|---|
| El total de una reserva se calcula con los precios de la BD (el navegador no envía precios) | `ReservaService.crear` |
| Sesiones repetidas del mismo plan se suman; máximo 20 por plan | `ReservaService.crear` |
| No hay dos planes con el mismo nombre (409) | `PlanService.crear / actualizar` |
| Al eliminar un plan, el historial de reservas se conserva (nombre y precio copiados) | `PlanService.eliminar` + `DetalleReserva` |
| Registro: mayor de 18 años, correo único, siempre rol USER | `AuthService.registrar` |
| Validaciones idénticas al frontend (correo @gmail/@outlook/@duocuc, contraseña segura, peso 30–300...) | `RegistroRequest`, `Plan` (Bean Validation) |
| Un ADMIN no puede quitarse su rol ni borrarse a sí mismo | `UsuarioService` |

---

## 3. API REST y Swagger (IE3.2.1)

Swagger UI: **<http://localhost:8080/swagger-ui.html>** — los endpoints están agrupados en *1. Autenticación*, *2. Planes*, *3. Reservas*, *4. Usuarios*, con descripción, ejemplos y códigos de respuesta (`@Operation`, `@ApiResponse`, `@Schema`). El botón **Authorize** (esquema `bearerAuth` en `OpenApiConfig`) permite pegar el JWT y ejecutar los endpoints protegidos.

| Operación CRUD | Método HTTP | Endpoint | Código de éxito |
|---|---|---|---|
| Crear | POST | `/api/planes` | 201 Created |
| Leer todos | GET | `/api/planes` | 200 OK |
| Leer uno | GET | `/api/planes/{id}` | 200 OK (404 si no existe) |
| Actualizar | PUT | `/api/planes/{id}` | 200 OK |
| Eliminar | DELETE | `/api/planes/{id}` | 204 No Content |

Además: reservas (`POST`, `GET /mias`, `GET`, `PUT /{id}/estado`, `DELETE`) y usuarios (`GET`, `PUT /{id}/rol`, `DELETE`). La tabla completa está en el README del backend.

Todos los errores salen en el mismo formato (`ManejadorGlobalErrores`):
```json
{ "estado": 400, "mensaje": "Datos inválidos", "errores": { "precio": "El precio por sesión debe ser de al menos $1000" }, "fecha": "2026-11-27T10:15:00" }
```

---

## 4. Integración frontend ↔ backend (IE3.2.2)

### 4.1 Flujo de datos: crear un plan desde el panel

```mermaid
sequenceDiagram
    actor A as Admin
    participant R as React (FormularioPlan)
    participant X as Axios (cliente.js)
    participant B as Spring Boot
    participant M as MySQL
    A->>R: Completa el formulario y presiona AGREGAR PLAN
    R->>R: validarPlan() en el navegador
    R->>X: planesApi.crearPlan(aPayloadPlan(datos))
    X->>X: interceptor agrega Authorization: Bearer JWT
    X->>B: POST /api/planes {nombre, precio, ...}
    B->>B: JwtAuthFilter valida el token · SecurityConfig exige ADMIN · @Valid
    B->>M: INSERT INTO planes ...
    M-->>B: id generado
    B-->>X: 201 Created + plan con id
    X-->>R: plan guardado
    R->>R: setPlanes([...planes, nuevo]) → la tabla y el catálogo se actualizan
```

### 4.2 Decisiones para que la comunicación sea eficiente y confiable
- **Una sola instancia de Axios** (`src/api/cliente.js`) con `baseURL` desde `.env`, `timeout` de 10 s y headers comunes.
- **Interceptores**: el de petición agrega el token; el de respuesta renueva el token una vez si llega 401 y repite la petición. Si varias peticiones fallan al mismo tiempo, todas esperan la misma renovación.
- **Estado actualizado con la respuesta del backend** (no con lo que se escribió): lo que se ve es lo que quedó en MySQL.
- **Payloads mínimos**: el carrito envía solo `{ planId, sesiones }`; el backend devuelve DTOs (sin contraseñas ni relaciones circulares).
- **Validación en ambos lados**: el navegador evita viajes innecesarios; el backend no confía en el navegador.
- **Mensajes de error claros**: `mensajeDeError()` muestra el `mensaje` o los `errores` por campo del backend, o avisa si el servidor está apagado.
- **CORS** configurado solo para `http://localhost:5173`.

---

## 5. Autenticación con JWT y roles (IE3.3.1)

### 5.1 Generación, verificación y renovación del token

```mermaid
sequenceDiagram
    participant R as React
    participant B as Spring Boot
    participant M as MySQL
    R->>B: POST /api/auth/login {correo, contrasena}
    B->>M: SELECT usuario por correo
    B->>B: BCrypt compara la contraseña con el hash
    B->>M: INSERT refresh_token (UUID, 7 días)
    B-->>R: accessToken (JWT 15 min) + refreshToken + usuario
    Note over R: guarda la sesión en localStorage
    R->>B: GET /api/reservas/mias (Bearer JWT)
    B->>B: verifica firma HS512 y expiración · carga rol desde la BD
    B-->>R: 200 [reservas del usuario]
    Note over R,B: ...pasan 15 minutos...
    R->>B: GET /api/reservas/mias (JWT vencido)
    B-->>R: 401
    R->>B: POST /api/auth/refresh {refreshToken}
    B->>M: borra el refresh token usado e inserta uno nuevo (rotación)
    B-->>R: tokens nuevos
    R->>B: repite GET /api/reservas/mias
    B-->>R: 200
```

- **Generación** (`JwtService.generarToken`): `sub` = correo, claims `rol` y `nombre`, `iat`, `exp` (15 min), firma HMAC-SHA512 con una clave secreta de 512 bits.
- **Verificación** (`JwtAuthFilter`): en cada petición se valida firma y expiración; si alguien modifica el payload (por ejemplo, para ponerse `ADMIN`) la firma no calza y responde 401. El rol se vuelve a leer desde MySQL, así un cambio de rol o un usuario eliminado tienen efecto inmediato.
- **Renovación** (`AuthService.renovar`): el refresh token es un UUID aleatorio guardado en la tabla `refresh_tokens`; sirve una sola vez (rotación) y expira en 7 días.
- **Cierre de sesión**: `POST /api/auth/logout` borra el refresh token, por lo que ya no se puede renovar.
- **Contraseñas**: BCrypt (hash con sal), nunca se devuelven ni se guardan en el navegador.

### 5.2 Permisos por rol (backend, `SecurityConfig`)

| Recurso | Visitante | USER | ADMIN |
|---|---|---|---|
| `GET /api/planes/**` | ✔ | ✔ | ✔ |
| `POST/PUT/DELETE /api/planes/**` | 401 | 403 | ✔ |
| `POST /api/reservas`, `GET /api/reservas/mias` | 401 | ✔ | ✔ |
| `GET /api/reservas`, `PUT/DELETE /api/reservas/{id}` | 401 | 403 | ✔ |
| `/api/usuarios/**` | 401 | 403 | ✔ |
| `GET /api/auth/me` | 401 | ✔ | ✔ |

**401** = falta el token o es inválido/expirado. **403** = el token es válido, pero el rol no alcanza.

---

## 6. Gestión de sesiones en el frontend (IE3.3.2)

| Necesidad | Cómo se resolvió | Archivo |
|---|---|---|
| Persistir al recargar (F5) | La respuesta del login se guarda en `localStorage` (`nutrivida_sesion`) y `AuthContext` la lee al iniciar | `utils/auth.js`, `AuthContext.jsx` |
| Revalidar al recargar | Al montar la app se llama a `GET /api/auth/me`; actualiza nombre y rol o cierra la sesión si el backend la rechaza | `AuthContext.jsx` |
| Token vencido | Renovación automática con el refresh token (interceptor) | `api/cliente.js` |
| Sesión inválida | Si la renovación falla se borra la sesión y se emite `nutrivida:sesion-expirada`; `AuthContext` vuelve a "sin sesión" | `api/cliente.js`, `AuthContext.jsx` |
| Cerrar sesión | Borra localStorage al instante y llama a `POST /api/auth/logout` | `AuthContext.cerrarSesion` |
| No exponer secretos | Solo se guardan tokens y datos públicos; nunca la contraseña | `guardarSesion()` |

**Medidas de seguridad y su justificación:** el access token dura poco (15 min) para limitar el daño si se filtra; el refresh token se puede revocar desde el servidor; la firma del JWT impide modificarlo en el navegador; React escapa el contenido al renderizar (mitiga XSS). Alternativa más estricta considerada: guardar el refresh token en una cookie `HttpOnly`; no se usó para mantener el proyecto simple de levantar en local.

---

## 7. Restricciones de acceso en el frontend (IE3.3.3)

1. **Rutas protegidas** (`routes/RutaProtegida.jsx`): sin sesión → `/login` (recuerda la página pedida); con `rol="ADMIN"` y usuario USER → `/sin-permiso` (pantalla 403).
2. **Menú según rol** (`Encabezado.jsx`): "Panel de control" solo aparece si `esAdmin`; "Mi perfil" muestra una insignia con el rol.
3. **Acciones condicionadas**: el carrito exige sesión para pagar; en la tabla de usuarios el ADMIN no ve botones para cambiar su propio rol o eliminarse.
4. **Redirección tras login**: ADMIN → `/admin`, USER → `/perfil` (o la página que intentaba abrir).

**Ejemplos de interfaces restringidas:** `/admin` (solo ADMIN), `/perfil` y "Mis reservas" (USER y ADMIN), botón "Confirmar reserva y pagar" (requiere sesión).

> Importante: ocultar un botón no es seguridad suficiente. Aunque alguien se salte el frontend (por ejemplo, con Postman), el backend igual responde 401/403. El frontend mejora la experiencia; el backend protege los datos.

---

## 8. Pruebas

| Tipo | Herramienta | Qué cubre | Comando |
|---|---|---|---|
| Integración backend | JUnit 5 + MockMvc + H2 | Login correcto/incorrecto, rotación del refresh token, token alterado, 401/403 por rol, CRUD completo de planes, validaciones 400, reserva con total calculado por el servidor | `mvn test` |
| Unitarias frontend | Vitest + Testing Library | Sesión en localStorage, lectura del JWT, interceptor de Axios, rutas por rol, login con API simulada, validaciones, carrito, filtros, autocompletado y sugerencias, grilla de Bootstrap | `npm test` |
| Manual | Swagger + MySQL Workbench | Cada operación de React se refleja en las tablas | ver guion |

---

## 9. Guion sugerido para la demostración (≈10 min)

1. **Levantar**: MySQL → IntelliJ (backend) → VS Code `npm run dev`. Mostrar `Tomcat started on port 8080`.
2. **Swagger**: `GET /api/planes` (público) → `POST /api/planes` sin token (**401**) → login admin, *Authorize*, crear plan (**201**) → `SELECT * FROM planes` en Workbench.
3. **Roles en Swagger**: login como paciente → `POST /api/planes` (**403**).
4. **React como visitante**: catálogo cargado desde la API; agregar al carrito; al pagar pide iniciar sesión.
5. **Login USER** (`paciente@gmail.com`): mostrar en DevTools > Application > Local Storage el token; pegarlo en jwt.io para ver `sub`, `rol` y `exp`. Pagar el carrito → aparece en "Mis reservas" y en `SELECT * FROM reservas`.
6. **Persistencia**: presionar F5 → la sesión sigue. Escribir `/admin` en la URL → pantalla **403**.
7. **Login ADMIN**: crear, editar y eliminar un plan desde el panel → verificar en MySQL después de cada acción. Cambiar el estado de la reserva y el rol de Camila.
8. **Cierre de sesión**: "Cerrar sesión" → la fila de `refresh_tokens` desaparece; `/perfil` redirige al login.
9. (Opcional) **Renovación**: con `jwt.expiracion-ms=60000`, esperar 1 minuto y navegar: en la pestaña Network se ve el 401, luego `/auth/refresh` y el reintento exitoso.

---

## 10. Preguntas probables en la defensa

| Pregunta | Respuesta corta |
|---|---|
| ¿Qué diferencia hay entre 401 y 403? | 401: no sé quién eres (sin token o inválido). 403: sé quién eres, pero tu rol no tiene permiso. |
| ¿Por qué el frontend no verifica la firma del JWT? | Porque no conoce la clave secreta; solo lee el payload para mostrar datos. La verificación real la hace `JwtAuthFilter`. |
| ¿Qué pasa si alguien cambia `rol` a ADMIN en localStorage? | El menú podría mostrar el enlace, pero toda petición del panel responde 403: el backend lee el rol desde la BD. |
| ¿Por qué hay access y refresh token? | El access es corto para reducir riesgo; el refresh permite renovar sin pedir la contraseña y se puede revocar en la BD. |
| ¿Por qué DTOs en vez de devolver entidades? | Para no exponer la contraseña ni crear ciclos JSON (Reserva ↔ DetalleReserva). |
| ¿Qué hace `@Transactional`? | Agrupa las operaciones: si algo falla, se deshace todo (por ejemplo, una reserva con un plan inexistente no deja datos a medias). |
| ¿Por qué se calcula el total en el backend? | Porque el navegador se puede manipular; el precio confiable está en MySQL. |
| ¿Qué es CORS y por qué se configuró? | El navegador bloquea llamadas entre orígenes distintos (5173 → 8080) salvo que el servidor las permita. |
| ¿Por qué BCrypt? | Es lento a propósito y usa sal: dos contraseñas iguales generan hashes distintos y es costoso atacarlas por fuerza bruta. |
| ¿Qué es un `record` en Java? | Una clase inmutable con constructor, getters, `equals` y `toString` automáticos; ideal para DTOs. |
