import { parseArgs } from 'node:util';

import { isPackageManager, PACKAGE_MANAGERS, type PackageManager } from './package-manager.js';

export const DEFAULT_DIRECTORY = 'my-docs';

export interface CliOptions {
  directory?: string;
  yes: boolean;
  /** Undefined when neither `--install` nor `--no-install` / `--skip-install` was given. */
  install?: boolean;
  packageManager?: PackageManager;
  help: boolean;
  version: boolean;
}

/** A user error: printed without a stack trace, followed by a pointer to `--help`. */
export class CliError extends Error {}

export const HELP_TEXT = `Create a Next.js docs site with PzzaDocs.

Usage
  create-pzzadocs [directory] [options]

Arguments
  directory                    Where to create the site. Prompted for when omitted
                               (default: ${DEFAULT_DIRECTORY}). Must be missing or empty.

Options
  -y, --yes                    Skip every prompt and use the defaults
      --no-install             Do not install dependencies (alias: --skip-install)
      --package-manager <name> ${PACKAGE_MANAGERS.join(', ')} (default: the one running this command)
  -v, --version                Print the version
  -h, --help                   Show this help

Examples
  npx create-pzzadocs my-docs
  pnpm create pzzadocs my-docs --yes
  npx create-pzzadocs docs --no-install`;

export function parseCliArgs(argv: string[]): CliOptions {
  let parsed: ReturnType<typeof parse>;
  try {
    parsed = parse(argv);
  } catch (error) {
    throw new CliError(error instanceof Error ? error.message : String(error));
  }
  const { values, positionals } = parsed;

  if (positionals.length > 1) {
    throw new CliError(`Expected one directory, received ${positionals.length}.`);
  }

  const packageManager = values['package-manager'];
  if (packageManager !== undefined && !isPackageManager(packageManager)) {
    throw new CliError(
      `Unknown package manager "${packageManager}". Use one of: ${PACKAGE_MANAGERS.join(', ')}.`
    );
  }

  const skipInstall = values['skip-install'] === true || values.install === false;

  return {
    directory: positionals[0],
    yes: values.yes === true,
    install: skipInstall ? false : values.install,
    packageManager,
    help: values.help === true,
    version: values.version === true,
  };
}

function parse(argv: string[]) {
  return parseArgs({
    args: argv,
    allowPositionals: true,
    allowNegative: true,
    strict: true,
    options: {
      yes: { type: 'boolean', short: 'y' },
      install: { type: 'boolean' },
      'skip-install': { type: 'boolean' },
      'package-manager': { type: 'string' },
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
    },
  });
}
