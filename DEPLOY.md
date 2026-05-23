# Deploy GiftMe landing (public link)

Deploy to **Vercel** (free). Your site gets a URL like `https://giftme-landing.vercel.app` that anyone can open and sign up.

## Before you deploy

1. Supabase `waitlist` table is set up (see `SUPABASE_SETUP.md`).
2. You have `.env` locally with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

---

## Option A — Deploy with Vercel (recommended, ~5 min)

### 1. Push code to GitHub

In Terminal:

```bash
cd /Users/siqizhao/Desktop/giftme_landing
git init
git add .
git commit -m "GiftMe landing with Supabase waitlist"
```

Create a repo on GitHub (github.com → **New repository** → name it `giftme-landing` → **Create**), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/giftme-landing.git
git branch -M main
git push -u origin main
```

### 2. Import on Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in (GitHub is easiest).
2. **Add New… → Project**.
3. Import your `giftme-landing` repo.
4. Vercel should auto-detect **Vite**. Keep:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### 3. Add environment variables (required for signup)

On the import screen (or **Project → Settings → Environment Variables**), add:

| Name | Value |
|------|--------|
| `VITE_SUPABASE_URL` | From Supabase → Settings → API → Project URL |
| `VITE_SUPABASE_ANON_KEY` | From Supabase → Settings → API → **anon** `public` key |

Enable them for **Production** (and Preview if you want).

### 4. Deploy

Click **Deploy**. When it finishes, Vercel shows your public URL, e.g.:

`https://giftme-landing-xxxxx.vercel.app`

Share that link. Signups still go to Supabase **Table Editor → waitlist**.

### 5. Custom domain (optional)

Vercel → Project → **Settings → Domains** → add e.g. `join.giftme.app`.

---

## Option B — Deploy from Terminal (no GitHub)

```bash
cd /Users/siqizhao/Desktop/giftme_landing
npx vercel login
npx vercel link
npx vercel env add VITE_SUPABASE_URL
npx vercel env add VITE_SUPABASE_ANON_KEY
npx vercel --prod
```

The CLI prints your production URL when done.

---

## After deploy — checklist

- [ ] Open the Vercel URL on your phone.
- [ ] **Join the Beta** → submit a test email.
- [ ] Confirm a new row in Supabase `waitlist`.
- [ ] Submit the same email again → **You're already on the list 💜**.

---

## Troubleshooting

| Problem | Fix |
|--------|-----|
| Signup says “not configured” | Add both `VITE_*` env vars in Vercel and **Redeploy**. |
| Old site after changes | Push to GitHub or run `vercel --prod` again. |
| Supabase insert fails | Re-run `supabase/migrations/001_waitlist.sql` and check RLS policy. |

**Security:** Only the **anon** key belongs in Vercel. Never put the Supabase **service_role** key in the frontend.
