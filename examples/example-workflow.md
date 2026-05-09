# Ejemplo de Flujo de Trabajo

Este documento muestra el flujo completo de uso de la skill `/dev-docs` desde la perspectiva del usuario y la IA.

---

## Escenario: Después de implementar un módulo de gastos

### Estado inicial

Supongamos que un desarrollador acaba de terminar de implementar un módulo de gestión de gastos que incluye:

1. Nueva tabla en la base de datos para gastos
2. API endpoints para CRUD de gastos
3. Frontend con formulario y lista de gastos
4. Integración con una librería de gráficos para reportes

El desarrollador tiene cambios pendientes en git:

```bash
$ git status
Changes not staged for commit:
  (modified):   src/app/expenses/page.tsx
  (modified):   src/app/api/expenses/route.ts
  (modified):   prisma/schema.prisma
  (new file):   src/components/ExpensesForm.tsx
  (new file):   src/components/ExpensesChart.tsx
  (new file):   src/lib/expenses-utils.ts
```

---

## Usuario ejecuta el comando

### Paso 1: Usuario escribe `/dev-docs`

```
Usuario: /dev-docs
```

### Paso 2: La IA analiza los cambios

La IA ejecuta:

```bash
git status
git diff
git diff --staged
git log --oneline -10
```

Y obtiene:
- 6 archivos modificados/nuevos
- Correlación: parecen ser parte de un "módulo de gestión de gastos"
- Sin staged changes
- Commit anterior: "Add user authentication"

---

### Paso 3: Un solo trabajo detectado

Como todos los cambios parecen relacionados (módulo de gastos), la IA responde:

```
Detecté un trabajo reciente relacionado con la implementación del módulo de gastos.

Archivos modificados:
- src/app/expenses/page.tsx
- src/app/api/expenses/route.ts
- prisma/schema.prisma
- src/components/ExpensesForm.tsx (nuevo)
- src/components/ExpensesChart.tsx (nuevo)
- src/lib/expenses-utils.ts (nuevo)

¿Querés que genere la documentación técnica de esta implementación? (s/n)
```

---

### Paso 4: Usuario confirma

```
Usuario: s
```

---

### Paso 5: La IA genera la documentación

La IA:
1. Lee los archivos modificados para entender el contexto
2. Analiza el diff para ver exactamente qué cambió
3. Aplica la plantilla de documentación
4. Crea el archivo en `docs/implementations/`

**Archivo generado**: `docs/implementations/2026-05-09-expenses-module.md`

---

## Escenario alternativo: Múltiples trabajos

### Estado inicial con múltiples trabajos

Supongamos que el desarrollador tiene:

```bash
$ git status
Changes not staged for commit:
  (modified):   src/app/expenses/page.tsx        (módulo gastos)
  (modified):   src/app/api/expenses/route.ts   (módulo gastos)
  (modified):   src/app/auth/login.tsx          (fix auth)
  (modified):   src/utils/cache.ts              (refactor caché)
  (new file):   package.json                    (update dependencias)
```

Aquí hay claramente 4 trabajos diferentes.

---

### Flujo con múltiples trabajos

```
Usuario: /dev-docs

IA: [analiza cambios]

Detecté estos posibles trabajos recientes:

1. Implementación del módulo de gestión de gastos
   - src/app/expenses/page.tsx
   - src/app/api/expenses/route.ts

2. Corrección del flujo de autenticación
   - src/app/auth/login.tsx

3. Refactor del sistema de caché
   - src/utils/cache.ts

4. Actualización de dependencias del proyecto
   - package.json

¿Cuál querés documentar? (responde con el número, "todos separados", o "uno consolidado")
```

---

### Opción A: Usuario selecciona uno

```
Usuario: 2

IA: [genera documentación del fix de auth]

Guardado en: docs/implementations/2026-05-09-auth-fix.md
```

---

### Opción B: Usuario selecciona "todos separados"

```
Usuario: todos separados

IA: [genera 4 documentos independientes]

Guardado en:
- docs/implementations/2026-05-09-expenses-module.md
- docs/implementations/2026-05-09-auth-fix.md
- docs/implementations/2026-05-09-cache-refactor.md
- docs/implementations/2026-05-09-dependencies-update.md
```

---

### Opción C: Usuario selecciona "uno consolidado"

```
Usuario: uno consolidado

IA: [genera un documento que agrupa todos los cambios]

Guardado en: docs/implementations/2026-05-09-may-2026-changes.md

Contenido: Un documento con todas las implementaciones,
organizadas por sección (módulo gastos, auth, caché, dependencias)
```

---

## Escenario: Ningún cambio detectado

### Caso: Working directory limpio

```
Usuario: /dev-docs

IA: [ejecuta git status]

No detecté cambios recientes en el repositorio.

Asegúrate de tener cambios sin commit o ejecuta el comando
después de realizar alguna implementación, fix o refactor.

¿Querés que revise el historial de commits recientes? (s/n)
```

---

## Escenario: No es repositorio git

```
Usuario: /dev-docs

IA: [intenta ejecutar git]

Error: Este directorio no es un repositorio git.

La skill /dev-docs funciona exclusivamente con repositorios git
para analizar los cambios recientes.

Para usar esta skill:
1. Inicializá un repositorio: git init
2. Hacé algunos cambios
3. Ejecutá /dev-docs nuevamente

¿Querés ayuda para inicializar git?
```

---

## Recomendaciones de uso

### Cuándo usar `/dev-docs`

| Momento | Descripción |
|---------|--------------|
| Fin de día | Antes de terminar, documentar lo que se trabajó |
| Before switch | Antes de cambiar de tarea o rama |
| After big feature | Después de implementar algo significativo |
| Before vacation | Antes de vacaciones o tiempo largo sin tocar el proyecto |
| Code review | Como parte del proceso de revisión |

### Buenas prácticas

1. **Ejecutar después de cada "trabajo" completado**: No esperar a tener muchos cambios acumulados

2. **Ser específico**: Si hay muchos cambios, usar "todos separados" para mantener la claridad

3. **Revisar la documentación generada**: Asegurarse de que sea precisa y completa

4. **Usar el resumen para recordar**: La sección 14 es la más útil para consultas futuras

5. **Agregar tags o contexto adicional**: Si es necesario, editar el archivo para agregar información adicional

---

## Integración con workflow de desarrollo

```
┌─────────────────────────────────────────────────────────────┐
│                    Flujo de desarrollo                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              v
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│  Código      │───>│  Test        │───>│  Commit     │
│  (implementa)│    │  (verifica)  │    │  (guarda)    │
└──────────────┘    └──────────────┘    └──────────────┘
                                                │
                              ┌─────────────────┘
                              │
                              v
                    ┌──────────────────┐
                    │  /dev-docs        │
                    │  (documenta)      │
                    └──────────────────┘
                              │
                              v
                    ┌──────────────────┐
                    │  docs/implementa- │
                    │  tions/           │
                    │  (memoria técnica)│
                    └──────────────────┘
```

---

## Más ejemplos

Para ver un ejemplo completo de documentación generada, ver:
- [example-output.md](./example-output.md)

---

*La idea es que esta memoria técnica se convierta en la "documentación viva" del proyecto, escrita por los desarrolladores mientras trabajan, no después.*