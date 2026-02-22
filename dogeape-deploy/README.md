# DOGEAPE Presale Website - Deployment Guide

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended - FREE)

**Step 1:** Go to [vercel.com](https://vercel.com) and sign up with your GitHub/Google account

**Step 2:** Click "Add New Project" → "Import Git Repository"

**Step 3:** Upload these files to a new GitHub repo, or drag & drop the folder directly

**Step 4:** Vercel auto-detects static site → Click "Deploy"

**Step 5:** Add your custom domain:
- Go to Project Settings → Domains
- Enter your domain (e.g., `dogeape.com`)
- Add the DNS records shown to your domain registrar
- SSL certificate auto-provisioned ✓

---

### Option 2: Netlify (FREE)

**Step 1:** Go to [netlify.com](https://netlify.com) and sign up

**Step 2:** Drag & drop this entire folder onto the Netlify dashboard

**Step 3:** Your site is live instantly!

**Step 4:** Add custom domain:
- Site Settings → Domain Management → Add Custom Domain
- Enter your domain and follow DNS instructions

---

### Option 3: Traditional Hosting (cPanel/Shared)

**Step 1:** Log into your hosting cPanel/File Manager

**Step 2:** Navigate to `public_html` folder

**Step 3:** Upload ALL files in this folder:
- `index.html`
- `ape-logo.png`
- `assets/` (entire folder)

**Step 4:** Your site is live at your domain!

---

## 📁 Files Included

```
dogeape-deploy/
├── index.html          # Main webpage
├── ape-logo.png        # Token logo
├── assets/             # CSS, JS, icons
│   ├── index-*.css
│   ├── index-*.js
│   └── ...
└── README.md           # This file
```

---

## 🌐 Domain Setup

### Don't have a domain yet?

Buy one from:
- [Namecheap](https://namecheap.com) (~$10/year)
- [GoDaddy](https://godaddy.com)
- [Google Domains](https://domains.google)
- [Cloudflare Registrar](https://cloudflare.com)

### DNS Records to Add (Vercel/Netlify will provide exact values):

**Option A - CNAME Record:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com (or your Netlify URL)
```

**Option B - A Record:**
```
Type: A
Name: @
Value: 76.76.21.21 (Vercel) or Netlify's IP
```

---

## ✏️ Need to Make Changes?

If you need to edit the website in the future:

1. Use the `dogeape-full-package` folder (contains source code)
2. Edit files in `src/sections/`
3. Run `npm install` then `npm run build`
4. Re-deploy the new `dist/` folder

---

## 🔧 Website Features

- ✅ 5-Stage Presale (Stage 1: $0.0002)
- ✅ Wallet Connect (MetaMask, Trust Wallet, WalletConnect)
- ✅ Tokenomics Display
- ✅ Roadmap
- ✅ Live Purchase Interface
- ✅ 20B Total Supply / 250M per stage
- ✅ Mobile Responsive

---

## 💬 Support

If you need help:
1. Vercel/Netlify have 24/7 support
2. Your domain registrar can help with DNS
3. For code changes, hire a developer on Fiverr/Upwork

---

**Your website is ready to go live! 🚀**
