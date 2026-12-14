# Hookhouse portfolio

Next.js site for Hookhouse (UGC ads). Pop-art scrapbook design, videos by category, brand-wise ad creatives, and a contact form that emails both the client and Hookhouse.

## Edit content
- Videos and creatives: `lib/data.ts`
- Files: `public/videos` (name.mp4 + name.jpg poster), `public/creatives`
- Email designs: `lib/emails.ts`

## Email setup (free, Brevo)
1. Sign up at brevo.com and verify hookhousebypragya@gmail.com as a sender.
2. Create an API key (SMTP & API → API keys).
3. In Vercel (Project → Settings → Environment Variables) add `BREVO_API_KEY`.

## Run locally
npm install
npm run dev
