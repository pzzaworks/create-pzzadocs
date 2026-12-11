import { readFileSync } from 'node:fs';
import path from 'node:path';

import * as p from '@clack/prompts';
import pc from 'picocolors';

import { CliError, DEFAULT_DIRECTORY, HELP_TEXT, parseCliArgs, type CliOptions } from './args.js';
import { installDependencies } from './install.js';
import {
  detectPackageManager,
  installCommand,
  runScriptCommand,
  type PackageManager,
} from './package-manager.js';
import { toPackageName, validatePackageName } from './package-name.js';
import { inspectTarget, scaffold, type TargetState } from './scaffold.js';

const DEV_URL = 'http://localhost:3000';

function readVersion(): string {
  const manifest: unknown = JSON.parse(
    readFileSync(new URL('../package.json', import.meta.url), 'utf8')
  );
  if (typeof manifest === 'object' && manifest !== null && 'version' in manifest) {
    return String(manifest.version);
  }
  throw new Error('Could not read the create-pzzadocs version.');
}

/** Ends the run when a prompt is cancelled with Ctrl+C or Escape. */
function answered(value: string | symbol): string;
function answered(value: boolean | symbol): boolean;
function answered(value: string | boolean | symbol): string | boolean {
  if (typeof value === 'symbol') {
    p.cancel('Cancelled. Nothing was created.');
    process.exit(1);
  }
  return value;
}

function targetProblem(state: TargetState, directory: string): string | undefined {
  if (state === 'not-a-directory') {
    return `${directory} already exists and is not a directory.`;
  }
  if (state === 'not-empty') {
    return `${directory} is not empty. Pick a new directory or empty this one first.`;
  }
  return undefined;
}

async function askDirectory(): Promise<string> {
  const value = await p.text({
    message: 'Where should the docs site be created?',
    placeholder: DEFAULT_DIRECTORY,
    defaultValue: DEFAULT_DIRECTORY,
    validate: (input) => {
      const directory = input?.trim() || DEFAULT_DIRECTORY;
      return targetProblem(inspectTarget(path.resolve(directory)), directory);
    },
  });
  return answered(value).trim() || DEFAULT_DIRECTORY;
}

async function resolvePackageName(targetDir: string, interactive: boolean): Promise<string> {
  const directoryName = path.basename(targetDir);
  if (!validatePackageName(directoryName)) {
    return directoryName;
  }

  const suggestion = toPackageName(directoryName) || DEFAULT_DIRECTORY;
  if (!interactive) {
    const problem = validatePackageName(suggestion);
    if (problem) {
      throw new CliError(
        `Cannot derive a package name from "${directoryName}": ${problem} Choose another directory name.`
      );
    }
    p.log.info(`Using ${pc.cyan(suggestion)} as the package name.`);
    return suggestion;
  }

  const value = await p.text({
    message: `"${directoryName}" is not a valid package name. What should the package be called?`,
    placeholder: suggestion,
    defaultValue: suggestion,
    validate: (input) => validatePackageName(input?.trim() || suggestion),
  });
  return answered(value).trim() || suggestion;
}

/** Quotes a path for a POSIX shell when it contains anything beyond plain path characters. */
function shellPath(value: string): string {
  return /^[\w./@-]+$/.test(value) ? value : `'${value.replace(/'/g, `'\\''`)}'`;
}

function nextSteps(targetDir: string, packageManager: PackageManager, installed: boolean): string {
  const steps: string[] = [];
  const relative = path.relative(process.cwd(), targetDir);
  if (relative) {
    steps.push(`cd ${shellPath(relative)}`);
  }
  if (!installed) {
    steps.push(installCommand(packageManager));
  }
  steps.push(runScriptCommand(packageManager, 'dev'));
  return [
    ...steps.map((step) => pc.cyan(step)),
    '',
    `Then open ${pc.underline(DEV_URL)} and start editing content/docs.`,
  ].join('\n');
}

async function run(options: CliOptions): Promise<void> {
  const interactive = !options.yes && process.stdin.isTTY === true && process.stdout.isTTY === true;

  p.intro(pc.inverse(' create-pzzadocs '));

  const directory =
    options.directory?.trim() || (interactive ? await askDirectory() : DEFAULT_DIRECTORY);
  const targetDir = path.resolve(directory);
  const problem = targetProblem(inspectTarget(targetDir), directory);
  if (problem) {
    throw new CliError(problem);
  }

  const packageName = await resolvePackageName(targetDir, interactive);
  const packageManager = options.packageManager ?? detectPackageManager();

  const install =
    options.install ??
    (interactive
      ? answered(
          await p.confirm({
            message: `Install dependencies with ${packageManager}?`,
            initialValue: true,
          })
        )
      : true);

  const spinner = p.spinner();
  spinner.start(`Creating ${packageName} in ${targetDir}`);
  try {
    await scaffold(targetDir, packageName);
  } catch (error) {
    spinner.error('Could not create the project.');
    throw error;
  }
  spinner.stop(`Created ${pc.cyan(packageName)} in ${targetDir}`);

  let installed = false;
  if (install) {
    p.log.step(`Installing dependencies with ${packageManager}`);
    try {
      await installDependencies(packageManager, targetDir);
      installed = true;
      p.log.success('Dependencies installed.');
    } catch (error) {
      p.log.error(
        `${error instanceof Error ? error.message : String(error)} The project was created; run ${pc.cyan(installCommand(packageManager))} in it to retry.`
      );
      process.exitCode = 1;
    }
  }

  p.note(nextSteps(targetDir, packageManager, installed), 'Next steps');
  p.outro(`Docs: ${pc.underline('https://docs.pzza.works')}`);
}

async function main(): Promise<void> {
  const options = parseCliArgs(process.argv.slice(2));
  if (options.help) {
    console.log(HELP_TEXT);
    return;
  }
  if (options.version) {
    console.log(readVersion());
    return;
  }
  await run(options);
}

main().catch((error: unknown) => {
  if (error instanceof CliError) {
    console.error(`${pc.red('error')} ${error.message}`);
    console.error(`Run ${pc.cyan('create-pzzadocs --help')} for usage.`);
  } else {
    console.error(error);
  }
  process.exit(1);
});
