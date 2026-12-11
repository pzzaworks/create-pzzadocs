export const PACKAGE_MANAGERS = ['npm', 'pnpm', 'yarn', 'bun'] as const;

export type PackageManager = (typeof PACKAGE_MANAGERS)[number];

export function isPackageManager(value: string): value is PackageManager {
  return (PACKAGE_MANAGERS as readonly string[]).includes(value);
}

/**
 * Package managers describe themselves in `npm_config_user_agent` for every command they
 * launch, so `pnpm create pzzadocs` sees something like "pnpm/10.12.3 npm/? node/v22.12.0
 * darwin arm64". The first token names the tool; anything unrecognised falls back to npm.
 */
export function detectPackageManager(
  userAgent: string | undefined = process.env.npm_config_user_agent
): PackageManager {
  const name = userAgent?.trim().split(' ')[0]?.split('/')[0];
  return name && isPackageManager(name) ? name : 'npm';
}

export function installCommand(packageManager: PackageManager): string {
  return `${packageManager} install`;
}

/** npm and bun need `run` for custom scripts; pnpm and yarn accept the script name directly. */
export function runScriptCommand(packageManager: PackageManager, script: string): string {
  return packageManager === 'npm' || packageManager === 'bun'
    ? `${packageManager} run ${script}`
    : `${packageManager} ${script}`;
}
