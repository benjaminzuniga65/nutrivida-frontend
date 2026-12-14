# Plan de pruebas — NutriVida Full Stack (entrega 3)

## 1. Objetivo
Verificar con pruebas automatizadas que el frontend gestiona bien la sesión, los roles y la comunicación con la API, y que el backend aplica correctamente la autenticación JWT, los permisos por rol, el CRUD y las reglas de negocio.

## 2. Alcance

| Nivel | Herramienta | Archivo | Pruebas |
|---|---|---|---|
| Frontend — validaciones | Vitest | `src/tests/validaciones.test.js` | 10 |
| Frontend — carrito | Vitest | `src/tests/carrito.test.js` | 6 |
| Frontend — filtros | Vitest | `src/tests/filtros.test.js` | 5 |
| Frontend — sesión y JWT | Vitest | `src/tests/auth.test.js` | 8 |
| Frontend — cliente Axios | Vitest | `src/tests/api.test.js` | 5 |
| Frontend — datos del plan, fechas, IMC | Vitest | `src/tests/planes.test.js` | 7 |
| Frontend — componentes y rutas por rol | Vitest + Testing Library (API simulada con `vi.mock`) | `src/tests/componentes.test.jsx` | 10 |
| Frontend — autocompletado, sugerencias, grilla Bootstrap y video | Vitest + Testing Library | `src/tests/formularios.test.jsx` | 10 |
| Backend — integración | JUnit 5 + MockMvc + H2 | `nutrivida-backend/src/test/.../NutrividaApiIntegrationTest.java` | 11 |
| **Total** | | | **72** |

Fuera de alcance: pruebas visuales, E2E con navegador real y carga/rendimiento.

## 3. Escenarios — Frontend (Vitest)
Todas siguen el patrón **AAA** (Arrange, Act, Assert), marcado con comentarios.

| ID | Escenario | Resultado esperado |
|---|---|---|
| P01 | Correos `@gmail`, `@outlook`, `@duocuc` vs. otros dominios | Solo los primeros son válidos |
| P02 | Contraseña sin mayúscula, sin número, corta y correcta | Solo la correcta es válida |
| P03 | Edad con día y mes | 25 y 26 años según el cumpleaños |
| P04 | Menor de 18 años / cumple 18 hoy | Error / válido |
| P05–P06 | Peso y estatura fuera de rango | Error |
| P07–P09 | Registro completo, sin campos de contexto, contraseñas distintas | Sin errores / 3 errores / error de confirmación |
| P10 | Plan con precio bajo, sin especialidad y duración corta | Error en `precio`, `categoria`, `duracion` |
| P11–P16 | Carrito: agregar, sumar, total, mínimo 1, quitar, formato `$25.000` | Según cada caso |
| P17 | Filtros por especialidad, texto, favoritos y sin coincidencias | 4 / 1 / 1 / favoritos / vacío |
| P18 | Guardar sesión, recuperarla ("recarga") y cerrarla | Igual a lo guardado / `null` tras cerrar |
| P19 | La sesión nunca guarda la contraseña | Solo `accessToken`, `refreshToken`, `usuario` |
| P20 | Sesión corrupta o incompleta en localStorage | Se ignora (`null`) |
| P21 | Actualizar el usuario de la sesión (cambio de rol) | Cambia el rol, se conservan los tokens |
| P22 | Leer el payload de un JWT con tildes | `sub`, `nombre`, `rol` correctos |
| P23 | Token vigente, vencido e ilegible | `false`, `true`, `true` |
| P24 | `tieneRol` con ADMIN/USER/null | `true`, `false`, `false` |
| P25 | Payload de registro | Números convertidos, correo en minúsculas, sin `confirmar` |
| P26 | Interceptor con sesión | Agrega `Authorization: Bearer <token>` |
| P27 | Interceptor sin sesión | No agrega el header |
| P28 | Backend apagado | "No se pudo conectar con el servidor..." |
| P29 | Error 400 con `errores` por campo | Mensajes unidos con " · " |
| P30 | Error con `mensaje` / sin mensaje | Mensaje del backend / mensaje por defecto |
| P31–P33 | Payload del plan | Tipos numéricos, sin `id` ni `imagen`, info adicional vacía |
| P34 | Buscar plan con id de URL como texto | Lo encuentra |
| P35 | Fecha de la API | `20-11-2026 10:30` |
| P36–P37 | IMC 70 kg / 170 cm y datos faltantes | 24,2 "Peso normal" / `null` |
| P38 | `RutaProtegida` sin sesión | Redirige a `/login` |
| P39 | USER entra a `/admin` | Redirige a `/sin-permiso` |
| P40 | USER entra a `/perfil` | Se muestra |
| P41 | ADMIN con sesión guardada entra a `/admin` | Se muestra (la sesión sobrevive a la recarga) |
| P42 | `SelectorSesiones` | Muestra la cantidad y avisa al pulsar + y − |
| P43 | Login con dominio inválido | Error de correo; no se llama a la API |
| P44 | Login y la API responde 401 | "Correo o contraseña incorrectos"; no se guarda sesión |
| P45 | Login correcto (USER) | Guarda los tokens y navega a `/perfil` |
| P46 | Login correcto (ADMIN) | Navega a `/admin` |
| P47 | `CarritoProvider` | Total $75.000 y 3 sesiones tras agregar 2 + 1 |
| P48–P50 | `sugerirCorreos` con "benja", "benja@ou", vacío / sin usuario / correo completo | 3 correos (gmail, outlook, duocuc) / solo outlook / sin sugerencias |
| P51 | Login: atributos `autocomplete` | `email` y `current-password` |
| P52 | Login: escribir "benja" en el correo | El `<datalist>` ofrece los 3 correos con dominio válido |
| P53 | Registro: atributos `autocomplete` | `given-name`, `family-name`, `email`, `tel`, `bday`, `new-password` |
| P54 | Registro: ayuda de la contraseña | Queda asociada al campo (`aria-describedby`) |
| P55 | Buscador del catálogo con nombres repetidos | Sugiere cada plan una sola vez; `autocomplete="off"` |
| P56 | `GrillaPlanes` | `Row` con `row-cols-1`, `row-cols-sm-2`, `row-cols-lg-3` y una `Col` por plan |
| P57 | `VideoCaja` cuando el archivo no carga | Muestra "no está disponible" en vez del reproductor |

## 4. Escenarios — Backend (pruebas de integración)
Levantan Spring Boot completo (seguridad + controladores + JPA) con una base H2 en memoria y hacen peticiones HTTP con MockMvc.

| ID | Escenario | Resultado esperado |
|---|---|---|
| B01 | Login correcto como admin | 200 con `accessToken`, `refreshToken`, rol ADMIN y sin contraseña |
| B02 | Login con contraseña incorrecta | 401 "Correo o contraseña incorrectos" |
| B03 | Renovar con refresh token y reutilizarlo | 200 la primera vez, 401 la segunda (rotación) |
| B04 | `GET /api/auth/me` sin token y con token | 401 / 200 con correo y rol USER |
| B05 | Token con la firma alterada | 401 |
| B06 | `GET /api/planes` sin token | 200 con al menos 4 planes |
| B07 | `POST /api/planes` sin token y con token USER | 401 / 403 |
| B08 | CRUD completo como ADMIN | 201 (imagen genérica) → 200 → 200 (precio editado) → 204 → 404 |
| B09 | Plan con precio y duración inválidos | 400 con `errores.precio` y `errores.duracion` |
| B10 | USER reserva 2 sesiones | 201 CONFIRMADA, total = precio × 2 calculado por el backend; aparece en `/mias` |
| B11 | USER vs ADMIN en `/api/reservas` y `/api/usuarios` | 403 / 200 |

## 5. Ejecución
```bash
# Frontend (carpeta nutrivida-react)
npm install
npm test

# Backend (carpeta nutrivida-backend) — no necesita MySQL
mvn test
```
Entorno frontend: Vitest con `jsdom`; `src/tests/setup.js` limpia `localStorage` antes de cada prueba. Entorno backend: perfil `test` (`src/test/resources/application-test.properties`).

## 6. Pruebas manuales de integración (defensa)
| ID | Acción en React o Swagger | Verificación en MySQL |
|---|---|---|
| M01 | Crear plan en el panel | `SELECT * FROM planes` muestra la fila nueva |
| M02 | Editar y eliminar el plan | La fila cambia / desaparece |
| M03 | Registrarse | `SELECT correo, rol, contrasena FROM usuarios` (rol USER, hash BCrypt) |
| M04 | Pagar el carrito | Filas nuevas en `reservas` y `detalles_reserva` |
| M05 | Iniciar / cerrar sesión | Aparece / desaparece la fila en `refresh_tokens` |
| M06 | USER intenta `POST /api/planes` en Swagger | 403, la tabla no cambia |

## 7. Criterio de aceptación
Todas las pruebas automatizadas pasan (`npm test` y `mvn test`) y los escenarios manuales M01–M06 se reflejan en la base de datos.
