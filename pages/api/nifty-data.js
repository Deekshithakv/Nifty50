const BROWSER_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  "Accept": "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9",
  "Cache-Control": "no-cache",
  "Pragma": "no-cache",
  "Referer": "https://www.nseindia.com/",
};

async function fetchFromNSE() {
  const cookieRes = await fetch("https://www.nseindia.com/", { headers: BROWSER_HEADERS });
  const cookies = cookieRes.headers.get("set-cookie") || "";

  const nseRes = await fetch(
    "https://www.nseindia.com/api/equity-stockIndices?index=NIFTY%2050",
    { headers: { ...BROWSER_HEADERS, Cookie: cookies } }
  );
  if (!nseRes.ok) throw new Error(`NSE error: ${nseRes.status}`);
  const nseData = await nseRes.json();

  const [indexRaw, ...stocksRaw] = nseData.data;
  const index = {
    price: indexRaw.lastPrice,
    change: indexRaw.change,
    changePct: indexRaw.pChange,
    open: indexRaw.open,
    high: indexRaw.dayHigh,
    low: indexRaw.dayLow,
    prevClose: indexRaw.previousClose,
    timestamp: indexRaw.lastUpdateTime || new Date().toISOString(),
  };

  const stocks = stocksRaw.map((s) => ({
    symbol: s.symbol,
    name: s.meta?.companyName || s.symbol,
    price: s.lastPrice,
    change: s.change,
    changePct: s.pChange,
    open: s.open,
    high: s.dayHigh,
    low: s.dayLow,
    prevClose: s.previousClose,
    volume: s.totalTradedVolume,
    value: s.totalTradedValue,
    marketCap: s.ffmc ? s.ffmc * 1e7 : null,
    week52High: s.yearHigh,
    week52Low: s.yearLow,
    nearWeek52High: s.yearHigh ? ((s.lastPrice / s.yearHigh) * 100).toFixed(1) : null,
    sector: getSector(s.symbol),
  }));

  return { stocks, index };
}

const NIFTY50_SYMBOLS = [
  "RELIANCE","TCS","HDFCBANK","BHARTIARTL","ICICIBANK","INFOSYS","SBIN","HINDUNILVR","ITC","LT",
  "KOTAKBANK","AXISBANK","BAJFINANCE","MARUTI","ASIANPAINT","HCLTECH","TITAN","SUNPHARMA","WIPRO","ULTRACEMCO",
  "ONGC","NTPC","POWERGRID","M&M","NESTLEIND","JSWSTEEL","TATAMOTORS","COALINDIA","TECHM","ADANIPORTS",
  "HINDALCO","BPCL","DIVISLAB","DRREDDY","EICHERMOT","GRASIM","HEROMOTOCO","BAJAJFINSV","CIPLA","APOLLOHOSP",
  "BAJAJ-AUTO","BRITANNIA","SHRIRAMFIN","TATACONSUM","ADANIENT","SBILIFE","HDFCLIFE","INDUSINDBK","TATASTEEL","LTF"
];

async function fetchFromYahoo() {
  const crumbRes = await fetch("https://query1.finance.yahoo.com/v1/test/getcrumb", {
    headers: { ...BROWSER_HEADERS, Referer: "https://finance.yahoo.com" },
    redirect: "follow",
  });
  const crumb = await crumbRes.text();
  const yahooCookies = crumbRes.headers.get("set-cookie") || "";

  const symbols = NIFTY50_SYMBOLS.map(s => `${s}.NS`).join(",");
  const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbols}&crumb=${encodeURIComponent(crumb)}&fields=symbol,shortName,regularMarketPrice,regularMarketChange,regularMarketChangePercent,regularMarketVolume,regularMarketDayHigh,regularMarketDayLow,regularMarketOpen,regularMarketPreviousClose,fiftyTwoWeekHigh,fiftyTwoWeekLow,marketCap,regularMarketDayRange`;
  const res = await fetch(url, { headers: { ...BROWSER_HEADERS, Cookie: yahooCookies } });
  if (!res.ok) throw new Error(`Yahoo error: ${res.status}`);
  const data = await res.json();
  const results = data.quoteResponse?.result || [];

  const stocks = results.map(q => ({
    symbol: q.symbol.replace(".NS",""),
    name: q.shortName || q.symbol,
    price: q.regularMarketPrice,
    change: q.regularMarketChange,
    changePct: q.regularMarketChangePercent,
    volume: q.regularMarketVolume,
    high: q.regularMarketDayHigh,
    low: q.regularMarketDayLow,
    open: q.regularMarketOpen,
    prevClose: q.regularMarketPreviousClose,
    week52High: q.fiftyTwoWeekHigh,
    week52Low: q.fiftyTwoWeekLow,
    marketCap: q.marketCap,
    sector: getSector(q.symbol.replace(".NS","")),
  }));

  let index = null;
  try {
    const idxRes = await fetch(
      `https://query1.finance.yahoo.com/v7/finance/quote?symbols=%5ENSEI&crumb=${encodeURIComponent(crumb)}`,
      { headers: { ...BROWSER_HEADERS, Cookie: yahooCookies } }
    );
    if (idxRes.ok) {
      const idxData = await idxRes.json();
      const q = idxData.quoteResponse?.result?.[0];
      if (q) index = {
        price: q.regularMarketPrice, change: q.regularMarketChange,
        changePct: q.regularMarketChangePercent, high: q.regularMarketDayHigh,
        low: q.regularMarketDayLow, open: q.regularMarketOpen, prevClose: q.regularMarketPreviousClose,
      };
    }
  } catch(_) {}

  return { stocks, index };
}

const SECTOR_MAP = {
  IT: ["TCS","INFOSYS","HCLTECH","WIPRO","TECHM","LTF"],
  Banking: ["HDFCBANK","ICICIBANK","SBIN","KOTAKBANK","AXISBANK","INDUSINDBK","HDFCLIFE","SBILIFE"],
  Finance: ["BAJFINANCE","BAJAJFINSV","SHRIRAMFIN"],
  Energy: ["RELIANCE","ONGC","NTPC","POWERGRID","BPCL","ADANIENT","COALINDIA"],
  Auto: ["MARUTI","TATAMOTORS","M&M","BAJAJ-AUTO","EICHERMOT","HEROMOTOCO"],
  FMCG: ["HINDUNILVR","ITC","NESTLEIND","BRITANNIA","TATACONSUM"],
  Pharma: ["SUNPHARMA","DIVISLAB","DRREDDY","CIPLA","APOLLOHOSP"],
  Metals: ["JSWSTEEL","HINDALCO","TATASTEEL"],
  Infra: ["LT","ADANIPORTS","ULTRACEMCO","GRASIM"],
  Paint: ["ASIANPAINT"],
  Jewellery: ["TITAN"],
};

function getSector(symbol) {
  for (const [sector, syms] of Object.entries(SECTOR_MAP)) {
    if (syms.includes(symbol)) return sector;
  }
  return "Others";
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");

  let result = null;
  let source = "";
  let lastError = "";

  try {
    result = await fetchFromNSE();
    source = "NSE India";
  } catch(e) {
    lastError = e.message;
    console.warn("NSE failed:", e.message);
  }

  if (!result || result.stocks.length === 0) {
    try {
      result = await fetchFromYahoo();
      source = "Yahoo Finance";
    } catch(e) {
      lastError = e.message;
      console.warn("Yahoo failed:", e.message);
    }
  }

  if (!result || result.stocks.length === 0) {
    return res.status(500).json({ success: false, error: `All sources failed: ${lastError}` });
  }

  const { stocks, index } = result;
  const advances = stocks.filter(s => s.change > 0).length;
  const declines = stocks.filter(s => s.change < 0).length;
  const unchanged = stocks.filter(s => s.change === 0).length;

  // Sector performance
  const sectorMap = {};
  stocks.forEach(s => {
    if (!sectorMap[s.sector]) sectorMap[s.sector] = { changes: [], stocks: 0 };
    sectorMap[s.sector].changes.push(s.changePct || 0);
    sectorMap[s.sector].stocks++;
  });
  const sectors = Object.entries(sectorMap).map(([name, d]) => ({
    name,
    avgChange: d.changes.reduce((a,b)=>a+b,0)/d.changes.length,
    count: d.stocks,
  })).sort((a,b) => b.avgChange - a.avgChange);

  res.status(200).json({
    success: true,
    source,
    timestamp: new Date().toISOString(),
    index,
    stocks,
    sectors,
    summary: { advances, declines, unchanged, total: stocks.length },
  });
}
