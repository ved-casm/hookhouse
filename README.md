# Hookhouse portfolio

Next.js site for Hookhouse (UGC ads). Pop-art scrapbook design, videos by category, brand-wise ad creatives, and a contact form that emails both the client and Hookhouse.

## Edit content
- Videos and creatives: `lib/data.ts`
- Files: `public/videos` (name.mp4 + name.jpg poster), `public/creatives`
- Email designs: `lib/emails.ts`

## Email setup (free, Gmail)
Set these environment variables in Vercel (Project → Settings → Environment Variables):
- `GMAIL_USER` = hookhousebypragya@gmail.com
- `GMAIL_APP_PASSWORD` = 16-letter Google App Password

## Run locally
npm install
npm run dev
