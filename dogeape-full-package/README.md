# DOGEAPE Presale Website - Source Code

This folder contains the complete source code for editing and rebuilding the DOGEAPE presale website.

## 📁 Project Structure

```
dogeape-full-package/
├── src/
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx        # Hero section with presale info
│   │   ├── Navigation.tsx  # Top navigation + wallet connect
│   │   ├── Stages.tsx      # 5 presale stages display
│   │   ├── Tokenomics.tsx  # Token distribution chart
│   │   ├── Roadmap.tsx     # Project roadmap
│   │   ├── Launchpad.tsx   # Launchpad features
│   │   ├── BuyToken.tsx    # Purchase interface
│   │   └── Footer.tsx      # Footer section
│   ├── hooks/
│   │   └── useWallet.tsx   # Wallet connection logic
│   ├── components/ui/      # shadcn/ui components
│   ├── lib/
│   │   └── utils.ts        # Utility functions
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── public/
│   └── ape-logo.png        # Token logo
├── package.json            # Dependencies
├── vite.config.ts          # Vite config
├── tailwind.config.js      # Tailwind CSS config
├── tsconfig.json           # TypeScript config
└── index.html              # HTML template
```

## 🛠️ Making Edits

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Common Edits

**Change Token Prices:**
- Edit `src/sections/Hero.tsx` - line 6-14
- Edit `src/sections/BuyToken.tsx` - line 19-28
- Edit `src/sections/Stages.tsx` - stage prices

**Change Roadmap Dates:**
- Edit `src/sections/Roadmap.tsx`

**Change Token Logo:**
- Replace `public/ape-logo.png`

**Change Colors:**
- Edit `tailwind.config.js` - colors section

**Change WalletConnect Project ID:**
- Edit `src/hooks/useWallet.tsx` - WC_PROJECT_ID

## 🚀 Deployment

After making changes:

```bash
npm run build
```

Upload the `dist/` folder contents to your hosting provider.

## 💳 WalletConnect Setup

The website uses WalletConnect v2 for multi-wallet support.

**To use your own Project ID:**
1. Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Create a free account
3. Create a new project
4. Copy your Project ID
5. Replace in `src/hooks/useWallet.tsx`:
   ```typescript
   const WC_PROJECT_ID = 'YOUR_PROJECT_ID_HERE';
   ```

## 📱 Presale Configuration

Current settings (in multiple files):
- **Stage 1 Price:** $0.0002
- **Stage 2 Price:** $0.0004
- **Stage 3 Price:** $0.0005
- **Stage 4 Price:** $0.0006
- **Stage 5 Price:** $0.0008
- **Launch Price:** $0.001
- **Total Supply:** 20,000,000,000 (20B)
- **Tokens per Stage:** 250,000,000 (250M)

## 🎨 Customization

### Colors (Tailwind)
- `neon-green`: Primary accent (#00ff88)
- `neon-purple`: Secondary accent (#b829dd)
- `neon-orange`: Tertiary accent (#ff6b35)
- `crypto-dark`: Background (#0a0a0a)
- `crypto-card`: Card background (#141414)

### Fonts
- Display: "Orbitron" (headings)
- Body: "Inter" (body text)

## 🔗 External Links

Update these in respective section files:
- Whitepaper link
- Social media links
- Contract address
- Explorer links

## 🐛 Troubleshooting

**Build fails?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Wallet not connecting?**
- Check WalletConnect Project ID is valid
- Ensure you're testing on HTTPS (not localhost)
- Clear browser cache

## 📄 License

This is your custom website - use it as you wish!

## 💬 Need Help?

- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Docs](https://vitejs.dev)
- [shadcn/ui Docs](https://ui.shadcn.com)
