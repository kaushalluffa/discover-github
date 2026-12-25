# M01 — Set up your Mac

**Read first** [Installing pnpm](https://pnpm.io/installation) if you need it. Already running Node.js and pnpm? Skip the install.

From `git-trend/`, install each app’s dependencies separately.

```bash
pnpm --dir discovery-engine install
pnpm --dir discover-github install
```

You can start on the CLI now. Open [Docker Desktop](https://docs.docker.com/desktop/setup/install/mac-install/) when you get to the local database in M03.

You can browse public repos without a token. If you need higher request limits later, read [GitHub’s authentication guide](https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api). Give the token only the access you need and keep it in the ignored `discovery-engine/.env` file. Keep it out of the website and Git.

[Next — Build the CLI](../M02-monorepo-foundation/README.md)
