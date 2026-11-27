This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The existing Playfair Display, Work Sans and JetBrains Mono font assets are self-hosted, so builds no longer depend on Google Fonts being reachable.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Production deployment

Use Node.js 22 and the following commands:

```sh
npm ci
npm run lint
npm test
npm run build
npm start
```

Use **npm run build** (not a direct next build command): the prebuild step
compiles Tailwind CSS using the existing dependency. In development, restart
npm run dev after changing Tailwind utility classes to regenerate the stylesheet.

Set these frontend build-time environment variables on the hosting platform:

- NEXT_PUBLIC_API_BASE_URL=https://next-million-reality.onrender.com/api
- NEXT_PUBLIC_BACKEND_URL=https://next-million-reality.onrender.com
- NEXT_PUBLIC_TURNSTILE_SITE_KEY=<public Turnstile site key configured for your frontend hostname>

On the backend, allow the exact deployed frontend origin in CORS_ORIGINS,
configure CAPTCHA_PROVIDER=turnstile and its matching CAPTCHA_SECRET,
and configure the production WhatsApp provider, approved OTP template,
phone number ID and access token. Do not put server secrets in frontend variables.

The account route uses a server-set HttpOnly session cookie and requires HTTPS
in production. Report OTP and account OTP are separate six-digit challenges.
Perform a staging smoke test with a real consenting WhatsApp number:
send code, verify, confirm account profile, refresh, and sign out; separately
submit and verify a report request. Check backend delivery logs if the API
returns OTP_SEND_FAILED. A successful build alone does not verify provider delivery.
