# Análisis para integración Supabase

## Fuente y estado de validación

- PDF ER/CRUD: ruta no proporcionada; `RUTA_PDF` permanece como
  `"<RUTA_REAL_DEL_PDF>"`.
- Búsqueda en el proyecto: no se encontró ningún archivo que coincida con
  `**/*.pdf`.
- Estado: no se pudo leer ni revisar texto, diagramas, cardinalidades o páginas
  del PDF. No se infieren entidades, restricciones, operaciones ni permisos.

## Modelo del PDF

Pendiente de validar el PDF. No hay entidades, atributos, tipos PostgreSQL,
claves, nulabilidad, valores por defecto, restricciones, relaciones,
cardinalidades, reglas de eliminación ni tablas intermedias documentables con
evidencia fuente.

## Correspondencia con la aplicación observada

Esta sección describe el código existente; **no** afirma que esos datos u
operaciones pertenezcan al alcance del PDF.

| Página PDF | Entidad observada en código | Operación existente | Flujo/archivo | Verificación |
|---|---|---|---|---|
| Desconocida | Cuenta guardada localmente | CREATE | Modal de registro; `src/components/UserRegistrationModal.jsx` llama a `registerUser` en `src/user-store.js`. | No probada contra Supabase. |
| Desconocida | Cuenta guardada localmente | READ | `src/pages/StorePage.jsx` llama a `getCurrentUser` en `src/user-store.js`. | No probada contra Supabase. |
| Desconocida | Cuenta guardada localmente | UPDATE | No implementada en el flujo observado. | No aplicable al flujo actual; alcance del PDF pendiente. |
| Desconocida | Cuenta guardada localmente | DELETE | No implementada en el flujo observado. | No aplicable al flujo actual; alcance del PDF pendiente. |

El mecanismo actual persiste en `window.localStorage`; no es persistencia remota
ni autenticación. La página de tienda también contiene tarjetas de producto,
pero el código consultado las define como datos estáticos; no se atribuye al PDF
una entidad de productos ni sus operaciones.

## Acceso y permisos

El PDF no define roles que se hayan podido verificar. El flujo de cuenta actual
guarda datos únicamente en el navegador y no demuestra identidad, propiedad,
autorización ni aislamiento entre usuarios. No se diseñarán políticas RLS hasta
conocer las reglas requeridas.

## Configuración existente y diferencias

- La aplicación es React 19 con Vite y npm (`react-app/`).
- Ya están instalados `@supabase/supabase-js` y el paquete CLI `supabase`.
- Existe un cliente central en `react-app/src/lib/supabase.js`, un
  `react-app/.env.example` y configuración local en
  `react-app/supabase/config.toml`.
- El cliente solo queda disponible si se configuran URL y clave publicable. No
  se encontró una llamada a ese cliente en los flujos de la aplicación.
- `SUPABASE_SETUP.md` registra CLI 3.1.0 e inicialización local, pero no
  autenticación, proyecto remoto elegido/enlazado ni migraciones remotas.
- No se ha modificado ni creado ningún recurso remoto.

## Decisiones y pendientes

1. Solicitar y validar el PDF antes de definir el esquema o el CRUD.
2. No reemplazar la persistencia local hasta contrastar el flujo con el alcance
   exacto del documento.
3. Una vez recibido el modelo, definir tipos, claves, restricciones,
   cardinalidades y políticas a partir de la fuente y confirmar el proyecto
   remoto tras autenticar la CLI localmente.
4. No incluir claves secretas ni `service_role` en el cliente Vite.
