# Supabase Cloud setup

## Environment

- OS: Windows 10, x64.
- App: React 19 with Vite 8, managed with npm in `react-app/`.
- Node.js: v24.19.0; npm: 11.17.0.
- No Supabase CLI, SDK, project configuration, or Supabase environment
  variables were present before setup.
- Docker is not used. Supabase CLI initialization only created local
  configuration; it did not start local services or modify a remote project.
- The workspace directory did not contain Git repository metadata when checked,
  so Git tracking and repository status could not be verified.

## CLI and project status

- Installed the official `supabase` npm CLI package as a development dependency
  of the Vite app, so it can be run with `npm exec -- supabase`.
- Verified CLI version: `3.1.0`.
- Initialized `react-app/supabase/config.toml` with `supabase init`.
- Authentication is **not complete**. `supabase projects list` reported that
  an access token is required.
- No Cloud projects could be listed, and the local project has **not** been
  linked. Do not select or link a project until the account owner authenticates
  and confirms which project to use.
- No personal access token, project URL, or project key was written to files.

To finish account setup, run `npm exec -- supabase login` in a terminal and
complete the CLI prompt locally. Do not share the token in chat or commit it.
Then run `npm exec -- supabase projects list`, select the intended Cloud
project, and link it from `react-app/`:

```powershell
Set-Location .\react-app
npm exec -- supabase projects list
npm exec -- supabase link --project-ref <PROJECT_REF>
npm exec -- supabase projects list
```

Confirm the chosen project reference before linking when the account lists
multiple projects.

## App configuration

Files prepared:

- `react-app/.env.example`: documents the two Vite environment variable names.
- `react-app/.gitignore`: ignores `.env` files but allows `.env.example`.
- `react-app/src/lib/supabase.js`: centralized Supabase JS client. It creates a
  client when both public values are present and reports an error for partial
  configuration or when a caller requests an unconfigured client.
- `react-app/package.json` and `react-app/package-lock.json`: include
  `@supabase/supabase-js` and the Supabase CLI.
- `react-app/supabase/config.toml`: local CLI configuration for future Cloud
  work.

After the owner selects the Cloud project, copy its Project URL and **publishable
key** (not a secret or service-role key) into `react-app/.env.local`:

```dotenv
VITE_SUPABASE_URL=https://<PROJECT_REF>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<YOUR_PUBLISHABLE_KEY>
```

Only public publishable keys belong in Vite client-side variables. Never put a
secret/service-role key in a `VITE_` variable, source file, or committed env
file. The application does not yet call the client or implement authentication,
CRUD, schema, migrations, or remote database changes.

## Useful commands

Run these commands from `react-app/`:

```powershell
npm exec -- supabase --version
npm exec -- supabase login
npm exec -- supabase projects list
npm exec -- supabase init
npm exec -- supabase link --project-ref <PROJECT_REF>
npm run build
```

## Validation and outstanding work

- CLI version and `supabase init` were verified.
- SDK and CLI dependencies install successfully.
- `npm run build` passed with the Supabase packages and client scaffold.
- Authentication, Cloud project discovery, project selection, and linking remain
  blocked until the account owner completes CLI login.
- npm reports one high-severity audit advisory affecting the existing Vite
  `8.3.2` dependency. The app already used this Vite release before Supabase
  setup; it has not been upgraded as part of this narrowly scoped task.
