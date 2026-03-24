# 📈 Nifty 50 Live Trading Dashboard

A Bloomberg-terminal inspired live dashboard for Nifty 50 market data. Built with Next.js, featuring real-time data fetched from Yahoo Finance (no API key required by default).

## ✨ Features

- **Live Nifty 50 Index** — price, change, day high/low, open, prev close
- **All 50 Stocks Table** — sortable by any column, with search/filter
- **Market Heatmap** — color-coded by performance
- **Top Movers** — 5 biggest gainers & losers
- **Ticker Bar** — scrolling real-time prices across the top
- **Market Breadth** — advances, declines, unchanged counts
- **Live IST Clock** — with market open/closed status
- **Auto-refresh** every 30 seconds
- **Bloomberg terminal aesthetic** — dark theme, monospace fonts, scanline effect

---

## 🚀 Quick Start (Local)

```bash
# 1. Clone or extract project
cd nifty50-dashboard

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open browser
# http://localhost:3000
```

---

## 🔑 API Key Setup

### Default (No API Key Needed)
The app uses **Yahoo Finance** by default — works out of the box with no setup.

### Optional: Switch to a Different Provider

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` and fill in your key.

---

### Option A: Yahoo Finance (Default — FREE, No Key)
- No signup needed
- Used automatically
- Covers all NSE stocks with `.NS` suffix
- Reliable for Nifty 50 data

---

### Option B: Alpha Vantage (Free: 25 req/day)
1. Go to: https://www.alphavantage.co/support/#api-key
2. Click **"Get your free API key today"**
3. Fill in the form (name, email, purpose)
4. Copy the key shown on screen
5. Add to `.env.local`:
   ```
   NEXT_PUBLIC_API_KEY=YOUR_KEY_HERE
   NEXT_PUBLIC_DATA_PROVIDER=alphavantage
   ```

---

### Option C: Twelve Data (Free: 800 req/day)
1. Go to: https://twelvedata.com/
2. Click **Sign Up** (top right)
3. Verify email, then go to **Dashboard → API Keys**
4. Copy your API key
5. Add to `.env.local`:
   ```
   NEXT_PUBLIC_API_KEY=YOUR_KEY_HERE
   NEXT_PUBLIC_DATA_PROVIDER=twelvedata
   ```

---

## 🌐 Deploy to Vercel

### Method 1: Via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts — it auto-detects Next.js
```

### Method 2: Via GitHub (Recommended)
1. Push project to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Nifty 50 Dashboard"
   git remote add origin https://github.com/YOUR_USERNAME/nifty50-dashboard.git
   git push -u origin main
   ```

2. Go to **https://vercel.com/new**
3. Click **"Import Git Repository"**
4. Select your repo
5. Click **Deploy** (no environment variables needed for default Yahoo Finance)
6. Your app will be live at `https://your-project.vercel.app` in ~2 minutes!

### Adding Environment Variables on Vercel (if using API key)
1. Go to your project on Vercel dashboard
2. Click **Settings → Environment Variables**
3. Add `NEXT_PUBLIC_API_KEY` and `NEXT_PUBLIC_DATA_PROVIDER`
4. Redeploy

---

## 📁 Project Structure

```
nifty50-dashboard/
├── pages/
│   ├── _app.js           # App wrapper
│   ├── index.js          # Main dashboard (all UI components)
│   └── api/
│       └── nifty-data.js # ← DATA FETCHING HAPPENS HERE
├── styles/
│   └── globals.css       # Dark terminal theme
├── public/               # Static assets
├── .env.example          # Environment variable template
├── .gitignore
├── next.config.js
├── package.json
├── vercel.json
└── README.md
```

---

## 🛠 Customization

### Change Refresh Interval
In `pages/index.js`, find:
```js
intervalRef.current = setInterval(() => fetchData(true), 30000);
```
Change `30000` (30 seconds) to any value in milliseconds.

### Add More Stocks / Change Symbols
In `pages/api/nifty-data.js`, edit the `NIFTY50_SYMBOLS` array.

---

## 📊 Data Source

All data sourced from **NSE India** via Yahoo Finance's public API endpoint.
Data is delayed by ~15 minutes per Yahoo Finance's standard feed.
During market hours (9:15 AM – 3:30 PM IST, Mon–Fri), data refreshes every 30 seconds.

---

## ⚠️ Disclaimer
This dashboard is for **informational and educational purposes only**.
Not financial advice. Do not make investment decisions based solely on this data.
