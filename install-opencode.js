#!/usr/bin/env node

/**
 * dev-docs-skill - OpenCode Installation Script
 * Instala el comando /dev-docs en un proyecto para generar documentación técnica
 */

const fs = require('fs');
const path = require('path');
const process = require('process');

const SOURCE_DIR = path.join(__dirname, 'opencode');
const TARGET_DIR = process.cwd();

const SOURCE_COMMAND = path.join(SOURCE_DIR, '.opencode', 'commands', 'dev-docs.md');
const TARGET_COMMAND = path.join(TARGET_DIR, '.opencode', 'commands', 'dev-docs.md');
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
  if (!fs.existsSync(SOURCE_COMMAND)) {
    logError(`No se encontró el archivo fuente: ${SOURCE_COMMAND}`);
    log('Asegúrate de estar en el directorio del proyecto dev-docs-skill');
    process.exit(1);
  }
  return true;
}

// Crear directorio .opencode/commands si no existe
function ensureTargetDir() {
  const targetDir = path.dirname(TARGET_COMMAND);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
    logSuccess(`Creado directorio: ${path.relative(TARGET_DIR, targetDir)}`);
  }
}

// Crear docs/implementations si no existe
function ensureDocsDir() {
  if (!fs.existsSync(TARGET_DOCS)) {
    fs.mkdirSync(TARGET_DOCS, { recursive: true });
    logSuccess(`Creado directorio: docs/implementations/`);
  }
}

// Copiar archivo de comando
function copyCommandFile() {
  // Verificar si el archivo ya existe
  if (fs.existsSync(TARGET_COMMAND)) {
    if (!forceFlag) {
      logWarning(`Ya existe un archivo de comando en: ${path.relative(TARGET_DIR, TARGET_COMMAND)}`);
      log('Usa --force para sobrescribir');

      // Preguntar al usuario
      const readline = require('readline');
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      return new Promise((resolve) => {
        rl.question('¿Deseas sobrescribir el archivo existente? (s/n): ', (answer) => {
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
    fs.copyFileSync(SOURCE_COMMAND, TARGET_COMMAND);
    logSuccess(`Copiado: .opencode/commands/dev-docs.md`);
  }

  doCopy();
  return Promise.resolve(true);
}

// Función principal
async function main() {
  console.log(`
${colors.bright}═══════════════════════════════════════════════════════════${colors.reset}
${colors.bright}  Dev Docs Skill - Instalación para OpenCode${colors.reset}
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
    ensureTargetDir();
    ensureDocsDir();

    // Copiar archivo de comando
    logStep('3', 'Instalando comando /dev-docs...');
    const shouldContinue = await copyCommandFile();

    if (shouldContinue) {
      // Finalizar
      logStep('4', 'Instalación completada');
      console.log(`
${colors.green}═══════════════════════════════════════════════════════════${colors.reset}
${colors.green}  ¡Dev Docs Skill instalado correctamente!${colors.reset}
${colors.green}═══════════════════════════════════════════════════════════${colors.reset}

${colors.bright}Próximos pasos:${colors.reset}

  1. Abre OpenCode en tu proyecto:
     ${colors.cyan}opencode .${colors.reset}

  2. Ejecuta el comando:
     ${colors.yellow}/dev-docs${colors.reset}

  3. La IA analizará los cambios recientes y te guiará para
     generar documentación técnica de tu implementación.

${colors.bright}Archivos instalados:${colors.reset}
  - .opencode/commands/dev-docs.md
  - docs/implementations/ (directorio)

${colors.bright}Documentación:${colors.reset}
  Ver docs/implementation-template.md para ver la plantilla
  de documentación que se generará.

`);
    }
  } catch (error) {
    logError(`Error durante la instalación: ${error.message}`);
    process.exit(1);
  }
}

// Ejecutar
main();