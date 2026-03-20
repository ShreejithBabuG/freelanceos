# FreelanceOS

**Win more freelance clients. In 15 seconds.**

Paste a job description → get a professional AI proposal instantly → share it, track when the client opens it → convert to contract → get paid.

Built for the 76 million freelancers tired of paying $25-79/month for tools that still require manual writing.

---

## What it does

1. **AI Proposal Generator** — Paste any job description. Gemini AI writes a tailored, professional proposal in ~15 seconds. Streamed live so you see it appear.
2. **Shareable link** — Click "Get share link" to save the proposal and get a clean URL to send to clients. No PDF attachments.
3. **Open tracking** — When the client opens the link, the `opens` counter increments in your database. You know exactly when to follow up.
4. **Auto contract** — *(coming in V2)* Accept triggers a simple contract generation.
5. **Invoice** — *(coming in V2)* One-click invoice from the contract.

---

## Tech stack (100% free)

| Layer | Tool | Cost |
|---|---|---|
| Framework | Next.js 14 (App Router) | Free |
| Hosting | Vercel | Free tier |
| Database | Supabase | Free tier (500MB) |
| AI | Google Gemini 1.5 Flash | Free (15 req/min, 1M tokens/day) |
| Email | Resend | Free tier (3,000 emails/month) — optional |
| Domain | `yourapp.vercel.app` | Free |

---

## Setup in 15 minutes

### 1. Clone and install

```bash
git clone https://github.com/yourusername/freelanceos.git
cd freelanceos
npm install
```

### 2. Get your free Gemini API key

1. Go to https://aistudio.google.com/app/apikey
2. Click **Create API key**
3. Copy the key

### 3. Set up Supabase (free database)

1. Go to https://supabase.com → New project (takes ~2 mins)
2. Once created, go to **SQL Editor**
3. Paste the contents of `schema.sql` and click **Run**
4. Go to **Project Settings → API**
5. Copy your **Project URL** and **anon/public** key

### 4. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
GEMINI_API_KEY=your_key_here
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run locally

```bash
npm run dev
```

Open http://localhost:3000 — you're live.

---

## Deploy to Vercel (free, 2 minutes)

1. Push to GitHub
2. Go to https://vercel.com → Import your repo
3. Add environment variables (same as `.env.local`) in Vercel dashboard
4. Deploy → you get a free `yourapp.vercel.app` URL
5. Update `NEXT_PUBLIC_APP_URL` in Vercel to your Vercel URL

---

## Roadmap

### V1 (built ✓)
- [x] AI proposal generation (streaming)
- [x] Shareable proposal links
- [x] Open tracking
- [x] Beautiful client-facing proposal view

### V2 (next sprint)
- [ ] Simple contract generation from accepted proposal
- [ ] Invoice sender
- [ ] Email notification when client opens
- [ ] Proposal history dashboard (requires free account)
- [ ] Proposal templates by specialty

### V3 (monetisation)
- [ ] Pro tier at $9/month: unlimited history, custom branding, client CRM
- [ ] Team tier at $29/month: multiple freelancers, shared templates
- [ ] White-label for agencies

---

## Monetisation plan

**Free tier** (forever): 5 proposals/month, shareable links, open tracking  
**Pro** ($9/month): Unlimited proposals, history, templates, email notifications  
**Agency** ($29/month): Team seats, client CRM, white-label

At 1,000 Pro users: **$9,000 MRR** — achievable within 12 months based on micro-SaaS benchmarks.

---

## Why this wins

- **Existing tools** (Bonsai, HoneyBook) cost $25–79/month and still require you to write proposals manually
- **ChatGPT** can write proposals but can't save them, share them, or track opens
- **FreelanceOS** does all three, for free, with zero friction

The network effect: freelancers share proposals → clients see the FreelanceOS branding → some become freelancers → they use FreelanceOS → repeat.

---

## License

MIT — fork it, build on it, sell it.
