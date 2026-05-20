# KitDrop — Authentic Football Jerseys

A Next.js storefront for football jerseys. Orders go through WhatsApp. No backend needed.

---

## ⚡ Quick Setup (5 minutes)

### 1. Prerequisites
- Node.js 18+ installed → https://nodejs.org
- npm (comes with Node)

### 2. Install dependencies
```bash
npm install
```

### 3. Set your WhatsApp number
Open `.env.local` and replace the number:
```
NEXT_PUBLIC_WA_NUMBER=919156165683
```
Format: country code + number, no `+`, no spaces. India example: `91XXXXXXXXXX`

### 4. Run locally
```bash
npm run dev
```
Open http://localhost:3000 — done!

---

## 📦 Managing Jerseys

Edit **`data/jerseys.json`** — that's the only file you ever need to touch.

### Jersey fields explained
| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique ID — don't repeat these |
| `name` | string | e.g. "Home Kit 2024-25" |
| `team` | string | e.g. "Real Madrid" |
| `edition` | string | "Home", "Away", "Third", "GK" |
| `year` | string | e.g. "2024-25" |
| `sizes` | array | e.g. `["S","M","L","XL","XXL"]` |
| `originalPrice` | number | Full price in ₹ |
| `discountPercent` | number | 0 = no discount, 20 = 20% off |
| `price` | number | Final price after discount in ₹ |
| `inStock` | boolean | `true` or `false` |
| `imageUrl` | string | URL to image (see below) |
| `badge` | string | "New Arrival", "Hot", "Sale", "Limited", "ISL", or `""` |
| `description` | string | 2-3 sentence product description |

### Adding images
Option A — **URL**: Use any public image URL (Cloudinary, Google Drive public link, etc.)
```json
"imageUrl": "https://res.cloudinary.com/your-account/image/upload/jersey.jpg"
```

Option B — **Local file**: Drop the image in `public/images/` and use:
```json
"imageUrl": "/images/real-madrid-home.jpg"
```

### Adding a new jersey
Copy an existing entry in `jerseys.json`, change the `id` to a new unique string, fill in the details.

### Marking as out of stock
```json
"inStock": false
```

---

## 🚀 Deploy to Netlify (Free)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kitdrop.git
git push -u origin main
```

### Step 2: Deploy on Netlify
1. Go to https://netlify.com → Log in → "Add new site" → "Import from Git"
2. Connect GitHub, select your `kitdrop` repo
3. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `out`
4. **IMPORTANT — Add your env variable:**
   - Go to Site settings → Environment variables → Add variable
   - Key: `NEXT_PUBLIC_WA_NUMBER`
   - Value: your WhatsApp number e.g. `919156165683`
5. Click "Deploy site"

### Step 3: Every future update
Just edit `jerseys.json`, commit, and push:
```bash
git add data/jerseys.json
git commit -m "update jerseys"
git push
```
Netlify will auto-rebuild and deploy in ~2 minutes.

---

## 📁 Project Structure
```
kitdrop/
├── data/
│   └── jerseys.json       ← EDIT THIS to manage inventory
├── public/
│   └── images/            ← Drop local jersey images here
├── components/            ← UI components
├── src/app/
│   ├── page.js            ← Home / shop page
│   ├── jersey/[id]/       ← Jersey detail page
│   └── about/             ← About page
├── .env.local             ← WhatsApp number (never commit this)
├── netlify.toml           ← Netlify config
└── next.config.js         ← Static export config
```

---

## ❓ FAQ

**Q: .env.local is in .gitignore — how does Netlify get the number?**
Add it as an environment variable in Netlify dashboard (Site settings → Environment variables). It never goes into your code.

**Q: Can I add more badge types?**
Yes — add the badge text in JSON, then add a style in `components/Badge.module.css`.

**Q: How do I change the store name?**
Update `NEXT_PUBLIC_STORE_NAME` in `.env.local` and set it in Netlify env vars. Also update the `metadata` in `src/app/layout.js`.
