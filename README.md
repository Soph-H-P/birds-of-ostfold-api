# Birds of Østfold — API

Strapi backend for the [Birds of Østfold](https://github.com/Noroff-FEU-Assignments/project-exam-2-Soph-H-P) site, where people log bird sightings in the local area.

Built with Strapi 4 (Community edition), Postgres and Cloudinary.

## What it provides

| Content type | Purpose |
| --- | --- |
| **Sighting** | A logged bird sighting: species, date, description, coordinates, nearest place name, photos, and whether it is public and verified. |
| **Event** | A birding event: title, date, location, who it is open to. |
| **Profile** | Public profile linked to a registered user, carrying their role and their sightings. |

User accounts, login and JWTs come from the users-permissions plugin. The `User` type is extended with a `userRole` field (`member` or `admin`), which is what the site uses to decide who can moderate sightings, manage events and edit users.

## Running it locally

```bash
npm install
cp .env.example .env   # then fill in the secrets
npm run develop
```

With no `DATABASE_URL` set it uses a local SQLite file, so there is nothing else to install. The admin panel is at http://localhost:1337/admin.

On first boot it applies the API permissions the site needs and seeds demo content: two accounts, fourteen sightings around Østfold and five events. Set `SEED_DEMO_CONTENT=false` to skip the seeding.

Demo accounts:

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@admin.com | Pass1234 |
| Member | public@public.com | Pass1234 |

These exist so the site can be tried out without signing up. Change or remove them before using this for anything real.

## Environment variables

| Variable | Needed | Notes |
| --- | --- | --- |
| `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET` | Always | Generate with `openssl rand -base64 16`. |
| `DATABASE_URL` | Production | Postgres connection string. Falls back to SQLite when unset. |
| `DATABASE_SSL` | Production | `true` for most hosted Postgres. |
| `CLOUDINARY_NAME`, `CLOUDINARY_KEY`, `CLOUDINARY_SECRET` | Production | Without these, uploads go to local disk, which most hosts wipe on restart. |
| `CORS_ORIGINS` | Production | Comma-separated list of sites allowed to call the API. |
| `PUBLIC_URL` | Production | The API's own public address. |
| `SEED_DEMO_CONTENT` | Optional | `false` turns off demo seeding. |

## Deploying

`render.yaml` describes the service for Render. The database and image storage are kept off the host itself, so a free instance being recycled doesn't take the content with it:

- **Postgres** on Neon, set as `DATABASE_URL`
- **Images** on Cloudinary, set as the three `CLOUDINARY_*` variables

Set `CORS_ORIGINS` to the site's address once it is deployed, and `PUBLIC_URL` to the API's own.

## Notes

- Sightings can be created without logging in, which is what the site's add-sighting form does. New ones arrive unverified and stay off the public feed until an admin approves them.
- Registration only accepts username, email and password, so nobody can grant themselves an admin role on the way in.
- Permissions are applied in code on boot rather than clicked in the admin panel, so a fresh deploy comes up working.
