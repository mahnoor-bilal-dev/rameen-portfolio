# Rameen Fatima — Portfolio website

Next.js 16 + Tailwind CSS 4, with Sanity as the place you add and edit videos, and Netlify for hosting.

The site works straight away with sample content (`lib/seed.ts`). Once you connect Sanity, everything is edited at **yoursite.com/studio** and the site picks up changes within about a minute.

---

## 1. Run it on your computer

You need **Node.js 20.9 or newer** (nodejs.org).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

---

## 2. Put the code on GitHub

1. Create a new **empty** repository on github.com (no README).
2. On the repo page choose **uploading an existing file**, and drag in everything from this folder. Don't upload `node_modules` or `.next` if they exist.
3. Commit.

---

## 3. Deploy on Netlify

1. On app.netlify.com: **Add new site → Import an existing project → GitHub**, and pick the repo.
2. Netlify reads `netlify.toml`, so the build settings fill themselves in (`npm run build`). Press **Deploy**.
3. The site goes live on a free `something.netlify.app` address. You can rename it under **Site configuration → Change site name**, or add your own domain under **Domain management**.

Every time the repo changes, Netlify rebuilds automatically.

---

## 4. Connect Sanity (for adding videos)

1. Go to sanity.io/manage and create a free account and a **new project**. Choose the dataset name `production`.
2. Copy the **Project ID**.
3. In Netlify: **Site configuration → Environment variables**. Add:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = your project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`

   For your computer, copy `.env.example` to `.env.local` and fill in the same values.
4. In sanity.io/manage → your project → **API → CORS origins**, add these with **Allow credentials** ticked:
   - `http://localhost:3000`
   - your Netlify address, e.g. `https://rameen.netlify.app`
   - your own domain, if you add one later
5. Redeploy on Netlify (**Deploys → Trigger deploy**).
6. Open **yoursite/studio** and log in with your Sanity account.

### Load the starter content (optional, saves typing)

`sanity/seed.ndjson` holds the 10 sample videos, 4 categories, the 7 testimonials and your site settings. With `.env.local` filled in, run:

```bash
npx sanity login
npx sanity dataset import sanity/seed.ndjson production
```

Then replace the sample entries with your real videos in the studio.

---

## 5. Adding a video

In **/studio → Videos → +**:

| Field | What to put |
| --- | --- |
| Title | Name shown on the card |
| YouTube link | The unlisted video's link (`youtu.be/…`, `youtube.com/watch?v=…` or `youtube.com/shorts/…` all work) |
| Category | Short-form, Long-form & docs, Motion design or Brand & ads |
| Shape | Vertical 9:16 (reels, shorts) or Wide 16:9 |
| Show on Home page | Turn on for the ones in the "A few edits I'm proud of" loop |
| Description, Client, What I did, Tools | Shown in the pop-up player |
| Custom thumbnail | Optional. Without it, the YouTube thumbnail is used |
| Order | Lower numbers show first |

Press **Publish**. The site updates within about a minute.

YouTube needs the video to be **Unlisted** (not Private) and **Allow embedding** switched on (it's on by default).

---

## 6. Testimonials

The seven quotes are **drafts written as placeholders**. While none of them is marked approved, the site shows them with a small "Draft quotes" note.

Send each client their line and ask if it's OK to use, or for their own words. Then, in **/studio → Testimonials**, update the text and switch on **Client approved this wording**. As soon as at least one is approved, the note disappears and only approved quotes are shown.

---

## 7. Instagram and LinkedIn

In **/studio → Site settings**, paste the links. The Instagram card and footer link only appear once a link is added. (Without Sanity, edit `seedSettings` in `lib/seed.ts`.)

---

## Where things are

```
app/(site)/page.tsx          Home
app/(site)/work/page.tsx     Work
app/(site)/about/page.tsx    About & Contact
app/studio/                  Sanity Studio at /studio
components/home/             Hero timeline, client strip, Selected work loop, process wave, testimonials, CTA
components/work/             Filters + grid, video pop-up, CTA panel
components/about/            3D image tunnel, about collage, contact
app/globals.css              Colours, animations and effects
lib/content.ts               Reads from Sanity, or the sample content if Sanity isn't connected
lib/seed.ts                  Sample content
sanity/schemaTypes/          What you can edit in the studio
public/images/               Your photo and about-page images
```

Colours live at the top of `app/globals.css` (`--color-violet: #9a5cf0` and friends).
