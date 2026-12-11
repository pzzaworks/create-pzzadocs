import { readdirSync, statSync } from 'node:fs';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Shipped next to `dist/` in the published package. */
const TEMPLATE_DIR = fileURLToPath(new URL('../template', import.meta.url));

/** npm never publishes files named `.gitignore`, so the template stores them under another name. */
const RENAMED_FILES: Readonly<Record<string, string>> = {
  _gitignore: '.gitignore',
};

/** Entries that can already sit in a target directory without counting as content. */
const IGNORABLE_ENTRIES = new Set(['.git', '.DS_Store', 'Thumbs.db']);

export type TargetState = 'missing' | 'empty' | 'not-empty' | 'not-a-directory';

function isErrnoException(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && 'code' in error;
}

export function inspectTarget(targetDir: string): TargetState {
  try {
    if (!statSync(targetDir).isDirectory()) {
      return 'not-a-directory';
    }
  } catch (error) {
    if (isErrnoException(error) && error.code === 'ENOENT') {
      return 'missing';
    }
    throw error;
  }
  const entries = readdirSync(targetDir);
  return entries.every((entry) => IGNORABLE_ENTRIES.has(entry)) ? 'empty' : 'not-empty';
}

async function setPackageName(targetDir: string, packageName: string): Promise<void> {
  const file = path.join(targetDir, 'package.json');
  const manifest: unknown = JSON.parse(await readFile(file, 'utf8'));
  if (typeof manifest !== 'object' || manifest === null || Array.isArray(manifest)) {
    throw new Error('The template package.json is not a JSON object.');
  }
  const updated: Record<string, unknown> = { ...manifest, name: packageName };
  await writeFile(file, `${JSON.stringify(updated, null, 2)}\n`);
}

/**
 * Copies the template into `targetDir` (missing or empty) and names the package. When anything
 * fails, the entries written so far are removed again so the directory is left as it was found.
 */
export async function scaffold(targetDir: string, packageName: string): Promise<void> {
  const createdTarget = inspectTarget(targetDir) === 'missing';
  await mkdir(targetDir, { recursive: true });

  const written: string[] = [];
  try {
    for (const entry of await readdir(TEMPLATE_DIR)) {
      const destination = path.join(targetDir, RENAMED_FILES[entry] ?? entry);
      written.push(destination);
      await cp(path.join(TEMPLATE_DIR, entry), destination, {
        recursive: true,
        errorOnExist: true,
        force: false,
      });
    }
    await setPackageName(targetDir, packageName);
  } catch (error) {
    if (createdTarget) {
      await rm(targetDir, { recursive: true, force: true });
    } else {
      await Promise.all(
        written.map((destination) => rm(destination, { recursive: true, force: true }))
      );
    }
    throw error;
  }
}
