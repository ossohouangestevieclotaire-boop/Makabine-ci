import { useState, useCallback, useEffect, useRef } from "react";

// ── LOGOS SVG OFFICIELS ──────────────────────────────────────────
const LOGOS = {
  or: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#FF6B00"/><circle cx="50" cy="50" r="28" fill="white"/></svg>`,
  mt: `<svg viewBox="0 0 80 30"><rect width="80" height="30" rx="5" fill="#FFCC00"/><text x="40" y="21" text-anchor="middle" font-family="Arial Black" font-weight="900" font-size="14" fill="#111">MTN</text></svg>`,
  mv: `<svg viewBox="0 0 80 30"><rect width="80" height="30" rx="5" fill="#0057FF"/><text x="40" y="21" text-anchor="middle" font-family="Arial" font-weight="800" font-size="13" fill="white">moov</text></svg>`,
  wave: `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="8" fill="#1B9AF7"/>
    <!-- Corps du pingouin -->
    <ellipse cx="20" cy="23" rx="9" ry="11" fill="white"/>
    <ellipse cx="20" cy="23" rx="6" ry="8" fill="#1B9AF7"/>
    <!-- Ventre blanc -->
    <ellipse cx="20" cy="25" rx="4" ry="5.5" fill="white"/>
    <!-- Tête -->
    <ellipse cx="20" cy="12" rx="7" ry="6.5" fill="white"/>
    <!-- Bec orange -->
    <ellipse cx="20" cy="15.5" rx="2.5" ry="1.5" fill="#FF9800"/>
    <!-- Yeux -->
    <circle cx="17.5" cy="11" r="1.2" fill="#1B9AF7"/>
    <circle cx="22.5" cy="11" r="1.2" fill="#1B9AF7"/>
    <!-- Ailes -->
    <ellipse cx="10.5" cy="22" rx="3" ry="6" fill="white" transform="rotate(-15 10.5 22)"/>
    <ellipse cx="29.5" cy="22" rx="3" ry="6" fill="white" transform="rotate(15 29.5 22)"/>
    <!-- Pieds -->
    <ellipse cx="17" cy="33.5" rx="3" ry="1.5" fill="#FF9800"/>
    <ellipse cx="23" cy="33.5" rx="3" ry="1.5" fill="#FF9800"/>
  </svg>`,
  om: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#FF6B00"/><circle cx="20" cy="20" r="9" fill="white"/></svg>`,
  mtn: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#FFCC00"/><text x="20" y="26" text-anchor="middle" font-family="Arial Black" font-size="10" font-weight="900" fill="#111">MTN</text></svg>`,
  moov: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="8" fill="#0057FF"/><text x="20" y="25" text-anchor="middle" font-family="Arial" font-size="9" font-weight="800" fill="white">moov</text></svg>`,
};

const OPS = {
  or: { label:"Orange CI",   color:"#FF6B00", bg:"rgba(255,107,0,.14)", tx:"#FF8C35", id:3, logo:LOGOS.or, logoW:32, logoH:32, round:true },
  mt: { label:"MTN CI",      color:"#FFCC00", bg:"rgba(255,204,0,.13)", tx:"#B8940A", id:2, logo:LOGOS.mt, logoW:52, logoH:20, round:false },
  mv: { label:"Moov Africa", color:"#0057FF", bg:"rgba(0,87,255,.12)",  tx:"#4D8FFF", id:4, logo:LOGOS.mv, logoW:52, logoH:20, round:false },
};

const OpLogo = ({opKey, size=28}) => {
  const o = OPS[opKey]; if(!o) return null;
  return <div style={{width:o.logoW*(size/32), height:o.logoH*(size/32),
    borderRadius:o.round?"50%":"6px", overflow:"hidden", flexShrink:0}}
    dangerouslySetInnerHTML={{__html:o.logo}}/>;
};

const PayLogo = ({k, size=22}) => {
  const m = {wave:LOGOS.wave, orange_ci:LOGOS.om, mtn_ci:LOGOS.mtn, moov_ci:LOGOS.moov};
  return <div style={{width:size,height:size,borderRadius:5,overflow:"hidden",flexShrink:0}}
    dangerouslySetInnerHTML={{__html:m[k]||""}}/>;
};

// ── FORFAITS OFFICIELS CI ────────────────────────────────────────
const FORFAITS = {
  or:{
    jour:[
      {data:"220 Mo", dur:"24h",          price:200},
      {data:"350 Mo", dur:"24h",          price:300},
      {data:"750 Mo", dur:"24h",          price:500},
      {data:"1,5 Go", dur:"Nuit 00h–08h", price:500,  bonus:"Pass Nuit"},
    ],
    hebdo:[
      {data:"1,5 Go", dur:"7 jours", price:1000},
      {data:"3,5 Go", dur:"7 jours", price:2000},
      {data:"5 Go",   dur:"7 jours", price:2500},
    ],
    mens:[
      {data:"5 Go",  dur:"30 jours", price:3000},
      {data:"10 Go", dur:"30 jours", price:5000},
      {data:"18 Go", dur:"30 jours", price:7000},
      {data:"28 Go", dur:"30 jours", price:10000},
      {data:"42 Go", dur:"30 jours", price:15000},
      {data:"55 Go", dur:"30 jours", price:20000},
    ],
    appels:[
      {data:"Illimité Orange–Orange", dur:"Nuit 22h–06h", price:200},
      {data:"LOTOPASS MIX",           dur:"24h",          price:180},
      {data:"LOTOPASS MIX",           dur:"24h",          price:280},
      {data:"LOTOPASS MIX",           dur:"24h",          price:480},
      {data:"LOTOPASS MIX",           dur:"24h",          price:780},
      {data:"LOTOPASS MIX",           dur:"24h",          price:1080},
      {data:"LOTOPASS MIX",           dur:"24h",          price:1650},
      {data:"Pass Mix voix + data",   dur:"7 jours",      price:500},
      {data:"Pass Mix voix + data",   dur:"7 jours",      price:1000},
      {data:"Pass Mix voix + data",   dur:"7 jours",      price:2000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:3000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:5000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:8000},
      {data:"Pass Mix voix + data",   dur:"30 jours",     price:10000},
    ],
  },
  mt:{
    // Source mtn.ci — *105*2# — 2026
    jour:[
      {data:"150 Mo", dur:"1 jour",  price:150},
      {data:"220 Mo", dur:"2 jours", price:200, bonus:"FB & WhatsApp"},
      {data:"400 Mo", dur:"3 jours", price:300},
      {data:"450 Mo", dur:"3 jours", price:400},
      {data:"750 Mo", dur:"3 jours", price:500},
      {data:"1,5 Go", dur:"5 jours", price:1000},
    ],
    hebdo:[
      {data:"2,2 Go", dur:"10 jours", price:1500},
      {data:"4 Go",   dur:"14 jours", price:2000},
      {data:"5 Go",   dur:"30 jours", price:2500},
    ],
    mens:[
      {data:"7 Go",   dur:"30 jours", price:3000},
      {data:"9 Go",   dur:"30 jours", price:4000},
      {data:"12 Go",  dur:"30 jours", price:5000,  bonus:"MTN TV"},
      {data:"18 Go",  dur:"30 jours", price:7000,  bonus:"MTN TV"},
      {data:"25 Go",  dur:"30 jours", price:10000, bonus:"MTN TV"},
      {data:"40 Go",  dur:"30 jours", price:15000, bonus:"MTN TV"},
      {data:"60 Go",  dur:"30 jours", price:20000, bonus:"MTN TV"},
      {data:"100 Go", dur:"30 jours", price:30000, bonus:"MTN TV"},
    ],
    appels:[
      {data:"Pack 30 min + 50 Mo",       dur:"1 jour",   price:200},
      {data:"Pack 60 min + 100 Mo",      dur:"2 jours",  price:300},
      {data:"Pack 100 min + 250 Mo",     dur:"3 jours",  price:500},
      {data:"Pack 250 min + 500 Mo",     dur:"7 jours",  price:1000},
      {data:"Pack 500 min + 1 Go",       dur:"7 jours",  price:1500, bonus:"Pack Free Maxi"},
      {data:"Pack 1 000 min + 2 Go",     dur:"30 jours", price:2000},
      {data:"Pack 2 000 min + 4 Go",     dur:"30 jours", price:3000},
      {data:"Illimité MTN + 5 Go",       dur:"30 jours", price:5000},
      {data:"Illimité tous réseaux + 12 Go", dur:"30 jours", price:10000},
    ],
  },
  mv:{
    // Source moov-africa.ci — *303*3# / *303*2# Folie — 2026
    jour:[
      {data:"150 Mo", dur:"2 jours", price:150},
      {data:"400 Mo", dur:"1 jour",  price:200, bonus:"Moov Folie"},
      {data:"500 Mo", dur:"1 jour",  price:200},
      {data:"750 Mo", dur:"2 jours", price:300},
      {data:"1 Go",   dur:"2 jours", price:500},
      {data:"2 Go",   dur:"1 jour",  price:500, bonus:"Moov Folie"},
      {data:"1,5 Go", dur:"3 jours", price:700},
    ],
    hebdo:[
      {data:"2 Go",  dur:"7 jours", price:700,  bonus:"Moov Folie"},
      {data:"4 Go",  dur:"7 jours", price:1000, bonus:"Bonus Mar/Ven"},
      {data:"6 Go",  dur:"7 jours", price:1500},
    ],
    mens:[
      {data:"4 Go",   dur:"30 jours", price:1500},
      {data:"7 Go",   dur:"30 jours", price:2000,  bonus:"Izy Mix+"},
      {data:"10 Go",  dur:"30 jours", price:2500,  bonus:"Izy Mix+"},
      {data:"15 Go",  dur:"30 jours", price:3000,  bonus:"Izy Mix+"},
      {data:"20 Go",  dur:"30 jours", price:4000,  bonus:"Izy Mix+"},
      {data:"30 Go",  dur:"30 jours", price:5000,  bonus:"Izy Mix+"},
      {data:"50 Go",  dur:"30 jours", price:8000,  bonus:"Izy Mix+"},
      {data:"80 Go",  dur:"30 jours", price:12000, bonus:"Izy Mix+"},
      {data:"100 Go", dur:"30 jours", price:15000, bonus:"Izy Mix+"},
      {data:"200 Go", dur:"30 jours", price:25000, bonus:"Izy Mix+ Max"},
      {data:"400 Go", dur:"30 jours", price:39000, bonus:"Izy Mix+ Max"},
    ],
    appels:[
      {data:"Izy Mix+ 15 min + 30 Mo",          dur:"1 jour",   price:150},
      {data:"Folie 30 min tous réseaux",         dur:"1 jour",   price:200, bonus:"Moov Folie"},
      {data:"Izy Mix+ 40 min + 80 Mo",           dur:"2 jours",  price:300},
      {data:"Folie 100 min",                     dur:"2 jours",  price:500, bonus:"Moov Folie"},
      {data:"Izy Mix+ 80 min + 150 Mo",          dur:"3 jours",  price:500},
      {data:"Folie illimité Moov",               dur:"Hebdo",    price:700, bonus:"Moov Folie"},
      {data:"Izy Mix+ 200 min + 400 Mo",         dur:"7 jours",  price:1000},
      {data:"Illimité Moov + 1 Go",              dur:"30 jours", price:2000},
      {data:"Illimité tous réseaux + 2 Go",      dur:"30 jours", price:3000},
      {data:"Illimité + 5 Go + SMS illimité",    dur:"30 jours", price:5000},
    ],
  },
};

// ── UTILS ─────────────────────────────────────────────────────────
const fmt = n => Math.round(n).toLocaleString("fr-FR");
const fmtP = v => { let d=v.replace(/\D/g,""); if(d.length>2)d=d.slice(0,2)+" "+d.slice(2); if(d.length>5)d=d.slice(0,5)+" "+d.slice(5); if(d.length>8)d=d.slice(0,8)+" "+d.slice(8); return d; };
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const LS = { get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d;}catch{return d;}}, set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}} };

// Store global en mémoire — fonctionne même quand localStorage est bloqué
const STORE = {
  orders: [],
  listeners: [],
  add(order){ this.orders=[order,...this.orders.slice(0,199)]; this.notify(); },
  update(id,patch){ this.orders=this.orders.map(o=>o.id===id?{...o,...patch}:o); this.notify(); },
  clear(){ this.orders=[]; this.notify(); },
  subscribe(fn){ this.listeners.push(fn); return ()=>{ this.listeners=this.listeners.filter(l=>l!==fn); }; },
  notify(){ this.listeners.forEach(fn=>fn([...this.orders])); },
};

// ── DESIGN TOKENS ─────────────────────────────────────────────────
const C = {
  bg:"#030810", bg2:"#060F1C", card:"#0A1628", card2:"#0E1E35",
  bd:"rgba(255,255,255,0.06)", bd2:"rgba(255,255,255,0.11)",
  accent:"#2563EB", accent2:"#1D4ED8", accentL:"#60A5FA",
  gold:"#F59E0B", gr:"#10B981", re:"#EF4444", ye:"#FBBF24",
  tx:"#F0F6FF", mu:"#7B9EC8", mu2:"#3D5A80",
};

// ── BASE UI ───────────────────────────────────────────────────────
const Btn = ({children,color,style,...p}) => (
  <button style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,
    padding:"13px 26px",background:color||`linear-gradient(135deg,${C.accent},${C.accent2})`,
    border:"none",borderRadius:12,color:"#fff",fontWeight:700,fontSize:".9rem",
    cursor:"pointer",fontFamily:"inherit",boxShadow:`0 4px 20px ${C.accent}40`,
    transition:"all .2s",...style}}
    onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow=`0 8px 30px ${C.accent}60`;}}
    onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=`0 4px 20px ${C.accent}40`;}}
    {...p}>{children}</button>
);
const Ghost = ({children,style,...p}) => (
  <button style={{padding:"12px 22px",background:"transparent",border:`1.5px solid ${C.bd2}`,borderRadius:12,color:C.tx,fontWeight:600,fontSize:".87rem",cursor:"pointer",fontFamily:"inherit",transition:"all .2s",...style}} {...p}>{children}</button>
);
const INP = {width:"100%",background:C.card2,border:`1.5px solid ${C.bd}`,color:C.tx,padding:"11px 14px",borderRadius:10,fontFamily:"inherit",fontSize:".87rem",outline:"none",transition:"border-color .2s"};
const LBL = {fontSize:".6rem",fontWeight:700,color:C.mu2,marginBottom:7,display:"block",letterSpacing:"1px",textTransform:"uppercase"};

function Field({label,children}){return <div style={{marginBottom:14}}>{label&&<label style={LBL}>{label}</label>}{children}</div>;}
function Inp({label,...p}){return <Field label={label}><input style={INP} {...p} onFocus={e=>e.target.style.borderColor=C.accentL} onBlur={e=>e.target.style.borderColor=C.bd}/></Field>;}
function Sel({label,children,...p}){return <Field label={label}><select style={{...INP,WebkitAppearance:"none"}} {...p}>{children}</select></Field>;}

// ── TOAST ─────────────────────────────────────────────────────────
function useToast(){
  const [items,setItems]=useState([]);
  const add=useCallback((msg,type="info")=>{const id=Date.now()+Math.random();setItems(p=>[...p,{id,msg,type}]);setTimeout(()=>setItems(p=>p.filter(x=>x.id!==id)),4000);},[]);
  return {items,add};
}
function Toasts({items}){
  const c={ok:C.gr,err:C.re,warn:C.ye,info:C.accentL};
  return <div style={{position:"fixed",bottom:100,left:"50%",transform:"translateX(-50%)",zIndex:999,display:"flex",flexDirection:"column",gap:8,alignItems:"center",pointerEvents:"none"}}>
    {items.map(t=><div key={t.id} style={{background:C.card2,border:`1px solid ${c[t.type]}55`,color:c[t.type],padding:"11px 24px",borderRadius:100,fontWeight:700,fontSize:".78rem",boxShadow:"0 8px 32px rgba(0,0,0,.7)",animation:"slideUp .3s ease"}}>{t.msg}</div>)}
  </div>;
}

// ── MODAL ─────────────────────────────────────────────────────────
function Modal({open,title,onClose,noClose,children}){
  if(!open)return null;
  return <div onClick={e=>!noClose&&e.target===e.currentTarget&&onClose?.()} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(14px)",padding:16}}>
    <div style={{background:C.card,border:`1px solid ${C.bd2}`,borderRadius:22,maxWidth:440,width:"100%",overflow:"hidden",animation:"pop .3s ease",boxShadow:`0 30px 100px rgba(0,0,0,.9),0 0 0 1px ${C.accent}15`}}>
      <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.bd}`,display:"flex",alignItems:"center",justifyContent:"space-between",background:`linear-gradient(135deg,${C.accent}10,transparent)`}}>
        <span style={{fontWeight:800,fontSize:".97rem",color:C.tx}}>{title}</span>
        {!noClose&&<button onClick={onClose} style={{background:"rgba(255,255,255,.07)",border:"none",color:C.mu,width:28,height:28,borderRadius:"50%",cursor:"pointer",fontSize:".85rem",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>}
      </div>
      <div style={{padding:22}}>{children}</div>
    </div>
  </div>;
}

// ── COMPTEUR LIVE ─────────────────────────────────────────────────
function LiveCounter({orders}){
  const [count,setCount]=useState(1247);
  const [pulse,setPulse]=useState(false);
  useEffect(()=>{
    const base=1247+orders.length;
    setCount(base);
    const t=setInterval(()=>{
      const r=Math.random();
      if(r>.85){setCount(p=>p+1);setPulse(true);setTimeout(()=>setPulse(false),600);}
    },4000);
    return()=>clearInterval(t);
  },[orders.length]);
  return(
    <div style={{display:"flex",alignItems:"center",gap:10,background:`${C.gr}10`,border:`1px solid ${C.gr}25`,borderRadius:100,padding:"8px 16px"}}>
      <div style={{width:8,height:8,borderRadius:"50%",background:C.gr,boxShadow:`0 0 ${pulse?12:6}px ${C.gr}`,transition:"box-shadow .3s"}}/>
      <span style={{fontSize:".78rem",fontWeight:700,color:C.gr}}>{fmt(count)} recharges effectuées</span>
    </div>
  );
}

// ── WIDGET COMMANDE ───────────────────────────────────────────────
function Widget({onOrder,toast}){
  const [tab,setTab]=useState("recharge");
  const [opKey,setOpKey]=useState("");
  const [phone,setPhone]=useState("");
  const [amt,setAmt]=useState(0);
  const [custom,setCustom]=useState("");
  const [selF,setSelF]=useState(null);
  const [subTab,setSubTab]=useState("jour");
  const [benefPhone,setBenefPhone]=useState("");
  const [shake,setShake]=useState(false);
  const AMTS=[100,200,500,1000,2000,5000];

  const op=opKey?OPS[opKey]:null;
  const OP_PREF={"or":["07"],"mt":["05"],"mv":["01"]};
  const validateBenef=(ph,ok)=>{
    const d=ph.replace(/\s/g,"");
    if(d.length<8)return{ok:false,msg:"Numéro incomplet — 8 chiffres requis"};
    const allowed=OP_PREF[ok]||[];
    if(allowed.length&&!allowed.includes(d.slice(0,2))){
      return{ok:false,msg:`Numéro ${OPS[ok]?.label} doit commencer par ${allowed.map(p=>p+"x").join(" ou ")}`};
    }
    return{ok:true};
  };

  const trigShake=()=>{setShake(true);setTimeout(()=>setShake(false),500);};
  const changeTab=t=>{setTab(t);setOpKey("");setSelF(null);setPhone("");setSubTab("jour");setBenefPhone("");};
  const changeOp=k=>{setOpKey(k);setSelF(null);setBenefPhone("");};

  const go=()=>{
    if(!opKey){trigShake();toast("Choisissez un opérateur","err");return;}
    if(tab==="recharge"){
      const a=amt||parseInt(custom)||0;
      if(!phone||phone.replace(/\s/g,"").length<8){trigShake();toast("Entrez le numéro à recharger","err");return;}
      const v=validateBenef(phone,opKey);
      if(!v.ok){trigShake();toast(v.msg,"err");return;}
      if(!a){trigShake();toast("Choisissez un montant","err");return;}
      onOrder({op:op.label,opKey,type:"recharge",label:`Recharge ${fmt(a)} F`,price:a,phone});
    } else {
      if(!selF){trigShake();toast("Choisissez un forfait","err");return;}
      if(benefPhone){const vb=validateBenef(benefPhone,opKey);if(!vb.ok){trigShake();toast(vb.msg,"err");return;}}
      onOrder({op:op.label,opKey,type:tab,label:`${selF.data} / ${selF.dur}`,price:selF.price,phone:benefPhone||""});
    }
  };

  const internetF=opKey?(FORFAITS[opKey][subTab]||[]):[];
  const appelsF=opKey?(FORFAITS[opKey].appels||[]):[];

  const ForfaitBtn=({f,sel,onSel})=>{
    const [hov,setHov]=useState(false);
    return(
      <button onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
        onClick={onSel} style={{padding:"11px 12px",borderRadius:10,
          border:`2px solid ${sel?op.color:hov?op.color+"55":C.bd}`,
          background:sel?op.bg:hov?`${op.color}06`:C.card2,
          cursor:"pointer",textAlign:"left",fontFamily:"inherit",transition:"all .18s",position:"relative",width:"100%"}}>
        <div style={{fontWeight:700,color:sel?op.tx:C.tx,fontSize:".82rem",marginBottom:2}}>{f.data}</div>
        <div style={{fontSize:".67rem",color:C.mu,marginBottom:4}}>{f.dur}</div>
        <div style={{fontWeight:800,color:sel?op.tx:C.accentL,fontSize:".88rem"}}>{fmt(f.price)} F</div>
        {f.bonus&&<div style={{fontSize:".6rem",color:C.gr,marginTop:2,fontWeight:600}}>✓ {f.bonus}</div>}
        {sel&&<div style={{position:"absolute",top:6,right:8,width:16,height:16,borderRadius:"50%",background:op.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".55rem",color:"#fff",fontWeight:800}}>✓</div>}
      </button>
    );
  };

  const BenefField=()=>(
    <div style={{marginBottom:14}}>
      <label style={LBL}>
        Numéro bénéficiaire
        <span style={{color:C.mu2,fontWeight:400,textTransform:"none",letterSpacing:0,marginLeft:6,fontSize:".58rem"}}>
          — optionnel, laissez vide si c'est pour vous
        </span>
      </label>
      <input style={{...INP,borderColor:benefPhone&&op&&!validateBenef(benefPhone,opKey).ok?C.re:C.bd}}
        type="tel" placeholder={op?`Ex: ${(OP_PREF[opKey]||["07"])[0]} XX XX XX XX`:"07 XX XX XX XX"}
        maxLength={14} value={benefPhone} onChange={e=>setBenefPhone(fmtP(e.target.value))}
        onFocus={e=>e.target.style.borderColor=C.accentL}
        onBlur={e=>e.target.style.borderColor=benefPhone&&op&&!validateBenef(benefPhone,opKey).ok?C.re:C.bd}/>
      {benefPhone&&op&&!validateBenef(benefPhone,opKey).ok&&(
        <div style={{fontSize:".7rem",color:C.re,marginTop:5,display:"flex",gap:5,background:`${C.re}08`,padding:"6px 10px",borderRadius:8}}>
          <span>⚠</span><span>{validateBenef(benefPhone,opKey).msg}</span>
        </div>
      )}
      {benefPhone&&op&&validateBenef(benefPhone,opKey).ok&&benefPhone.replace(/\s/g,"").length>=8&&(
        <div style={{fontSize:".7rem",color:C.gr,marginTop:5,display:"flex",gap:5,alignItems:"center"}}>
          <span>✓</span><span>Forfait envoyé sur ce numéro {op.label}</span>
        </div>
      )}
    </div>
  );

  return(
    <div style={{background:C.card,border:`1px solid ${C.bd2}`,borderRadius:22,padding:22,
      position:"relative",overflow:"hidden",boxShadow:`0 24px 80px rgba(0,0,0,.6)`,
      animation:shake?"shk .4s":undefined}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${C.accent2},${C.accentL},${C.gold})`}}/>

      {/* Tabs service */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,background:C.bg2,borderRadius:12,padding:4,marginBottom:18}}>
        {[["recharge","📱","Recharge"],["internet","📶","Internet"],["appels","📞","Appels"]].map(([k,ic,l])=>(
          <button key={k} onClick={()=>changeTab(k)} style={{padding:"10px 4px",borderRadius:9,fontSize:".72rem",fontWeight:700,cursor:"pointer",border:"none",fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",gap:2,background:tab===k?C.accent:"transparent",color:tab===k?"#fff":C.mu,transition:"all .2s"}}>
            <span style={{fontSize:"1rem"}}>{ic}</span><span>{l}</span>
          </button>
        ))}
      </div>

      {/* Opérateur */}
      <Field label="Opérateur">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {Object.entries(OPS).map(([k,o])=>(
            <button key={k} onClick={()=>changeOp(k)} style={{padding:"14px 6px",borderRadius:12,border:`2px solid ${opKey===k?o.color:C.bd}`,background:opKey===k?o.bg:C.card2,cursor:"pointer",fontFamily:"inherit",display:"flex",flexDirection:"column",alignItems:"center",gap:6,transition:"all .2s",transform:opKey===k?"scale(1.04)":"scale(1)"}}>
              <OpLogo opKey={k} size={opKey===k?28:22}/>
              <span style={{color:opKey===k?o.color:C.mu,fontSize:".65rem",fontWeight:700}}>{o.label.replace(" CI","").replace(" Africa","")}</span>
            </button>
          ))}
        </div>
      </Field>

      {/* ── RECHARGE ── */}
      {tab==="recharge"&&<>
        <Field label={<span>Numéro à recharger {opKey&&<span style={{color:C.mu2,fontWeight:400,textTransform:"none",letterSpacing:0,marginLeft:6,fontSize:".58rem"}}>— commence par {(OP_PREF[opKey]||["07"]).map(p=>p+"x").join("|")}</span>}</span>}>
          <input style={{...INP,borderColor:phone&&opKey&&!validateBenef(phone,opKey).ok?C.re:C.bd}}
            type="tel" placeholder={opKey?`Ex: ${(OP_PREF[opKey]||["07"])[0]} XX XX XX XX`:"07 XX XX XX XX"}
            maxLength={14} value={phone} onChange={e=>setPhone(fmtP(e.target.value))}
            onFocus={e=>e.target.style.borderColor=C.accentL}
            onBlur={e=>e.target.style.borderColor=phone&&opKey&&!validateBenef(phone,opKey).ok?C.re:C.bd}/>
          {phone&&opKey&&!validateBenef(phone,opKey).ok&&(
            <div style={{fontSize:".7rem",color:C.re,marginTop:5,display:"flex",gap:5,background:`${C.re}08`,padding:"6px 10px",borderRadius:8}}>
              <span>⚠</span><span>{validateBenef(phone,opKey).msg}</span>
            </div>
          )}
          {phone&&opKey&&validateBenef(phone,opKey).ok&&phone.replace(/\s/g,"").length>=8&&(
            <div style={{fontSize:".7rem",color:C.gr,marginTop:5,display:"flex",gap:5}}>✓ Numéro {op?.label} valide</div>
          )}
        </Field>
        <Field label="Montant (FCFA) — Prix officiel opérateur">
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6,marginBottom:8}}>
            {AMTS.map(a=>(
              <button key={a} onClick={()=>{setAmt(a);setCustom("");}} style={{padding:"10px 4px",borderRadius:10,border:`2px solid ${amt===a?C.accentL:C.bd}`,background:amt===a?`${C.accent}15`:C.card2,color:amt===a?C.accentL:C.mu,cursor:"pointer",fontSize:".74rem",fontWeight:700,fontFamily:"inherit",transition:"all .15s"}}>{fmt(a)}</button>
            ))}
          </div>
          <input style={INP} type="number" placeholder="Autre montant…" value={custom} onChange={e=>{setCustom(e.target.value);setAmt(0);}} onFocus={e=>e.target.style.borderColor=C.accentL} onBlur={e=>e.target.style.borderColor=C.bd}/>
        </Field>
      </>}

      {/* ── INTERNET ── */}
      {tab==="internet"&&<>
        {!opKey&&<div style={{background:C.card2,borderRadius:10,padding:16,textAlign:"center",fontSize:".78rem",color:C.mu2,marginBottom:14}}>Sélectionnez d'abord un opérateur</div>}
        {opKey&&<>
          <div style={{display:"flex",gap:5,marginBottom:12}}>
            {[["jour","Journaliers"],["hebdo","Hebdo"],["mens","Mensuels"]].map(([k,l])=>(
              <button key={k} onClick={()=>{setSubTab(k);setSelF(null);}} style={{padding:"5px 13px",borderRadius:100,background:subTab===k?`${op.color}15`:C.card2,border:`1.5px solid ${subTab===k?op.color:C.bd}`,color:subTab===k?op.tx:C.mu,fontSize:".7rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all .15s"}}>{l}</button>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:14,maxHeight:220,overflowY:"auto",paddingRight:2}}>
            {internetF.map((f,i)=><ForfaitBtn key={i} f={f} sel={selF===f} onSel={()=>setSelF(f)}/>)}
          </div>
          <BenefField/>
        </>}
      </>}

      {/* ── APPELS ── */}
      {tab==="appels"&&<>
        {!opKey&&<div style={{background:C.card2,borderRadius:10,padding:16,textAlign:"center",fontSize:".78rem",color:C.mu2,marginBottom:14}}>Sélectionnez d'abord un opérateur</div>}
        {opKey&&<>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:14,maxHeight:220,overflowY:"auto",paddingRight:2}}>
            {appelsF.map((f,i)=><ForfaitBtn key={i} f={f} sel={selF===f} onSel={()=>setSelF(f)}/>)}
          </div>
          <BenefField/>
        </>}
      </>}

      {/* Récap avant paiement */}
      {((selF&&opKey)||(tab==="recharge"&&opKey&&(amt||custom)&&phone))&&(
        <div style={{background:`${C.accent}08`,border:`1px solid ${C.accent}20`,borderRadius:10,padding:"12px 14px",marginBottom:14,animation:"fadeUp .2s ease"}}>
          <div style={{fontSize:".6rem",fontWeight:700,color:C.mu2,letterSpacing:1,textTransform:"uppercase",marginBottom:8}}>Récapitulatif</div>
          {[
            ["Opérateur",op?.label],
            tab==="recharge"?["Montant",fmt(amt||parseInt(custom)||0)+" FCFA"]:["Forfait",(selF?.data||"")+" / "+(selF?.dur||"")],
            ["Prix",fmt(selF?.price||(amt||parseInt(custom)||0))+" FCFA"],
            ["Frais supplémentaires","0 FCFA ✓"],
          ].filter(([,v])=>v).map(([l,v],i,a)=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:i<a.length-1?`1px solid ${C.bd}`:"none",fontSize:".78rem"}}>
              <span style={{color:C.mu}}>{l}</span><strong style={{color:C.tx}}>{v}</strong>
            </div>
          ))}
        </div>
      )}

      <Btn onClick={go} style={{width:"100%",fontSize:".9rem",padding:"13px",borderRadius:12}}>
        Payer maintenant
      </Btn>
      {!opKey&&<p style={{textAlign:"center",fontSize:".7rem",color:C.mu2,marginTop:10}}>Sélectionnez un opérateur pour continuer</p>}
    </div>
  );
}

// ── MODAL PAIEMENT ────────────────────────────────────────────────
function PayModal({order,cfg,open,onClose,onSuccess,onAddOrder,toast}){
  const [step,setStep]=useState("form");
  const [payPhone,setPayPhone]=useState(()=>LS.get("mcb_phone",""));
  const [savePhone,setSavePhone]=useState(true);
  const [method,setMethod]=useState("wave_ci");
  const [busy,setBusy]=useState(false);
  const [msg,setMsg]=useState("");
  const [txId,setTxId]=useState("");

  const METHODS=[
    {k:"wave_ci",   l:"Wave CI",      lk:"wave"},
    {k:"orange_ci", l:"Orange Money", lk:"om"},
    {k:"mtn_ci",    l:"MTN MoMo",     lk:"mtn"},
    {k:"moov_ci",   l:"Moov Flooz",   lk:"moov"},
  ];
  const selM=METHODS.find(m=>m.k===method)||METHODS[0];

  const PREFIXES={wave_ci:["05","07","01","56","04","06"],orange_ci:["07"],mtn_ci:["05"],moov_ci:["01"]};
  const validatePay=ph=>{
    const d=ph.replace(/\s/g,"");
    if(d.length<8)return{ok:false,msg:"Numéro incomplet"};
    if(method==="wave_ci")return{ok:true};
    const allowed=PREFIXES[method]||[];
    if(!allowed.includes(d.slice(0,2)))return{ok:false,msg:`Numéro ${selM.l} doit commencer par ${allowed.map(p=>p+"x").join(" ou ")}`};
    return{ok:true};
  };

  useEffect(()=>{if(!open){setStep("form");setBusy(false);setMsg("");}}, [open]);
  const close=()=>{ if(step!=="waiting"&&step!=="sending") onClose(); };

  const makeOrder=(id,status)=>({
    id,
    op:order?.op||"",
    opKey:order?.opKey||"",
    label:order?.label||"",
    price:order?.price||0,
    phone:order?.phone||payPhone,
    type:order?.type||"recharge",
    method:selM.l,
    status,
    time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),
    date:new Date().toLocaleDateString("fr-FR"),
  });

  const demoFlow=async()=>{
    const v=validatePay(payPhone);
    if(!v.ok){toast(v.msg,"err");return;}
    setBusy(true);
    try{LS.set("mcb_phone",payPhone);}catch{}
    setStep("waiting");
    setMsg("Demande envoyée sur "+selM.l+"…");
    setBusy(false);
    await sleep(2500);
    setStep("sending");
    setMsg("Envoi de la recharge en cours…");
    await sleep(1800);
    const id="MCB-"+Math.random().toString(36).slice(2,7).toUpperCase();
    // Ajouter la commande ET marquer comme done en un seul appel
    onAddOrder(makeOrder(id,"done"));
    setTxId(id);
    setStep("done");
    try{
      if(cfg.waNum)window.open("https://wa.me/"+cfg.waNum.replace(/\s/g,"")+"?text="+encodeURIComponent("MaCabine\nPAYE: "+order?.label+"\n"+order?.op+"\n"+fmt(order?.price||0)+" FCFA\nRef: "+id));
    }catch{}
  };

  const pay=async()=>{
    const v=validatePay(payPhone);
    if(!v.ok){toast(v.msg,"err");return;}
    if(!cfg.pdMasterKey){await demoFlow();return;}
    setBusy(true);
    const base=cfg.pdEnv==="live"?"https://app.paydunya.com":"https://app.sandbox.paydunya.com";
    const hdrs={"Content-Type":"application/json","PAYDUNYA-MASTER-KEY":cfg.pdMasterKey,"PAYDUNYA-PRIVATE-KEY":cfg.pdPrivateKey||"","PAYDUNYA-TOKEN":cfg.pdToken||"","PAYDUNYA-PUBLIC-KEY":cfg.pdPublicKey||""};
    try{
      const ir=await fetch(base+"/api/v1/checkout-invoice/create",{method:"POST",headers:hdrs,body:JSON.stringify({invoice:{total_amount:order.price,description:"MaCabine - "+order.label},store:{name:"MaCabine"},actions:{cancel_url:"https://macabine.ci",return_url:"https://macabine.ci",callback_url:"https://macabine.ci"}})});
      const id_data=await ir.json();
      if(id_data.response_code!=="00")throw new Error(id_data.response_text||"Erreur PayDunya");
      const token=id_data.token;
      const pr=await fetch(base+"/api/v1/softpay/"+method,{method:"POST",headers:hdrs,body:JSON.stringify({customer:{phone_number:payPhone.replace(/\s/g,""),name:"Client MaCabine"},account_alias:payPhone.replace(/\s/g,""),payment_token:token})});
      const pd=await pr.json();
      if(!pd.success)throw new Error(pd.message||"Echec push");
      const ordId="MCB-"+Math.random().toString(36).slice(2,7).toUpperCase();
      if(savePhone)LS.set("mcb_phone",payPhone);
      onAddOrder({
        id:ordId, op:order.op, opKey:order.opKey,
        label:order.label, price:order.price,
        phone:order.phone||payPhone,
        type:order.type||"recharge",
        method:selM.l, status:"pend",
        time:new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),
        date:new Date().toLocaleDateString("fr-FR"),
      });
      setStep("waiting");setMsg("Confirmez sur votre "+selM.l);setBusy(false);
      for(let i=0;i<15;i++){
        await sleep(5000);
        const ck=await fetch(base+"/api/v1/checkout-invoice/confirm/"+token,{headers:hdrs});
        const cd=await ck.json();
        if(cd.status==="completed"){await sendR(token,ordId);return;}
        if(cd.status==="cancelled"||cd.status==="failed")throw new Error("Paiement annulé");
      }
      throw new Error("Délai expiré");
    }catch(e){
      if(e.message.includes("fetch"))await demoFlow();
      else{toast("Erreur : "+e.message,"err");setStep("err");setMsg(e.message);setBusy(false);}
    }
  };

  const sendR=async(pdToken,ordId)=>{
    setStep("sending");setMsg("Paiement reçu — Envoi en cours…");
    if(!cfg.rlClientId||!cfg.rlClientSecret){finalize(ordId,"pend");return;}
    try{
      const tk=await fetch("https://auth.reloadly.com/oauth/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({client_id:cfg.rlClientId,client_secret:cfg.rlClientSecret,grant_type:"client_credentials",audience:cfg.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com"})});
      const tkd=await tk.json();
      if(!tkd.access_token)throw new Error("Token invalide");
      const rl=cfg.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com";
      const tr=await fetch(rl+"/topups",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+tkd.access_token},body:JSON.stringify({recipientPhone:{countryCode:"CI",number:(order.phone||payPhone).replace(/\s/g,"")},operatorId:OPS[order.opKey]?.id||3,amount:(order.price/655).toFixed(2),useLocalAmount:false,customIdentifier:"MCB-"+Date.now()})});
      const trd=await tr.json();
      if(trd.status==="SUCCESSFUL"||trd.transactionId)finalize("MCB-"+String(trd.transactionId||Date.now()).toUpperCase(),"done");
      else throw new Error(trd.message||"Echec");
    }catch{finalize(ordId,"pend");toast("Recharge en attente de traitement","warn");}
  };

  const finalize=(id,status)=>{
    onSuccess(id,status);setTxId(id);setStep("done");
    if(cfg.waNum)window.open("https://wa.me/"+cfg.waNum.replace(/\s/g,"")+"?text="+encodeURIComponent("MaCabine - PAYE\n"+order?.label+"\n"+order?.op+"\n"+fmt(order?.price||0)+" FCFA\nRef: "+id));
  };

  return(
    <Modal open={open} title={step==="done"?"Paiement confirmé !":"Procéder au paiement"} onClose={close} noClose={step==="waiting"||step==="sending"}>

      {step==="form"&&<div>
        {/* Récap */}
        <div style={{background:C.bg2,border:`1px solid ${C.bd}`,borderRadius:12,padding:"14px 16px",marginBottom:16}}>
          <div style={{fontSize:".6rem",fontWeight:700,color:C.mu2,letterSpacing:1,textTransform:"uppercase",marginBottom:8}}>Votre commande</div>
          {[["Opérateur",order?.op],["Forfait",order?.label],["Montant",fmt(order?.price||0)+" FCFA"],["Frais","0 FCFA — Prix officiel"]].map(([l,v],i,a)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:i<a.length-1?`1px solid ${C.bd}`:"none",fontSize:".82rem"}}>
              <span style={{color:C.mu}}>{l}</span><strong style={{color:C.tx}}>{v}</strong>
            </div>
          ))}
        </div>

        {/* Moyen paiement */}
        <Field label="Payer avec">
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {METHODS.map(m=>(
              <button key={m.k} onClick={()=>setMethod(m.k)} style={{padding:"11px 10px",borderRadius:10,border:`2px solid ${method===m.k?C.accentL:C.bd}`,background:method===m.k?`${C.accent}12`:C.card2,color:method===m.k?C.accentL:C.mu,cursor:"pointer",fontFamily:"inherit",fontSize:".76rem",fontWeight:700,display:"flex",alignItems:"center",gap:8,transition:"all .15s"}}>
                <PayLogo k={m.k} size={20}/>{m.l}
              </button>
            ))}
          </div>
        </Field>

        {/* Numéro paiement */}
        <div style={{marginBottom:14}}>
          <label style={LBL}>
            Votre numéro {selM.l}
            {method!=="wave_ci"&&<span style={{color:C.mu2,fontWeight:400,textTransform:"none",letterSpacing:0,marginLeft:6,fontSize:".58rem"}}>— commence par {(PREFIXES[method]||[]).map(p=>p+"x").join("|")}</span>}
          </label>
          <input style={{...INP,borderColor:payPhone&&!validatePay(payPhone).ok?C.re:C.bd}}
            type="tel" placeholder="07 XX XX XX XX" maxLength={14}
            value={payPhone} onChange={e=>setPayPhone(fmtP(e.target.value))}
            onFocus={e=>e.target.style.borderColor=C.accentL}
            onBlur={e=>e.target.style.borderColor=payPhone&&!validatePay(payPhone).ok?C.re:C.bd}/>
          {payPhone&&!validatePay(payPhone).ok&&<div style={{fontSize:".7rem",color:C.re,marginTop:5,display:"flex",gap:5,background:`${C.re}08`,padding:"6px 10px",borderRadius:8}}><span>⚠</span><span>{validatePay(payPhone).msg}</span></div>}
          {payPhone&&validatePay(payPhone).ok&&payPhone.replace(/\s/g,"").length>=8&&<div style={{fontSize:".7rem",color:C.gr,marginTop:5,display:"flex",gap:5}}>✓ Numéro valide</div>}
          {/* Retenir */}
          <div style={{display:"flex",alignItems:"center",gap:8,marginTop:9,cursor:"pointer"}} onClick={()=>setSavePhone(!savePhone)}>
            <div style={{width:17,height:17,borderRadius:4,border:`2px solid ${savePhone?C.accentL:C.bd}`,background:savePhone?C.accent:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .15s",flexShrink:0}}>
              {savePhone&&<span style={{color:"#fff",fontSize:".6rem",fontWeight:800}}>✓</span>}
            </div>
            <span style={{fontSize:".73rem",color:C.mu}}>Retenir ce numéro pour mes prochains achats</span>
          </div>
          {LS.get("mcb_phone","")&&payPhone!==LS.get("mcb_phone","")&&(
            <button onClick={()=>setPayPhone(LS.get("mcb_phone",""))} style={{marginTop:8,padding:"5px 12px",background:`${C.accent}10`,border:`1px solid ${C.accent}20`,borderRadius:100,fontSize:".71rem",color:C.accentL,cursor:"pointer",fontFamily:"inherit",fontWeight:600}}>
              ↩ Utiliser : {LS.get("mcb_phone","")}
            </button>
          )}
        </div>

        <div style={{background:`${C.accent}08`,border:`1px solid ${C.accent}18`,borderRadius:10,padding:"11px 14px",fontSize:".74rem",color:C.mu,lineHeight:1.75,marginBottom:16}}>
          Une demande de paiement sera envoyée sur votre {selM.l}. Confirmez avec votre code PIN.
        </div>
        <Btn style={{width:"100%",opacity:busy?.6:1}} onClick={busy?undefined:pay}>{busy?"Initialisation…":`Payer ${fmt(order?.price||0)} FCFA`}</Btn>
        <button onClick={close} style={{width:"100%",marginTop:9,padding:11,background:"transparent",border:`1px solid ${C.bd}`,borderRadius:10,color:C.mu,cursor:"pointer",fontFamily:"inherit",fontWeight:600,fontSize:".83rem"}}>Annuler</button>
      </div>}

      {step==="waiting"&&<div style={{textAlign:"center",padding:"8px 0"}}>
        <div style={{fontSize:"2.8rem",marginBottom:14}}>📱</div>
        <div style={{fontWeight:800,fontSize:"1rem",marginBottom:10,color:C.tx}}>Demande envoyée !</div>
        <div style={{fontSize:".83rem",color:C.mu,lineHeight:1.75,marginBottom:20}}>{msg}</div>
        <div style={{background:C.card2,border:`1px solid ${C.bd}`,borderRadius:12,padding:16,textAlign:"left",marginBottom:14}}>
          {["Ouvrez votre application "+selM.l,"Appuyez sur la notification de paiement","Vérifiez le montant : "+fmt(order?.price||0)+" FCFA","Entrez votre code PIN pour confirmer"].map((t,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{width:22,height:22,borderRadius:"50%",background:`${C.accent}20`,color:C.accentL,fontSize:".62rem",fontWeight:800,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{i+1}</div>
              <span style={{fontSize:".77rem",color:C.mu}}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{width:38,height:38,border:`3px solid ${C.accent}20`,borderTopColor:C.accentL,borderRadius:"50%",animation:"sp .9s linear infinite",margin:"0 auto 10px"}}/>
        <div style={{fontSize:".72rem",color:C.mu2}}>En attente — max 75 secondes</div>
      </div>}

      {step==="sending"&&<div style={{textAlign:"center",padding:"8px 0"}}>
        <div style={{fontSize:"2.8rem",marginBottom:14}}>⚡</div>
        <div style={{fontWeight:800,fontSize:"1rem",color:C.gr,marginBottom:10}}>Paiement reçu !</div>
        <div style={{fontSize:".83rem",color:C.mu,marginBottom:20}}>{msg}</div>
        <div style={{width:38,height:38,border:`3px solid ${C.gr}20`,borderTopColor:C.gr,borderRadius:"50%",animation:"sp .9s linear infinite",margin:"0 auto"}}/>
      </div>}

      {step==="done"&&<div style={{textAlign:"center"}}>
        <div style={{fontSize:"3.2rem",marginBottom:12,animation:"pop .4s ease"}}>✅</div>
        <div style={{fontWeight:800,color:C.gr,fontSize:"1.05rem",marginBottom:12}}>Transaction réussie !</div>
        <div style={{background:C.bg2,border:`1px solid ${C.bd}`,borderRadius:12,padding:"14px 16px",marginBottom:14,textAlign:"left"}}>
          {[["Opérateur",order?.op],["Forfait",order?.label],["Montant",fmt(order?.price||0)+" FCFA"],["Moyen de paiement",selM.l],["Référence",txId]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:`1px solid ${C.bd}`,fontSize:".8rem"}}>
              <span style={{color:C.mu}}>{l}</span><strong style={{color:C.tx,fontFamily:l==="Référence"?"monospace":"inherit",fontSize:l==="Référence"?".72rem":"inherit"}}>{v}</strong>
            </div>
          ))}
        </div>
        <div style={{fontSize:".76rem",color:C.mu,marginBottom:16,lineHeight:1.7}}>Confirmation SMS dans moins de 30 secondes.</div>
        <Btn style={{width:"100%"}} onClick={close}>Fermer</Btn>
      </div>}

      {step==="err"&&<div style={{textAlign:"center"}}>
        <div style={{fontSize:"2.5rem",marginBottom:12}}>❌</div>
        <div style={{fontWeight:800,color:C.re,marginBottom:8}}>Paiement échoué</div>
        <div style={{fontSize:".8rem",color:C.mu,marginBottom:16}}>{msg}</div>
        <Btn style={{width:"100%"}} onClick={()=>setStep("form")}>Réessayer</Btn>
      </div>}
    </Modal>
  );
}

// ── HISTORIQUE CLIENT ─────────────────────────────────────────────
function Historique({orders}){
  if(!orders.length)return(
    <div style={{textAlign:"center",padding:"60px 20px"}}>
      <div style={{fontSize:"3rem",marginBottom:14}}>🛍️</div>
      <div style={{fontWeight:700,marginBottom:8,color:C.mu,fontSize:"1rem"}}>Aucun achat pour le moment</div>
      <div style={{fontSize:".82rem",color:C.mu2,lineHeight:1.7}}>
        Vos recharges et forfaits achetés<br/>apparaîtront ici automatiquement.
      </div>
    </div>
  );

  // Grouper par date
  const grouped=orders.reduce((acc,o)=>{
    const d=o.date||"Aujourd'hui";
    if(!acc[d])acc[d]=[];
    acc[d].push(o);
    return acc;
  },{});

  return(
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {Object.entries(grouped).map(([date,txs])=>(
        <div key={date}>
          <div style={{fontSize:".65rem",fontWeight:700,color:C.mu2,letterSpacing:2,textTransform:"uppercase",marginBottom:10,paddingLeft:4}}>
            {date}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {txs.map(o=>(
              <div key={o.id} style={{background:C.card,border:`1px solid ${o.status==="done"?C.bd:`${C.ye}22`}`,borderRadius:14,padding:"14px 16px",animation:"fadeUp .3s ease",position:"relative",overflow:"hidden"}}>
                {/* Barre latérale colorée */}
                <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,background:o.status==="done"?C.gr:C.ye,borderRadius:"14px 0 0 14px"}}/>
                <div style={{paddingLeft:10}}>
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:8}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      {o.opKey&&<OpLogo opKey={o.opKey} size={24}/>}
                      <div>
                        <div style={{fontWeight:700,color:C.tx,marginBottom:2,fontSize:".88rem"}}>{o.label}</div>
                        <div style={{fontSize:".73rem",color:C.mu}}>
                          {o.op}
                          {o.phone&&<span style={{color:C.mu2}}> · {o.phone}</span>}
                        </div>
                      </div>
                    </div>
                    <div style={{textAlign:"right",flexShrink:0,marginLeft:12}}>
                      <div style={{fontWeight:800,color:C.accentL,fontSize:"1rem"}}>{fmt(o.price)} F</div>
                      <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 9px",borderRadius:100,fontSize:".63rem",fontWeight:700,marginTop:4,
                        background:o.status==="done"?`${C.gr}15`:`${C.ye}15`,
                        color:o.status==="done"?C.gr:C.ye}}>
                        <span style={{width:4,height:4,borderRadius:"50%",background:"currentColor"}}/>
                        {o.status==="done"?"✓ Effectué":"En cours"}
                      </span>
                    </div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:".7rem",color:C.mu2,paddingTop:8,borderTop:`1px solid ${C.bd}`}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <span style={{fontFamily:"monospace",background:C.card2,padding:"2px 7px",borderRadius:5}}>{o.id}</span>
                      {o.method&&<span>via {o.method}</span>}
                    </div>
                    <span>{o.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── ADMIN ─────────────────────────────────────────────────────────
function Admin({orders,cfg,onSave,toast,onMarkDone}){
  const [tab,setTab]=useState("orders");
  const [filter,setFilter]=useState("all");
  const [form,setForm]=useState({...cfg});
  const [pdSt,setPdSt]=useState(null);
  const [rlSt,setRlSt]=useState(null);
  const [busy,setBusy]=useState(false);
  useEffect(()=>{setForm({...cfg});},[cfg]);
  const done=orders.filter(o=>o.status==="done");
  const pend=orders.filter(o=>o.status==="pend");
  const rev=done.reduce((s,o)=>s+(o.price||0),0);
  const net=Math.max(0,rev*((parseFloat(form.remise)||5)/100)-rev*0.03);
  const filtered=filter==="all"?orders:orders.filter(o=>o.status===filter);
  const up=k=>e=>setForm(p=>({...p,[k]:e.target.value}));
  const save=()=>onSave({...cfg,...form});
  const testPD=async()=>{if(!form.pdMasterKey){toast("Entrez votre Master Key","err");return;}setBusy(true);setPdSt("test");try{const b=form.pdEnv==="live"?"https://app.paydunya.com":"https://app.sandbox.paydunya.com";const r=await fetch(b+"/api/v1/checkout-invoice/create",{method:"POST",headers:{"Content-Type":"application/json","PAYDUNYA-MASTER-KEY":form.pdMasterKey,"PAYDUNYA-PRIVATE-KEY":form.pdPrivateKey||"","PAYDUNYA-TOKEN":form.pdToken||"","PAYDUNYA-PUBLIC-KEY":form.pdPublicKey||""},body:JSON.stringify({invoice:{total_amount:100,description:"Test"},store:{name:"MaCabine"},actions:{cancel_url:"https://macabine.ci",return_url:"https://macabine.ci",callback_url:"https://macabine.ci"}})});const d=await r.json();if(d.response_code==="00"){setPdSt("ok");toast("Paiement en ligne opérationnel ✓","ok");}else throw new Error(d.response_text);}catch(e){setPdSt("err");toast("Connexion impossible : "+e.message,"err");}setBusy(false);};
  const testRL=async()=>{if(!form.rlClientId||!form.rlClientSecret){toast("Entrez vos identifiants Reloadly","err");return;}setBusy(true);setRlSt("test");try{const r=await fetch("https://auth.reloadly.com/oauth/token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({client_id:form.rlClientId,client_secret:form.rlClientSecret,grant_type:"client_credentials",audience:form.rlSandbox?"https://topups-sandbox.reloadly.com":"https://topups.reloadly.com"})});const d=await r.json();if(d.access_token){setRlSt("ok");toast("Envoi automatique opérationnel ✓","ok");}else throw new Error(d.error_description||"Erreur");}catch(e){setRlSt("err");toast("Connexion impossible : "+e.message,"err");}setBusy(false);};
  const Dot=({st})=><span style={{width:8,height:8,borderRadius:"50%",display:"inline-block",flexShrink:0,background:st==="ok"?C.gr:st==="err"?C.re:st==="test"?C.ye:C.mu2}}/>;
  const Card=({children,style})=><div style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:16,padding:24,...style}}>{children}</div>;
  const TABS=[["orders","📋 Commandes"],["paiement","💳 Paiement"],["recharge","⚡ Envoi auto"],["notif","🔔 Notifications"],["stock","💰 Stock"]];
  return(
    <div style={{maxWidth:1100,margin:"0 auto",padding:"88px 5vw 60px"}}>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:24,flexWrap:"wrap",gap:12}}>
        <div><div style={{fontSize:".6rem",fontWeight:700,letterSpacing:2,textTransform:"uppercase",color:C.accentL,marginBottom:5}}>Tableau de bord</div><div style={{fontSize:"1.65rem",fontWeight:800,color:C.tx}}>MaCabine Admin</div></div>
        <div style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:10,padding:"10px 16px",fontSize:".75rem",lineHeight:1.9,color:C.tx}}>Paiement : <strong style={{color:cfg.pdMasterKey?C.gr:C.mu2}}>{cfg.pdMasterKey?"Configuré":"Non configuré"}</strong>{"  "}Envoi auto : <strong style={{color:cfg.rlClientId?C.gr:C.mu2}}>{cfg.rlClientId?"Configuré":"Non configuré"}</strong></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:10,marginBottom:22}}>
        {[["Transactions",done.length,C.accentL],["Revenus",fmt(rev)+" F",C.gr],["Bénéfice estimé",fmt(net)+" F",C.gold],["En attente",pend.length,C.re]].map(([l,v,c])=>(
          <div key={l} style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:13,padding:18}}><div style={{fontSize:".6rem",fontWeight:700,letterSpacing:"1.5px",textTransform:"uppercase",color:C.mu2,marginBottom:7}}>{l}</div><div style={{fontSize:"1.6rem",fontWeight:800,color:c}}>{v}</div></div>
        ))}
      </div>
      <div style={{display:"flex",gap:6,marginBottom:20,flexWrap:"wrap"}}>
        {TABS.map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} style={{padding:"8px 18px",borderRadius:100,background:tab===k?`${C.accent}18`:C.card,border:`1.5px solid ${tab===k?C.accentL+"55":C.bd}`,color:tab===k?C.accentL:C.mu,fontSize:".75rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>{l}</button>
        ))}
      </div>
      {tab==="orders"&&(
        <Card style={{padding:0,borderRadius:18,overflow:"hidden"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 18px",borderBottom:`1px solid ${C.bd}`,flexWrap:"wrap",gap:8}}>
            <span style={{fontWeight:700,color:C.tx}}>Toutes les transactions</span>
            <div style={{display:"flex",gap:5}}>{[["all","Toutes"],["pend","En attente"],["done","Terminées"]].map(([k,l])=>(
              <button key={k} onClick={()=>setFilter(k)} style={{padding:"4px 12px",borderRadius:100,background:filter===k?`${C.accent}18`:C.card2,border:`1px solid ${filter===k?C.accentL+"44":C.bd}`,color:filter===k?C.accentL:C.mu,fontSize:".67rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>{l}</button>
            ))}</div>
          </div>
          <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",fontSize:".79rem"}}>
            <thead><tr>{["Référence","Forfait","Opérateur","Numéro","Montant","Statut","Mode","Heure","Action"].map(h=>(
              <th key={h} style={{textAlign:"left",padding:"8px 14px",fontSize:".6rem",fontWeight:800,letterSpacing:2,textTransform:"uppercase",color:C.mu2,background:C.bg2,borderBottom:`1px solid ${C.bd}`}}>{h}</th>
            ))}</tr></thead>
            <tbody>{filtered.length===0?<tr><td colSpan={9} style={{textAlign:"center",padding:28,color:C.mu2}}>Aucune transaction</td></tr>:filtered.map(o=>(
              <tr key={o.id} style={{borderBottom:`1px solid rgba(255,255,255,.03)`}}>
                <td style={{padding:"11px 14px",fontFamily:"monospace",fontSize:".68rem",color:C.mu2}}>{o.id}</td>
                <td style={{padding:"11px 14px"}}><strong style={{color:C.tx}}>{o.label}</strong></td>
                <td style={{padding:"11px 14px",color:C.tx}}>{o.op}</td>
                <td style={{padding:"11px 14px",fontFamily:"monospace",color:C.mu}}>{o.phone||"—"}</td>
                <td style={{padding:"11px 14px",fontWeight:700,color:C.tx}}>{fmt(o.price||0)} F</td>
                <td style={{padding:"11px 14px"}}><span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"3px 9px",borderRadius:100,fontSize:".65rem",fontWeight:700,background:o.status==="done"?`${C.gr}15`:`${C.ye}15`,color:o.status==="done"?C.gr:C.ye}}><span style={{width:4,height:4,borderRadius:"50%",background:"currentColor"}}/>{o.status==="done"?"Terminée":"En attente"}</span></td>
                <td style={{padding:"11px 14px",fontSize:".7rem",color:C.mu}}>{o.method||"—"}</td>
                <td style={{padding:"11px 14px",color:C.mu2}}>{o.time}</td>
                <td style={{padding:"11px 14px"}}>{o.status==="pend"&&<button onClick={()=>onMarkDone(o.id)} style={{background:`${C.accentL}15`,border:`1px solid ${C.accentL}30`,color:C.accentL,padding:"3px 11px",borderRadius:100,fontSize:".65rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>Traité</button>}</td>
              </tr>
            ))}</tbody>
          </table></div>
        </Card>
      )}
      {tab==="paiement"&&<Card>
        <div style={{fontWeight:800,marginBottom:8,fontSize:"1rem",color:C.tx}}>Paiement en ligne</div>
        <div style={{fontSize:".76rem",color:C.mu,lineHeight:1.75,marginBottom:16}}>Acceptez Wave CI, Orange Money, MTN MoMo et Moov Flooz. Créez votre compte gratuit sur <strong style={{color:C.accentL}}>paydunya.com</strong>.</div>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:C.bg2,border:`1px solid ${pdSt==="ok"?C.gr+"33":pdSt==="err"?C.re+"33":C.bd}`,borderRadius:10,marginBottom:18,fontSize:".8rem",color:C.tx}}><Dot st={pdSt}/>{pdSt==="ok"?"Paiement en ligne actif":pdSt==="err"?"Connexion échouée":form.pdMasterKey?"Clés saisies — testez":"Non configuré"}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {[["pdMasterKey","Master Key","text"],["pdPrivateKey","Private Key","password"],["pdPublicKey","Public Key","text"],["pdToken","Token","password"]].map(([k,l,t])=>(
            <Inp key={k} label={l} type={t} placeholder={l.toLowerCase()+"..."} value={form[k]||""} onChange={up(k)}/>
          ))}
        </div>
        <Sel label="Mode" value={form.pdEnv||"test"} onChange={up("pdEnv")}><option value="test">Test (aucun argent réel)</option><option value="live">Production</option></Sel>
        <div style={{display:"flex",gap:10}}><Btn onClick={save}>Sauvegarder</Btn><Btn disabled={busy} onClick={testPD} color={busy?"#333":`linear-gradient(135deg,${C.gr},#059669)`} style={{opacity:busy?.6:1}}>{busy?"Test…":"Tester"}</Btn></div>
      </Card>}
      {tab==="recharge"&&<Card>
        <div style={{fontWeight:800,marginBottom:8,fontSize:"1rem",color:C.tx}}>Envoi automatique des recharges</div>
        <div style={{fontSize:".76rem",color:C.mu,lineHeight:1.75,marginBottom:16}}>Envoi automatique dès qu'un client paie. Créez votre compte sur <strong style={{color:C.accentL}}>reloadly.com/registration</strong>.</div>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:C.bg2,border:`1px solid ${rlSt==="ok"?C.gr+"33":rlSt==="err"?C.re+"33":C.bd}`,borderRadius:10,marginBottom:18,fontSize:".8rem",color:C.tx}}><Dot st={rlSt}/>{rlSt==="ok"?"Envoi automatique actif":rlSt==="err"?"Connexion échouée":form.rlClientId?"Identifiants saisis — testez":"Non configuré"}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}><Inp label="Client ID" type="text" placeholder="Votre Client ID" value={form.rlClientId||""} onChange={up("rlClientId")}/><Inp label="Client Secret" type="password" placeholder="Votre Client Secret" value={form.rlClientSecret||""} onChange={up("rlClientSecret")}/></div>
        <Sel label="Mode" value={form.rlSandbox?"sandbox":"live"} onChange={e=>setForm(p=>({...p,rlSandbox:e.target.value==="sandbox"}))}><option value="sandbox">Test (simulation)</option><option value="live">Production</option></Sel>
        <div style={{display:"flex",gap:10}}><Btn onClick={save}>Sauvegarder</Btn><Btn disabled={busy} onClick={testRL} color={busy?"#333":`linear-gradient(135deg,${C.gr},#059669)`} style={{opacity:busy?.6:1}}>{busy?"Test…":"Tester"}</Btn></div>
      </Card>}
      {tab==="notif"&&<Card>
        <div style={{fontWeight:800,marginBottom:8,color:C.tx}}>Notifications WhatsApp</div>
        <div style={{fontSize:".76rem",color:C.mu,lineHeight:1.75,marginBottom:18}}>Message automatique après chaque transaction confirmée.</div>
        <Inp label="Votre numéro WhatsApp (+225...)" type="tel" placeholder="+225 07 XX XX XX XX" value={form.waNum||""} onChange={up("waNum")}/>
        <Btn onClick={save}>Sauvegarder</Btn>
      </Card>}
      {tab==="stock"&&<Card>
        <div style={{fontWeight:800,marginBottom:18,color:C.tx}}>Stock & Marges</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:20}}><Inp label="Solde ($)" type="number" placeholder="Ex: 100" value={form.rlBalance||""} onChange={up("rlBalance")}/><Inp label="Remise (%)" type="number" placeholder="Ex: 5" value={form.remise||""} onChange={up("remise")}/></div>
        <div style={{background:C.bg2,border:`1px solid ${C.bd}`,borderRadius:12,padding:16,marginBottom:16}}>
          <div style={{fontWeight:700,color:C.accentL,marginBottom:12,fontSize:".85rem"}}>Bénéfices avec {form.remise||5}% de remise</div>
          {[["Recharge 500 F",500],["Orange 10 Go",5000],["MTN 25 Go",10000],["Moov 50 Go",8000]].map(([n,p])=>{
            const m=Math.round(p*((parseFloat(form.remise)||5)/100)-p*0.03);
            return <div key={n} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.bd}`,fontSize:".77rem"}}><span style={{color:C.mu}}>{n}</span><strong style={{color:C.gr}}>+{fmt(m)} F</strong></div>;
          })}
        </div>
        <Btn onClick={save}>Sauvegarder</Btn>
      </Card>}
    </div>
  );
}

// ── WHATSAPP FLOTTANT ─────────────────────────────────────────────
function WAButton({waNum}){
  const [hov,setHov]=useState(false);
  const num=(waNum||"+2250700000000").replace(/\s/g,"");
  return(
    <a href={`https://wa.me/${num}?text=${encodeURIComponent("Bonjour MaCabine, j'ai une question.")}`}
      target="_blank" rel="noreferrer"
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{position:"fixed",bottom:24,right:24,zIndex:400,display:"flex",alignItems:"center",gap:10,
        background:"#25D366",borderRadius:100,boxShadow:`0 8px 30px rgba(37,211,102,.5)`,
        padding:hov?"12px 20px":"14px",transition:"all .3s",textDecoration:"none"}}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
      {hov&&<span style={{color:"white",fontWeight:700,fontSize:".82rem",whiteSpace:"nowrap"}}>Support WhatsApp</span>}
    </a>
  );
}

// ── APP PRINCIPALE ────────────────────────────────────────────────
export default function App(){
  const [page,setPage]=useState("home");
  const [payOpen,setPayOpen]=useState(false);
  const [histOpen,setHistOpen]=useState(false);
  const [order,setOrder]=useState(null);
  // Synchroniser avec le STORE global
  const [orders,setOrders]=useState([]);
  useEffect(()=>{
    // Abonnement au store global
    const unsub=STORE.subscribe(setOrders);
    setOrders([...STORE.orders]);
    return unsub;
  },[]);
  const [selOp,setSelOp]=useState("or");
  const [selType,setSelType]=useState("jour");
  const [cfg,setCfg]=useState({pdMasterKey:"",pdPrivateKey:"",pdPublicKey:"",pdToken:"",pdEnv:"test",rlClientId:"",rlClientSecret:"",rlSandbox:true,waNum:"",remise:5,...LS.get("mcb_cfg",{})});
  const {items:toasts,add:toast}=useToast();

  const saveCfg=useCallback(c=>{setCfg(c);LS.set("mcb_cfg",c);toast("Configuration sauvegardée","ok");},[toast]);
  const handleOrder=useCallback(ord=>{setOrder(ord);setPayOpen(true);},[]);
  const addOrder=useCallback(o=>{ STORE.add(o); },[]);
  const onSuccess=useCallback((txId,status)=>{ STORE.update(txId,{status,tx:txId}); },[]);
  const markDone=useCallback(id=>{ STORE.update(id,{status:"done"}); toast("Commande traitée ✓","ok"); },[toast]);

  const pendCount=orders.filter(o=>o.status==="pend").length;
  const TYPES=[["jour","Journaliers"],["hebdo","Hebdo"],["mens","Mensuels"]];

  // Scroll reveal hook
  const useReveal=()=>{
    const ref=useRef(null);
    const [vis,setVis]=useState(false);
    useEffect(()=>{
      const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)setVis(true);},{threshold:0.1});
      if(ref.current)obs.observe(ref.current);
      return()=>obs.disconnect();
    },[]);
    return[ref,vis];
  };

  const[heroRef,heroVis]=useReveal();
  const[avRef,avVis]=useReveal();
  const[catRef,catVis]=useReveal();

  return(
    <div style={{minHeight:"100vh",background:C.bg,color:C.tx,fontFamily:"'DM Sans','Plus Jakarta Sans',sans-serif",overflowX:"hidden"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{background:#030810}
        body::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
          background:
            radial-gradient(ellipse 60% 60% at 10% 5%, rgba(37,99,235,.07) 0%,transparent 60%),
            radial-gradient(ellipse 50% 50% at 90% 95%, rgba(16,185,129,.04) 0%,transparent 55%)}
        select option{background:#0A1628!important;color:#F0F6FF!important}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#60A5FA;cursor:pointer}
        @keyframes pop{0%{transform:scale(.4) translateY(20px);opacity:0}70%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
        @keyframes sp{to{transform:rotate(360deg)}}
        @keyframes shk{0%,100%{transform:translateX(0)}25%,75%{transform:translateX(-8px)}50%{transform:translateX(8px)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#2563EB;border-radius:2px}
        @media(max-width:900px){.hgrid{grid-template-columns:1fr!important}.hright{display:none!important}.footer-grid{grid-template-columns:1fr 1fr!important}}
        @media(max-width:600px){.fgrid{grid-template-columns:1fr 1fr!important}.stats-grid{grid-template-columns:1fr 1fr!important}}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:300,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 5vw",background:"rgba(3,8,16,.95)",backdropFilter:"blur(28px)",borderBottom:`1px solid ${C.bd}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer"}} onClick={()=>setPage("home")}>
          <div style={{width:34,height:34,background:`linear-gradient(135deg,${C.accent},${C.accentL})`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",boxShadow:`0 0 20px ${C.accent}50`}}>📶</div>
          <span style={{fontSize:"1.28rem",fontWeight:800,color:C.tx}}>Ma<span style={{color:C.accentL}}>Cabine</span></span>
        </div>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          {page==="home"&&<>
            <button onClick={()=>document.getElementById("forfaits")?.scrollIntoView({behavior:"smooth"})} style={{padding:"6px 14px",borderRadius:100,background:"transparent",border:`1px solid ${C.bd2}`,color:C.mu,fontSize:".74rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>Forfaits</button>
            <button onClick={()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"})} style={{padding:"6px 14px",borderRadius:100,background:"transparent",border:`1px solid ${C.bd2}`,color:C.mu,fontSize:".74rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>Commander</button>
          </>}
          <button onClick={()=>setHistOpen(true)} style={{position:"relative",padding:"6px 14px",borderRadius:100,background:histOpen?`${C.accent}18`:"transparent",border:`1.5px solid ${histOpen?C.accentL:C.bd2}`,color:histOpen?C.accentL:C.mu,fontSize:".74rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>
            Mes achats
            {orders.length>0&&<span style={{position:"absolute",top:-6,right:-6,background:C.re,color:"#fff",fontSize:".55rem",fontWeight:800,minWidth:18,height:18,borderRadius:100,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 4px"}}>{orders.length}</span>}
          </button>
          <Btn style={{padding:"8px 16px",borderRadius:100,fontSize:".76rem"}} onClick={()=>setPage(page==="admin"?"home":"admin")}>
            {page==="admin"?"← Site":"Admin"}{pendCount>0&&` (${pendCount})`}
          </Btn>
        </div>
      </nav>

      {/* ── HOME ── */}
      {page==="home"&&(
        <div style={{position:"relative",zIndex:1}}>

          {/* HERO */}
          <div ref={heroRef} className="hgrid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh",alignItems:"center",gap:56,padding:"100px 6vw 60px",maxWidth:1280,margin:"0 auto"}}>
            <div style={{animation:heroVis?"slideUp .7s ease both":"none",opacity:heroVis?1:0}}>
              {/* Compteur live */}
              <div style={{marginBottom:20}}>
                <LiveCounter orders={orders}/>
              </div>

              <h1 style={{fontSize:"clamp(2.4rem,4.5vw,4.2rem)",fontWeight:900,lineHeight:1.04,letterSpacing:"-2.5px",marginBottom:18,color:C.tx}}>
                Rechargez<br/>en toute<br/><span style={{color:C.accentL}}>confiance</span>
              </h1>

              <p style={{color:C.mu,fontSize:".93rem",lineHeight:1.85,maxWidth:420,marginBottom:28}}>
                Forfaits officiels Orange CI, MTN CI et Moov Africa. Prix opérateur garanti. Paiement sécurisé par Wave, Orange Money, MTN MoMo ou Moov Flooz.
              </p>

              <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:32}}>
                <Btn onClick={()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"})}>Commander maintenant</Btn>
                <Ghost onClick={()=>document.getElementById("forfaits")?.scrollIntoView({behavior:"smooth"})}>Voir les forfaits →</Ghost>
              </div>

              {/* Opérateurs avec logos */}
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
                {Object.entries(OPS).map(([k,o])=>(
                  <div key={k} style={{display:"flex",alignItems:"center",gap:8,background:C.card,border:`1px solid ${C.bd}`,padding:"7px 14px",borderRadius:10,fontSize:".78rem",fontWeight:600,color:C.tx,cursor:"pointer",transition:"all .2s"}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor=o.color+"66";}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor=C.bd;}}>
                    <OpLogo opKey={k} size={18}/>{o.label}
                  </div>
                ))}
              </div>

              {/* Moyens de paiement avec logos */}
              <div style={{display:"flex",gap:7,flexWrap:"wrap",alignItems:"center"}}>
                <span style={{fontSize:".62rem",color:C.mu2,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>Paiement :</span>
                {[{k:"wave",l:"Wave CI"},{k:"om",l:"Orange Money"},{k:"mtn",l:"MTN MoMo"},{k:"moov",l:"Moov Flooz"}].map(m=>(
                  <div key={m.k} style={{display:"flex",alignItems:"center",gap:6,background:C.card2,border:`1px solid ${C.bd}`,padding:"5px 11px",borderRadius:8,fontSize:".74rem",fontWeight:500,color:C.tx}}>
                    <div style={{width:16,height:16,borderRadius:4,overflow:"hidden",flexShrink:0}} dangerouslySetInnerHTML={{__html:LOGOS[m.k]}}/>
                    {m.l}
                  </div>
                ))}
              </div>
            </div>

            {/* Widget desktop */}
            <div className="hright" style={{animation:heroVis?"slideUp .8s .1s ease both":"none",opacity:heroVis?1:0}}>
              <Widget onOrder={handleOrder} toast={toast}/>
            </div>
          </div>

          {/* STATS BAR */}
          <div style={{background:C.bg2,borderTop:`1px solid ${C.bd}`,borderBottom:`1px solid ${C.bd}`,padding:"28px 5vw"}}>
            <div className="stats-grid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,maxWidth:900,margin:"0 auto"}}>
              {[["✓","Prix officiels","Mêmes tarifs qu'en agence"],["🔒","Paiement sécurisé","Wave, OM, MTN, Moov"],["⚡","Instantané","Recharge en moins de 30s"],["📞","3 opérateurs","Orange · MTN · Moov"]].map(([ic,t,d])=>(
                <div key={t} style={{textAlign:"center",cursor:"default"}}>
                  <div style={{fontSize:"1.4rem",marginBottom:6}}>{ic}</div>
                  <div style={{fontWeight:700,color:C.tx,fontSize:".85rem",marginBottom:2}}>{t}</div>
                  <div style={{fontSize:".7rem",color:C.mu}}>{d}</div>
                </div>
              ))}
            </div>
          </div>

          {/* WIDGET MOBILE */}
          <section id="commande" style={{padding:"60px 5vw"}}>
            <div style={{maxWidth:520,margin:"0 auto"}}>
              <div style={{textAlign:"center",marginBottom:24}}>
                <div style={{fontSize:".62rem",fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:C.accentL,marginBottom:8}}>Commander</div>
                <h2 style={{fontSize:"clamp(1.5rem,3vw,2rem)",fontWeight:800,letterSpacing:"-.5px",color:C.tx}}>Choisissez votre forfait</h2>
              </div>
              <Widget onOrder={handleOrder} toast={toast}/>
            </div>
          </section>

          {/* CATALOGUE FORFAITS */}
          <section ref={catRef} id="forfaits" style={{background:C.bg2,borderTop:`1px solid ${C.bd}`,padding:"68px 5vw"}}>
            <div style={{maxWidth:1050,margin:"0 auto"}}>
              <div style={{fontSize:".62rem",fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:C.accentL,marginBottom:8}}>Catalogue officiel 2026</div>
              <h2 style={{fontSize:"clamp(1.5rem,3vw,2rem)",fontWeight:800,letterSpacing:"-.5px",marginBottom:8,color:C.tx,animation:catVis?"slideUp .6s ease both":"none",opacity:catVis?1:0}}>Forfaits Internet</h2>
              <p style={{color:C.mu,fontSize:".85rem",lineHeight:1.8,maxWidth:500,marginBottom:0}}>Sources officielles orange.ci · mtn.ci · moov-africa.ci</p>

              {/* Tabs opérateur */}
              <div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"20px 0 18px"}}>
                {Object.entries(OPS).map(([k,o])=>(
                  <button key={k} onClick={()=>setSelOp(k)} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 18px",borderRadius:100,background:selOp===k?o.bg:C.card,border:`2px solid ${selOp===k?o.color:C.bd}`,color:selOp===k?o.tx:C.mu,fontSize:".76rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>
                    <OpLogo opKey={k} size={18}/>{o.label}
                  </button>
                ))}
              </div>

              {/* Tabs type */}
              <div style={{display:"flex",gap:6,marginBottom:20,flexWrap:"wrap"}}>
                {TYPES.map(([k,l])=>(
                  <button key={k} onClick={()=>setSelType(k)} style={{padding:"6px 16px",borderRadius:100,background:selType===k?`${OPS[selOp].color}14`:C.card,border:`1.5px solid ${selType===k?OPS[selOp].color:C.bd}`,color:selType===k?OPS[selOp].tx:C.mu,fontSize:".73rem",fontWeight:700,cursor:"pointer",fontFamily:"inherit",transition:"all .2s"}}>{l}</button>
                ))}
              </div>

              {/* Grille forfaits */}
              <div className="fgrid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:12}}>
                {(FORFAITS[selOp]?.[selType]||[]).map((f,i)=>{
                  const o=OPS[selOp];
                  return(
                    <div key={i} onClick={()=>handleOrder({op:o.label,opKey:selOp,type:"internet",label:`${f.data} / ${f.dur}`,price:f.price,phone:""})}
                      style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:14,padding:16,cursor:"pointer",transition:"all .22s",animation:catVis?`fadeUp ${.1+i*.05}s ease both`:"none",opacity:catVis?1:0}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor=o.color+"66";e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow=`0 16px 40px ${o.color}15`;}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor=C.bd;e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
                      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:12}}>
                        <OpLogo opKey={selOp} size={16}/>
                        <span style={{fontSize:".6rem",fontWeight:800,letterSpacing:"1px",textTransform:"uppercase",color:o.tx}}>{o.label}</span>
                      </div>
                      <div style={{fontSize:"1.45rem",fontWeight:800,letterSpacing:"-1px",color:C.tx,marginBottom:2}}>{f.data}</div>
                      <div style={{fontSize:".67rem",color:C.mu,marginBottom:8}}>{f.dur}</div>
                      <div style={{fontSize:"1.1rem",fontWeight:800,color:o.tx}}>{fmt(f.price)} FCFA</div>
                      {f.bonus&&<div style={{fontSize:".62rem",color:C.gr,fontWeight:600,marginTop:4}}>✓ {f.bonus}</div>}
                      <div style={{marginTop:12,padding:"7px",borderRadius:8,textAlign:"center",background:`${o.color}10`,color:o.tx,fontSize:".72rem",fontWeight:700,transition:"all .2s"}}>
                        Commander →
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* AVANTAGES */}
          <section ref={avRef} style={{padding:"68px 5vw"}}>
            <div style={{maxWidth:1050,margin:"0 auto"}}>
              <div style={{fontSize:".62rem",fontWeight:700,letterSpacing:3,textTransform:"uppercase",color:C.accentL,marginBottom:8}}>Pourquoi MaCabine</div>
              <h2 style={{fontSize:"clamp(1.5rem,3vw,2rem)",fontWeight:800,letterSpacing:"-.5px",marginBottom:32,color:C.tx}}>Simple. Rapide. Fiable.</h2>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
                {[
                  {ic:"💰",t:"Prix officiel garanti",d:"Exactement le même prix qu'en agence Orange, MTN ou Moov. Zéro frais supplémentaire.", c:C.gold},
                  {ic:"⚡",t:"Instantané",d:"La recharge arrive en moins de 30 secondes après confirmation du paiement.",c:C.accentL},
                  {ic:"🔒",t:"Paiement sécurisé",d:"Wave CI, Orange Money, MTN MoMo et Moov Flooz. Votre argent est protégé.",c:C.gr},
                  {ic:"📋",t:"Suivi de vos achats",d:"Retrouvez l'historique complet de toutes vos transactions dans 'Mes achats'.",c:"#A78BFA"},
                ].map(({ic,t,d,c},i)=>{
                  const[r,v]=useReveal();
                  return(
                    <div key={t} ref={r} onClick={()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"})}
                      style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:16,padding:24,cursor:"pointer",transition:"all .25s",animation:v?`fadeUp ${.1+i*.1}s ease both`:"none",opacity:v?1:0}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor=c+"44";e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow=`0 16px 40px ${c}12`;}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor=C.bd;e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
                      <div style={{width:44,height:44,borderRadius:12,background:`${c}14`,border:`1px solid ${c}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",marginBottom:14}}>{ic}</div>
                      <div style={{fontWeight:700,color:C.tx,marginBottom:8,fontSize:".92rem"}}>{t}</div>
                      <div style={{fontSize:".78rem",color:C.mu,lineHeight:1.65}}>{d}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer style={{background:C.bg2,borderTop:`1px solid ${C.bd}`,padding:"48px 5vw 28px"}}>
            <div className="footer-grid" style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:32,maxWidth:1050,margin:"0 auto",marginBottom:32}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                  <div style={{width:30,height:30,background:`linear-gradient(135deg,${C.accent},${C.accentL})`,borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:".9rem"}}>📶</div>
                  <span style={{fontSize:"1.1rem",fontWeight:800,color:C.tx}}>Ma<span style={{color:C.accentL}}>Cabine</span></span>
                </div>
                <p style={{color:C.mu2,fontSize:".78rem",lineHeight:1.8,marginBottom:16,maxWidth:260}}>Recharge et forfaits officiels CI. Paiement sécurisé. 24h/24, 7j/7.</p>
                {/* Opérateurs footer */}
                <div style={{display:"flex",gap:8}}>
                  {Object.entries(OPS).map(([k,o])=>(
                    <div key={k} style={{width:32,height:32,borderRadius:o.round?"50%":"8px",overflow:"hidden",border:`1px solid ${o.color}30`,cursor:"pointer",transition:"all .2s"}}
                      dangerouslySetInnerHTML={{__html:o.logo}}
                      onMouseEnter={e=>{e.currentTarget.style.borderColor=o.color+"88";e.currentTarget.style.transform="scale(1.1)";}}
                      onMouseLeave={e=>{e.currentTarget.style.borderColor=o.color+"30";e.currentTarget.style.transform="";}}/>
                  ))}
                </div>
              </div>

              {/* Liens footer interactifs */}
              {[
                ["Services",[["Recharge de crédit","recharge"],["Forfaits Internet","forfaits"],["Forfaits Appels","forfaits"],["Commander maintenant","commande"]]],
                ["Opérateurs",[["Orange CI","forfaits"],["MTN CI","forfaits"],["Moov Africa","forfaits"]]],
                ["Mon compte",[["Mes achats","historique"],["Historique","historique"],["Support","wa"]]],
              ].map(([h,ls])=>(
                <div key={h}>
                  <div style={{fontSize:".82rem",fontWeight:700,color:C.mu,marginBottom:14}}>{h}</div>
                  {ls.map(([l,target])=>(
                    <div key={l} onClick={()=>{
                      if(target==="historique")setPage("historique");
                      else if(target==="wa")window.open(`https://wa.me/${(cfg.waNum||"+2250700000000").replace(/\s/g,"")}`);
                      else{setPage("home");setTimeout(()=>document.getElementById(target)?.scrollIntoView({behavior:"smooth"}),100);}
                    }} style={{color:C.mu2,fontSize:".78rem",marginBottom:10,cursor:"pointer",transition:"color .2s"}}
                      onMouseEnter={e=>e.currentTarget.style.color=C.accentL}
                      onMouseLeave={e=>e.currentTarget.style.color=C.mu2}>
                      {l}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Bottom footer */}
            <div style={{borderTop:`1px solid ${C.bd}`,paddingTop:20,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,maxWidth:1050,margin:"0 auto"}}>
              <div style={{fontSize:".7rem",color:C.mu2}}>© 2026 MaCabine · Abidjan, Côte d'Ivoire · Prix officiels opérateurs CI</div>
              <div style={{display:"flex",gap:16}}>
                {[["💬","Support",()=>window.open(`https://wa.me/${(cfg.waNum||"+2250700000000").replace(/\s/g,"")}`)]].map(([ic,l,fn])=>(
                  <button key={l} onClick={fn} style={{background:"transparent",border:"none",color:C.mu2,fontSize:".72rem",cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",gap:5,transition:"color .2s"}}
                    onMouseEnter={e=>e.currentTarget.style.color=C.accentL}
                    onMouseLeave={e=>e.currentTarget.style.color=C.mu2}>
                    {ic} {l}
                  </button>
                ))}
              </div>
            </div>
          </footer>
        </div>
      )}

      {/* ── MODAL MES ACHATS ── */}
      {histOpen&&(
        <div onClick={e=>e.target===e.currentTarget&&setHistOpen(false)}
          style={{position:"fixed",inset:0,background:"rgba(0,0,0,.92)",zIndex:500,
            display:"flex",alignItems:"center",justifyContent:"center",
            backdropFilter:"blur(14px)",padding:16}}>
          <div style={{background:C.card,border:`1px solid ${C.bd2}`,borderRadius:22,
            width:"100%",maxWidth:540,maxHeight:"88vh",overflow:"hidden",
            display:"flex",flexDirection:"column",
            boxShadow:`0 30px 100px rgba(0,0,0,.9)`,animation:"pop .3s ease"}}>

            <div style={{padding:"18px 22px",borderBottom:`1px solid ${C.bd}`,
              display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,
              background:`linear-gradient(135deg,${C.accent}10,transparent)`}}>
              <div>
                <div style={{fontWeight:800,fontSize:"1rem",color:C.tx}}>Mes achats</div>
                <div style={{fontSize:".75rem",color:C.mu,marginTop:2}}>
                  {orders.length===0?"Aucune transaction":`${orders.length} transaction${orders.length>1?"s":""}`}
                  {orders.filter(o=>o.status==="done").length>0&&
                    <span style={{color:C.gr,marginLeft:8}}>
                      · {orders.filter(o=>o.status==="done").length} effectuée{orders.filter(o=>o.status==="done").length>1?"s":""}
                    </span>}
                </div>
              </div>
              <button onClick={()=>setHistOpen(false)}
                style={{background:"rgba(255,255,255,.08)",border:"none",color:C.mu,
                  width:30,height:30,borderRadius:"50%",cursor:"pointer",fontSize:"1rem",
                  display:"flex",alignItems:"center",justifyContent:"center"}}>
                ✕
              </button>
            </div>

            {orders.length>0&&(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,
                padding:"12px 18px",borderBottom:`1px solid ${C.bd}`,flexShrink:0}}>
                {[
                  ["Total",fmt(orders.reduce((s,o)=>s+(o.price||0),0))+" F",C.accentL],
                  ["Effectuées",""+orders.filter(o=>o.status==="done").length,C.gr],
                  ["En cours",""+orders.filter(o=>o.status!=="done").length,C.ye],
                ].map(([l,v,c])=>(
                  <div key={l} style={{background:C.bg2,borderRadius:9,padding:"9px 10px",textAlign:"center"}}>
                    <div style={{fontSize:".57rem",color:C.mu2,textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>{l}</div>
                    <div style={{fontWeight:800,fontSize:".95rem",color:c}}>{v}</div>
                  </div>
                ))}
              </div>
            )}

            <div style={{overflowY:"auto",flex:1,padding:"14px 18px"}}>
              {orders.length===0?(
                <div style={{textAlign:"center",padding:"40px 10px"}}>
                  <div style={{fontSize:"3rem",marginBottom:14}}>📭</div>
                  <div style={{fontWeight:700,color:C.mu,marginBottom:8}}>Aucun achat pour le moment</div>
                  <div style={{fontSize:".8rem",color:C.mu2,lineHeight:1.75,marginBottom:20}}>
                    Choisissez un forfait et payez.<br/>Il apparaitra ici immediatement.
                  </div>
                  <Btn onClick={()=>{setHistOpen(false);setTimeout(()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"}),200);}}>
                    Commander maintenant
                  </Btn>
                </div>
              ):(
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {orders.map((o,i)=>(
                    <div key={o.id||i} style={{background:C.card2,borderRadius:12,
                      padding:"13px 14px",position:"relative",overflow:"hidden"}}>
                      <div style={{position:"absolute",left:0,top:0,bottom:0,width:3,
                        background:o.status==="done"?C.gr:C.ye,
                        borderRadius:"12px 0 0 12px"}}/>
                      <div style={{paddingLeft:10}}>
                        <div style={{display:"flex",alignItems:"center",
                          justifyContent:"space-between",marginBottom:7}}>
                          <div style={{display:"flex",alignItems:"center",gap:9,flex:1,minWidth:0}}>
                            {o.opKey&&<div style={{flexShrink:0}}><OpLogo opKey={o.opKey} size={22}/></div>}
                            <div style={{minWidth:0}}>
                              <div style={{fontWeight:700,color:C.tx,fontSize:".84rem",
                                overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                {o.label||"Forfait"}
                              </div>
                              <div style={{fontSize:".71rem",color:C.mu}}>{o.op||"—"}</div>
                            </div>
                          </div>
                          <div style={{textAlign:"right",flexShrink:0,marginLeft:12}}>
                            <div style={{fontWeight:800,color:C.accentL}}>{fmt(o.price||0)} F</div>
                            <div style={{fontSize:".62rem",fontWeight:700,marginTop:2,
                              color:o.status==="done"?C.gr:C.ye}}>
                              {o.status==="done"?"✓ Effectue":"En cours"}
                            </div>
                          </div>
                        </div>
                        <div style={{display:"flex",justifyContent:"space-between",
                          fontSize:".67rem",color:C.mu2,paddingTop:6,borderTop:`1px solid ${C.bd}`}}>
                          <span style={{fontFamily:"monospace",background:C.bg,
                            padding:"1px 6px",borderRadius:4}}>{o.id||"—"}</span>
                          <span>{o.method?o.method+" · ":""}{o.time||""}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {orders.length>0&&(
              <div style={{padding:"12px 18px",borderTop:`1px solid ${C.bd}`,flexShrink:0,
                display:"flex",gap:10,justifyContent:"space-between",alignItems:"center"}}>
                <button onClick={()=>{STORE.clear();toast("Historique vide","ok");}}
                  style={{padding:"7px 14px",background:"transparent",
                    border:`1px solid ${C.re}40`,borderRadius:100,color:C.re,
                    fontSize:".72rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>
                  Vider
                </button>
                <Btn style={{padding:"9px 20px",fontSize:".82rem"}}
                  onClick={()=>{setHistOpen(false);setTimeout(()=>document.getElementById("commande")?.scrollIntoView({behavior:"smooth"}),200);}}>
                  + Nouveau forfait
                </Btn>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── ADMIN ── */}
      {page==="admin"&&<Admin orders={orders} cfg={cfg} onSave={saveCfg} toast={toast} onMarkDone={markDone}/>}

      {/* ── MODAL ── */}
      {order&&<PayModal order={order} cfg={cfg} open={payOpen} onClose={()=>setPayOpen(false)} onSuccess={onSuccess} onAddOrder={addOrder} toast={toast}/>}

      {/* ── WHATSAPP FLOTTANT ── */}
      <WAButton waNum={cfg.waNum}/>

      <Toasts items={toasts}/>
    </div>
  );
}
