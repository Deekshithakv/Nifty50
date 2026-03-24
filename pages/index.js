import { useState, useEffect, useRef, useCallback } from "react";
import Head from "next/head";

// ── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n, d = 2) => n != null ? Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—";
const fmtVol = n => { if (!n) return "—"; if (n >= 1e7) return (n/1e7).toFixed(2)+"Cr"; if (n >= 1e5) return (n/1e5).toFixed(2)+"L"; return n.toLocaleString("en-IN"); };
const fmtCap = n => { if (!n) return "—"; if (n >= 1e12) return "₹"+(n/1e12).toFixed(2)+"T"; if (n >= 1e9) return "₹"+(n/1e9).toFixed(2)+"B"; return "₹"+(n/1e7).toFixed(0)+"Cr"; };
const sign = n => n > 0 ? "+" : "";
const cls = n => n > 0 ? "pos" : n < 0 ? "neg" : "neu";

function isMarketOpen() {
  const ist = new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"}));
  const d = ist.getDay(); if (d===0||d===6) return false;
  const m = ist.getHours()*60+ist.getMinutes();
  return m >= 9*60+15 && m <= 15*60+30;
}

// ── Landing Page ──────────────────────────────────────────────────────────────
function Landing({ onEnter }) {
  const [time, setTime] = useState("");
  const open = isMarketOpen();

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour12:false}));
    tick();
    const id = setInterval(tick,1000);
    return ()=>clearInterval(id);
  }, []);

  const stats = [
    { label: "LISTED STOCKS", value: "50" },
    { label: "MARKET CAP", value: "₹280T+" },
    { label: "AVG DAILY VOL", value: "₹50,000Cr+" },
    { label: "LAUNCHED", value: "1996" },
  ];

  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",position:"relative",overflow:"hidden"}}>
      {/* Background mesh */}
      <div style={{position:"absolute",inset:0,zIndex:0}}>
        <div style={{position:"absolute",top:"20%",left:"10%",width:500,height:500,borderRadius:"50%",background:"radial-gradient(circle,rgba(59,130,246,0.08) 0%,transparent 70%)",filter:"blur(60px)"}}/>
        <div style={{position:"absolute",bottom:"20%",right:"10%",width:400,height:400,borderRadius:"50%",background:"radial-gradient(circle,rgba(34,197,94,0.06) 0%,transparent 70%)",filter:"blur(60px)"}}/>
        <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:800,height:800,borderRadius:"50%",background:"radial-gradient(circle,rgba(59,130,246,0.04) 0%,transparent 60%)",filter:"blur(80px)"}}/>
        {/* Grid lines */}
        <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:0.04}} xmlns="http://www.w3.org/2000/svg">
          <defs><pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#3b82f6" strokeWidth="0.5"/></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid)"/>
        </svg>
      </div>

      {/* Nav */}
      <nav style={{position:"relative",zIndex:10,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 40px",borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#3b82f6,#06b6d4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:800,fontFamily:"var(--mono)",boxShadow:"0 0 20px rgba(59,130,246,0.4)"}}>N</div>
          <span style={{fontWeight:700,fontSize:18,letterSpacing:1}}>NIFTY<span style={{color:"var(--blue)"}}>50</span></span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:20}}>
          <div style={{fontFamily:"var(--mono)",fontSize:13,color:"var(--text2)"}}>{time} IST</div>
          <div style={{display:"flex",alignItems:"center",gap:6,padding:"6px 14px",borderRadius:20,background:open?"rgba(34,197,94,0.1)":"rgba(239,68,68,0.1)",border:`1px solid ${open?"rgba(34,197,94,0.3)":"rgba(239,68,68,0.3)"}`}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:open?"var(--green)":"var(--red)",animation:open?"pulse 2s infinite":"none"}}/>
            <span style={{fontSize:11,fontFamily:"var(--mono)",color:open?"var(--green)":"var(--red)",fontWeight:700}}>{open?"MARKET OPEN":"MARKET CLOSED"}</span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",zIndex:10,padding:"60px 20px",textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"6px 16px",borderRadius:20,background:"rgba(59,130,246,0.1)",border:"1px solid rgba(59,130,246,0.3)",marginBottom:28,animation:"fadeUp 0.6s ease both"}}>
          <span style={{fontSize:10,fontFamily:"var(--mono)",color:"var(--blue)",letterSpacing:3}}>LIVE MARKET DATA · NSE INDIA</span>
        </div>

        <h1 style={{fontSize:"clamp(48px,8vw,96px)",fontWeight:900,lineHeight:1.0,marginBottom:20,animation:"fadeUp 0.6s 0.1s ease both",letterSpacing:-2}}>
          <span style={{display:"block",background:"linear-gradient(135deg,#f1f5f9 0%,#94a3b8 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>NIFTY 50</span>
          <span style={{display:"block",background:"linear-gradient(135deg,#3b82f6 0%,#06b6d4 50%,#22c55e 100%)",backgroundSize:"200% 200%",animation:"gradientShift 4s ease infinite",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>LIVE DASHBOARD</span>
        </h1>

        <p style={{fontSize:18,color:"var(--text2)",maxWidth:520,lineHeight:1.7,marginBottom:40,fontWeight:300,animation:"fadeUp 0.6s 0.2s ease both"}}>
          Real-time market data for all 50 Nifty stocks. Live prices, heatmaps, sector analysis, top movers — everything you need at a glance.
        </p>

        <div style={{display:"flex",gap:16,flexWrap:"wrap",justifyContent:"center",animation:"fadeUp 0.6s 0.3s ease both"}}>
          <button onClick={onEnter} style={{
            padding:"16px 40px",borderRadius:12,background:"linear-gradient(135deg,#3b82f6,#06b6d4)",
            border:"none",color:"#fff",fontSize:16,fontWeight:700,cursor:"pointer",
            boxShadow:"0 0 40px rgba(59,130,246,0.4)",transition:"all 0.2s",letterSpacing:0.5,
          }}
            onMouseEnter={e=>{e.target.style.transform="translateY(-2px)";e.target.style.boxShadow="0 4px 60px rgba(59,130,246,0.6)";}}
            onMouseLeave={e=>{e.target.style.transform="translateY(0)";e.target.style.boxShadow="0 0 40px rgba(59,130,246,0.4)";}}>
            Launch Dashboard →
          </button>
        </div>

        {/* Stats */}
        <div style={{display:"flex",gap:40,marginTop:70,flexWrap:"wrap",justifyContent:"center",animation:"fadeUp 0.6s 0.5s ease both"}}>
          {stats.map(s=>(
            <div key={s.label} style={{textAlign:"center"}}>
              <div style={{fontSize:28,fontWeight:800,fontFamily:"var(--mono)",color:"var(--text)",marginBottom:4}}>{s.value}</div>
              <div style={{fontSize:10,color:"var(--text3)",letterSpacing:3,fontFamily:"var(--mono)"}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Feature pills */}
        <div style={{display:"flex",gap:10,marginTop:50,flexWrap:"wrap",justifyContent:"center",animation:"fadeUp 0.6s 0.6s ease both"}}>
          {["📊 Live Table","🟩 Heatmap","🚀 Top Movers","🏭 Sector Analysis","📈 52W Range","🔍 Search & Filter","↕ Sort Any Column","🔄 Auto Refresh"].map(f=>(
            <span key={f} style={{padding:"6px 14px",borderRadius:20,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",fontSize:12,color:"var(--text2)"}}>
              {f}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom label */}
      <div style={{position:"relative",zIndex:10,textAlign:"center",padding:"16px",borderTop:"1px solid rgba(255,255,255,0.04)",fontSize:11,color:"var(--text3)",fontFamily:"var(--mono)",letterSpacing:1}}>
        DATA: NSE INDIA · UPDATES EVERY 30s · FOR INFORMATIONAL USE ONLY
      </div>
    </div>
  );
}

// ── Ticker ────────────────────────────────────────────────────────────────────
function Ticker({ stocks }) {
  if (!stocks?.length) return null;
  const items = [...stocks, ...stocks];
  return (
    <div style={{background:"#030609",borderBottom:"1px solid rgba(255,255,255,0.05)",overflow:"hidden",height:34,display:"flex",alignItems:"center"}}>
      <div style={{display:"flex",gap:32,whiteSpace:"nowrap",animation:"ticker 90s linear infinite"}}>
        {items.map((s,i)=>(
          <span key={i} style={{display:"flex",alignItems:"center",gap:6,fontSize:11,fontFamily:"var(--mono)"}}>
            <span style={{color:"var(--blue2)",fontWeight:700}}>{s.symbol}</span>
            <span style={{color:"var(--text)"}}>₹{fmt(s.price)}</span>
            <span className={cls(s.change)} style={{fontSize:10}}>{sign(s.change)}{fmt(s.changePct)}%</span>
            <span style={{color:"rgba(255,255,255,0.12)",marginLeft:8}}>|</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ── Index Hero Card ───────────────────────────────────────────────────────────
function IndexCard({ index, open, lastUpdate }) {
  const pos = index?.change >= 0;
  return (
    <div style={{
      background:"linear-gradient(135deg,rgba(59,130,246,0.08) 0%,rgba(6,182,212,0.04) 100%)",
      border:"1px solid rgba(59,130,246,0.2)",
      borderRadius:16,padding:"24px 28px",
      boxShadow:"0 0 60px rgba(59,130,246,0.06)",
      position:"relative",overflow:"hidden",flex:1,minWidth:280,
    }}>
      <div style={{position:"absolute",top:-30,right:-30,width:140,height:140,borderRadius:"50%",background:`radial-gradient(circle,${pos?"rgba(34,197,94,0.08)":"rgba(239,68,68,0.08)"} 0%,transparent 70%)`,filter:"blur(20px)"}}/>

      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
        <span style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--text3)",letterSpacing:3}}>NIFTY 50 INDEX</span>
        <span style={{
          fontSize:9,fontFamily:"var(--mono)",padding:"3px 8px",borderRadius:20,fontWeight:700,
          background:open?"rgba(34,197,94,0.12)":"rgba(148,163,184,0.1)",
          color:open?"var(--green)":"var(--text2)",
          border:`1px solid ${open?"rgba(34,197,94,0.3)":"rgba(148,163,184,0.2)"}`,
          animation:open?"pulse 2s infinite":"none",
        }}>{open?"● LIVE":"CLOSED"}</span>
      </div>

      <div style={{fontSize:48,fontWeight:800,fontFamily:"var(--mono)",letterSpacing:-2,lineHeight:1,color:"var(--text)"}}>
        {index ? fmt(index.price) : <span style={{color:"var(--text3)"}}>—</span>}
      </div>

      {index && (
        <div style={{display:"flex",alignItems:"center",gap:12,marginTop:8}}>
          <span className={cls(index.change)} style={{fontSize:20,fontWeight:700,fontFamily:"var(--mono)"}}>
            {sign(index.change)}{fmt(index.change)}
          </span>
          <span style={{
            padding:"3px 10px",borderRadius:6,fontFamily:"var(--mono)",fontSize:13,fontWeight:700,
            background:pos?"rgba(34,197,94,0.12)":"rgba(239,68,68,0.12)",
            color:pos?"var(--green)":"var(--red)",
          }}>
            {sign(index.changePct)}{fmt(index.changePct)}%
          </span>
        </div>
      )}

      {index && (
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:"10px 16px",marginTop:16,paddingTop:16,borderTop:"1px solid rgba(255,255,255,0.06)"}}>
          {[["OPEN",index.open],["PREV",index.prevClose],["HIGH",index.high],["LOW",index.low]].map(([l,v])=>(
            <div key={l}>
              <div style={{fontSize:9,color:"var(--text3)",fontFamily:"var(--mono)",letterSpacing:2,marginBottom:2}}>{l}</div>
              <div style={{fontSize:13,fontFamily:"var(--mono)",color:"var(--text2)",fontWeight:600}}>₹{fmt(v)}</div>
            </div>
          ))}
        </div>
      )}

      {lastUpdate && (
        <div style={{marginTop:12,fontSize:10,color:"var(--text3)",fontFamily:"var(--mono)"}}>
          Updated: {lastUpdate.toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata"})} IST
        </div>
      )}
    </div>
  );
}

// ── Breadth ───────────────────────────────────────────────────────────────────
function Breadth({ summary }) {
  if (!summary) return null;
  const total = summary.total || 50;
  const advPct = (summary.advances / total) * 100;
  return (
    <div style={{
      background: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: 16,
      padding: "24px 28px",
      minWidth: 240,
    }}>
      <div style={{
        fontSize: 11,
        fontFamily: "var(--mono)",
        color: "var(--text3)",
        letterSpacing: 2,
        marginBottom: 16,
      }}>
        MARKET BREADTH
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        {[
          { label: "ADV", val: summary.advances, color: "var(--green)", bg: "rgba(34,197,94,0.1)" },
          { label: "DEC", val: summary.declines, color: "var(--red)", bg: "rgba(239,68,68,0.1)" },
          { label: "UNC", val: summary.unchanged, color: "var(--yellow)", bg: "rgba(234,179,8,0.1)" },
        ].map((i) => (
          <div
            key={i.label}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "10px 8px",
              borderRadius: 10,
              background: i.bg,
            }}
          >
            <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "var(--mono)", color: i.color }}>
              {i.val}
            </div>
            <div style={{ fontSize: 9, fontFamily: "var(--mono)", color: "var(--text3)", letterSpacing: 2, marginTop: 2 }}>
              {i.label}
            </div>
          </div>
        ))}
      </div>
      {/* Bar */}
      <div style={{
        height: 6,
        borderRadius: 3,
        background: "rgba(239,68,68,0.3)",
        overflow: "hidden",
        marginTop: 12,
      }}>
        <div style={{
          height: "100%",
          width: `${advPct}%`,
          background: "linear-gradient(90deg,var(--green),#4ade80)",
          borderRadius: 3,
          transition: "width 1s ease",
        }}/>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ fontSize: 10, color: "var(--green)", fontFamily: "var(--mono)" }}>{advPct.toFixed(0)}% ADV</span>
        <span style={{ fontSize: 10, color: "var(--red)", fontFamily: "var(--mono)" }}>{(100 - advPct).toFixed(0)}% DEC</span>
      </div>
    </div>
  );
}

// ── Sector Performance ────────────────────────────────────────────────────────
function SectorPanel({ sectors }) {
  if (!sectors?.length) return null;
  const max = Math.max(...sectors.map(s=>Math.abs(s.avgChange)));
  return (
    <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:"24px 28px",minWidth:260}}>
      <div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--text3)",letterSpacing:2,marginBottom:16}}>SECTOR PERFORMANCE</div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {sectors.map((s,i)=>{
          const pct = s.avgChange;
          const barW = Math.abs(pct)/max*100;
          const pos = pct >= 0;
          return (
            <div key={s.name} style={{display:"flex",alignItems:"center",gap:10,animation:`slideRow 0.4s ${i*0.05}s ease both`}}>
              <div style={{width:70,fontSize:11,fontFamily:"var(--mono)",color:"var(--text2)",fontWeight:600,flexShrink:0}}>{s.name}</div>
              <div style={{flex:1,height:18,borderRadius:4,background:"rgba(255,255,255,0.04)",overflow:"hidden",position:"relative"}}>
                <div style={{
                  position:"absolute",
                  [pos?"left":"right"]:"0",
                  top:0,bottom:0,
                  width:`${barW}%`,
                  background:pos?"linear-gradient(90deg,rgba(34,197,94,0.4),rgba(34,197,94,0.2))":"linear-gradient(90deg,rgba(239,68,68,0.2),rgba(239,68,68,0.4))",
                  transition:"width 1s ease",
                }}/>
              </div>
              <div style={{width:60,textAlign:"right",fontSize:11,fontFamily:"var(--mono)",fontWeight:700}} className={cls(pct)}>
                {sign(pct)}{fmt(pct)}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Top Movers ────────────────────────────────────────────────────────────────
function TopMovers({ stocks }) {
  if (!stocks?.length) return null;
  const sorted = [...stocks].sort((a,b)=>b.changePct-a.changePct);
  const gainers = sorted.slice(0,5);
  const losers = sorted.slice(-5).reverse();

  const Row = ({s,i,type}) => (
    <div style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,0.04)",animation:`slideRow 0.3s ${i*0.06}s ease both`}}>
      <span style={{fontSize:10,color:"var(--text3)",fontFamily:"var(--mono)",width:16}}>{i+1}</span>
      <div style={{flex:1}}>
        <div style={{fontSize:12,fontFamily:"var(--mono)",fontWeight:700,color:type==="g"?"var(--green)":"var(--red)"}}>{s.symbol}</div>
        <div style={{fontSize:10,color:"var(--text3)",marginTop:1}}>₹{fmt(s.price)}</div>
      </div>
      <span style={{
        fontSize:12,fontFamily:"var(--mono)",fontWeight:700,padding:"3px 10px",borderRadius:6,
        background:type==="g"?"rgba(34,197,94,0.12)":"rgba(239,68,68,0.12)",
        color:type==="g"?"var(--green)":"var(--red)",
      }}>{sign(s.changePct)}{fmt(s.changePct)}%</span>
    </div>
  );

  return (
    <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:"24px 28px"}}>
      <div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--text3)",letterSpacing:2,marginBottom:16}}>TOP MOVERS</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1px 1fr",gap:"0 20px"}}>
        <div>
          <div style={{fontSize:10,color:"var(--green)",fontFamily:"var(--mono)",letterSpacing:2,marginBottom:8,paddingBottom:6,borderBottom:"1px solid rgba(34,197,94,0.2)"}}>▲ GAINERS</div>
          {gainers.map((s,i)=><Row key={s.symbol} s={s} i={i} type="g"/>)}
        </div>
        <div style={{background:"rgba(255,255,255,0.05)"}}/>
        <div>
          <div style={{fontSize:10,color:"var(--red)",fontFamily:"var(--mono)",letterSpacing:2,marginBottom:8,paddingBottom:6,borderBottom:"1px solid rgba(239,68,68,0.2)"}}>▼ LOSERS</div>
          {losers.map((s,i)=><Row key={s.symbol} s={s} i={i} type="l"/>)}
        </div>
      </div>
    </div>
  );
}

// ── Heatmap ───────────────────────────────────────────────────────────────────
function Heatmap({ stocks }) {
  if (!stocks?.length) return null;
  return (
    <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:"24px 28px"}}>
      <div style={{fontSize:11,fontFamily:"var(--mono)",color:"var(--text3)",letterSpacing:2,marginBottom:16}}>MARKET HEATMAP</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(96px,1fr))",gap:5}}>
        {stocks.map((s,i)=>{
          const p = s.changePct||0;
          const intensity = Math.min(Math.abs(p)/5,1);
          const bg = p>0
            ? `rgba(34,197,94,${0.07+intensity*0.4})`
            : p<0 ? `rgba(239,68,68,${0.07+intensity*0.4})` : "rgba(148,163,184,0.07)";
          const bc = p>0 ? `rgba(34,197,94,${0.1+intensity*0.3})` : p<0 ? `rgba(239,68,68,${0.1+intensity*0.3})` : "rgba(148,163,184,0.1)";
          return (
            <div key={s.symbol} title={`${s.name} — ₹${fmt(s.price)} (${sign(p)}${fmt(p)}%)`}
              style={{background:bg,border:`1px solid ${bc}`,borderRadius:8,padding:"10px 8px",textAlign:"center",cursor:"default",transition:"transform 0.15s,box-shadow 0.15s",animation:`fadeIn 0.3s ${i*0.015}s ease both`}}
              onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.06)";e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,0.4)";e.currentTarget.style.zIndex="10";e.currentTarget.style.position="relative";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="none";e.currentTarget.style.zIndex="auto";}}>
              <div style={{fontSize:10,fontFamily:"var(--mono)",fontWeight:700,color:"var(--text)",letterSpacing:0.5,marginBottom:3}}>{s.symbol}</div>
              <div style={{fontSize:12,fontFamily:"var(--mono)",fontWeight:700}} className={cls(p)}>{sign(p)}{fmt(p)}%</div>
              <div style={{fontSize:9,color:"var(--text3)",marginTop:2}}>₹{fmt(s.price,0)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── 52-Week Range Bar ─────────────────────────────────────────────────────────
function RangeBar({ low52, high52, price }) {
  if (!low52||!high52||!price) return <span style={{color:"var(--text3)"}}>—</span>;
  const pct = Math.max(0,Math.min(100,((price-low52)/(high52-low52))*100));
  return (
    <div style={{display:"flex",alignItems:"center",gap:6,width:"100%"}}>
      <span style={{fontSize:9,color:"var(--text3)",fontFamily:"var(--mono)",width:42,flexShrink:0,textAlign:"right"}}>{fmt(low52,0)}</span>
      <div style={{flex:1,height:4,borderRadius:2,background:"rgba(255,255,255,0.08)",position:"relative"}}>
        <div style={{position:"absolute",left:0,top:0,bottom:0,width:`${pct}%`,background:"linear-gradient(90deg,var(--red),var(--yellow),var(--green))",borderRadius:2}}/>
        <div style={{position:"absolute",top:"50%",left:`${pct}%`,transform:"translate(-50%,-50%)",width:8,height:8,borderRadius:"50%",background:"#fff",boxShadow:"0 0 6px rgba(255,255,255,0.5)"}}/>
      </div>
      <span style={{fontSize:9,color:"var(--text3)",fontFamily:"var(--mono)",width:42,flexShrink:0}}>{fmt(high52,0)}</span>
    </div>
  );
}

// ── Main Table ────────────────────────────────────────────────────────────────
function StockTable({ stocks, sortKey, sortDir, onSort, filter, sector }) {
  let filtered = stocks;
  if (filter) filtered = filtered.filter(s => s.symbol.includes(filter.toUpperCase()) || s.name?.toLowerCase().includes(filter.toLowerCase()));
  if (sector && sector !== "All") filtered = filtered.filter(s => s.sector === sector);

  const cols = [
    {key:"symbol",label:"SYMBOL",w:90,align:"left"},
    {key:"name",label:"COMPANY",w:160,align:"left"},
    {key:"price",label:"LTP ₹",w:90,align:"right"},
    {key:"change",label:"CHG",w:80,align:"right"},
    {key:"changePct",label:"CHG %",w:80,align:"right"},
    {key:"open",label:"OPEN",w:80,align:"right"},
    {key:"high",label:"HIGH",w:80,align:"right"},
    {key:"low",label:"LOW",w:80,align:"right"},
    {key:"prevClose",label:"PREV",w:80,align:"right"},
    {key:"volume",label:"VOLUME",w:90,align:"right"},
    {key:"marketCap",label:"MKT CAP",w:90,align:"right"},
    {key:"week52",label:"52W RANGE",w:160,align:"center"},
  ];

  return (
    <div style={{overflowX:"auto",borderRadius:12,border:"1px solid var(--border)"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontFamily:"var(--mono)",fontSize:11}}>
        <thead>
          <tr style={{background:"rgba(4,8,15,0.8)",borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
            <th style={{padding:"10px 14px",textAlign:"left",color:"var(--text3)",fontSize:9,letterSpacing:2,width:40}}>#</th>
            {cols.map(c=>(
              <th key={c.key} onClick={()=>onSort(c.key)} style={{
                padding:"10px 14px",textAlign:c.align,color:sortKey===c.key?"var(--blue2)":"var(--text3)",
                fontSize:9,letterSpacing:1.5,cursor:"pointer",userSelect:"none",whiteSpace:"nowrap",
                transition:"color 0.15s",minWidth:c.w,
              }}>
                {c.label}{sortKey===c.key?(sortDir==="asc"?" ↑":" ↓"):""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((s,i)=>(
            <tr key={s.symbol} style={{
              borderBottom:"1px solid rgba(255,255,255,0.03)",
              transition:"background 0.1s",
              animation:`slideRow 0.3s ${Math.min(i,20)*0.025}s ease both`,
            }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.025)"}
              onMouseLeave={e=>e.currentTarget.style.background="transparent"}
            >
              <td style={{padding:"10px 14px",color:"var(--text3)",fontSize:9}}>{i+1}</td>
              <td style={{padding:"10px 14px",fontWeight:700,color:"var(--blue2)"}}>{s.symbol}</td>
              <td style={{padding:"10px 14px",color:"var(--text2)",fontSize:10,maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.name}</td>
              <td style={{padding:"10px 14px",textAlign:"right",fontWeight:700,color:"var(--text)",fontSize:12}}>₹{fmt(s.price)}</td>
              <td style={{padding:"10px 14px",textAlign:"right"}} className={cls(s.change)}>{sign(s.change)}{fmt(s.change)}</td>
              <td style={{padding:"10px 14px",textAlign:"right"}}>
                <span className={cls(s.changePct)} style={{
                  padding:"2px 8px",borderRadius:5,
                  background:s.changePct>0?"rgba(34,197,94,0.1)":s.changePct<0?"rgba(239,68,68,0.1)":"transparent",
                  fontWeight:700,
                }}>{sign(s.changePct)}{fmt(s.changePct)}%</span>
              </td>
              <td style={{padding:"10px 14px",textAlign:"right",color:"var(--text2)"}}>{fmt(s.open)}</td>
              <td style={{padding:"10px 14px",textAlign:"right"}} className="pos">{fmt(s.high)}</td>
              <td style={{padding:"10px 14px",textAlign:"right"}} className="neg">{fmt(s.low)}</td>
              <td style={{padding:"10px 14px",textAlign:"right",color:"var(--text2)"}}>{fmt(s.prevClose)}</td>
              <td style={{padding:"10px 14px",textAlign:"right",color:"var(--text2)"}}>{fmtVol(s.volume)}</td>
              <td style={{padding:"10px 14px",textAlign:"right",color:"var(--text3)"}}>{fmtCap(s.marketCap)}</td>
              <td style={{padding:"10px 20px",minWidth:180}}>
                <RangeBar low52={s.week52Low} high52={s.week52High} price={s.price}/>
              </td>
            </tr>
          ))}
          {filtered.length===0&&(
            <tr><td colSpan={13} style={{padding:"40px",textAlign:"center",color:"var(--text3)",fontFamily:"var(--mono)"}}>No results found</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

// ── IST Clock ─────────────────────────────────────────────────────────────────
function Clock() {
  const [t,setT]=useState("");
  const [d,setD]=useState("");
  useEffect(()=>{
    const tick=()=>{
      const n=new Date();
      setT(n.toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour12:false}));
      setD(n.toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata",weekday:"short",day:"numeric",month:"short",year:"numeric"}));
    };
    tick();
    const id=setInterval(tick,1000);
    return()=>clearInterval(id);
  },[]);
  return (
    <div>
      <div style={{fontSize:10,color:"var(--text3)",fontFamily:"var(--mono)",letterSpacing:2}}>{d}</div>
      <div style={{fontSize:22,fontFamily:"var(--mono)",fontWeight:700,letterSpacing:3,color:"var(--text)"}}>{t} <span style={{fontSize:10,color:"var(--text3)"}}>IST</span></div>
    </div>
  );
}

// ── Dashboard Page ────────────────────────────────────────────────────────────
function Dashboard({ onBack }) {
  const [data,setData]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);
  const [lastUpdate,setLastUpdate]=useState(null);
  const [tab,setTab]=useState("table");
  const [sortKey,setSortKey]=useState("marketCap");
  const [sortDir,setSortDir]=useState("desc");
  const [filter,setFilter]=useState("");
  const [sector,setSector]=useState("All");
  const [refreshing,setRefreshing]=useState(false);
  const [countdown,setCountdown]=useState(30);
  const open=isMarketOpen();

  const sorted = data?.stocks ? [...data.stocks].sort((a,b)=>{
    const av=a[sortKey]??0,bv=b[sortKey]??0;
    return sortDir==="asc"?av-bv:bv-av;
  }) : [];

  const sectors = ["All", ...(data?.sectors?.map(s=>s.name)||[])];

  const fetchData = useCallback(async(silent=false)=>{
    if(!silent)setLoading(true);
    else setRefreshing(true);
    try {
      const r=await fetch("/api/nifty-data");
      const j=await r.json();
      if(!j.success)throw new Error(j.error);
      setData(j);
      setLastUpdate(new Date());
      setError(null);
      setCountdown(30);
    } catch(e){ setError(e.message); }
    finally{ setLoading(false);setRefreshing(false); }
  },[]);

  useEffect(()=>{ fetchData(); },[fetchData]);

  useEffect(()=>{
    if(!data)return;
    const cd=setInterval(()=>setCountdown(c=>{
      if(c<=1){ fetchData(true); return 30; }
      return c-1;
    }),1000);
    return()=>clearInterval(cd);
  },[data,fetchData]);

  const handleSort = k => {
    if(k===sortKey)setSortDir(d=>d==="asc"?"desc":"asc");
    else{setSortKey(k);setSortDir("desc");}
  };

  const TABS=[
    {id:"table",label:"📊 Table"},
    {id:"heatmap",label:"🟩 Heatmap"},
    {id:"movers",label:"🚀 Movers"},
    {id:"sectors",label:"🏭 Sectors"},
  ];

  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column"}}>
      {/* Header */}
      <header style={{
        background:"rgba(4,8,15,0.95)",backdropFilter:"blur(20px)",
        borderBottom:"1px solid rgba(255,255,255,0.06)",
        padding:"0 24px",display:"flex",alignItems:"center",justifyContent:"space-between",
        height:58,position:"sticky",top:0,zIndex:100,
      }}>
        <div style={{display:"flex",alignItems:"center",gap:20}}>
          <button onClick={onBack} style={{background:"none",border:"1px solid rgba(255,255,255,0.1)",color:"var(--text2)",padding:"5px 12px",borderRadius:8,cursor:"pointer",fontSize:12,fontFamily:"var(--mono)",transition:"all 0.15s"}}
            onMouseEnter={e=>e.target.style.borderColor="rgba(59,130,246,0.5)"}
            onMouseLeave={e=>e.target.style.borderColor="rgba(255,255,255,0.1)"}>
            ← Home
          </button>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:30,height:30,borderRadius:8,background:"linear-gradient(135deg,#3b82f6,#06b6d4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800,fontFamily:"var(--mono)"}}>N</div>
            <span style={{fontWeight:700,fontSize:16,letterSpacing:0.5}}>NIFTY<span style={{color:"var(--blue)"}}>50</span></span>
          </div>
          {data?.source && <span style={{fontSize:10,color:"var(--text3)",fontFamily:"var(--mono)",padding:"3px 8px",background:"rgba(255,255,255,0.04)",borderRadius:4}}>SRC: {data.source}</span>}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          <Clock/>
          <div style={{display:"flex",alignItems:"center",gap:6,fontSize:11,fontFamily:"var(--mono)",color:"var(--text3)"}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:`conic-gradient(var(--blue) ${countdown/30*360}deg,rgba(255,255,255,0.06) 0)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"var(--text2)"}}>{countdown}</div>
          </div>
          <button onClick={()=>fetchData(true)} disabled={refreshing} style={{
            background:"rgba(59,130,246,0.1)",border:"1px solid rgba(59,130,246,0.3)",
            color:"var(--blue2)",padding:"7px 16px",borderRadius:8,
            fontSize:11,fontFamily:"var(--mono)",cursor:"pointer",transition:"all 0.15s",letterSpacing:1,
            opacity:refreshing?0.5:1,
          }}>↻ {refreshing?"UPDATING...":"REFRESH"}</button>
        </div>
      </header>

      {/* Ticker */}
      {data?.stocks&&<Ticker stocks={data.stocks}/>}

      <main style={{flex:1,padding:"20px 24px",maxWidth:1700,margin:"0 auto",width:"100%"}}>
        {loading&&!data ? (
          <Loader/>
        ) : error ? (
          <ErrorView error={error} onRetry={()=>fetchData()}/>
        ) : (
          <>
            {/* Top row */}
            <div style={{display:"flex",gap:16,marginBottom:20,flexWrap:"wrap",alignItems:"stretch"}}>
              <IndexCard index={data?.index} open={open} lastUpdate={lastUpdate}/>
              <Breadth summary={data?.summary}/>
              <TopMovers stocks={data?.stocks}/>
            </div>

            {/* Sector row */}
            {data?.sectors&&<div style={{marginBottom:20}}><SectorPanel sectors={data.sectors}/></div>}

            {/* Tabs */}
            <div style={{display:"flex",alignItems:"center",gap:0,marginBottom:0,borderBottom:"1px solid rgba(255,255,255,0.06)"}}>
              {TABS.map(t=>(
                <button key={t.id} onClick={()=>setTab(t.id)} style={{
                  background:"none",border:"none",
                  borderBottom:tab===t.id?"2px solid var(--blue)":"2px solid transparent",
                  color:tab===t.id?"var(--blue2)":"var(--text3)",
                  padding:"10px 20px",cursor:"pointer",fontFamily:"var(--mono)",fontSize:11,
                  letterSpacing:1.5,transition:"all 0.15s",marginBottom:-1,
                }}>{t.label}</button>
              ))}
              {tab==="table"&&(
                <div style={{marginLeft:"auto",display:"flex",gap:8,paddingBottom:4}}>
                  <select value={sector} onChange={e=>setSector(e.target.value)} style={{
                    background:"var(--card)",border:"1px solid rgba(255,255,255,0.1)",color:"var(--text2)",
                    padding:"5px 10px",borderRadius:8,fontSize:11,fontFamily:"var(--mono)",outline:"none",cursor:"pointer",
                  }}>
                    {sectors.map(s=><option key={s} value={s}>{s}</option>)}
                  </select>
                  <input value={filter} onChange={e=>setFilter(e.target.value)}
                    placeholder="🔍 Search symbol or company..."
                    style={{
                      background:"var(--card)",border:"1px solid rgba(255,255,255,0.1)",
                      color:"var(--text)",padding:"5px 14px",borderRadius:8,
                      fontSize:11,fontFamily:"var(--mono)",outline:"none",width:220,
                    }}/>
                </div>
              )}
            </div>

            {/* Tab content */}
            <div style={{
              background:tab==="table"?"transparent":"var(--card)",
              border:tab==="table"?"none":"1px solid var(--border)",
              borderRadius:tab==="table"?0:16,
              padding:tab==="table"?0:"24px",
              marginTop:16,overflow:"hidden",
            }}>
              {tab==="table"&&<StockTable stocks={sorted} sortKey={sortKey} sortDir={sortDir} onSort={handleSort} filter={filter} sector={sector}/>}
              {tab==="heatmap"&&<Heatmap stocks={data?.stocks}/>}
              {tab==="movers"&&<TopMovers stocks={data?.stocks} expanded/>}
              {tab==="sectors"&&<SectorPanel sectors={data?.sectors}/>}
            </div>

            {/* Footer note */}
            <div style={{marginTop:16,padding:"10px 0",borderTop:"1px solid rgba(255,255,255,0.04)",display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
              <span style={{fontSize:10,color:"var(--text3)",fontFamily:"var(--mono)"}}>
                {data?.stocks?.length} stocks loaded · Data source: {data?.source}
              </span>
              <span style={{fontSize:10,color:"var(--text3)",fontFamily:"var(--mono)"}}>
                FOR INFORMATIONAL USE ONLY · NOT FINANCIAL ADVICE
              </span>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function Loader() {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:400,gap:20}}>
      <div style={{display:"flex",gap:6}}>
        {[0,1,2,3,4].map(i=>(
          <div key={i} style={{width:4,height:32,background:"var(--blue)",borderRadius:2,animation:`pulse 1.2s ${i*0.15}s ease-in-out infinite`}}/>
        ))}
      </div>
      <div style={{fontFamily:"var(--mono)",color:"var(--text2)",letterSpacing:3,fontSize:12,animation:"pulse 2s infinite"}}>FETCHING LIVE MARKET DATA...</div>
      <div style={{fontSize:11,color:"var(--text3)",fontFamily:"var(--mono)"}}>Connecting to NSE India...</div>
    </div>
  );
}

function ErrorView({ error, onRetry }) {
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:400,gap:14}}>
      <div style={{fontSize:48,lineHeight:1}}>⚠️</div>
      <div style={{fontFamily:"var(--mono)",color:"var(--red)",fontSize:16,fontWeight:700}}>Failed to fetch market data</div>
      <div style={{fontFamily:"var(--mono)",color:"var(--text3)",fontSize:11,maxWidth:500,textAlign:"center",lineHeight:1.8,background:"rgba(239,68,68,0.05)",padding:"12px 20px",borderRadius:10,border:"1px solid rgba(239,68,68,0.15)"}}>{error}</div>
      <button onClick={onRetry} style={{background:"rgba(59,130,246,0.1)",border:"1px solid rgba(59,130,246,0.3)",color:"var(--blue2)",padding:"10px 28px",borderRadius:8,fontFamily:"var(--mono)",fontSize:12,cursor:"pointer",letterSpacing:1,marginTop:6}}>RETRY</button>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page,setPage]=useState("landing");
  return (
    <>
      <Head>
        <title>Nifty 50 Live Dashboard</title>
        <meta name="description" content="Live Nifty 50 market data — prices, heatmap, sector analysis, top movers"/>
        <meta name="viewport" content="width=device-width,initial-scale=1"/>
        <link rel="icon" href="/favicon.ico"/>
      </Head>
      {page==="landing"
        ? <Landing onEnter={()=>setPage("dashboard")}/>
        : <Dashboard onBack={()=>setPage("landing")}/>
      }
    </>
  );
}
