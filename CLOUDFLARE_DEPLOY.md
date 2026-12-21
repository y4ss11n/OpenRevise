# Moving OpenRevise to Cloudflare Pages

Everything in this repository is now ready for **Cloudflare Pages** (frontend + serverless `/functions` backend). The existing `server.ts` file is kept intact so your AI Studio preview continues to work without any changes.

---

## 1. Push your project to GitHub
Push this repository to a GitHub (or GitLab) repository connected to your account.

*(Secrets, `uploads/`, `.wrangler/`, and `node_modules/` are already ignored in `.gitignore`.)*

---

## 2. Create the Cloudflare Pages project
1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Pick your OpenRevise repository and use these build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

Cloudflare automatically detects:
- `wrangler.toml` (project config)
- `public/_headers` (security & caching headers)
- `functions/` (all API routes, dynamic `robots.txt`, and `sitemap.xml`)
- SPA routing (no wildcard `_redirects` file is needed; Cloudflare Pages automatically serves `index.html` for client routes without interfering with `/api/*`.)

---

## 3. Add your secrets / environment variables
In your Cloudflare Pages project, go to **Settings → Variables and Secrets → Add** (add for **Production**, and optionally **Preview**):

| Name | Type | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Secret | Powers the syllabus-only AI Study Assistant (`/api/ai/assistant`) |
| `RESEND_API_KEY` | Secret | Sends feedback emails to your inbox (`/api/feedback/notify`) |
| `OWNER_EMAIL` | Text (optional) | Recipient email for feedback (defaults to `y4ss1n.66@gmail.com`) |
| `FEEDBACK_FROM_EMAIL` | Text (optional) | Sender address on Resend (defaults to `OpenRevise <onboarding@resend.dev>`) |
| `APP_URL` | Text (optional) | Your final domain (e.g. `https://openrevise.pages.dev`) for `robots.txt` and `sitemap.xml` |

After adding variables, trigger a **Retry deployment** from the **Deployments** tab so they take effect.

---

## 4. Enable permanent community file uploads (optional, free tier)
Student text revision sheets and external links work immediately through Firestore. To let students upload PDFs, images, and `.txt`/`.md` files (up to 5 MB) directly on Cloudflare:

1. In Cloudflare Dashboard, go to **R2 Object Storage** → **Create bucket** (e.g. `openrevise-community-files`).
2. In your Pages project, go to **Settings → Bindings → Add → R2 bucket**:
   - **Variable name**: `COMMUNITY_FILES` *(exact name)*
   - **R2 bucket**: select the bucket you created
3. Optionally uncomment the `[[r2_buckets]]` section in `wrangler.toml` if you later deploy via CLI (`npx wrangler pages deploy`).
4. Redeploy your site.

*(Until R2 is bound, `/api/community/upload` safely returns a clear message encouraging students to share a Google Drive link or revision sheet instead.)*

---

## 5. Allow Google Sign-In on your Cloudflare domain
1. Open the [Firebase Console](https://console.firebase.google.com/) and select your project.
2. Go to **Authentication → Settings → Authorized domains**.
3. Add your Cloudflare Pages domain (e.g. `openrevise.pages.dev`) and any custom domain you connect.

Your existing `firebase-applet-config.json` and deployed `firestore.rules` work directly on Cloudflare—no database migration needed.

---

## 6. Submit to Google Search Console
Once your site is live (on `*.pages.dev` or your custom domain):
1. Open [Google Search Console](https://search.google.com/search-console) and add your site.
2. Submit your sitemap URL: `https://<your-domain>/sitemap.xml`
3. Verify `https://<your-domain>/robots.txt` and `https://<your-domain>/api/health` load properly.

---

## Included Cloudflare Pages Functions
- `GET /api/health` — uptime check
- `GET /api/past-papers` — CAIE & Edexcel past paper directory
- `GET /api/past-papers/pdf` — inline Cambridge PDF stream
- `GET /api/past-papers/pmt-pdf` — inline Edexcel PMT PDF stream
- `POST /api/ai/assistant` — stateless syllabus-only Gemini tutor
- `POST /api/community/upload` — R2 upload (5 MB max, allowlist & file-signature checks)
- `GET /api/community/files/:fileName` — safe R2 file delivery
- `GET /api/feedback/status` — checks if feedback email forwarding is configured
- `POST /api/feedback/notify` — forwards feedback to `OWNER_EMAIL` via Resend
- `GET /robots.txt` & `GET /sitemap.xml` — dynamic SEO files
