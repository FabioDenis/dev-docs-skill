#!/usr/bin/env node

/**
 * dev-docs-skill - Claude Code Installation Script
 * Instala la skill /dev-docs en un proyecto para generar documentación técnica
 */

const fs = require('fs');
const path = require('path');
const process = require('process');

const SOURCE_DIR = path.join(__dirname, 'claude');
const TARGET_DIR = process.cwd();

const SOURCE_SKILL = path.join(SOURCE_DIR, '.claude', 'skills', 'dev-docs', 'SKILL.md');
const TARGET_SKILL_DIR = path.join(TARGET_DIR, '.claude', 'skills', 'dev-docs');
const TARGET_SKILL = path.join(TARGET_SKILL_DIR, 'SKILL.md');
const TARGET_DOCS = path.join(TARGET_DIR, 'docs', 'implementations');

// Verificar si se usaron argumentos
const forceFlag = process.argv.includes('--force');

// Mensajes de consola con colores
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  red: '\x1b[31m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(step, message) {
  console.log(`\n${colors.cyan}[${step}]${colors.reset} ${message}`);
}

function logSuccess(message) {
  console.log(`  ${colors.green}✓${colors.reset} ${message}`);
}

function logWarning(message) {
  console.log(`  ${colors.yellow}⚠${colors.reset} ${message}`);
}

function logError(message) {
  console.log(`  ${colors.red}✗${colors.reset} ${message}`);
}

// Verificar que el archivo fuente existe
function checkSourceExists() {
  if (!fs.existsSync(SOURCE_SKILL)) {
    logError(`No se encontró el archivo de skill: ${SOURCE_SKILL}`);
    log('Asegúrate de estar en el directorio del proyecto dev-docs-skill');
    process.exit(1);
  }
  return true;
}

// Crear directorio .claude/skills/dev-docs si no existe
function ensureSkillDir() {
  if (!fs.existsSync(TARGET_SKILL_DIR)) {
    fs.mkdirSync(TARGET_SKILL_DIR, { recursive: true });
    logSuccess(`Creado directorio: .claude/skills/dev-docs/`);
  }
}

// Crear docs/implementations si no existe
function ensureDocsDir() {
  if (!fs.existsSync(TARGET_DOCS)) {
    fs.mkdirSync(TARGET_DOCS, { recursive: true });
    logSuccess(`Creado directorio: docs/implementations/`);
  }
}

// Copiar archivo de skill
function copySkillFile() {
  // Verificar si la skill ya existe
  if (fs.existsSync(TARGET_SKILL)) {
    if (!forceFlag) {
      logWarning(`Ya existe una skill en: ${path.relative(TARGET_DIR, TARGET_SKILL)}`);
      log('Usa --force para sobrescribir');

      // Preguntar al usuario
      const readline = require('readline');
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      return new Promise((resolve) => {
        rl.question('¿Deseas sobrescribir la skill existente? (s/n): ', (answer) => {
          rl.close();
          if (answer.toLowerCase() === 's' || answer.toLowerCase() === 'si') {
            doCopy();
            resolve(true);
          } else {
            log('Instalación cancelada por el usuario');
            resolve(false);
          }
        });
      });
    }
  }

  function doCopy() {
    fs.copyFileSync(SOURCE_SKILL, TARGET_SKILL);
    logSuccess(`Copiado: .claude/skills/dev-docs/SKILL.md`);
  }

  doCopy();
  return Promise.resolve(true);
}

// Función principal
async function main() {
  console.log(`
${colors.bright}═══════════════════════════════════════════════════════════${colors.reset}
${colors.bright}  Dev Docs Skill - Instalación para Claude Code${colors.reset}
${colors.bright}═══════════════════════════════════════════════════════════${colors.reset}
`);

  log(`Directorio de instalación: ${colors.cyan}${TARGET_DIR}${colors.reset}`);

  try {
    // Verificar prerequisites
    logStep('1', 'Verificando archivos de instalación...');
    checkSourceExists();
    logSuccess('Archivos encontrados');

    // Crear directorios necesarios
    logStep('2', 'Preparando estructura de directorios...');
    ensureSkillDir();
    ensureDocsDir();

    // Copiar archivo de skill
    logStep('3', 'Instalando skill /dev-docs...');
    const shouldContinue = await copySkillFile();

    if (shouldContinue) {
      // Finalizar
      logStep('4', 'Instalación completada');
      console.log(`
${colors.green}═══════════════════════════════════════════════════════════${colors.reset}
${colors.green}  ¡Dev Docs Skill instalado correctamente en Claude Code!${colors.reset}
${colors.green}═══════════════════════════════════════════════════════════${colors.reset}

${colors.bright}Próximos pasos:${colors.reset}

  1. Ejecuta el comando en Claude Code:
     ${colors.yellow}Dev Docs Skill /dev-docs${colors.reset}

  2. O simplemente menciona que quieres documentar tus cambios recientes

  3. La IA analizará los cambios y te guiará para generar
     documentación técnica de tu implementación.

${colors.bright}Archivos instalados:${colors.reset}
  - .claude/skills/dev-docs/SKILL.md
  - docs/implementations/ (directorio)

${colors.bright}Nota:${colors.reset}
  En Claude Code, las skills se cargan automáticamente cuando
  detectan el comando /dev-docs o cuando el usuario menciona
  "Dev Docs Skill".

`);
    }
  } catch (error) {
    logError(`Error durante la instalación: ${error.message}`);
    process.exit(1);
  }
}

// Ejecutar
main();