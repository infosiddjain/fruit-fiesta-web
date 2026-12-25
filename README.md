# Fruit Fiesta website

The site for the Fruit Fiesta Android app: product page, daily teaser, contact form and privacy policy. Built with Next.js, React and Tailwind CSS.

```sh
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `app/lib/site.ts` | Links, game list and privacy policy text |
| `app/lib/teasers.ts` | The daily teaser questions. One is shown per day, in order |
| `app/components/DailyTeaser.tsx` | The teaser. The streak is kept in the visitor's local storage |
| `app/actions/contact.ts` | Sends the contact form |

The privacy text must match `src/data/privacy.ts` in the app. Update both together.
