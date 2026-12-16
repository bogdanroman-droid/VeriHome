# Development environment

How to start the project. This is the page the agent must find when asked
"how do I start the project?".

Node and Yarn run only inside the Docker container, never directly on Windows.
Git runs on your computer, not in the container.

## Requirements

- Docker Desktop, with WSL 2 on Windows (docs.docker.com/get-docker).
  Check: `docker run hello-world` prints "Hello from Docker!".
- Git.
- Node.js is not needed on your computer: the container has Node 24.22.1,
  and Corepack brings Yarn 4.18.1, the version fixed in package.json.

## Start

On your computer, in the project folder:

```
docker compose up -d
docker compose exec app sh
```

Inside the container (`/app $`):

```
yarn install
yarn dev
```

`yarn install` is needed the first time and after every `git pull` that changes
package.json or yarn.lock. The first `yarn` command asks Corepack to download
Yarn 4.18.1: answer `Y`.

Open http://localhost:5173/. The screens have their own addresses, for example
http://localhost:5173/#/home (see src/router.js).

## Other commands (inside the container)

| Command | What it does |
| --- | --- |
| `yarn add <package>` | adds a dependency (ask first: docs/hard-rules.md) |
| `yarn add -D <package>` | adds a development tool |
| `yarn build` | builds the version to publish, in dist/ |
| `yarn preview` | serves dist/ at http://localhost:5173/ to check the build |

From your computer, without opening a shell in the container:
`docker compose exec app yarn <command>`.

## Stop

```
exit                   leaves the container shell (Ctrl+C first stops yarn dev)
docker compose down    stops and removes the container
```

`docker compose stop` stops the container without removing it. After changing
.docker/Dockerfile, rebuild with `docker compose build`.

## Common problems

- localhost:5173 does not answer, but `docker compose ps` shows the container
  running: `yarn dev` is not started. Open a shell in the container and run it.
