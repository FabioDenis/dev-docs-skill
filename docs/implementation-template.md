# Plantilla de Documentación de Implementación

Esta es la plantilla estándar que la skill `/dev-docs` utiliza para generar documentación técnica.

## Propósito

Proporcionar una guía pedagógica y completa que permita a cualquier desarrollador entender:
- Qué se implementó
- Por qué se tomó esa decisión técnica
- Cómo funciona el sistema después del cambio
- Qué riesgos o tareas pendientes existen

---

## Estructura Completa

### 1. Contexto

**Pregunta guía**: ¿Qué parte del sistema se estaba trabajando?

**Contenido esperado**: Descripción del área, módulo o componente del sistema que fue objeto del cambio.

---

### 2. Objetivo

**Pregunta guía**: ¿Qué problema se quería resolver o qué funcionalidad se quería agregar?

**Contenido esperado**:
- Descripción del problema (bug, falta de funcionalidad, mejora)
- Motivación del cambio
- Caso de uso o usuario afectado

---

### 3. Cómo funcionaba antes

**Pregunta guía**: ¿Cuál era el comportamiento anterior?

**Contenido esperado**:
- Descripción del estado previo
- Limitaciones o problemas que existían

**Nota**: Si no existía implementación previa, escribir:
> "No existía una implementación previa para esta funcionalidad."

---

### 4. Qué se modificó

**Pregunta guía**: ¿Qué se agregó, modificó o eliminó?

**Contenido esperado**:
- Cambios específicos basados en `git diff`
- No inventar — solo documentar lo que realmente cambió

---

### 5. Cómo funciona ahora técnicamente

**Pregunta guía**: ¿Cuál es el nuevo funcionamiento?

**Contenido esperado**:
- Explicación técnica del nuevo comportamiento
- Dónde aplica: frontend, backend, API, base de datos, librerías

---

### 6. Flujo técnico

**Pregunta guía**: ¿Cómo funciona el sistema paso a paso?

**Contenido esperado**: Flujo desde la acción del usuario hasta el resultado final.

**Formato**:
```markdown
1. El usuario [acción]
2. El frontend [proceso]
3. Se ejecuta [validación/proceso]
4. Se envía [request/alerta]
5. El backend [procesa]
6. Se actualiza [base de datos]
7. El frontend [refleja resultado]
```

**Nota**: Solo incluir pasos que realmente aplican al cambio documentado.

---

### 7. Archivos afectados

**Pregunta guía**: ¿Qué archivos se tocaron?

**Contenido esperado**: Lista de archivos modificados con descripción de su rol.

**Formato**:
```markdown
- `ruta/archivo.ts`: [descripción del rol y qué hace]
```

**Regla**: No inventar archivos — solo incluir los que realmente fueron modificados.

---

### 8. Impacto en frontend

**Áreas a cubrir**:
- Pantallas y páginas
- Componentes React/Vue/Angular
- Formularios y validaciones
- Estado local o global
- Navegación y rutas
- UI/UX y estilos
- Renderizado y performance
- Llamadas desde cliente (API, RPC)

**Si no hubo cambios**: Escribir `No se detectaron cambios en frontend.`

---

### 9. Impacto en backend/API

**Áreas a cubrir**:
- Endpoints REST/GraphQL
- Server Actions (Next.js)
- Controllers
- Services y lógica de negocio
- Routers y middlewares
- Validaciones y sanitización
- Integraciones externas (APIs de terceros)
- Manejo de errores

**Si no hubo cambios**: Escribir `No se detectaron cambios en backend/API.`

---

### 10. Impacto en base de datos

**Áreas a cubrir**:
- Modelos/Entidades
- Tablas y esquemas
- Migraciones
- Relaciones entre tablas
- Índices y performance
- Constraints y validaciones
- Queries y operaciones
- Seeds y datos iniciales

**Si no hubo cambios**: Escribir `No se detectaron cambios en base de datos.`

---

### 11. Librerías o herramientas involucradas

**Información por cada librería/herramineta**:
- Nombre y versión
- Para qué sirve
- Dónde se usa
- Por qué se incorporó
- Qué problema resuelve

**Si no hubo**: Escribir `No se incorporaron nuevas librerías o herramientas.`

---

### 12. Decisiones técnicas

**Incluir cuando aplique**:
- Ventajas de la solución elegida
- Trade-offs considerados
- Alternativas evaluadas y por qué se descartaron
- Motivo de la elección final

**Formato sugerido**:
```markdown
- **Decisión**: [descripción]
  - **Ventaja**: [beneficio]
  - **Trade-off**: [compromiso aceptado]
  - **Alternativa considerada**: [opción no elegida y motivo]
```

---

### 13. Riesgos, validaciones o puntos pendientes

**Categorías**:
- Posibles errores o bugs conocidos
- Casos borde no cubiertos
- Pruebas necesarias o pendientes
- Validaciones faltantes
- Deuda técnica heredada
- Mejoras futuras recomendadas

---

### 14. Resumen para recordar

**Propósito**: Consulta rápida para refrescar memoria.

**Contenido**: Explicación corta, clara y práctica (2-4 oraciones) que permita:
- Entender rápidamente de qué trata el cambio
- Recordar la lógica principal
- Identificar dónde profundizar si es necesario

**Ejemplo**:
> "Se implementó un sistema de caché en las consultas de productos usando Redis. Esto redujo el tiempo de respuesta de 800ms a 50ms. El caché se invalida automáticamente cuando se modifica un producto."

---

## Ejemplo completo

Ver: [examples/example-output.md](./example-output.md)

---

## Notas

- **Idioma**: Preferentemente español, ajustar al idioma del proyecto/usuario
- **Detalle**: Equilibrar exhaustividad con utilidad — no detallar en exceso cambios pequeños
- **Veracidad**: Usar siempre `git diff` como fuente de verdad
- **Separación**: Mantener claras las diferentes capas (frontend, backend, BD)