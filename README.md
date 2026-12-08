# sallm.in

Personal site for [sallm.in](https://sallm.in) — Laravel for Rust + Inertia + React.

## Setup

```bash
cp .env.example .env
# set APP_KEY and DATABASE_URL (MySQL)

cargo run -- migrate
npm install && npm run build
cargo run -- serve
```

Admin contacts: `/login` then `/admin/contacts`.
