---
name: dev-docs
description: >
  Genera documentación técnica pedagógica desde cambios recientes de código.
  Trigger: Cuando el usuario invoca /dev-docs o menciona "Dev Docs Skill"
  para documentar una implementación, fix, refactor o cualquier cambio en el proyecto.
---

# Skill: Dev Docs Skill

Esta skill genera documentación técnica educativa sobre cambios recientes en el proyecto.

## Cuándo activarse

- Cuando el usuario escribe `/dev-docs`
- Cuando el usuario menciona "Dev Docs Skill"
- Cuando el usuario pide "documentar mis cambios recientes"
- Cuando el usuario quiere recordar qué trabajo realizó

## Objetivo

Crear una "memoria técnica del proyecto" — documentación pedagógica que explique:
- Qué se estaba desarrollando
- Qué problema se resolvió
- Cómo funcionaba antes vs. cómo funciona ahora
- Archivos afectados y su rol
- Impacto en frontend, backend, API y base de datos
- Decisiones técnicas y sus razones
- Riesgos y puntos pendientes
- Resumen para recordar en el futuro

---

# Flujo de ejecución

## Paso 1: Inspección del repositorio

Ejecutar los siguientes comandos:

```bash
git status
git diff
git diff --staged
git log --oneline -10
```

Analizar los resultados para detectar trabajos recientes.

## Paso 2: Detectar trabajos recientes

Agrupar cambios en categorías:
- Funcionalidad nueva
- Corrección de bug
- Refactor
- Integración de librería/herramienta
- Módulo nuevo
- Cambio de frontend/backend/API
- Cambio de base de datos
- Decisión arquitectónica

## Paso 3: Manejo de múltiples trabajos

Si detecta más de un trabajo, mostrar:

```
Detecté estos posibles trabajos recientes:

1. [Trabajo 1]
2. [Trabajo 2]
3. [Trabajo 3]
...

¿Cuál querés documentar? (número, "todos separados", o "uno consolidado")
```

Opciones del usuario:
- `1`, `2`, etc.: Documentar solo ese trabajo
- `todos separados`: Un documento por cada trabajo
- `uno consolidado`: Un documento con todos los cambios

**IMPORTANTE**: No generar documentación hasta confirmación del usuario.

## Paso 4: Análisis detallado

Para el trabajo seleccionado:
1. Leer archivos modificados clave
2. Entender contexto y objetivo del cambio
3. Identificar impacto en frontend, backend, API, BD
4. Detectar decisiones técnicas

## Paso 5: Generar documentación

Crear archivo en `docs/implementations/YYYY-MM-DD-title.md`

---

# Plantilla de documentación

```markdown
# Título de la implementación

## 1. Contexto
[Qué parte del sistema se estaba trabajando]

## 2. Objetivo
[Qué problema se resolvía o qué funcionalidad se agregaba]

## 3. Cómo funcionaba antes
[Comportamiento anterior. Si no existía, decir: "No existía una implementación previa para esta funcionalidad."]

## 4. Qué se modificó
[Qué se agregó, modificó o eliminó — basado en git diff]

## 5. Cómo funciona ahora técnicamente
[Nuevo funcionamiento - frontend, backend, API, BD, librerías]

## 6. Flujo técnico
1. [Paso 1]
2. [Paso 2]
... (solo pasos relevantes)

## 7. Archivos afectados
- `ruta/archivo.ts`: [descripción del rol]
... (solo archivos realmente modificados)

## 8. Impacto en frontend
[Pantallas, componentes, formularios, validaciones, estado, UI/UX]
[Si no hubo: "No se detectaron cambios en frontend."]

## 9. Impacto en backend/API
[Endpoints, server actions, controllers, servicios, middlewares]
[Si no hubo: "No se detectaron cambios en backend/API."]

## 10. Impacto en base de datos
[Modelos, tablas, migraciones, relaciones, índices]
[Si no hubo: "No se detectaron cambios en base de datos."]

## 11. Librerías o herramientas involucradas
[Para qué sirve, dónde se usa, por qué se incorporó]
[Si no hubo: "No se incorporaron nuevas librerías o herramientas."]

## 12. Decisiones técnicas
[Por qué se resolvió así - ventajas, trade-offs, alternativas]

## 13. Riesgos, validaciones o puntos pendientes
[Casos borde, pruebas necesarias, deuda técnica, mejoras]

## 14. Resumen para recordar
[Explicación corta y práctica para consulta futura]
```

---

# Reglas de calidad

| Regla | Descripción |
|-------|-------------|
| Fuente de verdad | Usar `git diff` como principal referencia |
| No inventar | Solo documentar cambios reales |
| Confirmar | No generar hasta que el usuario seleccione |
| Separar capas | Frontend, backend, API, BD, librerías claramente |
| Idioma | Preferentemente español (ajustar al proyecto) |
| Ubicación | Guardar siempre en `docs/implementations/` |
| Formato nombre | `YYYY-MM-DD-title.md` |
| No modificar código | Solo crear/modificar archivos de docs |

---

# Ejemplo de flujo

**Usuario**: `/dev-docs`

**IA**: [Ejecuta git status, diff, log]

```
Detecté estos posibles trabajos recientes:

1. Implementación del módulo de gastos.
2. Corrección del flujo de autenticación.

¿Cuál querés documentar?
```

**Usuario**: `1`

**IA**: [Analiza cambios del trabajo 1, genera documentación]

Guarda en: `docs/implementations/2026-05-09-expenses-module.md`

---

# Notas

- NO generar automáticamente después de cada cambio
- Solo ejecutar cuando el usuario invoca explícitamente
- Si no hay repositorio git, informar que se requiere uno
- Crear `docs/implementations/` si no existe