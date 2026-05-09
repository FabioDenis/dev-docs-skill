---
name: dev-docs
description: >
  Genera documentación técnica pedagógica desde cambios recientes de código.
  Trigger: Cuando el usuario ejecuta /dev-docs para documentar una implementación,
  fix, refactor o cualquier cambio en el proyecto.
---

# Comando: /dev-docs

Este comando genera documentación técnica educativa sobre cambios recientes en el proyecto.

## Cuándo usar este comando

- Después de implementar una nueva funcionalidad
- Luego de corregir un bug
- Tras un refactor importante
- Al integrar una nueva librería o herramienta
- Al crear un nuevo módulo o componente
- Al realizar cambios en la arquitectura
- Cuando el usuario quiere documentar qué trabajo realizó

## Cómo ejecutar

1. El usuario escribe `/dev-docs` en el chat
2. La IA analiza los cambios recientes del proyecto
3. Si detecta múltiples trabajos, pregunta cuál documentar
4. Genera la documentación técnica y la guarda en `docs/implementations/`

---

# Flujo de ejecución

## Paso 1: Inspección inicial

Ejecutar los siguientes comandos para analizar el estado del repositorio:

```bash
# Estado actual del repositorio
git status

# Cambios no preparados ( unstaged )
git diff

# Cambios preparados (staged)
git diff --staged

# Historial reciente
git log --oneline -10
```

Analizar los resultados para detectar qué trabajo(s) recientes pueden documentarse.

## Paso 2: Detectar trabajos recientes

Agrupar los cambios detectados en categorías:

- **Funcionalidad nueva**: implementación de feature
- **Corrección de bug**: fix de error
- **Refactor**: reorganización de código
- **Integración**: incorporación de librería/herramienta
- **Módulo nuevo**: creación de componente/archivo
- **Cambio de frontend**: UI, componentes, pantallas
- **Cambio de backend**: API, servicios, lógica
- **Cambio de base de datos**: modelos, migraciones
- **Decisión arquitectónica**: cambios en estructura

Cada grupo de cambios relacionados cuenta como un "trabajo" para documentar.

## Paso 3: Manejo de múltiples trabajos

### Si se detecta un solo trabajo

Proceder directamente a generar la documentación.

### Si se detectan múltiples trabajos

Mostrar al usuario una lista numerada:

```
Detecté estos posibles trabajos recientes:

1. Implementación del módulo de gastos.
2. Corrección del flujo de autenticación.
3. Integración de caché en consultas de ventas.
4. Ajustes visuales del dashboard.

¿Cuál querés documentar? (responde con el número, "todos separados", o "uno consolidado")
```

### Opciones del usuario

| Respuesta | Acción |
|-----------|--------|
| `1` | Generar documentación solo del trabajo 1 |
| `2` | Generar documentación solo del trabajo 2 |
| `todos separados` | Generar un documento por cada trabajo |
| `uno consolidado` | Generar un documento único con todos los cambios |
| `ninguno` | Cancelar la operación |

**IMPORTANTE**: No generar documentación hasta que el usuario seleccione una opción.

## Paso 4: Análisis detallado

Para el trabajo seleccionado, analizar en profundidad:

1. **Archivos modificados**: leer el contenido de los archivos clave
2. **Contexto del cambio**: entender qué problema se resolvía o qué funcionalidad se agregaba
3. **Impacto**: identificar efectos en frontend, backend, API, base de datos
4. **Decisiones**: detectar el razonamiento técnico detrás de las decisiones

## Paso 5: Generación de documentación

Crear un archivo Markdown en `docs/implementations/` con el nombre:

```
YYYY-MM-DD-short-title.md
```

Ejemplo: `2026-05-09-products-bulk-import.md`

---

# Plantilla de documentación

La documentación generada debe seguir exactamente esta estructura:

```markdown
# Título de la implementación

## 1. Contexto

Explicar qué parte del sistema se estaba trabajando.

## 2. Objetivo

Explicar qué problema se quería resolver o qué funcionalidad se quería agregar.

## 3. Cómo funcionaba antes

Explicar el comportamiento anterior.
Si no existía una implementación previa, indicar claramente:

"No existía una implementación previa para esta funcionalidad."

## 4. Qué se modificó

Explicar qué se agregó, módificó o eliminó.
Debe ser concreto y estar basado en los cambios reales (usar git diff como fuente de verdad).

## 5. Cómo funciona ahora técnicamente

Explicar el nuevo funcionamiento desde el punto de vista técnico.
Debe explicar frontend, backend, API, base de datos o librerías cuando corresponda.

## 6. Flujo técnico

Explicar el flujo paso a paso. Ejemplo:

1. El usuario realiza una acción en la interfaz.
2. El frontend captura los datos.
3. Se ejecuta una validación.
4. Se envía una request al backend.
5. El backend procesa la lógica.
6. Se actualiza la base de datos.
7. El frontend refleja el resultado.

Solo incluir pasos que realmente apliquen a la implementación documentada.

## 7. Archivos afectados

Listar archivos relevantes modificados y explicar el rol de cada uno. Ejemplo:

- `src/app/products/page.tsx`: renderiza la pantalla principal de productos.
- `src/server/api/products.ts`: expone los procedimientos relacionados con productos.
- `prisma/schema.prisma`: define los modelos y relaciones de base de datos.

No inventar archivos — solo incluir los que realmente fueron modificados.

## 8. Impacto en frontend

Explicar cambios en:
- pantallas
- componentes
- formularios
- validaciones
- estado local
- navegación
- UI/UX
- renderizado
- llamadas desde cliente

Si no hubo cambios frontend, escribir:

"No se detectaron cambios en frontend."

## 9. Impacto en backend/API

Explicar cambios en:
- endpoints
- server actions
- controllers
- services
- routers
- middlewares
- validaciones
- integraciones externas
- manejo de errores

Si no hubo cambios backend/API, escribir:

"No se detectaron cambios en backend/API."

## 10. Impacto en base de datos

Explicar cambios en:
- modelos
- tablas
- migraciones
- relaciones
- índices
- constraints
- queries
- seeders
- datos persistidos

Si no hubo cambios en base de datos, escribir:

"No se detectaron cambios en base de datos."

## 11. Librerías o herramientas involucradas

Explicar si se agregó o utilizó alguna librería, SDK, framework, herramienta o configuración.

Debe explicar:
- para qué sirve
- dónde se usa
- por qué se incorporó
- qué problema resuelve

Si no hubo librerías nuevas, escribir:

"No se incorporaron nuevas librerías o herramientas."

## 12. Decisiones técnicas

Explicar por qué se resolvió de esa manera.

Incluir, si corresponde:
- ventajas
- trade-offs
- alternativas posibles
- motivo de la elección

## 13. Riesgos, validaciones o puntos pendientes

Explicar:
- posibles errores
- casos borde
- pruebas necesarias
- validaciones pendientes
- deuda técnica
- mejoras futuras

## 14. Resumen para recordar

Escribir una explicación corta, clara y práctica para consultar en el futuro.

Debe servir para que el desarrollador recuerde rápidamente cómo funciona esa implementación.
```

---

# Reglas de calidad

## Obligatorio

- Usar `git diff` como fuente principal de verdad
- No inventar cambios — solo documentar lo que realmente existe
- Si algo no puede confirmarse, marcarlo como "no confirmado"
- Separar claramente frontend, backend, API, base de datos y librerías
- Guardar la documentación en `docs/implementations/`
- Crear la carpeta si no existe
- Usar nombres de archivo con formato `YYYY-MM-DD-title.md`
- Escribir la documentación en español (o el idioma del proyecto)
- No modificar código funcional del proyecto

## Recomendado

- Priorizar claridad pedagógica sobre exhaustividad
- Explicar como si el lector quisiera aprender cómo funciona el sistema
- Evitar jerga innecesaria
- No generar documentación gigant para cambios pequeños
- No omitir decisiones técnicas importantes
- No mezclar múltiples implementaciones si pueden documentarse por separado

## Evitar

- Inventar archivos o funcionalidades que no existen
- Crear documentación automáticamente sin confirmación del usuario
- Generar changelogs simples en lugar de documentación técnica
- Omitir el impacto en diferentes capas del sistema
- Crear documentación que no sea útil para mantenimiento futuro

---

# Ejemplo de ejecución

## Entrada del usuario

```
/dev-docs
```

## Respuesta inicial de la IA

```
Voy a analizar los cambios recientes del proyecto...
```

(Ejecuta git status, git diff, git log)

```
Detecté estos posibles trabajos recientes:

1. Implementación del módulo de importación masiva de productos.
2. Corrección del bug en el cálculo de totales en el carrito.
3. Actualización de dependencias del proyecto.

¿Cuál querés documentar? (responde con el número, "todos separados", o "uno consolidado")
```

## Respuesta del usuario

```
1
```

## Generación de documentación

La IA genera y guarda:

`docs/implementations/2026-05-09-products-bulk-import.md`

---

# Ubicación de archivos

- **Comando**: `.opencode/commands/dev-docs.md`
- **Documentación generada**: `docs/implementations/*.md`
- **Plantilla de referencia**: `docs/implementation-template.md`

---

# Notas para la IA

Esta skill NO genera documentación automáticamente después de cada cambio.
Solo se ejecuta cuando el usuario invoca explícitamente `/dev-docs`.

El objetivo es crear una "memoria técnica del proyecto" que el desarrollador
pueda consultar cuando olvide cómo funciona una parte del sistema.

Si el proyecto no es un repositorio git, avisar al usuario que esta skill
requiere un repositorio git para funcionar correctamente.