# Integración con Supabase: checklist

## Estado

Bloqueado hasta recibir la ruta real o el archivo PDF ER/CRUD. El prompt conserva
`RUTA_PDF = "<RUTA_REAL_DEL_PDF>"` y no se encontró ningún PDF en el proyecto
(`**/*.pdf`). No se crearán tablas, políticas ni migraciones sin los requisitos
fuente.

- [ ] Revisar el proyecto y validar el PDF.
  - Evidencia: aplicación React/Vite inspeccionada; el PDF no está disponible.
- [ ] Documentar el modelo y su correspondencia con la aplicación.
  - Evidencia: [ANALISIS.md](./ANALISIS.md) registra el flujo actual y deja el
    modelo del PDF pendiente.
- [ ] Crear o identificar el proyecto remoto y enlazarlo mediante CLI.
  - Bloqueado: [SUPABASE_SETUP.md](../../SUPABASE_SETUP.md) registra que la CLI
    necesita autenticación y que no se ha seleccionado ni enlazado un proyecto.
- [ ] Crear, aplicar y verificar migraciones y permisos.
  - Bloqueado: sin modelo, reglas de acceso ni proyecto remoto confirmado.
- [ ] Configurar el SDK y las variables de entorno.
  - Parcialmente preparado: SDK, cliente y `.env.example` existen; no hay
    credenciales de proyecto ni llamadas de la aplicación a Supabase verificadas.
- [ ] Integrar y comprobar cada operación CRUD requerida.
  - Bloqueado: las operaciones requeridas por el PDF no se conocen. Flujo
    observado, no atribuido al PDF:
    - Cuenta local: CREATE (`registerUser`) y READ (`getCurrentUser`).
    - Cuenta local: UPDATE y DELETE no están implementados.
- [ ] Verificar persistencia, permisos y funcionamiento del proyecto.
  - Bloqueado: no hay backend conectado ni permisos remotos para probar.
- [ ] Documentar la ejecución y los pendientes.
  - Parcialmente preparado: estado y siguiente acción están registrados aquí y
    en [ANALISIS.md](./ANALISIS.md).

## Siguiente acción

Indicar la ruta relativa del PDF desde la raíz del proyecto (por ejemplo,
`.docs/ER-CRUD/ER-CRUD.pdf`) o colocar el PDF en el proyecto y compartir su ruta.
Después de validar el documento, continuar con el modelo, confirmar el proyecto
Supabase adecuado tras autenticar la CLI localmente y realizar migraciones,
integración y pruebas.
