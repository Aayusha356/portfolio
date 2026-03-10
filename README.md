# Portfolio

## Contact form with Resend

The contact form is configured to call `/api/send` by default.  
That API route uses Resend to send emails to your inbox.

### 1) Install dependencies

```bash
npm install
```

### 2) Run locally with API routes

`/api/send` is a Vercel serverless route, so it will not exist on plain `vite dev`.

Use:

```bash
npx vercel dev
```

This serves both the frontend and `api/send.js` locally.

### 3) Environment variables

Create `.env` (locally) and add:

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=your-personal-email@gmail.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

Optional (only if your API is not `/api/send`):

```bash
VITE_CONTACT_FORM_ENDPOINT=https://your-deployed-api.example/api/send
```

### 4) Resend setup notes

- Add and verify your sender domain in Resend.
- Update `CONTACT_FROM_EMAIL` to that verified sender (recommended for production).
- `portfolio@aayusha717.com.np` works for initial testing in many cases, but use your own domain for reliability.
