import { useState } from "react";

const PROFILES = [
  { id:1, name:"Meera Iyer",     age:27, city:"Chennai",   ht:"5'4\"", rel:"Hindu", caste:"Iyer",             lang:"Tamil",     edu:"B.Tech – IIT Madras",  job:"Software Engineer", co:"TCS",               inc:"8-10 LPA",  init:"MI", c:"#7C3AED", bg:"#EDE9FE", days:0,   rr:72, score:88, match:91, type:"Preferred", premium:true,  about:"Family-oriented, love cooking and classical dance.",   pan:true,  aadh:true,  liUrl:"linkedin.com/in/meeraiyer" },
  { id:2, name:"Divya Sharma",   age:29, city:"Delhi",     ht:"5'5\"", rel:"Hindu", caste:"Sharma (Brahmin)", lang:"Hindi",     edu:"MBA – IIM Ahmedabad",  job:"Product Manager",   co:"Flipkart",          inc:"18-20 LPA", init:"DS", c:"#0369A1", bg:"#E0F2FE", days:1,   rr:68, score:82, match:87, type:"Preferred", premium:true,  about:"I build products by day and read fiction by night.",   pan:true,  aadh:false, liUrl:"linkedin.com/in/divyasharmapm" },
  { id:3, name:"Priyanka Reddy", age:28, city:"Hyderabad", ht:"5'3\"", rel:"Hindu", caste:"Reddy",            lang:"Telugu",    edu:"MBBS – AIIMS Delhi",   job:"Doctor",            co:"Apollo Hospitals",  inc:"12-14 LPA", init:"PR", c:"#059669", bg:"#ECFDF5", days:2,   rr:54, score:76, match:83, type:"Preferred", premium:false, about:"Healing people is my purpose. Weekends are for family.", pan:true,  aadh:true,  liUrl:"" },
  { id:4, name:"Ananya Gupta",   age:26, city:"Bengaluru", ht:"5'2\"", rel:"Hindu", caste:"Gupta (Vaishya)",  lang:"Hindi",     edu:"B.Com – Delhi Univ.",  job:"Accountant",        co:"Deloitte",          inc:"5-6 LPA",   init:"AG", c:"#D97706", bg:"#FEF3C7", days:60,  rr:4,  score:28, match:74, type:"Broader",   premium:false, about:"Simple and family-oriented. Loves cooking.",           pan:false, aadh:false, liUrl:"" },
  { id:5, name:"Rekha Nair",     age:31, city:"Kochi",     ht:"5'1\"", rel:"Hindu", caste:"Nair",             lang:"Malayalam", edu:"B.Sc – Calicut Univ.", job:"Teacher",           co:"Kendriya Vidyalaya",inc:"3-4 LPA",   init:"RN", c:"#BE185D", bg:"#FCE7F3", days:120, rr:0,  score:9,  match:68, type:"Broader",   premium:false, about:"Passionate about education and literature.",           pan:false, aadh:false, liUrl:"" },
];

const C = {
  rose:"#C2185B", roseDk:"#880E4F", roseLight:"#FCE4EC", roseMid:"#F8BBD0",
  gold:"#9C7A00", goldBg:"#FFFDE7", goldBorder:"#F9E040",
  text:"#1C1C1E", sub:"#48484A", muted:"#6C6C70", light:"#AEAEB2",
  border:"#E5E5EA", bg:"#F2F2F7", card:"#FFFFFF",
  success:"#059669", successBg:"#F0FFF4", successBorder:"#BBF7D0",
  danger:"#DC2626", dangerBg:"#FFF1F0",
  info:"#007AFF", infoBg:"#EBF5FF",
  amber:"#D97706", amberBg:"#FFF8EE",
};

// ─── helpers ────────────────────────────────────────────────────────────────
const scoreColor = s => s>=70?C.success:s>=50?C.amber:C.danger;
const scoreBg    = s => s>=70?C.successBg:s>=50?C.amberBg:C.dangerBg;
const actColor   = d => d===0?C.success:d<=3?C.amber:C.danger;
const actText    = d => d===0?"Active today":d<=3?`Active ${d}d ago`:`Inactive ${d}d`;
const verCount   = p => [p.pan, p.aadh].filter(Boolean).length; // only PAN+Aadhaar count
const ringColor  = p => { const n=verCount(p); return n===2?C.success:n===1?C.info:C.danger; };

// ─── atoms ──────────────────────────────────────────────────────────────────
function Av({ init, size=44, bg=C.roseLight, color=C.rose }) {
  return <div style={{ width:size,height:size,borderRadius:"50%",background:bg,color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:Math.round(size*.34),fontWeight:700,fontFamily:"'Georgia',serif",flexShrink:0 }}>{init}</div>;
}

function PhotoBubble({ p, size=68 }) {
  const n = verCount(p);
  const rc = ringColor(p);
  return (
    <div style={{ position:"relative", flexShrink:0 }}>
      <div style={{ width:size,height:size,borderRadius:12,background:p.bg,display:"flex",alignItems:"center",justifyContent:"center",border:`2px solid ${rc}33` }}>
        <span style={{ fontSize:Math.round(size*.36),fontWeight:800,color:p.c,fontFamily:"'Georgia',serif" }}>{p.init}</span>
      </div>
      <div style={{ position:"absolute",bottom:-3,right:-3,width:18,height:18,borderRadius:"50%",background:rc,border:"2.5px solid white",display:"flex",alignItems:"center",justifyContent:"center" }}>
        <span style={{ color:"white",fontSize:8,fontWeight:800 }}>{n===2?"✓":n===1?"1":"!"}</span>
      </div>
    </div>
  );
}

// Core verification badges — PAN and Aadhaar only (shown on cards)
function CorVerBadges({ p, small }) {
  const sz = small ? { fontSize:9, padding:"1px 5px" } : {};
  return (
    <div style={{ display:"flex",flexWrap:"wrap",gap:3 }}>
      {p.pan  && <span style={{ ...sz, display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#FFF0F9",color:"#9C0062",border:"0.5px solid #F9A8D4",fontFamily:"system-ui" }}>PAN ✓</span>}
      {p.aadh && <span style={{ ...sz, display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#EEF2FF",color:"#3730A3",border:"0.5px solid #C7D2FE",fontFamily:"system-ui" }}>Aadhaar ✓</span>}
      {!p.pan && !p.aadh && <span style={{ ...sz, display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:C.dangerBg,color:C.danger,border:"0.5px solid #FECACA",fontFamily:"system-ui" }}>Unverified</span>}
    </div>
  );
}

function TopBar({ title, sub, onBack }) {
  return (
    <div style={{ background:C.rose,padding:"10px 14px 9px",display:"flex",alignItems:"center",gap:10,flexShrink:0 }}>
      {onBack && <div onClick={onBack} style={{ color:"white",fontSize:19,cursor:"pointer",lineHeight:1,paddingRight:4 }}>←</div>}
      {!onBack && <div style={{ fontSize:17,fontWeight:800,color:"white",fontFamily:"'Georgia',serif" }}>shaadi</div>}
      <div style={{ flex:1 }}>
        <div style={{ fontSize:15,fontWeight:700,color:"white",fontFamily:"'Georgia',serif" }}>{title}</div>
        {sub && <div style={{ fontSize:10,color:"rgba(255,255,255,.8)",fontFamily:"system-ui" }}>{sub}</div>}
      </div>
      {!onBack && <div style={{ display:"flex",gap:12 }}><span style={{ fontSize:17 }}>🔔</span><span style={{ fontSize:17 }}>⚙️</span></div>}
    </div>
  );
}

function BottomNav({ active, onProfile }) {
  return (
    <div style={{ background:C.card,borderTop:`1px solid ${C.border}`,display:"flex",flexShrink:0 }}>
      {[["💞","Matches","m"],["🔍","Search","s"],["📬","Activity","a"],["👤","Profile","p"]].map(([ic,lb,id]) => (
        <button key={id} onClick={id==="p"?onProfile:undefined} style={{ flex:1,padding:"7px 4px 6px",background:"transparent",border:"none",display:"flex",flexDirection:"column",alignItems:"center",gap:2,cursor:"pointer" }}>
          <span style={{ fontSize:18 }}>{ic}</span>
          <span style={{ fontSize:9,color:active===id?C.rose:C.light,fontWeight:active===id?700:400,fontFamily:"system-ui" }}>{lb}</span>
          {active===id && <div style={{ width:18,height:2,borderRadius:2,background:C.rose }}/>}
        </button>
      ))}
    </div>
  );
}

function MatchCard({ p, showIvam, dimmed, onTap, onInterest }) {
  return (
    <div onClick={()=>onTap(p)} style={{ background:C.card,borderRadius:13,marginBottom:9,overflow:"hidden",border:`1px solid ${dimmed?"#FECACA":C.border}`,opacity:dimmed?.52:1,cursor:"pointer" }}>
      {dimmed && <div style={{ background:C.dangerBg,padding:"4px 11px",fontSize:10,color:C.danger,fontFamily:"system-ui",fontWeight:700 }}>Paused by IVAM — Intent Score {p.score}/100</div>}
      <div style={{ padding:"11px 12px",display:"flex",gap:10 }}>
        <PhotoBubble p={p} size={68}/>
        <div style={{ flex:1,minWidth:0 }}>
          <div style={{ display:"flex",alignItems:"center",gap:5,marginBottom:1 }}>
            <span style={{ fontSize:13,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>{p.name}, {p.age}</span>
            {p.premium && <span style={{ fontSize:9,fontWeight:700,color:C.gold,background:C.goldBg,padding:"1px 5px",borderRadius:4,border:`1px solid ${C.goldBorder}` }}>PREMIUM</span>}
          </div>
          <div style={{ fontSize:11,color:C.sub,fontFamily:"system-ui",marginBottom:2 }}>{p.job} · {p.city}</div>
          <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui",marginBottom:4 }}>{p.ht} · {p.rel} · {p.edu.split("–")[0].trim()}</div>
          <div style={{ display:"flex",flexWrap:"wrap",gap:3,marginBottom:4 }}>
            <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:p.type==="Preferred"?C.roseLight:C.bg,color:p.type==="Preferred"?C.rose:C.muted,border:`0.5px solid ${p.type==="Preferred"?C.roseMid:C.border}`,fontFamily:"system-ui" }}>{p.type==="Preferred"?"★ Preferred":"Broader"}</span>
            {showIvam && <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:scoreBg(p.score),color:scoreColor(p.score),border:`0.5px solid ${scoreColor(p.score)}33`,fontFamily:"system-ui" }}>IS {p.score}</span>}
          </div>
          {/* Only PAN + Aadhaar on cards */}
          <CorVerBadges p={p} small/>
          <div style={{ display:"flex",alignItems:"center",fontSize:10,fontFamily:"system-ui",marginTop:3 }}>
            <span style={{ display:"inline-block",width:7,height:7,borderRadius:"50%",background:actColor(p.days),marginRight:4,flexShrink:0 }}/>
            <span style={{ color:actColor(p.days) }}>{actText(p.days)}</span>
          </div>
        </div>
        <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:3,flexShrink:0 }}>
          <div style={{ width:36,height:36,borderRadius:"50%",background:C.roseLight,border:`2px solid ${C.rose}`,display:"flex",alignItems:"center",justifyContent:"center" }}>
            <span style={{ fontSize:10,fontWeight:700,color:C.rose,fontFamily:"system-ui" }}>{p.match}%</span>
          </div>
          <span style={{ fontSize:9,color:C.light,fontFamily:"system-ui" }}>match</span>
        </div>
      </div>
      {!dimmed && (
        <div style={{ borderTop:`1px solid ${C.bg}`,display:"flex" }}>
          <button onClick={e=>e.stopPropagation()} style={{ flex:1,padding:8,background:"transparent",border:"none",fontSize:11,cursor:"pointer",fontFamily:"system-ui",color:C.muted }}>Shortlist</button>
          <button onClick={e=>{e.stopPropagation();onInterest(p);}} style={{ flex:1,padding:8,background:C.roseLight,border:"none",fontSize:11,cursor:"pointer",fontFamily:"system-ui",color:C.rose,fontWeight:700 }}>Send Interest</button>
        </div>
      )}
    </div>
  );
}

// ─── Screen 1: Feed ──────────────────────────────────────────────────────────
function FeedScreen({ onTap, onInterest, onNext, onProfile }) {
  return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title=""/>
      <div style={{ background:C.card,padding:"7px 12px",display:"flex",gap:6,borderBottom:`1px solid ${C.border}`,flexShrink:0,overflowX:"auto" }}>
        {["All Matches","Preferred","Broader","New Today","Premium"].map((l,i)=>
          <button key={i} style={{ padding:"4px 11px",borderRadius:20,border:`1px solid ${i===0?C.rose:C.border}`,background:i===0?C.roseLight:C.card,color:i===0?C.rose:C.muted,fontSize:11,fontWeight:i===0?700:400,cursor:"pointer",whiteSpace:"nowrap",fontFamily:"system-ui" }}>{l}</button>
        )}
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"11px 12px" }}>
        <div style={{ background:C.dangerBg,border:`1px solid #FECACA`,borderRadius:10,padding:"9px 12px",marginBottom:10,display:"flex",gap:8 }}>
          <span style={{ fontSize:15,flexShrink:0 }}>⚠️</span>
          <div>
            <div style={{ fontSize:11,fontWeight:700,color:C.danger,fontFamily:"system-ui",marginBottom:2 }}>48 interests sent — only 2 responded</div>
            <div style={{ fontSize:10,color:C.danger,fontFamily:"system-ui",lineHeight:1.5 }}>Most profiles inactive 30–120 days. PAN/Aadhaar not verified. You're paying premium to message a void.</div>
          </div>
        </div>
        <div style={{ fontSize:10,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:".06em",marginBottom:7,fontFamily:"system-ui" }}>Today's matches — notice verification badges</div>
        {PROFILES.map(p=><MatchCard key={p.id} p={p} showIvam={false} dimmed={false} onTap={onTap} onInterest={onInterest}/>)}
        <div onClick={onNext} style={{ background:"linear-gradient(135deg,#FCE4EC,#FFF0F5)",border:`1.5px solid ${C.rose}`,borderRadius:13,padding:"12px 14px",cursor:"pointer",marginTop:4 }}>
          <div style={{ display:"flex",alignItems:"center",gap:7,marginBottom:5 }}>
            <div style={{ width:22,height:22,borderRadius:6,background:C.rose,color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700 }}>✦</div>
            <span style={{ fontSize:13,fontWeight:700,color:C.rose,fontFamily:"'Georgia',serif" }}>Enable IVAM — Intent Verified Matching</span>
          </div>
          <div style={{ fontSize:11,color:C.roseDk,fontFamily:"system-ui",lineHeight:1.6 }}>Filters unverified + inactive profiles. Only PAN/Aadhaar verified, active users. Response rate: 5% → 25%+</div>
        </div>
      </div>
      <BottomNav active="m" onProfile={onProfile}/>
    </div>
  );
}

// ─── Screen 2: Intent Score ───────────────────────────────────────────────────
function ScoreScreen({ onBack, onNext }) {
  const sigs = [
    { l:"Login recency",        w:"25%", v:22, m:25, c:C.success, n:"Active 2 days ago" },
    { l:"Response rate",        w:"25%", v:20, m:25, c:C.success, n:"78% responses (30d)" },
    { l:"Profile completeness", w:"15%", v:14, m:15, c:C.info,    n:"94% fields filled" },
    { l:"Avg response time",    w:"15%", v:11, m:15, c:C.info,    n:"Median 4.2 hours" },
    { l:"Conversation depth",   w:"20%", v:11, m:20, c:C.amber,   n:"Avg 8 msgs + feedback" },
  ];
  const total = sigs.reduce((s,x)=>s+x.v,0);
  const r=46, circ=2*Math.PI*r, dash=circ*(total/100);
  return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title="Intent Score Engine" sub="How IVAM ranks every profile daily" onBack={onBack}/>
      <div style={{ flex:1,overflowY:"auto",padding:"11px 12px" }}>
        <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:14,marginBottom:12,display:"flex",alignItems:"center",gap:12 }}>
          <svg width={110} height={110} viewBox="0 0 110 110" style={{ flexShrink:0 }}>
            <circle cx={55} cy={55} r={r} fill="none" stroke={C.bg} strokeWidth={9}/>
            <circle cx={55} cy={55} r={r} fill="none" stroke={C.success} strokeWidth={9} strokeDasharray={`${dash.toFixed(1)} ${circ.toFixed(1)}`} strokeLinecap="round" transform="rotate(-90 55 55)"/>
            <text x={55} y={49} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.success} fontFamily="Georgia,serif">{total}</text>
            <text x={55} y={64} textAnchor="middle" fontSize={10} fill={C.muted} fontFamily="system-ui">/100</text>
            <text x={55} y={78} textAnchor="middle" fontSize={9} fill={C.light} fontFamily="system-ui">Intent Score</text>
          </svg>
          <div>
            <div style={{ fontSize:13,fontWeight:700,color:C.success,fontFamily:"'Georgia',serif",marginBottom:5 }}>High Intent Profile</div>
            <div style={{ fontSize:11,color:C.muted,fontFamily:"system-ui",lineHeight:1.55,marginBottom:7 }}>5 behavioral signals. Updated daily.</div>
            <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#FFF0F9",color:"#9C0062",border:"0.5px solid #F9A8D4",fontFamily:"system-ui",marginRight:4 }}>PAN ✓</span>
            <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#EEF2FF",color:"#3730A3",border:"0.5px solid #C7D2FE",fontFamily:"system-ui" }}>Aadhaar ✓</span>
          </div>
        </div>
        {sigs.map((s,i) => (
          <div key={i} style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:11,padding:"10px 12px",marginBottom:7 }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
              <div><span style={{ fontSize:11,fontWeight:700,color:C.text,fontFamily:"system-ui" }}>{s.l}</span><span style={{ fontSize:10,color:C.light,marginLeft:5,fontFamily:"system-ui" }}>({s.w})</span></div>
              <span style={{ fontSize:11,fontWeight:700,color:s.c,fontFamily:"system-ui" }}>{s.v}/{s.m}</span>
            </div>
            <div style={{ background:C.bg,borderRadius:4,height:5,marginBottom:5 }}><div style={{ height:5,borderRadius:4,background:s.c,width:`${Math.round(s.v/s.m*100)}%` }}/></div>
            <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui" }}>{s.n}</div>
          </div>
        ))}
        <div style={{ background:C.dangerBg,border:`1px solid #FECACA`,borderRadius:10,padding:"9px 12px",marginTop:4 }}>
          <div style={{ fontSize:11,fontWeight:700,color:C.danger,fontFamily:"system-ui" }}>Score below 40 = profile auto-paused</div>
          <div style={{ fontSize:10,color:C.danger,fontFamily:"system-ui",marginTop:2,lineHeight:1.5 }}>User sees: "Your profile is resting — log in to reactivate."</div>
        </div>
        <button onClick={onNext} style={{ width:"100%",padding:12,background:C.rose,color:"white",border:"none",borderRadius:11,fontSize:13,fontFamily:"'Georgia',serif",fontWeight:700,cursor:"pointer",marginTop:10 }}>See IVAM-filtered feed →</button>
      </div>
    </div>
  );
}

// ─── Screen 3: Filtered Feed ──────────────────────────────────────────────────
function FilteredFeedScreen({ onTap, onInterest, onBack, onNext }) {
  const [filter,setFilter] = useState(70);
  const active = PROFILES.filter(p=>p.score>=filter);
  const paused = PROFILES.filter(p=>p.score<filter);
  return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title="IVAM — Filtered Feed" sub={`${active.length} verified, active matches`} onBack={onBack}/>
      <div style={{ background:C.card,padding:"7px 12px",display:"flex",gap:6,borderBottom:`1px solid ${C.border}`,flexShrink:0 }}>
        {[[60,"Score 60+"],[70,"Score 70+"],[80,"Score 80+"]].map(([v,l])=>
          <button key={v} onClick={()=>setFilter(v)} style={{ padding:"4px 11px",borderRadius:20,border:`1px solid ${filter===v?C.success:C.border}`,background:filter===v?C.successBg:C.card,color:filter===v?C.success:C.muted,fontSize:11,fontWeight:filter===v?700:400,cursor:"pointer",fontFamily:"system-ui" }}>{l}</button>
        )}
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"11px 12px" }}>
        <div style={{ background:C.successBg,border:`1px solid ${C.successBorder}`,borderRadius:10,padding:"9px 12px",marginBottom:10 }}>
          <div style={{ fontSize:11,fontWeight:700,color:C.success,fontFamily:"system-ui" }}>✦ IVAM Active — Intent Verified Matching</div>
          <div style={{ fontSize:10,color:C.success,fontFamily:"system-ui",marginTop:2,lineHeight:1.5 }}>Only PAN/Aadhaar verified + Intent Score {filter}+. Ghost profiles removed. Est. response rate: <strong>25%+</strong></div>
        </div>
        <div style={{ fontSize:10,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:".06em",marginBottom:7,fontFamily:"system-ui" }}>{active.length} active verified profiles</div>
        {active.map(p=><MatchCard key={p.id} p={p} showIvam onTap={onTap} onInterest={onInterest}/>)}
        <div style={{ fontSize:10,fontWeight:700,color:C.danger,textTransform:"uppercase",letterSpacing:".06em",margin:"12px 0 7px",fontFamily:"system-ui" }}>Filtered out by IVAM ({paused.length} profiles)</div>
        {paused.map(p=><MatchCard key={p.id} p={p} showIvam dimmed onTap={onTap} onInterest={()=>{}}/>)}
        <button onClick={onNext} style={{ width:"100%",padding:12,background:C.rose,color:"white",border:"none",borderRadius:11,fontSize:13,fontFamily:"'Georgia',serif",fontWeight:700,cursor:"pointer",marginTop:8 }}>See Connected? feedback loop →</button>
      </div>
      <BottomNav active="m"/>
    </div>
  );
}

// ─── Screen 4: Profile Detail ─────────────────────────────────────────────────
function ProfileDetailScreen({ p, onBack, onInterest }) {
  if (!p) return null;
  return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title={p.name} sub={`${p.age} · ${p.city}`} onBack={onBack}/>
      <div style={{ flex:1,overflowY:"auto" }}>
        <div style={{ background:`linear-gradient(135deg,${p.bg},${p.bg}99)`,padding:"20px 14px 16px",display:"flex",flexDirection:"column",alignItems:"center",gap:10 }}>
          <PhotoBubble p={p} size={96}/>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:18,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>{p.name}, {p.age}</div>
            <div style={{ fontSize:11,color:C.sub,fontFamily:"system-ui",marginTop:2 }}>{p.job} · {p.city}</div>
            <div style={{ display:"flex",gap:5,justifyContent:"center",marginTop:7,flexWrap:"wrap" }}>
              <span style={{ background:C.roseLight,border:`1.5px solid ${C.rose}`,borderRadius:20,padding:"3px 11px",fontSize:10,fontWeight:700,color:C.rose,fontFamily:"system-ui" }}>{p.match}% Match</span>
              <span style={{ padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:scoreBg(p.score),color:scoreColor(p.score),border:`0.5px solid ${scoreColor(p.score)}33`,fontFamily:"system-ui" }}>IS {p.score}</span>
            </div>
          </div>
        </div>
        <div style={{ padding:"13px 14px" }}>

          {/* IDENTITY VERIFICATION — PAN + Aadhaar only */}
          <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:13,marginBottom:11 }}>
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10 }}>
              <div style={{ fontSize:10,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:".06em",fontFamily:"system-ui" }}>Identity Verification</div>
              <span style={{ fontSize:10,fontWeight:700,color:ringColor(p),fontFamily:"system-ui" }}>{verCount(p)}/2 verified</span>
            </div>
            {[
              { icon:"🪪", label:"PAN Card",     desc:"Govt ID · verified via HyperVerge OCR",        done:p.pan,  color:"#9C0062", bg:"#FFF0F9", border:"#F9A8D4", badge:"PAN ✓" },
              { icon:"🏛️", label:"Aadhaar eKYC", desc:"UIDAI OTP · tokenized hash · Phase 2",         done:p.aadh, color:"#3730A3", bg:"#EEF2FF", border:"#C7D2FE", badge:"Aadhaar ✓" },
            ].map((row,i) => (
              <div key={row.label} style={{ display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:i===0?`0.5px solid ${C.bg}`:"none" }}>
                <div style={{ width:32,height:32,borderRadius:8,background:row.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0 }}>{row.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"system-ui" }}>{row.label}</div>
                  <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui" }}>{row.desc}</div>
                </div>
                {row.done
                  ? <span style={{ padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:row.bg,color:row.color,border:`0.5px solid ${row.border}`,fontFamily:"system-ui",flexShrink:0 }}>{row.badge}</span>
                  : <div style={{ width:22,height:22,borderRadius:"50%",background:C.bg,border:`1.5px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}><span style={{ color:C.light,fontSize:11,fontWeight:800 }}>–</span></div>}
              </div>
            ))}
          </div>

          {/* LINKEDIN — optional, separate section, profile detail only */}
          {p.liUrl && (
            <div style={{ background:C.infoBg,border:`1px solid #BFD9FF`,borderRadius:11,padding:"11px 13px",marginBottom:11 }}>
              <div style={{ fontSize:10,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:".06em",fontFamily:"system-ui",marginBottom:7 }}>Optional — LinkedIn Profile</div>
              <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                <div style={{ width:32,height:32,borderRadius:8,background:"#EBF5FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0 }}>💼</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"system-ui" }}>LinkedIn Profile shared</div>
                  <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui",marginTop:1 }}>Verify their employer, role and education independently</div>
                  <div style={{ fontSize:10,color:C.info,fontFamily:"system-ui",marginTop:2,fontWeight:600 }}>{p.liUrl}</div>
                </div>
                <button onClick={()=>alert(`Opening ${p.liUrl}\n\nYou can verify their job title, company, and education directly on LinkedIn — independently of what Shaadi.com shows.`)} style={{ background:C.info,color:"white",border:"none",borderRadius:8,padding:"6px 11px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:"system-ui",whiteSpace:"nowrap",flexShrink:0 }}>View →</button>
              </div>
              <div style={{ fontSize:9,color:C.info,fontFamily:"system-ui",marginTop:8,lineHeight:1.5,paddingTop:8,borderTop:`0.5px solid #BFD9FF` }}>
                LinkedIn is an optional trust signal — not a core identity verification. Not all users have a LinkedIn profile and that is completely fine.
              </div>
            </div>
          )}

          <div style={{ fontSize:11,color:C.muted,lineHeight:1.6,fontStyle:"italic",fontFamily:"system-ui",marginBottom:12 }}>"{p.about}"</div>
          <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:11,padding:"11px 13px",marginBottom:10 }}>
            <div style={{ fontSize:10,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:".06em",marginBottom:8,fontFamily:"system-ui" }}>Profile details</div>
            {[["Height",p.ht],["Religion",p.rel],["Caste",p.caste],["Mother tongue",p.lang],["Education",p.edu],["Profession",p.job],["Company",p.co],["Income (est.)",p.inc],["Marital status","Never Married"]].map(([k,v])=>(
              <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`0.5px solid ${C.bg}`,fontSize:11,fontFamily:"system-ui" }}>
                <span style={{ color:C.muted }}>{k}</span><span style={{ color:C.text,fontWeight:500 }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ background:scoreBg(p.score),border:`1px solid ${scoreColor(p.score)}33`,borderRadius:11,padding:"11px 13px" }}>
            <div style={{ fontSize:11,fontWeight:700,color:scoreColor(p.score),fontFamily:"system-ui",marginBottom:8 }}>{p.score>=70?"✦ IVAM — High Intent":"⚠ IVAM — Low Intent"}</div>
            <div style={{ display:"flex",justifyContent:"space-around" }}>
              {[["Score",p.score],["Response",p.rr+"%"],["Last seen",p.days===0?"Today":p.days+"d"],["ID verified",verCount(p)+"/2"]].map(([l,v])=>(
                <div key={l} style={{ textAlign:"center" }}><div style={{ fontSize:17,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>{v}</div><div style={{ fontSize:9,color:C.light,fontFamily:"system-ui" }}>{l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ background:C.card,borderTop:`1px solid ${C.border}`,padding:"9px 12px 14px",display:"flex",gap:8,flexShrink:0 }}>
        <button style={{ width:42,height:42,borderRadius:11,background:C.bg,border:`1px solid ${C.border}`,cursor:"pointer",fontSize:17,display:"flex",alignItems:"center",justifyContent:"center" }}>🤍</button>
        <button onClick={()=>onInterest(p)} style={{ flex:1,padding:12,background:C.rose,color:"white",border:"none",borderRadius:11,fontSize:13,fontFamily:"'Georgia',serif",fontWeight:700,cursor:"pointer" }}>Send Interest →</button>
        <button style={{ width:42,height:42,borderRadius:11,background:C.bg,border:`1px solid ${C.border}`,cursor:"pointer",fontSize:17,display:"flex",alignItems:"center",justifyContent:"center" }}>💬</button>
      </div>
    </div>
  );
}

// ─── Screen 5: Connected? ─────────────────────────────────────────────────────
function ConnectedScreen({ p, onBack, onNext }) {
  const [state,setState] = useState("prompt");
  if (!p) return null;
  if (state==="prompt") return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title="Connected?" sub="72h after contact exchange" onBack={onBack}/>
      <div style={{ flex:1,overflowY:"auto",padding:"14px 12px" }}>
        <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:14,marginBottom:14,display:"flex",gap:10,alignItems:"center" }}>
          <PhotoBubble p={p} size={52}/>
          <div>
            <div style={{ fontSize:13,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>{p.name}, {p.age}</div>
            <div style={{ fontSize:11,color:C.muted,fontFamily:"system-ui" }}>{p.city} · IS {p.score}</div>
            <div style={{ marginTop:4 }}><CorVerBadges p={p} small/></div>
            <div style={{ fontSize:10,color:C.light,fontFamily:"system-ui",marginTop:2 }}>Exchanged contacts 72 hours ago</div>
          </div>
        </div>
        <div style={{ fontSize:13,fontWeight:600,color:C.text,textAlign:"center",marginBottom:14,fontFamily:"'Georgia',serif" }}>Did you connect with {p.name.split(" ")[0]}?</div>
        {[
          ["yes",   "✓  Yes, we connected!",         "#F0FFF4", C.success, "#BBF7D0"],
          ["ghost", "✗  No — didn't respond at all", "#FFF1F0", C.danger,  "#FECACA"],
          ["diff",  "⚠  Profile seemed different",   "#FFF8EE", C.amber,   "#FDE68A"],
        ].map(([k,l,bg,c,b])=>(
          <button key={k} onClick={()=>setState(k)} style={{ width:"100%",padding:"12px 14px",background:bg,border:`1.5px solid ${b}`,borderRadius:11,color:c,fontSize:13,fontFamily:"'Georgia',serif",fontWeight:600,cursor:"pointer",marginBottom:8,textAlign:"left" }}>{l}</button>
        ))}
        <button onClick={onNext} style={{ width:"100%",padding:12,background:C.info,color:"white",border:"none",borderRadius:11,fontSize:13,fontFamily:"'Georgia',serif",fontWeight:700,cursor:"pointer",marginTop:2 }}>See My Profile & Verification →</button>
      </div>
    </div>
  );
  const cfg = {
    yes:   { icon:"🎉", title:"Congratulations!", msg:`${p.name.split(" ")[0]}'s Intent Score +5 points. IVAM learns from real outcomes — like Hinge's "We Met" feature.`, bg:C.successBg, border:C.successBorder, color:C.success },
    ghost: { icon:"📉", title:"Ghosting penalty applied", msg:`${p.name.split(" ")[0]}'s Intent Score −5 points. Three ghostings → profile auto-paused from recommendations.`, bg:C.dangerBg, border:"#FECACA", color:C.danger },
    diff:  { icon:"🔍", title:"Aadhaar photo review triggered", msg:`${p.name.split(" ")[0]}'s liveness selfie vs Aadhaar photo flagged for manual review in 48h. Mismatch → account suspended.`, bg:C.amberBg, border:"#FDE68A", color:C.amber },
  }[state];
  return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title="Outcome recorded" onBack={()=>setState("prompt")}/>
      <div style={{ flex:1,overflowY:"auto",padding:"14px 12px" }}>
        <div style={{ background:cfg.bg,border:`1px solid ${cfg.border}`,borderRadius:13,padding:18,textAlign:"center" }}>
          <div style={{ fontSize:32,marginBottom:10 }}>{cfg.icon}</div>
          <div style={{ fontSize:15,fontWeight:700,color:cfg.color,fontFamily:"'Georgia',serif",marginBottom:8 }}>{cfg.title}</div>
          <div style={{ fontSize:12,color:cfg.color,fontFamily:"system-ui",lineHeight:1.65,marginBottom:14 }}>{cfg.msg}</div>
          <button onClick={()=>setState("prompt")} style={{ padding:"8px 18px",background:"transparent",border:`1.5px solid ${cfg.color}`,borderRadius:10,color:cfg.color,fontSize:11,cursor:"pointer",fontFamily:"system-ui" }}>← Reset demo</button>
        </div>
      </div>
    </div>
  );
}

// ─── Screen 6: My Profile ─────────────────────────────────────────────────────
function MyProfileScreen({ onBack, onKyc, myVerif, setMyVerif }) {
  const [liInput, setLiInput] = useState("");
  const n = [myVerif.pan, myVerif.aadh].filter(Boolean).length;
  return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title="My Profile" sub="Verify to get more responses" onBack={onBack}/>
      <div style={{ flex:1,overflowY:"auto",padding:"11px 12px" }}>
        {/* Header */}
        <div style={{ background:"linear-gradient(135deg,#FCE4EC,#FFF0F5)",padding:"16px 14px",display:"flex",alignItems:"center",gap:12,marginBottom:12,borderRadius:13 }}>
          <div style={{ position:"relative" }}>
            <Av init="RK" size={68} bg={C.roseLight} color={C.rose}/>
            <div style={{ position:"absolute",bottom:-2,right:-2,width:18,height:18,borderRadius:"50%",background:n===2?C.success:n===1?C.info:C.danger,border:"2.5px solid white",display:"flex",alignItems:"center",justifyContent:"center" }}>
              <span style={{ color:"white",fontSize:8,fontWeight:800 }}>{n===2?"✓":n||"!"}</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize:16,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>Rahul Kumar, 30</div>
            <div style={{ fontSize:11,color:C.sub,fontFamily:"system-ui" }}>SWE · Bengaluru · IIT Bombay</div>
            <div style={{ display:"flex",gap:4,marginTop:5,flexWrap:"wrap" }}>
              {myVerif.pan  && <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#FFF0F9",color:"#9C0062",border:"0.5px solid #F9A8D4",fontFamily:"system-ui" }}>PAN ✓</span>}
              {myVerif.aadh && <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#EEF2FF",color:"#3730A3",border:"0.5px solid #C7D2FE",fontFamily:"system-ui" }}>Aadhaar ✓</span>}
              {!myVerif.pan&&!myVerif.aadh && <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:C.dangerBg,color:C.danger,border:"0.5px solid #FECACA",fontFamily:"system-ui" }}>Not verified</span>}
            </div>
          </div>
        </div>

        {/* Core verification — PAN + Aadhaar */}
        <div style={{ fontSize:10,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:".06em",marginBottom:7,fontFamily:"system-ui" }}>Identity verification (required for IVAM)</div>
        <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:13,marginBottom:12 }}>
          {/* PAN */}
          <div style={{ display:"flex",alignItems:"flex-start",gap:10,paddingBottom:10,borderBottom:`0.5px solid ${C.bg}` }}>
            <div style={{ width:34,height:34,borderRadius:8,background:"#FFF0F9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0 }}>🪪</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"system-ui" }}>PAN Card</div>
              <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui",lineHeight:1.5 }}>Upload PAN → AI OCR via HyperVerge extracts name, DOB, PAN no. → matched against NSDL · Earns PAN ✓ badge</div>
            </div>
            {myVerif.pan
              ? <span style={{ padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#FFF0F9",color:"#9C0062",border:"0.5px solid #F9A8D4",fontFamily:"system-ui",flexShrink:0 }}>PAN ✓</span>
              : <button onClick={()=>setMyVerif(v=>({...v,pan:true}))} style={{ padding:"5px 10px",background:"#FFF0F9",border:"1px solid #F9A8D4",borderRadius:8,fontSize:10,fontWeight:700,color:"#9C0062",cursor:"pointer",fontFamily:"system-ui",whiteSpace:"nowrap",flexShrink:0 }}>Verify →</button>}
          </div>
          {/* Aadhaar */}
          <div style={{ display:"flex",alignItems:"flex-start",gap:10,paddingTop:10 }}>
            <div style={{ width:34,height:34,borderRadius:8,background:"#EEF2FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0 }}>🏛️</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"system-ui" }}>Aadhaar eKYC</div>
              <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui",lineHeight:1.5 }}>Enter 12-digit Aadhaar → UIDAI OTP → tokenized hash stored, number never saved · Earns Aadhaar ✓ badge</div>
              <div style={{ fontSize:9,color:C.amber,fontFamily:"system-ui",marginTop:2 }}>Phase 2 — Month 6 (requires UIDAI authorization)</div>
            </div>
            {myVerif.aadh
              ? <span style={{ padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#EEF2FF",color:"#3730A3",border:"0.5px solid #C7D2FE",fontFamily:"system-ui",flexShrink:0 }}>Aadhaar ✓</span>
              : <button onClick={()=>setMyVerif(v=>({...v,aadh:true}))} style={{ padding:"5px 10px",background:"#EEF2FF",border:"1px solid #C7D2FE",borderRadius:8,fontSize:10,fontWeight:700,color:"#3730A3",cursor:"pointer",fontFamily:"system-ui",whiteSpace:"nowrap",flexShrink:0 }}>Verify →</button>}
          </div>
        </div>

        {/* LinkedIn — clearly optional, separate section */}
        <div style={{ fontSize:10,fontWeight:700,color:C.muted,textTransform:"uppercase",letterSpacing:".06em",marginBottom:7,fontFamily:"system-ui" }}>Optional — add your LinkedIn</div>
        <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:13,marginBottom:12 }}>
          <div style={{ display:"flex",alignItems:"flex-start",gap:10 }}>
            <div style={{ width:34,height:34,borderRadius:8,background:C.infoBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,flexShrink:0 }}>💼</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"system-ui" }}>LinkedIn Profile</div>
              <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui",lineHeight:1.5,marginBottom:7 }}>Paste your LinkedIn URL so matches can independently verify your employer, education and role. Completely optional — not required for IVAM.</div>
              {!myVerif.liUrl
                ? <div style={{ display:"flex",gap:6 }}>
                    <input value={liInput} onChange={e=>setLiInput(e.target.value)} placeholder="linkedin.com/in/yourname" style={{ flex:1,padding:"7px 9px",border:`1px solid ${C.border}`,borderRadius:8,fontSize:11,fontFamily:"system-ui",outline:"none" }}/>
                    <button onClick={()=>{ if(liInput.includes("linkedin")){ setMyVerif(v=>({...v,liUrl:liInput})); }else{ alert("Please enter a valid LinkedIn URL"); }}} style={{ padding:"7px 10px",background:C.infoBg,border:"1px solid #93C5FD",borderRadius:8,fontSize:10,fontWeight:700,color:C.info,cursor:"pointer",fontFamily:"system-ui",whiteSpace:"nowrap" }}>Add →</button>
                  </div>
                : <div style={{ background:C.infoBg,borderRadius:8,padding:"7px 9px",fontSize:10,color:C.info,fontFamily:"system-ui" }}>{myVerif.liUrl} — visible on your profile detail page only</div>}
            </div>
          </div>
          <div style={{ fontSize:9,color:C.light,fontFamily:"system-ui",marginTop:10,paddingTop:8,borderTop:`0.5px solid ${C.bg}`,lineHeight:1.5 }}>
            LinkedIn is not a verification layer — it is an optional professional reference. It does not affect your Intent Score or IVAM ranking.
          </div>
        </div>

        <div style={{ background:C.successBg,border:`1px solid ${C.successBorder}`,borderRadius:10,padding:"9px 12px",marginBottom:10 }}>
          <div style={{ fontSize:11,color:C.success,fontFamily:"system-ui",lineHeight:1.6 }}>✦ PAN + Aadhaar verified profiles get <strong>40% more responses</strong> and appear first in IVAM-filtered feeds.</div>
        </div>
        <button onClick={onKyc} style={{ width:"100%",padding:12,background:C.info,color:"white",border:"none",borderRadius:11,fontSize:13,fontFamily:"'Georgia',serif",fontWeight:700,cursor:"pointer" }}>Complete full KYC verification →</button>
      </div>
      <BottomNav active="p"/>
    </div>
  );
}

// ─── Screen 7: KYC (4 steps — no LinkedIn) ───────────────────────────────────
function KYCScreen({ onBack }) {
  const [step,setStep] = useState(1);
  const [phone,setPhone] = useState("");
  const [otp,setOtp] = useState("");
  const [otpVisible,setOtpVisible] = useState(false);
  const [panUploaded,setPanUploaded] = useState(false);
  const [aadhaar,setAadhaar] = useState("");
  const [aadhOtp,setAadhOtp] = useState("");
  const [aadhOtpVisible,setAadhOtpVisible] = useState(false);

  const stepLabels = ["Phone OTP","PAN Card","Aadhaar eKYC","Liveness Selfie","Verified!"];
  return (
    <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <TopBar title="Verify Identity" sub="Phone · PAN · Aadhaar · Liveness" onBack={onBack}/>
      <div style={{ flex:1,overflowY:"auto",padding:"11px 12px" }}>
        {/* Progress */}
        <div style={{ display:"flex",alignItems:"center",marginBottom:5 }}>
          {[1,2,3,4,5].map((s,i)=>(
            <div key={s} style={{ display:"flex",alignItems:"center",flex:i<4?1:"auto" }}>
              <div style={{ width:22,height:22,borderRadius:"50%",background:s<=step?C.info:C.bg,border:`1.5px solid ${s<=step?C.info:C.border}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <span style={{ fontSize:9,fontWeight:700,color:s<=step?"white":C.light,fontFamily:"system-ui" }}>{s<step?"✓":s}</span>
              </div>
              {i<4 && <div style={{ flex:1,height:2,background:s<step?C.info:C.border,margin:"0 2px" }}/>}
            </div>
          ))}
        </div>
        <div style={{ fontSize:11,color:C.info,fontFamily:"system-ui",textAlign:"center",marginBottom:12,fontWeight:600 }}>Step {step}: {stepLabels[step-1]}</div>

        {step===1 && (
          <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:13 }}>
            <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:10 }}>
              <div style={{ width:30,height:30,borderRadius:8,background:C.infoBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>📱</div>
              <div><div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>Phone Number Verification</div>
              <div style={{ fontSize:10,color:C.muted,fontFamily:"system-ui" }}>Confirm you own this number</div></div>
            </div>
            <div style={{ display:"flex",gap:7,marginBottom:8 }}>
              <div style={{ padding:"9px 11px",border:`1px solid ${C.border}`,borderRadius:9,background:C.bg,fontSize:12,color:C.sub,fontFamily:"system-ui",whiteSpace:"nowrap" }}>🇮🇳 +91</div>
              <input value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/,"").slice(0,10))} placeholder="98765 43210" style={{ flex:1,padding:"9px 11px",border:`1px solid ${C.border}`,borderRadius:9,fontSize:13,fontFamily:"system-ui",outline:"none" }}/>
            </div>
            {otpVisible && <input value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/,"").slice(0,6))} placeholder="6-digit OTP" maxLength={6} style={{ width:"100%",padding:"10px",border:`1.5px solid ${C.info}`,borderRadius:9,fontSize:18,letterSpacing:".4em",textAlign:"center",fontFamily:"system-ui",outline:"none",marginBottom:8,boxSizing:"border-box" }}/>}
            {otpVisible && <div style={{ background:C.infoBg,borderRadius:8,padding:"7px 10px",marginBottom:8,fontSize:10,color:C.info,fontFamily:"system-ui" }}>OTP sent. Enter above to confirm ownership.</div>}
            <button onClick={()=>{ if(!otpVisible&&phone.length===10){setOtpVisible(true);}else if(otp.length===6){setStep(2);}}} style={{ width:"100%",padding:11,background:(phone.length===10||otp.length===6)?C.info:C.bg,color:(phone.length===10||otp.length===6)?"white":C.light,border:"none",borderRadius:10,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"system-ui" }}>
              {!otpVisible?"Send OTP →":"Confirm OTP →"}
            </button>
          </div>
        )}

        {step===2 && (
          <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:13 }}>
            <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:10 }}>
              <div style={{ width:30,height:30,borderRadius:8,background:"#FFF0F9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>🪪</div>
              <div><div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>PAN Card Verification</div>
              <div style={{ fontSize:10,color:"#9C0062",fontFamily:"system-ui" }}>Gets you PAN ✓ badge on your profile + match cards</div></div>
            </div>
            {!panUploaded
              ? <div onClick={()=>setPanUploaded(true)} style={{ border:"1.5px dashed #F9A8D4",borderRadius:10,padding:14,display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:"pointer",background:"#FFF9FC",marginBottom:9 }}>
                  <span style={{ fontSize:28 }}>🪪</span>
                  <div style={{ fontSize:11,fontWeight:600,color:"#9C0062",fontFamily:"system-ui" }}>Tap to upload PAN card</div>
                  <div style={{ fontSize:9,color:C.muted,fontFamily:"system-ui" }}>JPG / PNG / PDF · Max 2MB</div>
                </div>
              : <div style={{ background:C.successBg,border:`1px solid ${C.successBorder}`,borderRadius:9,padding:"9px 12px",display:"flex",alignItems:"center",gap:8,marginBottom:9 }}>
                  <span style={{ fontSize:16 }}>✅</span>
                  <div><div style={{ fontSize:11,fontWeight:700,color:C.success,fontFamily:"system-ui" }}>PAN card uploaded</div>
                  <div style={{ fontSize:10,color:C.success,fontFamily:"system-ui" }}>HyperVerge AI OCR extracting: name, DOB, PAN number...</div></div>
                </div>}
            <div style={{ background:C.infoBg,borderRadius:8,padding:"7px 10px",marginBottom:9,fontSize:10,color:C.info,fontFamily:"system-ui",lineHeight:1.5 }}>🔒 Verified via <strong>HyperVerge / IDfy API</strong>. PAN matched against NSDL database. Never stored in plain text. DPDP Act 2023 compliant.</div>
            <button onClick={()=>{if(panUploaded)setStep(3);}} style={{ width:"100%",padding:11,background:panUploaded?C.info:C.bg,color:panUploaded?"white":C.light,border:"none",borderRadius:10,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"system-ui" }}>Continue →</button>
          </div>
        )}

        {step===3 && (
          <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:13 }}>
            <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:8 }}>
              <div style={{ width:30,height:30,borderRadius:8,background:"#EEF2FF",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>🏛️</div>
              <div><div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>Aadhaar eKYC</div>
              <div style={{ fontSize:10,color:"#3730A3",fontFamily:"system-ui" }}>Gets you Aadhaar ✓ badge — strongest trust signal</div></div>
            </div>
            <div style={{ background:C.amberBg,border:"1px solid #FDE68A",borderRadius:8,padding:"7px 10px",marginBottom:10,fontSize:10,color:C.amber,fontFamily:"system-ui",lineHeight:1.5 }}>Phase 2 (Month 6) — requires UIDAI authorization. Adds second govt ID layer on top of PAN.</div>
            <input value={aadhaar} onChange={e=>setAadhaar(e.target.value.replace(/\D/,"").slice(0,12))} placeholder="Enter 12-digit Aadhaar number" style={{ width:"100%",padding:"9px 11px",border:`1px solid ${C.border}`,borderRadius:9,fontSize:13,fontFamily:"system-ui",outline:"none",marginBottom:8,boxSizing:"border-box" }}/>
            {aadhOtpVisible && <input value={aadhOtp} onChange={e=>setAadhOtp(e.target.value.replace(/\D/,"").slice(0,6))} placeholder="Aadhaar OTP (6 digits)" maxLength={6} style={{ width:"100%",padding:"10px",border:"1.5px solid #3730A3",borderRadius:9,fontSize:18,letterSpacing:".4em",textAlign:"center",fontFamily:"system-ui",outline:"none",marginBottom:8,boxSizing:"border-box" }}/>}
            <div style={{ background:"#EEF2FF",borderRadius:8,padding:"7px 10px",marginBottom:9,fontSize:10,color:"#3730A3",fontFamily:"system-ui",lineHeight:1.5 }}>🔒 OTP via <strong>UIDAI API</strong>. Aadhaar number is <strong>never stored</strong> — only a tokenized hash retained. Biometric data never accessed. DPDP Act 2023 compliant.</div>
            <button onClick={()=>{ if(!aadhOtpVisible&&aadhaar.length===12){setAadhOtpVisible(true);}else if(aadhOtp.length===6){setStep(4);}}} style={{ width:"100%",padding:11,background:(aadhaar.length===12||aadhOtp.length===6)?C.info:C.bg,color:(aadhaar.length===12||aadhOtp.length===6)?"white":C.light,border:"none",borderRadius:10,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"system-ui" }}>
              {!aadhOtpVisible?"Send Aadhaar OTP →":"Verify Aadhaar OTP →"}
            </button>
          </div>
        )}

        {step===4 && (
          <div style={{ background:C.card,border:`1px solid ${C.border}`,borderRadius:13,padding:13,textAlign:"center" }}>
            <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:10,textAlign:"left" }}>
              <div style={{ width:30,height:30,borderRadius:8,background:C.infoBg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15 }}>📷</div>
              <div><div style={{ fontSize:12,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>Liveness Selfie Check</div>
              <div style={{ fontSize:10,color:C.info,fontFamily:"system-ui" }}>AI matches face vs PAN + Aadhaar photo</div></div>
            </div>
            <div style={{ width:96,height:96,borderRadius:"50%",background:C.bg,border:`2px dashed ${C.info}`,margin:"0 auto 12px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,cursor:"pointer" }} onClick={()=>setStep(5)}>
              <span style={{ fontSize:28 }}>📷</span>
              <span style={{ fontSize:9,color:C.light,fontFamily:"system-ui" }}>Tap to open</span>
            </div>
            <div style={{ background:C.infoBg,borderRadius:8,padding:"8px 10px",marginBottom:11,fontSize:10,color:C.info,fontFamily:"system-ui",lineHeight:1.55,textAlign:"left" }}>🤖 <strong>HyperVerge AI</strong>: (1) Face matches PAN photo, (2) Face matches Aadhaar photo, (3) Live person confirmed. Under 30 seconds. Image deleted immediately.</div>
            <button onClick={()=>setStep(5)} style={{ width:"100%",padding:11,background:C.info,color:"white",border:"none",borderRadius:10,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"system-ui" }}>Take selfie & complete →</button>
          </div>
        )}

        {step===5 && (
          <div style={{ background:C.successBg,border:`1px solid ${C.successBorder}`,borderRadius:13,padding:18,textAlign:"center" }}>
            <div style={{ fontSize:36,marginBottom:10 }}>✅</div>
            <div style={{ fontSize:16,fontWeight:700,color:C.success,fontFamily:"'Georgia',serif",marginBottom:7 }}>Fully Verified!</div>
            <div style={{ background:C.card,borderRadius:9,padding:"9px 12px",marginBottom:12,border:`1px solid ${C.successBorder}` }}>
              {[["📱","Phone OTP confirmed"],["🪪","PAN card verified via HyperVerge OCR"],["🏛️","Aadhaar eKYC via UIDAI (tokenized hash only)"],["📷","Liveness selfie matched PAN + Aadhaar photo"]].map(([ic,t])=>(
                <div key={t} style={{ display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"0.5px solid #D1FAE5",fontSize:11,color:C.success,fontFamily:"system-ui" }}>
                  <span style={{ fontSize:14 }}>{ic}</span>{t}<span style={{ marginLeft:"auto",fontWeight:800 }}>✓</span>
                </div>
              ))}
            </div>
            <div style={{ background:C.card,borderRadius:11,padding:11,display:"flex",alignItems:"center",gap:9,marginBottom:12,border:`1px solid ${C.border}` }}>
              <Av init="RK" size={44} bg={C.roseLight} color={C.rose}/>
              <div>
                <div style={{ fontSize:13,fontWeight:700,color:C.text,fontFamily:"'Georgia',serif" }}>Rahul Kumar, 30</div>
                <div style={{ display:"flex",gap:4,marginTop:4,flexWrap:"wrap" }}>
                  <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#FFF0F9",color:"#9C0062",border:"0.5px solid #F9A8D4",fontFamily:"system-ui" }}>PAN ✓</span>
                  <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:"#EEF2FF",color:"#3730A3",border:"0.5px solid #C7D2FE",fontFamily:"system-ui" }}>Aadhaar ✓</span>
                  <span style={{ display:"inline-block",padding:"2px 7px",borderRadius:20,fontSize:10,fontWeight:600,background:C.successBg,color:C.success,border:`0.5px solid ${C.successBorder}`,fontFamily:"system-ui" }}>IS 82</span>
                </div>
              </div>
            </div>
            <button onClick={()=>{ setStep(1);setPhone("");setOtp("");setOtpVisible(false);setPanUploaded(false);setAadhaar("");setAadhOtp("");setAadhOtpVisible(false); }} style={{ padding:"8px 18px",background:"transparent",border:`1.5px solid ${C.success}`,borderRadius:10,color:C.success,fontSize:11,cursor:"pointer",fontFamily:"system-ui" }}>← Reset demo</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,   setScreen]   = useState("feed");
  const [selP,     setSelP]     = useState(null);
  const [intP,     setIntP]     = useState(null);
  const [myVerif,  setMyVerif]  = useState({ pan:false, aadh:false, liUrl:"" });

  const STEPS = [
    ["feed","1 Before IVAM"],["score","2 Intent Score"],["filtered","3 After IVAM"],
    ["connected","4 Connected?"],["myprofile","5 My Profile"],["kyc","6 KYC Flow"],
  ];

  return (
    <>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}`}</style>
      <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:12,padding:"20px 12px 24px",background:"#E2E8F0",minHeight:"100vh" }}>
        <div style={{ display:"flex",alignItems:"center",gap:7 }}>
          <div style={{ width:24,height:24,borderRadius:5,background:"#C2185B",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:12,fontFamily:"'Georgia',serif",fontWeight:700 }}>S</div>
          <div style={{ fontSize:11,color:"#64748B",fontFamily:"system-ui",fontWeight:500 }}>Shaadi.com — IVAM Prototype v5</div>
        </div>

        <div style={{ width:340,background:"#F2F2F7",borderRadius:40,overflow:"hidden",boxShadow:"0 32px 64px rgba(0,0,0,.2),0 0 0 1px rgba(0,0,0,.07)",display:"flex",flexDirection:"column",minHeight:680 }}>
          <div style={{ background:"#C2185B",display:"flex",justifyContent:"center",paddingTop:8,flexShrink:0 }}>
            <div style={{ width:100,height:26,borderRadius:"0 0 16px 16px",background:"#8D1343",display:"flex",alignItems:"center",justifyContent:"center",gap:8 }}>
              <div style={{ width:10,height:10,borderRadius:"50%",background:"#1C1C1E" }}/><div style={{ width:36,height:10,borderRadius:5,background:"#1C1C1E" }}/>
            </div>
          </div>
          <div style={{ background:"#C2185B",padding:"3px 16px 8px",display:"flex",justifyContent:"space-between",flexShrink:0 }}>
            <span style={{ fontSize:12,color:"white",fontWeight:600,fontFamily:"system-ui" }}>9:41</span>
            <span style={{ fontSize:10,color:"rgba(255,255,255,.8)",fontFamily:"system-ui" }}>... 100%</span>
          </div>
          <div style={{ flex:1,display:"flex",flexDirection:"column",overflow:"hidden" }}>
            {screen==="feed"      && <FeedScreen      onTap={p=>{setSelP(p);setScreen("detail");}} onInterest={p=>{setIntP(p);setScreen("connected");}} onNext={()=>setScreen("score")} onProfile={()=>setScreen("myprofile")}/>}
            {screen==="score"     && <ScoreScreen     onBack={()=>setScreen("feed")}      onNext={()=>setScreen("filtered")}/>}
            {screen==="filtered"  && <FilteredFeedScreen onTap={p=>{setSelP(p);setScreen("detail");}} onInterest={p=>{setIntP(p);setScreen("connected");}} onBack={()=>setScreen("score")} onNext={()=>setScreen("connected")}/>}
            {screen==="detail"    && <ProfileDetailScreen p={selP}  onBack={()=>setScreen("filtered")} onInterest={p=>{setIntP(p);setScreen("connected");}}/>}
            {screen==="connected" && <ConnectedScreen  p={intP||PROFILES[0]} onBack={()=>setScreen("filtered")} onNext={()=>setScreen("myprofile")}/>}
            {screen==="myprofile" && <MyProfileScreen  onBack={()=>setScreen("connected")} onKyc={()=>setScreen("kyc")} myVerif={myVerif} setMyVerif={setMyVerif}/>}
            {screen==="kyc"       && <KYCScreen        onBack={()=>setScreen("myprofile")}/>}
          </div>
        </div>

        <div style={{ display:"flex",flexWrap:"wrap",justifyContent:"center",gap:5,maxWidth:380 }}>
          {STEPS.map(([s,l])=>(
            <button key={s} onClick={()=>setScreen(s)} style={{ padding:"4px 9px",borderRadius:20,border:`1px solid ${screen===s?"#C2185B":"#CBD5E1"}`,background:screen===s?"#FCE4EC":"white",color:screen===s?"#C2185B":"#64748B",fontSize:10,fontWeight:screen===s?700:400,cursor:"pointer",fontFamily:"system-ui" }}>{l}</button>
          ))}
        </div>
      </div>
    </>
  );
}
