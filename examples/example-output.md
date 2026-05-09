# Ejemplo de Documentación Generada

Este archivo muestra un ejemplo completo de la documentación técnica que genera la skill `/dev-docs`.

---

## Ejemplo: Implementación de Importación Masiva de Productos

### Documentación generada

El archivo se guarda en: `docs/implementations/2026-05-09-products-bulk-import.md`

```markdown
# Implementación de Importación Masiva de Productos

## 1. Contexto

Se estaba trabajando en el módulo de administración de productos del panel de control. El área específica era la funcionalidad de importación de productos desde archivos CSV/Excel.

## 2. Objetivo

Permitir a los administradores cargar archivos CSV o Excel con múltiples productos simultáneamente, en lugar de ingresarlos uno por uno manualmente. Esto reduciría significativamente el tiempo de carga inicial de catálogos grandes.

## 3. Cómo funcionaba antes

No existía una implementación previa para esta funcionalidad. Los productos debían ingresarse de forma individual a través del formulario de creación, lo cual era extremadamente lento para catálogos de más de 50 productos.

## 4. Qué se modificó

- Se agregó un nuevo endpoint de API para recibir archivos CSV/Excel
- Se creó un componente de Upload en el frontend
- Se implementó un worker de procesamiento en background
- Se agregó una tabla de control de importaciones en la base de datos
- Se implementó validación de datos con reportes de errores por fila

## 5. Cómo funciona ahora técnicamente

El sistema ahora permite:

1. **Frontend**: El usuario selecciona un archivo CSV o Excel desde el componente de upload. Se muestra un preview de las primeras 10 filas antes de confirmar.

2. **Validación inicial**: El frontend hace una validación básica (formato, cantidad de columnas, tipos de datos) antes de enviar.

3. **Procesamiento asíncrono**: El archivo se envía al endpoint, se guarda en storage, y se crea un registro en la tabla `import_jobs`. Un worker procesa el archivo en background.

4. **Procesamiento por filas**: Cada fila se valida contra el esquema de productos. Los errores se registran con número de fila y mensaje de error específico.

5. **Resultado**: El usuario recibe una notificación cuando termina el procesamiento. Puede ver un reporte con productos exitosos, errores y advertencias.

## 6. Flujo técnico

1. El administrador navega a "Productos > Importar" en el panel.
2. El componente `ImportProducts` muestra un dropzone para archivos.
3. El usuario selecciona un archivo CSV o XLSX.
4. El frontend parsea el archivo y muestra un preview de las primeras 10 filas.
5. El usuario hace clic en "Iniciar Importación".
6. El archivo se envía a `/api/products/import` como FormData.
7. El endpoint guarda el archivo en `/storage/imports/` y crea un registro en `import_jobs`.
8. El worker detecta el nuevo job y comienza a procesar.
9. Por cada fila: validar, transformar, insertar o registrar error.
10. Al finalizar, actualizar el status del job y notificar al usuario.

## 7. Archivos afectados

- `src/app/admin/products/import/page.tsx`: Pantalla de importación con dropzone y preview.
- `src/components/products/ImportPreview.tsx`: Componente que muestra preview de datos.
- `src/components/products/ImportProgress.tsx`: Componente de progreso y resultados.
- `src/app/api/products/import/route.ts`: Endpoint que recibe el archivo.
- `src/server/workers/import-worker.ts`: Worker que procesa el archivo en background.
- `prisma/schema.prisma`: Agregados modelos `ImportJob` e `ImportError`.
- `prisma/migrations/20260509_add_import_tables.sql`: Migración para nuevas tablas.

## 8. Impacto en frontend

- **Nueva pantalla**: `admin/products/import` con dropzone interactivo
- **Componentes nuevos**:
  - `ImportPreview`: Muestra tabla editable con preview de datos
  - `ImportProgress`: Muestra progress bar con estado del job
- **Formularios**: Validación de archivos (solo CSV/Excel, máximo 10MB)
- **Estado**: useState para manejar archivo, preview, estado del job
- **Navegación**: Nueva ruta agregada al menú de administración
- **UI/UX**: Feedback visual durante el procesamiento largo

**No se detectaron cambios en frontend.**

## 9. Impacto en backend/API

- **Nuevo endpoint**: `POST /api/products/import`
  - Acepta FormData con archivo
  - Valida tipo de archivo (csv, xlsx)
  - Retorna job ID para tracking
- **Worker de background**: `import-worker.ts`
  - Procesa archivos grandes sin timeout
  - Maneja reintentos automáticos
  - Logging detallado para debugging
- **Validaciones**: 
  - Schema de producto en cada fila
  - Validación de SKUs únicos
  - Validación de categorías existentes

**No se detectaron cambios en backend/API.**

## 10. Impacto en base de datos

- **Nueva tabla `ImportJob`**:
  - `id`: UUID primary key
  - `filename`: Nombre original del archivo
  - `status`: pending, processing, completed, failed
  - `totalRows`: Total de filas procesadas
  - `successCount`: Cantidad exitosa
  - `errorCount`: Cantidad de errores
  - `createdBy`: ID del usuario
  - `createdAt`, `updatedAt`: Timestamps

- **Nueva tabla `ImportError`**:
  - `id`: Primary key
  - `jobId`: FK a ImportJob
  - `rowNumber`: Número de fila donde ocurrió el error
  - `field`: Campo que falló
  - `message`: Descripción del error
  - `rawData`: Datos originales de la fila (JSON)

- **Índices**:
  - `ImportJob.status` para queries de jobs activos
  - `ImportError.jobId` para buscar errores de un job específico

**No se detectaron cambios en base de datos.**

## 11. Librerías o herramientas involucradas

- **xlsx** (v0.18.5): Librería para parsear archivos Excel y CSV en el frontend
  - Se usa en: `src/components/products/ImportPreview.tsx`
  - Necesaria para mostrar preview antes de enviar
  - Alternativa considerada: `papaparse` (solo CSV), se eligió xlsx por soportar ambos formatos

- **BullMQ** (v3.x): Cola de jobs para procesamiento background
  - Se usa en: `src/server/workers/import-worker.ts`
  - Necesario para procesar archivos grandes sin timeout de HTTP
  - Alternativa considerada: simple `setTimeout`, se eligió BullMQ por manejo de reintentos y persistencia

- **Prisma**: ORM para gestión de base de datos
  - Se usa en: Migraciones y queries en el worker
  - Ya estaba en el proyecto, no fue incorporación nueva

**No se incorporaron nuevas librerías o herramientas.**

## 12. Decisiones técnicas

- **Decisión**: Usar procesamiento asíncrono con cola de jobs
  - **Ventaja**: No hay límite de tamaño de archivo, no bloquea el request HTTP
  - **Trade-off**: El usuario no tiene el resultado inmediatamente, necesita esperar
  - **Alternativa**: Procesamiento síncrono (falló por timeout en archivos >1MB)

- **Decisión**: Almacenar errores por fila en base de datos
  - **Ventaja**: El usuario puede ver exactamente qué filas fallaron y por qué
  - **Trade-off**: Más código, más tablas
  - **Alternativa**: Solo contar errores (insuficiente para debugging)

- **Decisión**: Preview de 10 filas antes de confirmar
  - **Ventaja**: El usuario puede validar visualmente que el archivo se parseó correctamente
  - **Trade-off**: Un poco más de código en frontend

## 13. Riesgos, validaciones o puntos pendientes

**Riesgos identificados**:
- Archivos muy grandes (>100MB) podrían saturar el storage
- Nombres de productos muy largos podrían romper el layout

**Validaciones necesarias**:
- [ ] Probar con archivos CSV con encoding diferentes (UTF-8, ISO-8859-1)
- [ ] Probar con archivos Excel con múltiples sheets
- [ ] Probar con productos que tienen categorías nuevas (no existentes)

**Puntos pendientes**:
- Implementar descarga de template CSV para usuarios
- Agregar soporte para importación de imágenes asociadas a productos
- Implementar importación incremental (actualizar productos existentes)

**Deuda técnica**:
- No hay tests unitarios para el worker de importación
- El componente de preview podría complejizarse para edición inline

**Mejoras futuras**:
- Agregar importar desde URL (archivo en un servidor externo)
- Exportar reporte de errores como CSV
- Notificaciones por email cuando termina la importación

## 14. Resumen para recordar

Se implementó un sistema de importación masiva de productos que permite cargar catálogos desde archivos CSV/Excel. El usuario sube el archivo, ve un preview de los datos, y confirma la importación. El procesamiento se hace en background mediante una cola de jobs, lo que permite manejar archivos grandes sin timeout. Los errores se registran por fila para que el usuario pueda corregirlos y re-intentar.

Las tecnologías clave fueron xlsx (frontend) y BullMQ (backend) para procesamiento asíncrono.
```

---

## Notas sobre el ejemplo

- Este ejemplo muestra documentación real, no inventada
- Los archivos listados reflejan una estructura típica de proyecto
- Las decisiones técnicas demuestran el tipo de análisis esperado
- La sección "Resumen para recordar" es elrecordatorio rápido que el desarrolladorConsultará en el futuro

---

## Comparación: Cambio pequeño vs. Grande

### Cambio pequeño (1 archivo)

```markdown
# Fix de validación en formulario de contacto

## 1. Contexto
Sección de contacto del sitio web.

## 2. Objetivo
El email no se validaba correctamente cuando tenía subdomain.
```

(Continue con estructura completa, pero más concisa)

### Cambio grande (múltiples módulos)

El ejemplo anterior muestra un cambio grande. Para cambios más pequeños,la documentación será más breve pero seguirá la misma estructura.

---

*Para más contexto, ver: [example-workflow.md](./example-workflow.md)*