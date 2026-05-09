# Dev Docs Skill

> Genera documentación técnica pedagógica desde cambios recientes de código.

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D14-brightgreen)](https://nodejs.org/)
[![OpenCode](https://img.shields.io/badge/Platform-OpenCode-blue)](https://opencode.ai/)
[![Claude Code](https://img.shields.io/badge/Platform-Claude%20Code-purple)](https://claude.com/claude-code)

</div>

---

## Problema que resuelve

Muchos desarrolladores implementan funcionalidades, fixes o integraciones y luego olvidan cómo funcionan técnicamente. Esta skill ayuda a generar una **memoria técnica del sistema** mientras se desarrolla.

En lugar de un changelog simple, generás documentación pedagógica que explica:
- Qué se estaba desarrollando y por qué
- Cómo funcionaba antes vs. cómo funciona ahora
- Qué archivos se tocaron y su rol
- Decisiones técnicas y sus razones
- Riesgos y puntos pendientes
- Resumen para consultar en el futuro

---

## Características

- ✅ **Comando manual**: Solo genera documentación cuando vos lo pedís (`/dev-docs`)
- ✅ **Detección inteligente**: Identifica múltiples trabajos recientes
- ✅ **Pedagogía técnica**: Explica el "cómo" y el "por qué", no solo el "qué"
- ✅ **Separación por capas**: Frontend, backend, API, base de datos claramente diferenciados
- ✅ **Markdown local**: Sin configuración, sin APIs externas, sin bases de datos
- ✅ **Compatible con OpenCode y Claude Code**
- ✅ **Instalación simple**: Un solo comando
- 🚧 **Notion** (futuro): Sincronización futura planificada

---

## Compatibilidad

| Plataforma | Estado | Versión mínima |
|------------|--------|----------------|
| **OpenCode** | ✅ Soportado | 1.0+ |
| **Claude Code** | ✅ Soportado | 1.0+ |
| **Markdown local** | ✅ Salida inicial | - |
| **Notion** | 🚧 Futuro | - |

---

## Instalación

### Opción 1: Instalación global con npx (recomendado)

```bash
# Para OpenCode
npx github:FabioDenis/dev-docs-skill

# Para Claude Code
npx github:FabioDenis/dev-docs-skill install-claude
```

### Opción 2: Clonar y usar directamente

```bash
# Clonar el repositorio
git clone https://github.com/FabioDenis/dev-docs-skill.git
cd dev-docs-skill

# Instalar para OpenCode
node install-opencode.js

# O para Claude Code
node install-claude.js
```

### Opción 3: Instalar como dependencia de proyecto

```bash
npm install --save-dev dev-docs-skill

# OpenCode
npm run install:opencode

# Claude Code
npm run install:claude
```

---

## Uso

### Después de instalar

1. Abrí tu proyecto en **OpenCode** o ejecutá tu prompt en **Claude Code**
2. Escribí el comando:

```
/dev-docs
```

3. La IA analizará los cambios recientes
4. Te preguntará cuál trabajo documentar (si hay múltiples)
5. Generará la documentación y la guardará en `docs/implementations/`

### Opciones de respuesta

| Tu respuesta | Acción |
|--------------|--------|
| `1`, `2`, etc. | Documenta solo ese trabajo |
| `todos separados` | Genera un documento por cada trabajo |
| `uno consolidado` | Un documento con todos los cambios |
| `n` / `ninguno` | Cancela la operación |

---

## Estructura de archivos

```
tu-proyecto/
├── .opencode/                 # (OpenCode)
│   └── commands/
│       └── dev-docs.md       # Comando instalado
├── .claude/                   # (Claude Code)
│   └── skills/
│       └── dev-docs/
│           └── SKILL.md       # Skill instalada
├── docs/
│   └── implementations/      # 📁 Documentación generada
│       ├── 2026-05-09-expenses-module.md
│       ├── 2026-05-09-auth-fix.md
│       └── ...
└── [tu código fuente]
```

---

## Ejemplo de documentación generada

```markdown
# Implementación del Módulo de Gastos

## 1. Contexto
Se estaba trabajando en el módulo de gestión de gastos del panel de administración.

## 2. Objetivo
Permitir a los usuarios registrar, editar y eliminar gastos categorizados.

## 3. Cómo funcionaba antes
No existía una implementación previa para esta funcionalidad.

## 4. Qué se modificó
- Nueva tabla `Expense` en base de datos
- API endpoints para CRUD
- Componentes de formulario y lista
- Integración con librería de gráficos

## 5. Cómo funciona ahora técnicamente
[Descripción técnica del nuevo funcionamiento]

## 6. Flujo técnico
1. El usuario navega a la pantalla de gastos
2. Completa el formulario con categoría, monto, descripción
3. El frontend valida los datos
4. Envía POST al endpoint /api/expenses
5. El backend crea el registro en la base de datos
6. Retorna el objeto creado
7. El frontend actualiza la lista de gastos

## 7. Archivos afectados
- `src/app/expenses/page.tsx`: Pantalla principal de gastos
- `src/app/api/expenses/route.ts`: Endpoints de la API
- `prisma/schema.prisma`: Modelo de datos

## 8-14. [Continúa con todas las secciones...]
```

**Ver ejemplo completo**: [examples/example-output.md](./examples/example-output.md)

---

## Comandos disponibles

### Flags

| Flag | Descripción |
|------|-------------|
| `--force` | Sobrescribir archivos existentes sin preguntar |

### Instalación

```bash
# OpenCode
node install-opencode.js
node install-opencode.js --force

# Claude Code
node install-claude.js
node install-claude.js --force
```

---

## Configuración

No se requiere configuración adicional para la versión inicial.

Los valores por defecto son:
- **Ubicación de documentación**: `docs/implementations/`
- **Idioma**: Español (ajustable al proyecto)
- **Formato de archivo**: Markdown (`.md`)

---

## Desarrollo

### Estructura del proyecto

```
dev-docs-skill/
├── install-opencode.js        # Instalador OpenCode
├── install-claude.js          # Instalador Claude Code
├── package.json               # Configuración npm
├── opencode/                  # Comando para OpenCode
│   └── .opencode/
│       └── commands/
│           └── dev-docs.md
├── claude/                    # Skill para Claude Code
│   └── .claude/
│       └── skills/
│           └── dev-docs/
│               └── SKILL.md
├── docs/                      # Documentación del proyecto
│   ├── implementation-template.md
│   ├── notion-future-integration.md
│   └── architecture.md
└── examples/                  # Ejemplos
    ├── example-output.md
    └── example-workflow.md
```

### Scripts

```bash
npm run install:opencode   # Instalar en OpenCode
npm run install:claude     # Instalar en Claude Code
```

---

## Roadmap

- [x] v0.1.0 - Markdown local, OpenCode, Claude Code
- [ ] v0.2.0 - Configuración de Notion (preparado pero no implementado)
- [ ] v0.3.0 - Sincronización básica con Notion
- [ ] v1.0.0 - Release estable con tests

**Ver detalles**: [docs/notion-future-integration.md](./docs/notion-future-integration.md)

---

## Contributing

1. Fork del repositorio
2. Crear una rama (`git checkout -b feature/nueva-feature`)
3. Commit de tus cambios (`git commit -am 'Agregar nueva feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Crear un Pull Request

---

## Licencia

MIT License - ver [LICENSE](./LICENSE) para detalles.

---

## Autor

**Fabio Denis**

- GitHub: [@fabiodenis](https://github.com/fabiodenis)
- LinkedIn: [Fabio Denis](https://linkedin.com/in/fabiodenis)

---

## Preguntas frecuentes

### ¿Necesito un repositorio git?

Sí, la skill funciona analizando `git diff`, `git status` y `git log`. Si tu proyecto no tiene git, no podrá detectar cambios.

### ¿Puedo usar la skill en proyectos que ya tienen cambios?

Sí, ejecutá `/dev-docs` y la IA analizará todos los cambios pendientes (no commiteados).

### ¿La documentación se genera automáticamente?

No, solo cuando vos ejecutás `/dev-docs`. No hay trigger automático.

### ¿Qué pasa si tengo muchos archivos modificados?

La IA te preguntará si querés documentar todos juntos ("uno consolidado") o por separado ("todos separados").

### ¿Puedo editar la documentación generada?

Sí, son archivos Markdown comunes. Podés editarlos para agregar más contexto.

---

## Recursos

- [Documentación completa de la plantilla](./docs/implementation-template.md)
- [Arquitectura del proyecto](./docs/architecture.md)
- [Ejemplo de documentación](./examples/example-output.md)
- [Flujo de trabajo](./examples/example-workflow.md)