// scripts/export-theme.js
const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();
const THEME_NAME = path.basename(ROOT);
const EXPORT_ROOT = path.join(ROOT, '..', '..', 'export');
const EXPORT_DIR = path.join(EXPORT_ROOT, THEME_NAME);

// Foldere și fișiere care NU trebuie exportate
const EXCLUDED = new Set([
    '.git',
    '.github',
    '.idea',
    '.vscode',
    'node_modules',
    'scripts',
    'export',
    'package.json',
    'package-lock.json',
    'vite.config.js',
    'vite.config.mjs',
    'tailwind.config.js',
    'tailwind.config.cjs',
    'postcss.config.js',
    'postcss.config.cjs',
    '.gitignore',
    '.editorconfig',
    '.eslintrc',
    '.eslintrc.js',
    '.prettierrc',
    'README.md',
    'readme.md',
]);

function removeDirRecursive(dirPath) {
    if (fs.existsSync(dirPath)) {
        fs.rmSync(dirPath, { recursive: true, force: true });
    }
}

function ensureDir(dirPath) {
    fs.mkdirSync(dirPath, { recursive: true });
}

function shouldExclude(name) {
    return EXCLUDED.has(name);
}

function copyRecursive(src, dest) {
    const stats = fs.statSync(src);

    if (stats.isDirectory()) {
        ensureDir(dest);

        const entries = fs.readdirSync(src);
        for (const entry of entries) {
            if (shouldExclude(entry)) continue;

            const srcPath = path.join(src, entry);
            const destPath = path.join(dest, entry);
            copyRecursive(srcPath, destPath);
        }
        return;
    }

    fs.copyFileSync(src, dest);
}

function main() {
    console.log(`\n[EXPORT] Theme source: ${ROOT}`);
    console.log(`[EXPORT] Export folder: ${EXPORT_DIR}\n`);

    ensureDir(EXPORT_ROOT);
    removeDirRecursive(EXPORT_DIR);
    ensureDir(EXPORT_DIR);

    const entries = fs.readdirSync(ROOT);

    for (const entry of entries) {
        if (shouldExclude(entry)) continue;

        const srcPath = path.join(ROOT, entry);
        const destPath = path.join(EXPORT_DIR, entry);

        copyRecursive(srcPath, destPath);
    }

    console.log('[EXPORT] Done.');
    console.log(`[EXPORT] Production theme ready in:\n${EXPORT_DIR}\n`);
}

main();