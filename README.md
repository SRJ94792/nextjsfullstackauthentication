# AuthNext

Authentication-ready Next.js app (App Router) using TypeScript, MongoDB (Mongoose), JWT (httpOnly cookies), and email verification via Nodemailer + Mailtrap. Styled with Tailwind CSS.

## Tech
- Next.js 15 (Turbopack), React 19, TypeScript
- MongoDB + Mongoose
- JWT auth (access + refresh tokens)
- Nodemailer + Mailtrap for email verification
- Tailwind CSS 4

## Getting Started
1) Install deps:
```bash
npm install
```
2) Configure environment:
```bash
# copy the example and fill in real values
cp .env-demo .env
```
3) Run dev server:
```bash
npm run dev
```
App runs on http://localhost:3000 by default.

## Scripts
- dev: next dev --turbopack
- build: next build --turbopack
- start: next start
- lint: eslint

## API Routes
- POST /api/users/signup → { username, email, password }
- POST /api/users/login → { email, password } (sets accessToken, refreshToken cookies)
- GET  /api/users/logout → clears auth cookies
- GET  /api/users/me → returns current user
- POST /api/users/verifyemail → { token }

## Environment Variables
Create `.env` (see `.env-demo`):
- MONGO_URI
- DOMAIN (e.g. http://localhost:3000)
- ACCESS_TOKEN_SECRET, ACCESS_TOKEN_EXPIRY (e.g. 1d)
- REFRESH_TOKEN_SECRET, REFRESH_TOKEN_EXPIRY (e.g. 10d)
- MAILTRAP_SMTP_HOST, MAILTRAP_SMTP_PORT, MAILTRAP_SMTP_USER, MAILTRAP_SMTP_PASS
- FORGOT_PASSWORD_REDIRECT_URL (optional)

Never commit real secrets. Commit only `.env-demo` with placeholders.
