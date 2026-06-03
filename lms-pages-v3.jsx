import { useState, useRef } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=Syne:wght@700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#0a0a0f;--bg2:#111118;--bg3:#18181f;--bg4:#22222c;
  --acc:#e94560;--acc2:#c73650;
  --teal:#00b4d8;--teal2:#0096b5;
  --bdr:rgba(255,255,255,0.07);--bdr2:rgba(255,255,255,0.12);
  --t1:#ffffff;--t2:rgba(255,255,255,0.55);--t3:rgba(255,255,255,0.25);
  --r:14px;--rs:10px;
  --fs:'DM Sans',sans-serif;--fd:'Syne',sans-serif;--fi:'Instrument Serif',serif;
}
body{font-family:var(--fs);background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased}
.nav{height:56px;padding:0 36px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--bdr);position:sticky;top:0;z-index:200;background:rgba(10,10,15,0.95);backdrop-filter:blur(12px)}
.logo{font-family:var(--fd);font-size:19px;font-weight:800;color:#fff}
.logo b{color:var(--acc)}
.nav-mid{display:flex;gap:24px;list-style:none}
.nav-mid a{font-size:13px;color:var(--t3);text-decoration:none;transition:color .2s}
.nav-mid a:hover{color:var(--t1)}
.nav-r{display:flex;gap:8px}
.ng{background:none;border:1px solid var(--bdr2);color:var(--t2);font-family:var(--fs);font-size:12px;padding:6px 14px;border-radius:8px;cursor:pointer;transition:all .18s}
.ng:hover{color:#fff;border-color:rgba(255,255,255,.25)}
.na{background:var(--acc);border:none;color:#fff;font-family:var(--fs);font-size:12px;font-weight:600;padding:6px 16px;border-radius:8px;cursor:pointer;transition:background .18s}
.na:hover{background:var(--acc2)}
.sw-bar{display:flex;gap:4px;padding:10px 36px;border-bottom:1px solid var(--bdr)}
.sw{padding:6px 14px;border-radius:6px;border:none;background:none;font-family:var(--fs);font-size:12px;color:var(--t3);cursor:pointer;transition:all .18s;letter-spacing:0.2px}
.sw.on{background:var(--bg4);color:#fff}
.sw:hover:not(.on){color:var(--t2)}

/* ERROR */
.ep{min-height:calc(100vh - 108px);display:grid;grid-template-columns:1fr 340px;align-items:stretch}
.ep-l{display:flex;flex-direction:column;justify-content:center;padding:72px 64px;position:relative;overflow:hidden}
.ep-r{background:var(--bg2);border-left:1px solid var(--bdr);padding:44px 32px;display:flex;flex-direction:column;justify-content:center;gap:20px}
.ep-glow{position:absolute;border-radius:50%;filter:blur(100px);opacity:0.11;pointer-events:none}
.ep-tag{font-size:11px;font-weight:500;letter-spacing:2px;text-transform:uppercase;color:var(--t3);margin-bottom:20px;display:flex;align-items:center;gap:10px}
.ep-tag::after{content:'';width:40px;height:1px;background:var(--bdr2)}
.ep-num{font-family:var(--fi);font-style:italic;font-size:clamp(120px,15vw,190px);line-height:.85;letter-spacing:-8px;margin-bottom:8px;position:relative;z-index:1}
.e401 .ep-num{color:var(--acc)}.e404 .ep-num{color:var(--teal)}
.ep-title{font-family:var(--fd);font-size:clamp(20px,2.5vw,28px);font-weight:800;margin-bottom:12px}
.ep-desc{font-size:14px;color:var(--t2);line-height:1.8;max-width:360px;margin-bottom:34px}
.ep-acts{display:flex;gap:10px}
.bf{background:var(--acc);color:#fff;border:none;padding:11px 24px;border-radius:var(--rs);font-family:var(--fs);font-size:13px;font-weight:600;cursor:pointer;transition:all .18s}
.bf:hover{background:var(--acc2);transform:translateY(-1px)}
.e404 .bf{background:var(--teal)}.e404 .bf:hover{background:var(--teal2)}
.bo{background:none;border:1px solid var(--bdr2);color:var(--t2);padding:11px 22px;border-radius:var(--rs);font-family:var(--fs);font-size:13px;cursor:pointer;transition:all .18s}
.bo:hover{border-color:rgba(255,255,255,.3);color:#fff}
.ic{background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--r);overflow:hidden}
.ic-hd{padding:12px 18px;border-bottom:1px solid var(--bdr);font-size:10px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:var(--t3)}
.ic-row{display:flex;justify-content:space-between;padding:11px 18px;border-bottom:1px solid var(--bdr);font-size:13px}
.ic-row:last-child{border:none}
.ik{color:var(--t3)}.iv{color:rgba(255,255,255,.75);font-weight:500}
.pill{display:inline-flex;padding:2px 10px;border-radius:20px;font-size:11px;font-weight:600}
.p-r{background:rgba(233,69,96,.15);color:var(--acc)}.p-t{background:rgba(0,180,216,.12);color:var(--teal)}
.ep-note{font-size:12px;color:var(--t3);line-height:1.8}
.ep-note a{color:rgba(255,255,255,.45);border-bottom:1px solid var(--bdr2);text-decoration:none;cursor:pointer}

/* TRAINER */
.tf-wrap{min-height:calc(100vh - 108px);display:flex;flex-direction:column}
.tf-hero{padding:52px 64px 44px;border-bottom:1px solid var(--bdr);background:var(--bg2);position:relative;overflow:hidden}
.tf-hero::before{content:'';position:absolute;right:0;top:0;width:360px;height:100%;background:linear-gradient(135deg,transparent 30%,rgba(233,69,96,.05));pointer-events:none}
.tf-hero-in{max-width:560px;position:relative;z-index:1}
.hbadge{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;color:var(--acc);background:rgba(233,69,96,.09);border:1px solid rgba(233,69,96,.18);padding:5px 14px;border-radius:20px;margin-bottom:20px}
.tf-hero h1{font-family:var(--fd);font-size:clamp(26px,3.5vw,40px);font-weight:800;line-height:1.12;margin-bottom:14px;letter-spacing:-1px}
.tf-hero h1 i{font-family:var(--fi);font-style:italic;color:var(--acc)}
.tf-hero p{font-size:14px;color:var(--t2);line-height:1.8;max-width:420px}

.tf-body{flex:1;display:flex}
.tf-side{width:196px;border-right:1px solid var(--bdr);background:var(--bg);padding:24px 14px;display:flex;flex-direction:column;gap:3px}
.slbl{font-size:10px;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;color:var(--t3);padding:0 10px;margin-bottom:8px}
.stab{display:flex;align-items:center;gap:10px;padding:10px 10px;border-radius:8px;cursor:pointer;border:none;background:none;width:100%;text-align:left;transition:background .15s}
.stab.on{background:var(--bg4)}
.stab-ic{width:30px;height:30px;border-radius:7px;background:var(--bg3);display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0}
.stab.on .stab-ic{background:rgba(233,69,96,.18)}
.stab-tx{display:flex;flex-direction:column;gap:1px}
.stab-tx span{font-size:13px;font-weight:500;color:var(--t2)}.stab.on .stab-tx span{color:#fff}
.stab-tx small{font-size:10px;color:var(--t3)}
.stab-done{width:15px;height:15px;background:rgba(46,196,182,.18);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;color:#2ec4b6;margin-left:auto;flex-shrink:0}
.tf-prog{margin-top:auto;padding:14px 12px;background:var(--bg3);border:1px solid var(--bdr);border-radius:10px}
.tp-l{font-size:10px;color:var(--t3);margin-bottom:8px}
.tp-b{height:3px;background:rgba(255,255,255,.07);border-radius:2px;overflow:hidden}
.tp-f{height:100%;background:linear-gradient(90deg,var(--teal),var(--acc));border-radius:2px;transition:width .4s}
.tp-n{font-family:var(--fd);font-size:20px;font-weight:800;margin-top:8px}

.tf-main{flex:1;display:flex;flex-direction:column}
.tf-content{flex:1;padding:32px 40px;overflow-y:auto}
.sec-hd{margin-bottom:24px}
.sec-hd h2{font-family:var(--fd);font-size:20px;font-weight:800;margin-bottom:4px;letter-spacing:-.3px}
.sec-hd p{font-size:13px;color:var(--t3)}

/* ── CIRCLE AVATAR ── */
.av-card{display:flex;align-items:center;gap:24px;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--r);padding:22px 24px;margin-bottom:22px}
.av-wrap{position:relative;flex-shrink:0}
.av-circle{width:96px;height:96px;border-radius:50%;overflow:hidden;border:2.5px solid var(--bdr2);background:var(--bg4);display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;transition:border-color .2s}
.av-circle:hover{border-color:var(--teal)}
.av-circle img{width:100%;height:100%;object-fit:cover;display:block}
.av-empty{display:flex;flex-direction:column;align-items:center;gap:4px}
.av-empty span{font-size:24px;color:var(--t3)}
.av-empty p{font-size:9px;color:var(--t3);font-weight:600;letter-spacing:.8px;text-transform:uppercase}
.av-badge{position:absolute;bottom:3px;right:3px;width:24px;height:24px;border-radius:50%;background:var(--teal);border:2px solid var(--bg);display:flex;align-items:center;justify-content:center;font-size:11px;cursor:pointer;z-index:2;transition:background .18s}
.av-badge:hover{background:var(--teal2)}
.av-file{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
.av-info h4{font-size:14px;font-weight:500;margin-bottom:5px}
.av-info p{font-size:12px;color:var(--t3);line-height:1.7}
.av-btn{margin-top:11px;display:inline-flex;align-items:center;gap:6px;background:none;border:1px solid var(--bdr2);color:rgba(255,255,255,.5);font-family:var(--fs);font-size:11px;padding:6px 13px;border-radius:6px;cursor:pointer;transition:all .18s}
.av-btn:hover{border-color:var(--teal);color:var(--teal)}

/* FIELDS */
.fgrid{display:grid;gap:16px;margin-bottom:16px}
.fgrid.c2{grid-template-columns:1fr 1fr}
.fg{display:flex;flex-direction:column;gap:6px}
.fl{font-size:10px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;color:var(--t3)}
.fl em{color:var(--acc);font-style:normal}
.fi,.ft{width:100%;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);font-family:var(--fs);font-size:13px;color:#fff;outline:none;padding:10px 13px;transition:border-color .18s}
.fi::placeholder,.ft::placeholder{color:var(--t3)}
.fi:focus,.ft:focus{border-color:rgba(0,180,216,.4)}
.ft{resize:vertical;min-height:110px;line-height:1.65}
.fh{font-size:11px;color:var(--t3)}
.cc{font-size:11px;color:var(--t3);text-align:right}

/* EXPERTISE */
.xw{background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);padding:9px 11px;min-height:46px;transition:border-color .18s}
.xw:focus-within{border-color:rgba(0,180,216,.4)}
.xtags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}
.xtag{display:inline-flex;align-items:center;gap:5px;background:rgba(0,180,216,.08);border:1px solid rgba(0,180,216,.18);color:var(--teal);padding:3px 10px;border-radius:20px;font-size:11px;font-weight:500}
.xtag button{background:none;border:none;color:rgba(0,180,216,.35);cursor:pointer;font-size:13px;padding:0;line-height:1;transition:color .15s}
.xtag button:hover{color:var(--acc)}
.xi{border:none;background:transparent;outline:none;font-family:var(--fs);font-size:13px;color:#fff;min-width:130px;padding:2px 0}
.xi::placeholder{color:var(--t3);font-size:12px}

/* RANGE */
.rr{display:flex;align-items:center;gap:14px}
.rng{flex:1;-webkit-appearance:none;height:3px;border-radius:2px;background:rgba(255,255,255,.08);outline:none;cursor:pointer}
.rng::-webkit-slider-thumb{-webkit-appearance:none;width:17px;height:17px;border-radius:50%;background:var(--teal);cursor:pointer;border:2px solid var(--bg)}
.rv{font-family:var(--fd);font-size:21px;font-weight:800;color:var(--teal);min-width:46px;text-align:right}
.rv small{font-size:11px;font-family:var(--fs);font-weight:400;color:var(--t3)}

/* SOCIAL */
.sg{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.si{display:flex;align-items:center;background:var(--bg3);border:1px solid var(--bdr);border-radius:var(--rs);overflow:hidden;transition:border-color .18s}
.si:focus-within{border-color:rgba(0,180,216,.4)}
.sic{width:38px;height:38px;display:flex;align-items:center;justify-content:center;font-size:14px;border-right:1px solid var(--bdr);flex-shrink:0}
.sin{flex:1;border:none;background:transparent;padding:9px 11px;font-family:var(--fs);font-size:12px;color:#fff;outline:none}
.sin::placeholder{color:var(--t3);font-size:11px}

/* FOOTER */
.tf-foot{padding:14px 40px;border-top:1px solid var(--bdr);background:var(--bg2);display:flex;align-items:center;justify-content:space-between}
.fst{font-size:12px;color:var(--t3)}
.fst b{color:rgba(255,255,255,.5);font-weight:500}
.btn-bk{background:none;border:1px solid var(--bdr);color:var(--t2);font-family:var(--fs);font-size:12px;padding:8px 18px;border-radius:var(--rs);cursor:pointer;transition:all .18s}
.btn-bk:hover{border-color:rgba(255,255,255,.2);color:#fff}
.btn-nx{background:#fff;color:#0a0a0f;border:none;font-family:var(--fs);font-size:12px;font-weight:600;padding:8px 20px;border-radius:var(--rs);cursor:pointer;transition:all .18s;display:flex;align-items:center;gap:7px}
.btn-nx:hover{background:rgba(255,255,255,.88);transform:translateY(-1px)}
.btn-sb{background:var(--acc);color:#fff;border:none;font-family:var(--fs);font-size:12px;font-weight:600;padding:8px 22px;border-radius:var(--rs);cursor:pointer;transition:all .18s;display:flex;align-items:center;gap:7px}
.btn-sb:hover{background:var(--acc2);transform:translateY(-1px)}

/* SUCCESS */
.succ{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:80px 24px;text-align:center}
.succ-ring{width:70px;height:70px;border-radius:50%;border:2px solid rgba(46,196,182,.3);background:rgba(46,196,182,.06);display:flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:22px}
.succ h2{font-family:var(--fd);font-size:25px;font-weight:800;margin-bottom:10px}
.succ p{font-size:14px;color:var(--t2);max-width:340px;line-height:1.8;margin-bottom:26px}

@media(max-width:680px){
  .ep{grid-template-columns:1fr}.ep-r{display:none}
  .tf-hero{padding:36px 20px}.tf-side{display:none}
  .tf-content{padding:22px 18px}.tf-foot{padding:12px 18px}
  .fgrid.c2,.sg{grid-template-columns:1fr}
  .av-card{flex-direction:column;text-align:center}
  .nav,.sw-bar{padding-left:16px;padding-right:16px}
}
`;

const SOCIALS = [
  { k:"instagram", ic:"📷", ph:"instagram.com/handle" },
  { k:"facebook",  ic:"💬", ph:"facebook.com/profile" },
  { k:"linkedin",  ic:"💼", ph:"linkedin.com/in/name" },
  { k:"x",         ic:"✕",  ph:"x.com/handle" },
  { k:"github",    ic:"⌥",  ph:"github.com/username" },
  { k:"website",   ic:"⊕",  ph:"https://yoursite.com" },
];

const STEPS = [
  { id:0, ic:"◎", label:"Profile",   sub:"Identity & photo" },
  { id:1, ic:"◈", label:"Expertise", sub:"Skills & background" },
  { id:2, ic:"◉", label:"Social",    sub:"Links & presence" },
];

function E401() {
  return (
    <div className="ep e401">
      <div className="ep-l">
        <div className="ep-glow" style={{width:440,height:440,background:"radial-gradient(circle,rgba(233,69,96,1),transparent)",top:-120,left:-100}}/>
        <div className="ep-tag">HTTP Error</div>
        <div className="ep-num">401</div>
        <h2 className="ep-title">Unauthorized Access</h2>
        <p className="ep-desc">You don't have permission to view this resource. Valid authentication credentials are required to proceed.</p>
        <div className="ep-acts">
          <button className="bf">Sign In →</button>
          <button className="bo">Go Home</button>
        </div>
      </div>
      <div className="ep-r">
        <div className="ic">
          <div className="ic-hd">Request Details</div>
          <div className="ic-row"><span className="ik">Status</span><span className="iv"><span className="pill p-r">401 Unauthorized</span></span></div>
          <div className="ic-row"><span className="ik">Reason</span><span className="iv">Token missing</span></div>
          <div className="ic-row"><span className="ik">Action</span><span className="iv">Authenticate</span></div>
          <div className="ic-row"><span className="ik">Time</span><span className="iv">{new Date().toLocaleTimeString()}</span></div>
        </div>
        <p className="ep-note">Need access? <a>Reset your password</a> or <a>contact our support team</a>.</p>
      </div>
    </div>
  );
}

function E404() {
  return (
    <div className="ep e404">
      <div className="ep-l">
        <div className="ep-glow" style={{width:440,height:440,background:"radial-gradient(circle,rgba(0,180,216,1),transparent)",top:-100,left:-120}}/>
        <div className="ep-tag">HTTP Error</div>
        <div className="ep-num">404</div>
        <h2 className="ep-title">Page Not Found</h2>
        <p className="ep-desc">The page you were looking for doesn't exist. It may have been moved, deleted, or the URL could be incorrect.</p>
        <div className="ep-acts">
          <button className="bf">Back to Home</button>
          <button className="bo">Browse Courses</button>
        </div>
      </div>
      <div className="ep-r">
        <div className="ic">
          <div className="ic-hd">Request Details</div>
          <div className="ic-row"><span className="ik">Status</span><span className="iv"><span className="pill p-t">404 Not Found</span></span></div>
          <div className="ic-row"><span className="ik">Reason</span><span className="iv">Resource missing</span></div>
          <div className="ic-row"><span className="ik">Suggestion</span><span className="iv">Check the URL</span></div>
          <div className="ic-row"><span className="ik">Time</span><span className="iv">{new Date().toLocaleTimeString()}</span></div>
        </div>
        <p className="ep-note">Try <a>searching for a course</a> or go back to the <a>homepage</a>.</p>
      </div>
    </div>
  );
}

function TrainerForm() {
  const [tab, setTab] = useState(0);
  const [done, setDone] = useState(false);
  const [xi, setXi] = useState("");
  const [prev, setPrev] = useState(null);
  const fileRef = useRef();
  const [form, setForm] = useState({
    name:"", email:"", bio:"", exp:5,
    expertise:[],
    instagram:"", facebook:"", linkedin:"", x:"", github:"", website:"",
  });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const addTag = e => {
    if ((e.key==="Enter"||e.key===",") && xi.trim()) {
      e.preventDefault();
      const t = xi.trim().replace(/,$/,"");
      if (t && !form.expertise.includes(t)) set("expertise",[...form.expertise,t]);
      setXi("");
    }
  };
  const onFile = e => { const f=e.target.files[0]; if(f) setPrev(URL.createObjectURL(f)); };
  const d0 = form.name && form.email;
  const d1 = form.expertise.length>0 && form.bio.length>20;
  const pct = Math.round(([d0,d1,true].filter(Boolean).length/3)*100);

  if (done) return (
    <div className="tf-wrap">
      <div className="tf-hero" style={{padding:"30px 64px"}}>
        <div className="hbadge">✦ Trainer Program</div>
      </div>
      <div className="succ">
        <div className="succ-ring">✓</div>
        <h2>Application Received!</h2>
        <p>Our team will review your profile and respond within 3–5 business days via email with next steps.</p>
        <button className="btn-nx" onClick={()=>{setDone(false);setTab(0);}}>Submit Another</button>
      </div>
    </div>
  );

  return (
    <div className="tf-wrap">
      <div className="tf-hero">
        <div className="tf-hero-in">
          <div className="hbadge">✦ Trainer Program</div>
          <h1>Teach What You Know.<br/><i>Earn What You Deserve.</i></h1>
          <p>Share your expertise with thousands of eager learners worldwide. Set your own pace and income.</p>
        </div>
      </div>
      <div className="tf-body">
        <div className="tf-side">
          <div className="slbl">Steps</div>
          {STEPS.map(s => (
            <button key={s.id} className={`stab${tab===s.id?" on":""}`} onClick={()=>setTab(s.id)}>
              <div className="stab-ic">{s.ic}</div>
              <div className="stab-tx"><span>{s.label}</span><small>{s.sub}</small></div>
              {[d0,d1,true][s.id] && tab!==s.id && <span className="stab-done">✓</span>}
            </button>
          ))}
          <div className="tf-prog">
            <div className="tp-l">Completion</div>
            <div className="tp-b"><div className="tp-f" style={{width:`${pct}%`}}/></div>
            <div className="tp-n">{pct}<span style={{fontSize:13,fontWeight:400,color:"var(--t3)"}}>%</span></div>
          </div>
        </div>

        <div className="tf-main">
          <div className="tf-content">

            {tab===0 && <>
              <div className="sec-hd"><h2>Personal Profile</h2><p>Your public identity shown to learners.</p></div>

              {/* CIRCLE AVATAR */}
              <div className="av-card">
                <div className="av-wrap">
                  <div className="av-circle" onClick={()=>fileRef.current?.click()}>
                    {prev
                      ? <img src={prev} alt="Profile"/>
                      : <div className="av-empty"><span>⊕</span><p>Photo</p></div>
                    }
                    <input ref={fileRef} type="file" accept="image/*" className="av-file" onChange={onFile}/>
                  </div>
                  <div className="av-badge" onClick={()=>fileRef.current?.click()}>✎</div>
                </div>
                <div className="av-info">
                  <h4>{prev ? "Photo uploaded ✓" : "Upload a profile photo"}</h4>
                  <p>A clear headshot builds trust with learners.<br/>JPG, PNG or WEBP · max 5 MB.</p>
                  <button className="av-btn" onClick={()=>fileRef.current?.click()}>
                    ⊕ {prev?"Change photo":"Choose file"}
                  </button>
                </div>
              </div>

              <div className="fgrid c2">
                <div className="fg">
                  <label className="fl">Full Name <em>*</em></label>
                  <input className="fi" placeholder="Sarah Chen" value={form.name} onChange={e=>set("name",e.target.value)}/>
                </div>
                <div className="fg">
                  <label className="fl">Email <em>*</em></label>
                  <input className="fi" type="email" placeholder="you@example.com" value={form.email} onChange={e=>set("email",e.target.value)}/>
                </div>
              </div>
            </>}

            {tab===1 && <>
              <div className="sec-hd"><h2>Expertise & Experience</h2><p>Highlight your skills and professional background.</p></div>
              <div className="fgrid" style={{marginBottom:16}}>
                <div className="fg">
                  <label className="fl">Areas of Expertise <em>*</em></label>
                  <div className="xw">
                    <div className="xtags">
                      {form.expertise.map(t=>(
                        <span key={t} className="xtag">{t}
                          <button onClick={()=>set("expertise",form.expertise.filter(x=>x!==t))}>×</button>
                        </span>
                      ))}
                    </div>
                    <input className="xi" placeholder="Type skill + Enter  (e.g. React, Python, UI/UX…)" value={xi} onChange={e=>setXi(e.target.value)} onKeyDown={addTag}/>
                  </div>
                  <span className="fh">Press Enter or comma to add each tag</span>
                </div>
              </div>
              <div className="fgrid" style={{marginBottom:16}}>
                <div className="fg">
                  <label className="fl">Years of Experience <em>*</em></label>
                  <div className="rr">
                    <input type="range" min={0} max={30} step={1} className="rng" value={form.exp} onChange={e=>set("exp",Number(e.target.value))}/>
                    <div className="rv">{form.exp}<small> yr</small></div>
                  </div>
                </div>
              </div>
              <div className="fgrid">
                <div className="fg">
                  <label className="fl">Bio <em>*</em></label>
                  <textarea className="ft" placeholder="Describe your background, teaching style, and what learners will gain from your courses…" value={form.bio} onChange={e=>set("bio",e.target.value)} maxLength={600}/>
                  <div className="cc">{form.bio.length} / 600</div>
                </div>
              </div>
            </>}

            {tab===2 && <>
              <div className="sec-hd"><h2>Social & Online Presence</h2><p>All optional — more links = more learner trust.</p></div>
              <div className="sg">
                {SOCIALS.map(s=>(
                  <div className="fg" key={s.k}>
                    <label className="fl" style={{textTransform:"capitalize"}}>{s.k}</label>
                    <div className="si">
                      <div className="sic">{s.ic}</div>
                      <input className="sin" placeholder={s.ph} value={form[s.k]} onChange={e=>set(s.k,e.target.value)}/>
                    </div>
                  </div>
                ))}
              </div>
            </>}
          </div>

          <div className="tf-foot">
            <span className="fst">Step <b>{tab+1}</b> of <b>3</b></span>
            <div style={{display:"flex",gap:8}}>
              {tab>0 && <button className="btn-bk" onClick={()=>setTab(t=>t-1)}>← Back</button>}
              {tab<2
                ? <button className="btn-nx" onClick={()=>setTab(t=>t+1)}>Continue →</button>
                : <button className="btn-sb" onClick={()=>setDone(true)}>Submit Application ✓</button>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("form");
  return (
    <>
      <style>{CSS}</style>
      <nav className="nav">
        <div className="logo">Learn<b>Up</b></div>
        <ul className="nav-mid"><li><a href="#">Courses</a></li><li><a href="#">Community</a></li><li><a href="#">Blog</a></li></ul>
        <div className="nav-r"><button className="ng">Log In</button><button className="na">Sign Up Free</button></div>
      </nav>
      <div className="sw-bar">
        {[{id:"form",l:"Become a Trainer"},{id:"401",l:"401 Unauthorized"},{id:"404",l:"404 Not Found"}].map(p=>(
          <button key={p.id} className={`sw${page===p.id?" on":""}`} onClick={()=>setPage(p.id)}>{p.l}</button>
        ))}
      </div>
      {page==="401" && <E401/>}
      {page==="404" && <E404/>}
      {page==="form" && <TrainerForm/>}
    </>
  );
}
