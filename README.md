# create-pzzadocs

Create a Next.js docs site with [PzzaDocs](https://github.com/pzzaworks/pzza-docs), the MDX documentation framework for Next.js, in one command.

[![npm version](https://img.shields.io/npm/v/create-pzzadocs.svg)](https://www.npmjs.com/package/create-pzzadocs)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D22.12.0-brightgreen)](https://nodejs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Documentation](https://docs.pzza.works) · [PzzaDocs](https://github.com/pzzaworks/pzza-docs) · [Discussions](https://github.com/pzzaworks/create-pzzadocs/discussions)

## Requirements

- Node.js 22.12 or newer
- npm, pnpm, Yarn or Bun

## Usage

```bash
# npm
npx create-pzzadocs my-docs

# pnpm
pnpm create pzzadocs my-docs

# yarn
yarn create pzzadocs my-docs

# bun
bun create pzzadocs my-docs
```

Then start the development server and open [http://localhost:3000](http://localhost:3000), which redirects to `/docs`:

```bash
cd my-docs
npm run dev
```

Dependencies are installed with the package manager that ran the command, detected from the `npm_config_user_agent` environment variable it sets. Without a recognisable value, npm is used. The "Next steps" printed at the end use the same package manager.

## Options

Run it without arguments to answer each question interactively. Prompts are skipped automatically when the terminal is not interactive.

```bash
# No questions asked: create ./docs and install dependencies
npx create-pzzadocs docs --yes

# Create the files only and install later
npx create-pzzadocs my-docs --no-install

# Install with a specific package manager
npx create-pzzadocs my-docs --package-manager pnpm
```

| Flag | Description |
| --- | --- |
| `[directory]` | Where to create the site (default `my-docs`). It must not exist yet or be empty. |
| `-y`, `--yes` | Skip every prompt and use the defaults |
| `--no-install`, `--skip-install` | Do not install dependencies |
| `--package-manager <name>` | `npm`, `pnpm`, `yarn` or `bun` |
| `-v`, `--version` | Print the version |
| `-h`, `--help` | Show help |

The directory name becomes the `name` in `package.json`. If it is not a valid npm package name, a valid one is suggested (and used as is with `--yes`).

## What's included

The generated project is a Next.js 16 App Router app wired up exactly as the [PzzaDocs installation guide](https://docs.pzza.works/getting-started/installation) describes:

```
my-docs/
├── app/
│   ├── layout.tsx                 # fonts, stylesheet, RootProvider
│   ├── page.tsx                   # redirects / to /docs
│   ├── docs/
│   │   ├── layout.tsx             # DocsLayout (header and sidebar)
│   │   └── [[...slug]]/page.tsx   # DocsPage for every doc
│   ├── api/search/route.ts        # search index
│   ├── llms.txt/route.ts          # page index for assistants
│   ├── llms-full.txt/route.ts     # every page as Markdown
│   └── llms.mdx/[[...slug]]/route.ts  # one page as Markdown
├── content/docs/                  # starter pages and meta.json files
├── lib/source.ts                  # createSource(config)
├── docs.config.ts                 # defineConfig
├── next.config.ts
├── proxy.ts                       # serves /docs/<page>.mdx
├── eslint.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

The starter pages explain how the project is organised, how to configure it, how to add and order pages, and how to use the built-in components.

The generated `package.json` has these scripts:

| Script | What it does |
| --- | --- |
| `dev` | Starts the Next.js development server |
| `build` | Builds the site for production |
| `start` | Serves the production build |
| `lint` | Runs ESLint |
| `typecheck` | Generates Next.js route types and runs `tsc --noEmit` |

To change the site title, navigation, theme or search, edit `docs.config.ts`. The [PzzaDocs docs](https://docs.pzza.works) cover every option.

## Development

```bash
git clone https://github.com/pzzaworks/create-pzzadocs.git
cd create-pzzadocs
npm install
```

| Command | What it does |
| --- | --- |
| `npm run build` | Bundles the CLI into `dist/` with tsup |
| `npm run dev` | Rebuilds on change |
| `npm run typecheck` | Runs `tsc --noEmit` |
| `npm run lint` | Runs ESLint on `src/` (`npm run lint:fix` to fix) |
| `npm run format:check` | Checks formatting with Prettier (`npm run format` to write) |

To try a local build, run the bundled CLI against a new folder outside the repository:

```bash
npm run build
node dist/index.js ../my-docs --yes --no-install
```

The CLI copies the files in [`template/`](template) into the new folder, so changes to the generated project belong there.

## Related

- [pzza-docs](https://github.com/pzzaworks/pzza-docs) - the `pzzadocs` package the generated site is built on

## Community

Questions and ideas are welcome in [GitHub Discussions](https://github.com/pzzaworks/create-pzzadocs/discussions). Report bugs in [Issues](https://github.com/pzzaworks/create-pzzadocs/issues). Issues with the framework itself belong in [pzza-docs](https://github.com/pzzaworks/pzza-docs/issues). Report security vulnerabilities privately through [GitHub's vulnerability reporting](https://github.com/pzzaworks/create-pzzadocs/security/advisories/new), never in public issues.

Before opening a pull request, read the [contributing guide](https://github.com/pzzaworks/.github/blob/main/CONTRIBUTING.md).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
