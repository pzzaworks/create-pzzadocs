import { builtinModules } from 'node:module';

const MAX_LENGTH = 214;

/** Lowercase, URL-safe characters only, with an optional scope. Matches what the npm registry accepts for new packages. */
const NAME_PATTERN = /^(?:@[a-z0-9-][a-z0-9-._]*\/)?[a-z0-9-][a-z0-9-._]*$/;

const RESERVED_NAMES = new Set(['node_modules', 'favicon.ico']);

/** Returns why `name` is not a valid npm package name, or undefined when it is valid. */
export function validatePackageName(name: string): string | undefined {
  if (name.length === 0) {
    return 'Package name cannot be empty.';
  }
  if (name.length > MAX_LENGTH) {
    return `Package name cannot be longer than ${MAX_LENGTH} characters.`;
  }
  if (name.trim() !== name) {
    return 'Package name cannot start or end with spaces.';
  }
  if (name !== name.toLowerCase()) {
    return 'Package name must be lowercase.';
  }
  if (name.startsWith('.') || name.startsWith('_')) {
    return 'Package name cannot start with a period or an underscore.';
  }
  if (RESERVED_NAMES.has(name) || builtinModules.includes(name)) {
    return `"${name}" is a reserved name.`;
  }
  if (!NAME_PATTERN.test(name)) {
    return 'Package name can only contain lowercase letters, digits, hyphens, periods and underscores.';
  }
  return undefined;
}

/** Best-effort conversion of a directory name into a package name, for example "My Docs" to "my-docs". */
export function toPackageName(directoryName: string): string {
  return directoryName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/^[._]+/, '')
    .replace(/[^a-z0-9-._]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_LENGTH);
}
