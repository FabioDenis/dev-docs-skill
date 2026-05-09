# Arquitectura de Dev Docs Skill

## Visión general

```
┌─────────────────────────────────────────────────────────────────┐
│                      Dev Docs Skill                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐     │
│  │   OpenCode   │    │  Claude Code │    │  手动安装    │     │
│  │   Command    │    │    Skill     │    │  Manual Inst │     │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘     │
│         │                    │                    │             │
│         v                    v                    v             │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │              Common Documentation Logic                │    │
│  │                                                         │    │
│  │  1. Git Analysis (status, diff, log)                  │    │
│  │  2. Change Detection & Grouping                       │    │
│  │  3. Multi-workflow Handling                            │    │
│  │  4. Template Generation                                │    │
│  │  5. File Output                                         │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                 │
│         │                                                 │
│         v                                                 │
│  ┌─────────────────┐      ┌─────────────────┐               │
│  │  Markdown Files │      │  Future: Notion │               │
│  │  docs/implement │      │  Sync            │               │
│  └─────────────────┘      └─────────────────┘               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Componentes

### 1. Instaladores (Installers)

| Archivo | Plataforma | Descripción |
|---------|------------|-------------|
| `install-opencode.js` | OpenCode | Copia comando a `.opencode/commands/` |
| `install-claude.js` | Claude Code | Copia skill a `.claude/skills/dev-docs/` |

**Responsabilidades**:
- Verificar archivos fuentes
- Crear estructura de directorios
- Copiar archivos de configuración
- Crear directorio `docs/implementations/`
- Manejar flag `--force` para sobrescritura
- Mostrar instrucciones de uso

### 2. Comandos y Skills

| Ubicación | Plataforma | Formato |
|-----------|------------|---------|
| `opencode/.opencode/commands/dev-docs.md` | OpenCode | Comando slash |
| `claude/.claude/skills/dev-docs/SKILL.md` | Claude Code | Skill con frontmatter |

**Responsabilidades**:
- Definir comportamiento de la IA
- Especificar flujo de ejecución
- Proporcionar plantilla de documentación
- Establecer reglas de calidad

### 3. Plantillas (Templates)

| Archivo | Propósito |
|---------|------------|
| `docs/implementation-template.md` | Referencia completa de la plantilla |
| `docs/architecture.md` | Este archivo |

### 4. Documentación generada

| Directorio | Descripción |
|------------|-------------|
| `docs/implementations/` | Carpeta donde se guardan las documentaciones |

---

## Flujo de ejecución

### OpenCode

```
Usuario: /dev-docs
    │
    v
┌────────────────────────────────────┐
│ OpenCode detecta comando /dev-docs │
└────────────────────────────────────┘
    │
    v
┌────────────────────────────────────┐
│ Carga dev-docs.md                  │
│ (configuración del comando)        │
└────────────────────────────────────┘
    │
    v
┌────────────────────────────────────┐
│ IA ejecuta análisis:              │
│ - git status                      │
│ - git diff                        │
│ - git diff --staged               │
│ - git log --oneline -10           │
└────────────────────────────────────┘
    │
    v
┌────────────────────────────────────┐
│ Detecta trabajos recientes        │
└────────────────────────────────────┘
    │
    ├─→ Un solo trabajo ──> Generar documentación
    │
    └─→ Múltiples trabajos ─> Preguntar al usuario
        │
        ├─→ [número] ─> Documentar trabajo n
        ├─→ "todos separados" ─> Docs independientes
        └─→ "uno consolidado" ─> Un doc con todo
```

### Claude Code

```
Usuario: /dev-docs o "Dev Docs Skill"
    │
    v
┌────────────────────────────────────┐
│ Claude Code carga SKILL.md        │
└────────────────────────────────────┘
    │
    v
    [Resto del flujo similar a OpenCode]
```

---

## Estructura de archivos

```
dev-docs-skill/
├── install-opencode.js          # Instalador para OpenCode
├── install-claude.js            # Instalador para Claude Code
├── package.json                 # Configuración npm
├── LICENSE                      # MIT License
├── .gitignore                   # Archivos ignorados
│
├── opencode/                    # Configuración OpenCode
│   └── .opencode/
│       └── commands/
│           └── dev-docs.md      # Comando /dev-docs
│
├── claude/                      # Configuración Claude Code
│   └── .claude/
│       └── skills/
│           └── dev-docs/
│               └── SKILL.md     # Skill para Claude
│
├── docs/                        # Documentación del proyecto
│   ├── implementation-template.md
│   ├── notion-future-integration.md
│   ├── architecture.md
│   └── (generated)/
│       └── *.md                 # Documentaciones generadas
│
└── examples/                    # Ejemplos
    ├── example-output.md
    └── example-workflow.md
```

---

## Decisiones de diseño

### 1. Sin dependencias externas

**Razón**: Mantener la skill lo más portable posible.
- Scripts usan solo `fs`, `path`, `process`, `readline`
- No hay `package.json` dependencies en la skill misma
- Funciona en cualquier proyecto Node.js

### 2. Markdown como formato inicial

**Razón**: Máxima portabilidad y cero configuración.
- Sin base de datos
- Sin APIs externas
- Sin credenciales
- Git-friendly (diff, merge, revisión)

### 3. Dos instaladores separados

**Razón**: OpenCode y Claude Code tienen estructuras diferentes.
- OpenCode usa comandos en `.opencode/commands/`
- Claude Code usa skills en `.claude/skills/`
- Permite instalación independiente o dual

### 4. Confirmación de usuario antes de generar

**Razón**: Evitar documentación no deseada.
- La IA pregunta antes de generar
- Permite seleccionar qué trabajo documentar
- Evita垃圾 (basura) en el repositorio

---

## Extensibilidad futura

### Integración con Notion

La skill está diseñada para permitir sincronización futura:
- Estructura de datos independiente de la plataforma
- Separación clara entre generación y almacenamiento
- Plantilla de documentación compatible con ambos backends

### Otros backends posibles

- **Confluence**: Similar a Notion
- **GitBook**: Generar desde Markdown existente
- **Base de datos**: PostgreSQL, SQLite
- **API REST**: Endpoints propios

---

## Testing

### Tests necesarios

- [ ] Instalación en proyecto nuevo (OpenCode)
- [ ] Instalación en proyecto nuevo (Claude Code)
- [ ] Sobrescritura con flag `--force`
- [ ] Manejo de respuesta del usuario (número)
- [ ] Manejo de "todos separados"
- [ ] Manejo de "uno consolidado"
- [ ] Creación de directorio docs/implementations
- [ ] Generación de archivo con nombre correcto
- [ ] Plantilla aplicada correctamente

---

## Mantenimiento

### Actualización de la skill

Para actualizar en un proyecto:
```bash
# OpenCode
npx dev-docs-skill --force

# Claude Code
npx dev-docs-install-claude --force
```

---

*Documento generado: Mayo 2026*
*Versión: 0.1.0*