import { spawn } from 'node:child_process';

import type { PackageManager } from './package-manager.js';

/** Runs `<packageManager> install` in `cwd`, streaming its output to the terminal. */
export function installDependencies(packageManager: PackageManager, cwd: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(packageManager, ['install'], {
      cwd,
      stdio: 'inherit',
      // Package managers ship as .cmd shims on Windows, which only run through a shell.
      // The command and arguments are fixed values, so nothing user-provided reaches the shell.
      shell: process.platform === 'win32',
      // A production NODE_ENV would skip devDependencies, and the site needs TypeScript to build.
      env: { ...process.env, NODE_ENV: 'development' },
    });

    child.on('error', reject);
    child.on('close', (code, signal) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(
        new Error(
          signal
            ? `${packageManager} install was terminated by ${signal}.`
            : `${packageManager} install exited with code ${code}.`
        )
      );
    });
  });
}
