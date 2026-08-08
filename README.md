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

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Google Sign-In configuration

The backend contract for `POST /api/Auth/google-login` requires a Google ID token. The frontend uses Google Identity Services and therefore needs a public web OAuth client ID.

Add this to `.env.local`:

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=YOUR_GOOGLE_WEB_CLIENT_ID
```

Configure the Google OAuth client for the exact local/production origins used by the app. Do not put a Google client secret in the frontend.


## Google sign-in setup

Google login requires a Google OAuth Web Client ID in addition to the backend `/api/Auth/google-login` endpoint. Add it to `.env.local`:

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=YOUR_GOOGLE_WEB_CLIENT_ID
```

For local testing, the Google OAuth client must allow `http://localhost:3000` as an authorized JavaScript origin. Restart `npm run dev` after changing `.env.local`. The browser sends the Google ID token to `/api/Auth/google-login`; no Google client secret belongs in the frontend.

## Password reset contract

The backend reset endpoint expects `email`, `otpCode`, and `newPassword`. The forgot-password page sends `email` + `language`, then the reset page collects the OTP and new password.
