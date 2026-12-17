# AndriTech

Projects, tools, and self-hosted services by Andrianzah at `www.andritech.my.id`.

## Local development

Requires Node.js 24.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Verify changes with `npm test`, `npm run lint`, and `npm run build`.

## Portfolio dashboard

Configure a PostgreSQL database and copy `.env.example` to `.env.local`. Fill in `DATABASE_URL`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, and `ADMIN_EMAIL`. Generate a secret with `openssl rand -base64 32`. For local development, use `http://localhost:3000` as the auth URL.

```sh
npm run db:migrate
npm run setup:admin
npm run dev
```

The setup command creates the configured administrator through Better Auth and shows a generated password once. Save it, then sign in with the configured email and password at [localhost:3000/login](http://localhost:3000/login). Public registration is disabled.

The single administrator can create drafts, edit details, upload up to six images per project, and publish or unpublish projects from `/dashboard`. The first uploaded image is used as the cover. Uploaded images are normalized to WebP. Drizzle stores projects and their images in PostgreSQL alongside Better Auth's accounts and sessions. Published projects appear on the homepage, projects index, About page, and sitemap.

The migration command seeds the original three projects as published once per database. From a project's edit page, select **Delete project** to permanently remove it and its uploaded images. Deleted sample projects stay deleted after redeployment. With no database configured, the public site serves the sample projects from [lib/projects.ts](lib/projects.ts).

## Animate UI

The Animate UI registry is configured in [components.json](components.json). The shadcn MCP server reads it for registry discovery. Installed icons live in `components/animate-ui/icons`. Search for additional items with `npx shadcn@latest search @animate-ui -q <name>`.

## Directory and portfolio

Add and edit services in **Dashboard → Services**. Enter the visitor-facing HTTPS address, category, and access type. Select **Show on public site** to display the entry on Home and Services. **Feature in the directory** places the entry in the featured list. Drafts stay in the dashboard, and only published entries are included in the status page.

Use the portfolio dashboard to add case studies and images. Each published project receives a public route based on the name it was created with.

The GitHub panel reads the public repositories and activity of [andriffx](https://github.com/andriffx). The rest of the site remains available during GitHub outages and API rate limits.

## Optional monitoring

Set `MONITORING_FEED_URL` as a runtime environment variable. If your feed requires bearer authentication, also set `MONITORING_FEED_TOKEN`. An adapter for your monitor, such as Uptime Kuma, should return a JSON object keyed by the service IDs from the dashboard edit URLs.

```json
{ "example-service": "operational" }
```

Values are `operational`, `degraded`, `maintenance`, `unavailable`, and `unknown`. The adapter should map missing or stale telemetry to `unknown`. The status page defaults to Unknown when the feed has no usable value. Directory cards show indicators only for known states.

## Deploy with Docker Compose

From the project root, generate the Compose environment and start the stack:

```sh
npm run setup:compose
docker compose up -d --build --wait
```

The setup script creates `.env` with generated secrets and leaves any existing file alone. Set `ADMIN_EMAIL` to the admin email you want before provisioning the account. For a remote deployment, set `BETTER_AUTH_URL` to the public HTTPS origin. Compose also accepts these settings from the deployment environment. The required secrets are `POSTGRES_PASSWORD` for the PostgreSQL superuser, `DATABASE_APP_PASSWORD` for the application role, and `BETTER_AUTH_SECRET` for authentication.

The `andritech` stack starts PostgreSQL, runs the migrations and initial portfolio seed, then starts the app. PostgreSQL stays on the internal Compose network and stores data in a named volume. The default database is `personal_digital_hub` and the application role is `app_user`.

Docker lists the containers as `andritech-app`, `andritech-postgres`, `andritech-migrate`, and `andritech-drizzle-studio` by default. Run `docker compose ps --all` to see their status or `docker compose logs -f app studio` to follow the app and Studio logs.

When moving an existing `personal-digital-hub` deployment, keep its database settings and secrets. Set `POSTGRES_VOLUME_NAME=personal-digital-hub_postgres-data` and `POSTGRES_VOLUME_EXTERNAL=true`, then stop the old stack before starting `andritech` so PostgreSQL has exclusive access to the volume. For older databases already named `andritech`, keep their existing `POSTGRES_DB` and `DATABASE_APP_USER` values.

Create the admin account once after startup:

```sh
docker compose run --rm migrate npm run setup:admin
```

Save the generated password and sign in at [localhost:8080/login](http://localhost:8080/login) or at `/login` on your deployment domain. To deploy a newer revision, run `docker compose up -d --build --wait` again.

The app binds to loopback on port 8080 by default. Set `APP_PORT` to change the host port and update `BETTER_AUTH_URL` if the browser address changes. For Nginx on the host, proxy the HTTPS domain to `http://127.0.0.1:8080` and forward the original Host and protocol headers. Set `X-Forwarded-For` to the verified client IP at the trusted proxy so Better Auth can rate-limit logins. For Traefik in Docker, attach the app service to the proxy network and route the HTTPS hostname to container port 3000. Allow a 6 MB request body for project image uploads.

### Drizzle Studio

The source-based Compose stack starts Drizzle Studio after the migrations complete. On the computer running Docker, open [Drizzle Studio in Chrome](https://local.drizzle.studio/?host=127.0.0.1&port=4983) and allow local network access if Chrome prompts you. The Studio backend listens on loopback at port 4983. If you set `DRIZZLE_STUDIO_PORT` in `.env`, use that value in the link's `port` parameter. Use `docker compose logs studio` to check startup.

## Deploy prebuilt images from GHCR

The [Publish Docker images workflow](.github/workflows/publish-images.yml) runs after pushes to the default branch or when started manually in GitHub Actions. It publishes `ghcr.io/<owner>/andritech-app` and `ghcr.io/<owner>/andritech-database-tools` for `linux/amd64` and `linux/arm64`. Each build has a `sha-<full-commit-sha>` tag. Successful builds from the default branch also update `latest`. The workflow uses GitHub's built-in `GITHUB_TOKEN`.

Both Compose files pull the official `postgres:18.7-alpine` image from Docker Hub. The external stack requires Docker Compose 2.23.1 or later for its inline SQL configuration, which creates the application database role on first startup with an empty volume.

On the deployment host, copy [compose.external.yaml](compose.external.yaml) and [compose.external.env.example](compose.external.env.example) into an empty directory. Rename `compose.external.env.example` to `.env` and fill in `GHCR_IMAGE_PREFIX`, `BETTER_AUTH_URL`, `ADMIN_EMAIL`, and the three secrets. Generate each secret separately with `openssl rand -hex 32`. For private packages, run `docker login ghcr.io -u YOUR_GITHUB_USERNAME` and enter a classic personal access token with `read:packages` and access to the packages.

```sh
docker compose -f compose.external.yaml pull
docker compose -f compose.external.yaml up -d --wait
```

The PostgreSQL image initializes the application role on a fresh volume. The migration container applies the schema before the app starts. After the first startup, create the admin account and save the generated password.

```sh
docker compose -f compose.external.yaml run --rm migrate npm run setup:admin
```

To deploy a specific build, set `IMAGE_TAG=sha-<full-commit-sha>` in `.env` and repeat the pull and startup commands. Keep the deployment's `.env` and PostgreSQL volume between updates. The app listens on loopback. Publish the app through an HTTPS reverse proxy and set `BETTER_AUTH_URL` to the public HTTPS origin.

The external stack leaves Drizzle Studio off by default. Enable the `studio` Compose profile for private maintenance. If an earlier deployment already started Studio, stop its container in Dockhand when it is no longer needed. Keep port 4983 off your public reverse proxy.

### Provision the admin from Dockhand

Paste `compose.external.yaml` into the Dockhand stack editor and fill in the stack environment variables from `compose.external.env.example`. Set `ADMIN_EMAIL` and add `ADMIN_BOOTSTRAP_PASSWORD` as a **Secret** with a password between 8 and 128 characters. Deploy with image pulling enabled. After the schema migration, the migration container creates the admin without printing the password. An existing admin keeps their password on redeploy.

Sign in at `/login` with the email and password you entered. After the first successful login, remove `ADMIN_BOOTSTRAP_PASSWORD` from the stack and redeploy to clear it from the migration container environment.

To change your password after signing in, open **Dashboard → Account** and enter your current password and a new password. Saving signs out your other sessions.

## Deploy with an existing PostgreSQL instance

```sh
docker build -t andritech .
docker run --rm --name andritech --env-file .env.production -p 127.0.0.1:3000:3000 andritech
```

Apply the database migrations and provision the admin against your production PostgreSQL database before starting the app. The container must be able to reach the database over `DATABASE_URL`. Set `BETTER_AUTH_URL` to the site's HTTPS origin and configure the reverse proxy to allow a 6 MB request body for project image uploads.
