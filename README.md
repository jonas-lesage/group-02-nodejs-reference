# group-02-nodejs-reference

The fixed reference project of scenario 4 of [group-02-netlify-clone](https://github.com/howest-ti-sep/group-02-netlify-clone) ([#155](https://github.com/howest-ti-sep/group-02-netlify-clone/issues/155)): a Node.js app that the platform runs as a process and that answers on its own URL. Next to [victoria-ghoos/group-02-hello-world](https://github.com/victoria-ghoos/group-02-hello-world) (scenario 1) and [SeasonThapa/group-02-vite-reference](https://github.com/SeasonThapa/group-02-vite-reference) (scenario 2).

This is a test fixture: each system test deploys a tag (`v1` for scenario 4, `v2` for the environment variables of AC-05), so a change on `main` does not change a test. A change a test needs gets a new tag, and the test moves to it in the same pull request.

| Tag | What it adds |
| --- | --- |
| `v1` | The app of scenario 4 ([#155](https://github.com/howest-ti-sep/group-02-netlify-clone/issues/155)) |
| `v2` | `greeting` in `/api/info`: the value of the project's environment variable `GREETING` ([#183](https://github.com/howest-ti-sep/group-02-netlify-clone/issues/183), AC-05) |

## What it answers

| Request | Answer |
| --- | --- |
| `GET /` | `200`, an HTML page with *Hello from Node.js!* |
| `GET /api/info` | `200`, JSON with `runtime`, `node`, `port`, `environment` (`NODE_ENV`), `greeting` (`GREETING`, from `v2`), `pid` and `startedAt` |
| Anything else, also `/package.json` or `/server.js` | `404`: the app answers, not a file server |

## What the platform expects of it

- A `start` script in `package.json`: the platform runs `npm start` (isolation.md §5).
- It listens on `process.env.PORT` (the platform sets `3000`, hotspot H21) on `0.0.0.0`, not `127.0.0.1`: the readiness check and Caddy reach the container by name.
- It writes nothing outside `/tmp`: the app's folder and the root file system are read-only.
- `GET /` answers with a status below `500` within 60 s of the start (Q8).
- It exits on `SIGTERM`.

## Project settings on the platform

| Setting | Value |
| --- | --- |
| App type | `nodejs` |
| Build command | `npm ci --omit=dev` |
| Output directory | `.` (the whole repository, with `node_modules`) |

## Run it locally

```sh
npm ci --omit=dev
PORT=3000 npm start
curl http://localhost:3000/
curl http://localhost:3000/api/info
```
