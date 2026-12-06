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

## Website content and API integration

The website's content services return typed local data when no API URL is
configured. Set `NEXT_PUBLIC_API_BASE_URL` when the website content API is
available to load the same response shapes from the backend. Requests are
cached for five minutes and invalid or unsuccessful API responses are reported
instead of silently replacing them with local content.

The current public-content endpoints are:

- `GET /api/site/home`
- `GET /api/site/products`
- `GET /api/site/features`
- `GET /api/site/pricing`
- `GET /api/site/download`
- `GET /api/site/faqs`
- `GET /api/site/support`
- `GET /api/site/blog`
- `GET /api/site/blog/:slug`
- `GET /api/site/legal/:slug`
- `GET /api/site/about`
- `GET /api/site/how-it-works`
- `POST /api/site/check-link`
- `POST /api/contact`

The response contracts are defined by the TypeScript types in
`src/services`. Do not expose desktop licensing credentials or connect the
website directly to the desktop licensing backend.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
