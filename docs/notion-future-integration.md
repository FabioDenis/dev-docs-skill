# Integración Futura con Notion

## Estado actual

Esta versión (v0.1.0) genera documentación exclusivamente en Markdown local.

La integración con Notion está planificada para una versión futura.

---

## Visión

La skill deberá poder sincronizar la documentación generada con una base de datos de Notion, permitiendo:
- Visibilidad centralizada del conocimiento técnico
- Facilidad de búsqueda y navegación
- Colaboración en equipo
- Actualización de documentación existente

---

## Propuesta de implementación

### Arquitectura

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Usuario   │────>│  Dev Docs    │────>│   Notion    │
│  /dev-docs  │     │    Skill     │     │    API      │
└─────────────┘     └──────────────┘     └─────────────┘
                           │
                           v
                    ┌──────────────┐
                    │  Markdown    │
                    │  Local       │
                    └──────────────┘
```

### Flujo propuesto

1. Usuario ejecuta `/dev-docs`
2. La skill genera documentación Markdown local
3. La skill pregunta: "¿También querés guardar en Notion?"
4. Si el usuario acepta, se sincroniza con la base de datos de Notion

### Configuración

La integración requerirá configuración del usuario:

```env
NOTION_API_KEY=secret_...
NOTION_DATABASE_ID=...
NOTION_PAGE_PARENT_ID=...
```

### Base de datos de Notion

Estructura sugerida para la base de datos de documentación:

| Propiedad | Tipo | Descripción |
|-----------|------|-------------|
| Title | Title | Título de la implementación |
| Fecha | Date | Fecha de creación |
| Tipo | Select | functionality, bugfix, refactor, integration, architecture |
| Estado | Select | draft, reviewed, updated |
| Proyecto | Text | Nombre del proyecto |
| Tags | Multi-select |Etiquetas personalizadas |
| Resumen | Text | Resumen corto |
| Archivo Local | URL | Link al archivo Markdown |

---

## Consideraciones técnicas

### Rate limits
- Notion API tiene límites de tasa (3 requests por segundo)
- Necesidad de manejar reintentos y colas

### Autenticación
- Token de integración de Notion
- Permisos de lectura/escritura en la base de datos

### Sincronización
- Estrategia de actualización: crear nuevo vs. actualizar existente
- Manejo de conflictos si se-edita manualmente en Notion

---

## Tareas pendientes para implementación

- [ ] Investigar Notion API más recientes
- [ ] Diseñar esquema de base de datos
- [ ] Implementar cliente de Notion
- [ ] Crear comando de sincronización
- [ ] Manejar conflictos de edición
- [ ] Agregar configuraciones de usuario
- [ ] Testing de integración
- [ ] Documentar configuración

---

## Alternativas consideradas

| Alternativa | Pros | Contras |
|-------------|------|----------|
| Notion API directa | Control total, sin limitaciones | Complejo, gestión de rate limits |
| GitBook | Hosting automático, búsqueda | Menos flexibility, costos |
| Confluence | Integración enterprise | Complejo, costoso |
| GitHub Wiki | Integrado con repositorio | Limitado, sin búsqueda avanzada |

---

## Próximos pasos

1. **Release v0.1.0**: Markdown local (actual)
2. **Release v0.2.0**: Agregar configuración de Notion
3. **Release v0.3.0**: Sincronización básica
4. **Release v1.0.0**: Sincronización completa con testing

---

## Feedback

Si tenés ideas o sugerencias sobre cómo debería funcionar la integración con Notion, por favor abrí un issue en el repositorio.

---

*Última actualización: Mayo 2026*