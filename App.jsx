import { useState, useEffect, useCallback } from "react";

// ─── TEAM LOGINS ─────────────────────────────────────────────────────────────
// Change these passwords before going live
const USERS = [
  { name: "Director",  password: "pmk-director",  role: "admin"   },
  { name: "Rivki",     password: "pmk-rivki",     role: "sales"   },
  { name: "Zara",      password: "pmk-zara",      role: "design"  },
  { name: "Ephraim",   password: "pmk-ephraim",   role: "orders"  },
  { name: "Yonatan",   password: "pmk-yonatan",   role: "orders"  },
  { name: "Shmuly",    password: "pmk-shmuly",    role: "site"    },
  { name: "Duli",      password: "pmk-duli",      role: "fitter"  },
  { name: "Andrei",    password: "pmk-andrei",    role: "fitter"  },
  { name: "Nicolae",   password: "pmk-nicolae",   role: "fitter"  },
  { name: "Leon",      password: "pmk-leon",      role: "delivery"},
];

// ─── BRAND ───────────────────────────────────────────────────────────────────
const C = {
  blue:"#2D6A9F", blueDk:"#1A4D7A", blueLt:"#E8F2FB", blueXlt:"#F4F8FC",
  slate:"#334155", slateLt:"#64748B", border:"#CBD5E1", bg:"#F8FAFC",
  white:"#FFFFFF", green:"#16A34A", greenLt:"#DCFCE7",
  amber:"#D97706", amberLt:"#FEF3C7", red:"#DC2626", redLt:"#FEE2E2",
  purple:"#7C3AED", purpleLt:"#EDE9FE", teal:"#0D9488", tealLt:"#CCFBF1",
};

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const ITEM_CATS  = ["Carcasses","Doors","Appliances","Worktop","Sink & Tap","Handles","LED Lighting","Other"];
const REM_STATUS = ["Open","In Progress","Resolved"];
const STAGES     = ["Design","Quoting","Signed Off","Ordered","On Site","Complete"];
const SUPPLIERS  = ["Orb Interiors","Finsa","BA Components","Other"];
const TEAM       = ["Director","Rivki","Zara","Ephraim","Yonatan","Shmuly","Duli","Andrei","Nicolae","Leon"];
const SOURCES    = ["Referral","Existing Client","LinkedIn","Website","Cold Call","Other"];
const JOB_TYPES  = ["Private Home","Development / Multi-Unit"];

// ─── SEED DATA ────────────────────────────────────────────────────────────────
const SEED = {
  projects:[
    {id:"p1",name:"Midgard – Danesgate",client:"Midgard",address:"Danesgate, Stevenage",flats:84,stage:"On Site",jobType:"Development / Multi-Unit",assignedTo:"Director",source:"Referral",createdAt:"2026-03-01"},
    {id:"p2",name:"Paragon House",client:"Paragon",address:"Paragon House, London",flats:73,stage:"Ordered",jobType:"Development / Multi-Unit",assignedTo:"Director",source:"Referral",createdAt:"2025-11-01"},
    {id:"p3",name:"Benji Cowen – Batram",client:"Benji Cowen",address:"Batram Road",flats:1,stage:"Complete",jobType:"Private Home",assignedTo:"Rivki",source:"Existing Client",createdAt:"2026-01-10"},
  ],
  flats:[
    {id:"f1",projectId:"p1",number:"1",notes:"Corner unit, extra worktop run"},
    {id:"f2",projectId:"p1",number:"2",notes:""},
    {id:"f3",projectId:"p1",number:"3",notes:"Accessible kitchen – low units"},
    {id:"f4",projectId:"p2",number:"1",notes:""},
    {id:"f5",projectId:"p3",number:"1",notes:""},
  ],
  items:[
    {id:"i1",flatId:"f1",projectId:"p1",category:"Carcasses",description:"18mm Egger White",supplier:"Orb Interiors",ordered:true,orderedDate:"2026-03-15",orderedBy:"Ephraim",costPrice:1240,salePrice:1800,expectedDelivery:"2026-04-05",delivered:true,deliveredDate:"2026-04-07",signedBy:"Leon",installed:true,installedBy:"Duli",installedDate:"2026-04-10",notes:""},
    {id:"i2",flatId:"f1",projectId:"p1",category:"Doors",description:"Gloss White Slab",supplier:"BA Components",ordered:true,orderedDate:"2026-03-15",orderedBy:"Ephraim",costPrice:890,salePrice:1400,expectedDelivery:"2026-04-10",delivered:true,deliveredDate:"2026-04-10",signedBy:"Leon",installed:true,installedBy:"Duli",installedDate:"2026-04-12",notes:""},
    {id:"i3",flatId:"f1",projectId:"p1",category:"Worktop",description:"Tectonica Matt 3m",supplier:"Other",ordered:true,orderedDate:"2026-03-20",orderedBy:"Yonatan",costPrice:180,salePrice:320,expectedDelivery:"2026-04-08",delivered:false,deliveredDate:"",signedBy:"",installed:false,installedBy:"",installedDate:"",notes:"Chasing supplier"},
    {id:"i4",flatId:"f1",projectId:"p1",category:"Appliances",description:"Bosch HHF113BA0B Oven",supplier:"Other",ordered:true,orderedDate:"2026-03-18",orderedBy:"Yonatan",costPrice:229,salePrice:380,expectedDelivery:"2026-04-02",delivered:true,deliveredDate:"2026-04-03",signedBy:"Shmuly",installed:false,installedBy:"",installedDate:"",notes:""},
    {id:"i5",flatId:"f2",projectId:"p1",category:"Carcasses",description:"18mm Egger White",supplier:"Orb Interiors",ordered:true,orderedDate:"2026-03-15",orderedBy:"Ephraim",costPrice:1180,salePrice:1720,expectedDelivery:"2026-04-05",delivered:true,deliveredDate:"2026-04-07",signedBy:"Leon",installed:false,installedBy:"",installedDate:"",notes:""},
    {id:"i6",flatId:"f2",projectId:"p1",category:"Doors",description:"Gloss White Slab",supplier:"BA Components",ordered:true,orderedDate:"2026-03-15",orderedBy:"Ephraim",costPrice:840,salePrice:1350,expectedDelivery:"2026-04-10",delivered:false,deliveredDate:"",signedBy:"",installed:false,installedBy:"",installedDate:"",notes:""},
    {id:"i7",flatId:"f2",projectId:"p1",category:"Sink & Tap",description:"CO 780.480 + UK.AR421",supplier:"Other",ordered:false,orderedDate:"",orderedBy:"",costPrice:0,salePrice:0,expectedDelivery:"",delivered:false,deliveredDate:"",signedBy:"",installed:false,installedBy:"",installedDate:"",notes:"Awaiting client confirmation"},
  ],
  remedials:[
    {id:"r1",projectId:"p1",flatId:"f1",description:"Door hinge loose – bottom right corner",reportedBy:"Shmuly",reportedDate:"2026-04-15",reportedVia:"WhatsApp",status:"In Progress",assignedTo:"Duli",resolvedDate:"",notes:"Returning 18 Apr",photos:[]},
    {id:"r2",projectId:"p1",flatId:"f2",description:"Worktop join gap at corner – needs silicon",reportedBy:"Tenant",reportedDate:"2026-04-18",reportedVia:"Email",status:"Open",assignedTo:"Andrei",resolvedDate:"",notes:"",photos:[]},
  ],
  briefs:{},
  invoices:[
    {id:"xi1",projectId:"p1",xeroId:"INV-0042",reference:"Midgard – Danesgate – Deposit",amount:80000,paid:80000,due:0,status:"PAID",date:"2026-01-15",dueDate:"2026-02-15"},
    {id:"xi2",projectId:"p1",xeroId:"INV-0058",reference:"Midgard – Danesgate – Stage 2",amount:120000,paid:0,due:120000,status:"OVERDUE",date:"2026-03-01",dueDate:"2026-04-01"},
    {id:"xi3",projectId:"p2",xeroId:"INV-0051",reference:"Paragon House – Deposit",amount:52000,paid:52000,due:0,status:"PAID",date:"2026-02-01",dueDate:"2026-03-01"},
    {id:"xi4",projectId:"p2",xeroId:"INV-0063",reference:"Paragon House – Stage 2",amount:78000,paid:40000,due:38000,status:"PARTIAL",date:"2026-04-01",dueDate:"2026-05-01"},
    {id:"xi5",projectId:"p3",xeroId:"INV-0039",reference:"Benji Cowen – Full",amount:2215,paid:2215,due:0,status:"PAID",date:"2026-01-10",dueDate:"2026-01-25"},
  ],
};

// ─── STORAGE (localStorage) ───────────────────────────────────────────────────
const useStore = (key, init) => {
  const [data, setData] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : init;
    } catch { return init; }
  });
  const save = useCallback(val => {
    setData(val);
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }, [key]);
  return [data, save];
};

// ─── UTILS ────────────────────────────────────────────────────────────────────
const uid   = () => Math.random().toString(36).slice(2, 9);
const fmt   = d  => d ? new Date(d).toLocaleDateString("en-GB", {day:"2-digit",month:"short",year:"numeric"}) : "—";
const today = () => new Date().toISOString().slice(0, 10);
const £     = n  => n != null && n !== "" ? `£${Number(n).toLocaleString("en-GB")}` : "—";

// ─── UI PRIMITIVES ────────────────────────────────────────────────────────────
const Badge = ({label, color="blue"}) => {
  const m = {
    blue:  {bg:C.blueLt,   tx:C.blueDk},
    green: {bg:C.greenLt,  tx:C.green},
    amber: {bg:C.amberLt,  tx:C.amber},
    red:   {bg:C.redLt,    tx:C.red},
    grey:  {bg:"#F1F5F9",  tx:C.slateLt},
    purple:{bg:C.purpleLt, tx:C.purple},
    teal:  {bg:C.tealLt,   tx:C.teal},
  };
  const s = m[color] || m.blue;
  return <span style={{background:s.bg,color:s.tx,padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:600,whiteSpace:"nowrap"}}>{label}</span>;
};

const stageColor = s => ({Design:"grey",Quoting:"purple","Signed Off":"blue",Ordered:"amber","On Site":"amber",Complete:"green"}[s] || "grey");
const itemSC = i => !i.ordered?"grey":!i.delivered?"amber":!i.installed?"blue":"green";
const itemSL = i => !i.ordered?"Not Ordered":!i.delivered?"Ordered":!i.installed?"Delivered":"Installed";
const remC   = s => ({Open:"red","In Progress":"amber",Resolved:"green"}[s] || "grey");
const invC   = s => ({PAID:"green",OVERDUE:"red",PARTIAL:"amber",AUTHORISED:"blue"}[s] || "grey");

const inp = {width:"100%",padding:"8px 10px",borderRadius:6,border:`1px solid ${C.border}`,fontSize:13,color:C.slate,outline:"none",background:C.white,boxSizing:"border-box",fontFamily:"inherit"};

const Field = ({label, children, col, required}) => (
  <div style={col ? {gridColumn:`span ${col}`} : {}}>
    <label style={{display:"block",fontSize:11,fontWeight:600,color:C.slateLt,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.05em"}}>
      {label}{required && <span style={{color:C.red,marginLeft:2}}>*</span>}
    </label>
    {children}
  </div>
);

const Inp = p => <input style={inp} {...p} />;
const Sel = ({options, value, onChange, ...p}) => (
  <select style={inp} value={value} onChange={onChange} {...p}>
    {options.map(o => <option key={o}>{o}</option>)}
  </select>
);

const Btn = ({children, onClick, variant="primary", small, disabled, full}) => {
  const s = {
    primary:   {background:C.blue,  color:C.white, border:"none"},
    secondary: {background:C.white, color:C.blue,  border:`1px solid ${C.blue}`},
    danger:    {background:C.white, color:C.red,   border:`1px solid ${C.red}`},
    ghost:     {background:"transparent", color:C.slateLt, border:"none"},
    teal:      {background:C.teal,  color:C.white, border:"none"},
  };
  return (
    <button onClick={onClick} disabled={disabled}
      style={{...s[variant],padding:small?"5px 12px":"8px 18px",borderRadius:6,fontSize:small?12:13,
        fontWeight:600,cursor:disabled?"not-allowed":"pointer",opacity:disabled?0.5:1,
        display:"inline-flex",alignItems:"center",gap:6,
        width:full?"100%":"auto",justifyContent:"center",fontFamily:"inherit"}}>
      {children}
    </button>
  );
};

const Modal = ({title, onClose, children, wide, wider}) => (
  <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.45)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div style={{background:C.white,borderRadius:12,width:"100%",maxWidth:wider?900:wide?700:520,maxHeight:"92vh",overflow:"auto",boxShadow:"0 20px 60px rgba(0,0,0,0.25)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 22px 14px",borderBottom:`1px solid ${C.border}`,position:"sticky",top:0,background:C.white,zIndex:1}}>
        <h2 style={{margin:0,fontSize:16,fontWeight:700,color:C.slate}}>{title}</h2>
        <button onClick={onClose} style={{background:"none",border:"none",fontSize:22,cursor:"pointer",color:C.slateLt,lineHeight:1,fontFamily:"inherit"}}>×</button>
      </div>
      <div style={{padding:22}}>{children}</div>
    </div>
  </div>
);

const grid = c => ({display:"grid",gridTemplateColumns:c,gap:14});

const ProgBar = ({value, max, color=C.blue}) => {
  const p = max > 0 ? Math.round(value / max * 100) : 0;
  return (
    <div style={{display:"flex",alignItems:"center",gap:8}}>
      <div style={{flex:1,height:5,background:C.border,borderRadius:3,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${p}%`,background:color,borderRadius:3,transition:"width .3s"}}/>
      </div>
      <span style={{fontSize:11,color:C.slateLt,minWidth:28,textAlign:"right"}}>{p}%</span>
    </div>
  );
};

const thSt = {padding:"8px 11px",fontSize:10,fontWeight:700,color:C.slateLt,textAlign:"left",textTransform:"uppercase",letterSpacing:"0.04em",whiteSpace:"nowrap",background:C.blueXlt};
const TH = ({cols}) => <thead><tr>{cols.map(c=><th key={c} style={thSt}>{c}</th>)}</tr></thead>;

// ─── BRIEF SECTIONS ───────────────────────────────────────────────────────────
const BRIEF_PRIVATE = [
  { id:"client", title:"Client & Contact", icon:"👤",
    fields:[
      {id:"clientName",     label:"Client Name",              type:"text",    required:true},
      {id:"clientPhone",    label:"Phone Number",             type:"text"},
      {id:"clientEmail",    label:"Email Address",            type:"text"},
      {id:"budget",         label:"Client Budget (£)",        type:"number",  required:true},
      {id:"timeline",       label:"Required Completion Date", type:"date"},
      {id:"source",         label:"How did they find us?",    type:"select",  options:SOURCES},
      {id:"styleInspo",     label:"Style Inspiration",        type:"textarea",note:"Instagram refs, Pinterest boards, magazine images they like"},
      {id:"styleDislikes",  label:"What they definitely DON'T want", type:"textarea"},
      {id:"household",      label:"Who lives in the house?",  type:"textarea",note:"Young children, elderly, accessibility needs, pets"},
    ]},
  { id:"site", title:"Site & Access", icon:"📍",
    fields:[
      {id:"address",        label:"Full Address",             type:"text",    required:true},
      {id:"accessNotes",    label:"Access Arrangements",      type:"textarea",note:"Key collection, entry codes, parking, site hours"},
      {id:"parking",        label:"Parking Available?",       type:"yesno"},
      {id:"floorLevel",     label:"Floor Level",              type:"text",    note:"Ground / 1st / 2nd etc."},
      {id:"liftAvailable",  label:"Lift Available?",          type:"yesno"},
    ]},
  { id:"room", title:"Room Dimensions", icon:"📐",
    fields:[
      {id:"roomWidth",      label:"Room Width (mm)",          type:"number",  required:true},
      {id:"roomLength",     label:"Room Length (mm)",         type:"number",  required:true},
      {id:"ceilingHeight",  label:"Ceiling Height (mm)",      type:"number",  required:true},
      {id:"layoutType",     label:"Kitchen Layout",           type:"select",  options:["Galley","L-Shape","U-Shape","Island","Straight run","Other"]},
      {id:"windowPositions",label:"Windows",                  type:"textarea",note:"Positions & approximate sizes"},
      {id:"doorPositions",  label:"Doors",                    type:"textarea",note:"Positions and which way they open"},
      {id:"radiatorPos",    label:"Radiators / Obstructions", type:"textarea"},
      {id:"archDrawings",   label:"Architect / Builder Drawings Available?", type:"yesno"},
      {id:"structuralWork", label:"Structural Work Required?",type:"yesno",   note:"Walls removed, RSJs etc."},
      {id:"structuralNotes",label:"Structural Notes",         type:"textarea"},
    ]},
  { id:"services", title:"Plumbing, Gas & Electrical", icon:"🔌",
    fields:[
      {id:"plumberAppointed",   label:"Plumber Appointed?",      type:"yesno"},
      {id:"plumberName",        label:"Plumber Name / Company",   type:"text"},
      {id:"electricianAppointed",label:"Electrician Appointed?", type:"yesno"},
      {id:"electricianName",    label:"Electrician Name",         type:"text"},
      {id:"gasAppointed",       label:"Gas Engineer Appointed?",  type:"yesno"},
      {id:"currentSinkPos",     label:"Current Sink Position",    type:"textarea"},
      {id:"sinkMoving",         label:"Is Sink Moving?",          type:"yesno"},
      {id:"gasCooker",          label:"Gas or Electric Cooking?", type:"select",options:["Electric (induction)","Electric (ceramic)","Gas","Dual fuel","TBC"]},
      {id:"consumerUnit",       label:"Consumer Unit Location",   type:"text"},
      {id:"socketPositions",    label:"Existing Sockets",         type:"textarea",note:"Positions and count"},
      {id:"additionalSockets",  label:"Additional Sockets Needed?",type:"yesno"},
      {id:"underfloorHeating",  label:"Underfloor Heating?",      type:"yesno"},
    ]},
  { id:"appliances", title:"Appliances", icon:"🍳",
    fields:[
      {id:"hasOven",        label:"Oven",                    type:"appliance"},
      {id:"hasHob",         label:"Hob",                     type:"appliance"},
      {id:"hasHood",        label:"Extractor Hood",          type:"appliance",note:"Wall, ceiling, canopy or recirculating?"},
      {id:"hoodBoxedIn",    label:"Hood Boxed In?",          type:"yesno"},
      {id:"hasMicrowave",   label:"Microwave",               type:"appliance"},
      {id:"hasFridge",      label:"Fridge / Fridge-Freezer", type:"appliance"},
      {id:"hasDishwasher",  label:"Dishwasher",              type:"appliance"},
      {id:"hasWasherDryer", label:"Washer / Washer-Dryer",   type:"appliance"},
      {id:"hasWinecooler",  label:"Wine Cooler",             type:"appliance"},
      {id:"applianceBrand", label:"Brand Preference",        type:"text",     note:"e.g. Bosch, Siemens, Miele, or no preference"},
      {id:"applianceNotes", label:"Other Appliance Notes",   type:"textarea"},
    ]},
  { id:"finishes", title:"Finishes & Style", icon:"🎨",
    fields:[
      {id:"doorStyle",       label:"Door Style",              type:"text",    required:true, note:"Slab, Shaker, Handleless, Raised panel etc."},
      {id:"doorColour",      label:"Door Colour / Finish",    type:"text",    required:true},
      {id:"doorSupplier",    label:"Door Supplier",           type:"select",  options:["Egger","Kronospan","BA Components","Other","TBC"]},
      {id:"handleStyle",     label:"Handle Style",            type:"text",    note:"Bar, knob, cup, handleless J-pull, G-rail"},
      {id:"handleFinish",    label:"Handle Finish",           type:"text",    note:"Matt black, brushed brass, chrome etc."},
      {id:"worktopMaterial", label:"Worktop Material",        type:"select",  options:["Laminate","Quartz","Granite","Solid Wood","Dekton","Corian","TBC"]},
      {id:"worktopColour",   label:"Worktop Colour / Model",  type:"text"},
      {id:"worktopThickness",label:"Worktop Thickness",       type:"select",  options:["38mm","20mm","12mm","Custom","TBC"]},
      {id:"upstandIncluded", label:"Upstand / Splashback Included?", type:"yesno"},
      {id:"upstandStyle",    label:"Upstand Style",           type:"text"},
      {id:"ledLighting",     label:"LED Lighting?",           type:"yesno"},
      {id:"ledSpec",         label:"LED Spec",                type:"text",    note:"Under-cabinet, plinth, pelmet, colour temp"},
      {id:"flooringIncluded",label:"Flooring in Scope?",      type:"yesno"},
    ]},
  { id:"sink", title:"Sink & Tap", icon:"🚿",
    fields:[
      {id:"sinkModel",      label:"Sink Preference",         type:"text"},
      {id:"sinkMaterial",   label:"Sink Material",           type:"select",  options:["Stainless Steel","Ceramic","Composite","TBC"]},
      {id:"sinkBowls",      label:"Bowl Config",             type:"select",  options:["Single","Double","1.5 Bowl","TBC"]},
      {id:"tapStyle",       label:"Tap Style",               type:"select",  options:["Monobloc Mixer","Boiling Water","Pull-Out Spray","Separate Hot/Cold","TBC"]},
      {id:"tapFinish",      label:"Tap Finish",              type:"select",  options:["Chrome","Brushed Nickel","Matt Black","Brushed Gold","TBC"]},
    ]},
  { id:"scope", title:"Scope & Logistics", icon:"📦",
    fields:[
      {id:"wasteRemoval",         label:"Waste Removal Included?",     type:"yesno"},
      {id:"existingKitchenRemoval",label:"Remove Existing Kitchen?",   type:"yesno"},
      {id:"plinthsIncluded",      label:"Plinths Included?",           type:"yesno"},
      {id:"corbels",              label:"Corbels / Decorative Panels?", type:"yesno"},
      {id:"softClose",            label:"Soft-Close Hinges & Runners?",type:"yesno"},
      {id:"cornicesPelmet",       label:"Cornices / Pelmets?",         type:"yesno"},
      {id:"glassUnits",           label:"Glass Units / Display Cabinets?",type:"yesno"},
      {id:"islandIncluded",       label:"Island Included?",            type:"yesno"},
      {id:"breakfastBar",         label:"Breakfast Bar / Overhang?",   type:"yesno"},
      {id:"otherScope",           label:"Other Scope Notes",           type:"textarea"},
    ]},
  { id:"signoff", title:"Sign-Off", icon:"✍️",
    fields:[
      {id:"briefPresentedDate",label:"Brief Presented to Client",     type:"date"},
      {id:"clientSignedOff",  label:"Client Confirmed Brief?",        type:"yesno"},
      {id:"nextStep",         label:"Next Step",                      type:"select",options:["Zara to design","Quote to prepare","Site survey needed","Awaiting decision","Other"]},
      {id:"internalNotes",    label:"Internal Notes",                 type:"textarea",note:"Not shared with client"},
    ]},
];

const BRIEF_DEV = [
  { id:"client", title:"Client & Contact", icon:"👤",
    fields:[
      {id:"clientName",       label:"Developer / Client Name",        type:"text",    required:true},
      {id:"clientPhone",      label:"Phone Number",                   type:"text"},
      {id:"clientEmail",      label:"Email Address",                  type:"text"},
      {id:"archContact",      label:"Architect Contact",              type:"text"},
      {id:"qsContact",        label:"Quantity Surveyor Contact",      type:"text"},
      {id:"mainContractor",   label:"Main Contractor",                type:"text"},
      {id:"onSiteManager",    label:"On-Site Manager",                type:"text"},
      {id:"source",           label:"How did they find us?",          type:"select",  options:SOURCES},
      {id:"budget",           label:"Contract Value (£)",             type:"number",  required:true},
    ]},
  { id:"site", title:"Site & Access", icon:"📍",
    fields:[
      {id:"address",          label:"Site Address",                   type:"text",    required:true},
      {id:"accessNotes",      label:"Access Arrangements",            type:"textarea",note:"Site hours, entry process, signing-in procedure"},
      {id:"parking",          label:"Parking / Loading Bay?",         type:"yesno"},
      {id:"liftAvailable",    label:"Materials Hoist / Lift?",        type:"yesno"},
      {id:"siteInduction",    label:"Site Induction Required?",       type:"yesno"},
    ]},
  { id:"units", title:"Units & Phases", icon:"🏗",
    fields:[
      {id:"totalUnits",       label:"Total Number of Units",          type:"number",  required:true},
      {id:"unitTypeSplit",    label:"Unit Type Split",                type:"textarea",note:"e.g. 20 x 1-bed, 40 x 2-bed, 24 x 3-bed"},
      {id:"numPhases",        label:"Number of Phases",               type:"number"},
      {id:"phaseNotes",       label:"Phase Dates & Unit Numbers",     type:"textarea"},
      {id:"startDate",        label:"First Kitchen Required",         type:"date"},
      {id:"completionDate",   label:"Full Site Completion Date",      type:"date"},
    ]},
  { id:"spec", title:"Standard Specification", icon:"📋",
    fields:[
      {id:"standardSpec",     label:"Standard Spec Sheet Available?", type:"yesno"},
      {id:"specRef",          label:"Spec Document Reference",        type:"text"},
      {id:"doorStyle",        label:"Door Style",                     type:"text",    required:true},
      {id:"doorColour",       label:"Door Colour / Finish",           type:"text",    required:true},
      {id:"doorSupplier",     label:"Door Supplier",                  type:"select",  options:["Egger","Kronospan","BA Components","Other","TBC"]},
      {id:"handleStyle",      label:"Handle Style",                   type:"text"},
      {id:"worktopMaterial",  label:"Worktop Material",               type:"select",  options:["Laminate","Quartz","Granite","Solid Wood","Dekton","TBC"]},
      {id:"worktopColour",    label:"Worktop Colour / Model",         type:"text"},
      {id:"upstandIncluded",  label:"Upstand Included?",              type:"yesno"},
      {id:"ledLighting",      label:"LED Lighting?",                  type:"yesno"},
    ]},
  { id:"appliances", title:"Standard Appliances", icon:"🍳",
    fields:[
      {id:"hasOven",          label:"Oven",                           type:"appliance"},
      {id:"hasHob",           label:"Hob",                           type:"appliance"},
      {id:"hasHood",          label:"Extractor Hood",                 type:"appliance"},
      {id:"hasMicrowave",     label:"Microwave",                      type:"appliance"},
      {id:"hasFridge",        label:"Fridge / Fridge-Freezer",        type:"appliance"},
      {id:"hasDishwasher",    label:"Dishwasher",                     type:"appliance"},
      {id:"hasWasherDryer",   label:"Washer / Washer-Dryer",          type:"appliance"},
      {id:"applianceBrand",   label:"Brand / Spec",                   type:"text"},
      {id:"applianceNotes",   label:"Notes",                          type:"textarea"},
    ]},
  { id:"sink", title:"Sink & Tap", icon:"🚿",
    fields:[
      {id:"sinkModel",        label:"Sink Model / Spec",              type:"text"},
      {id:"sinkBowls",        label:"Bowl Config",                    type:"select",  options:["Single","Double","1.5 Bowl","TBC"]},
      {id:"tapStyle",         label:"Tap Style",                      type:"select",  options:["Monobloc Mixer","Boiling Water","Pull-Out Spray","TBC"]},
      {id:"tapFinish",        label:"Tap Finish",                     type:"select",  options:["Chrome","Brushed Nickel","Matt Black","TBC"]},
    ]},
  { id:"services", title:"Services & Builders Work", icon:"🔌",
    fields:[
      {id:"gasCooker",        label:"Gas or Electric Cooking?",       type:"select",  options:["Electric (induction)","Electric (ceramic)","Gas","Dual fuel","TBC"]},
      {id:"plumber",          label:"Plumber on Site?",               type:"yesno"},
      {id:"electrician",      label:"Electrician on Site?",           type:"yesno"},
      {id:"wasteRemoval",     label:"Waste Removal by PMK?",          type:"yesno"},
      {id:"packoutIncluded",  label:"Punchouts / Making Good by PMK?",type:"yesno"},
    ]},
  { id:"commercial", title:"Commercial & Variations", icon:"💷",
    fields:[
      {id:"paymentTerms",     label:"Payment Terms",                  type:"text",    note:"e.g. 30% deposit, 40% on delivery, 30% completion"},
      {id:"retentionPct",     label:"Retention %",                    type:"number"},
      {id:"variationProcess", label:"Variation / Change Order Process",type:"textarea",note:"How are changes authorised? Purchase orders?"},
      {id:"snagProcess",      label:"Snagging / Handover Process",    type:"textarea"},
    ]},
  { id:"signoff", title:"Sign-Off", icon:"✍️",
    fields:[
      {id:"briefPresentedDate",label:"Brief Presented",               type:"date"},
      {id:"clientSignedOff",  label:"Client / Developer Confirmed?",  type:"yesno"},
      {id:"nextStep",         label:"Next Step",                      type:"select",  options:["Zara to design","Quote to prepare","Site survey","Contract to send","Awaiting decision","Other"]},
      {id:"internalNotes",    label:"Internal Notes",                 type:"textarea"},
    ]},
];

// ─── BRIEF FORM ───────────────────────────────────────────────────────────────
const BriefForm = ({projectId, jobType, brief, onSave, onClose}) => {
  const sections = jobType === "Development / Multi-Unit" ? BRIEF_DEV : BRIEF_PRIVATE;
  const [draft, setDraft] = useState(brief || {});
  const [activeId, setActiveId] = useState(sections[0].id);
  const up = (k, v) => setDraft(p => ({...p, [k]: v}));
  const curr = sections.find(s => s.id === activeId);
  const completedCount = sections.reduce((acc, s) => {
    const req = s.fields.filter(f => f.required);
    return acc + (req.length === 0 || req.every(f => draft[f.id] && draft[f.id] !== "") ? 1 : 0);
  }, 0);

  const renderField = (fd) => {
    const val = draft[fd.id] ?? "";
    const common = {value: val, onChange: e => up(fd.id, e.target.value)};
    if (fd.type==="text"||fd.type==="number") return <Inp type={fd.type} placeholder={fd.placeholder||""} {...common}/>;
    if (fd.type==="date")     return <Inp type="date" {...common}/>;
    if (fd.type==="select")   return <Sel options={fd.options} {...common}/>;
    if (fd.type==="textarea") return <textarea style={{...inp,height:72,resize:"vertical"}} {...common}/>;
    if (fd.type==="yesno")    return (
      <div style={{display:"flex",gap:8,marginTop:2}}>
        {["Yes","No","TBC"].map(opt => (
          <button key={opt} onClick={()=>up(fd.id,opt)}
            style={{padding:"5px 14px",borderRadius:6,border:`1px solid ${val===opt?C.blue:C.border}`,
              background:val===opt?C.blueLt:C.white,color:val===opt?C.blueDk:C.slateLt,
              cursor:"pointer",fontSize:12,fontWeight:600,fontFamily:"inherit"}}>
            {opt}
          </button>
        ))}
      </div>
    );
    if (fd.type==="appliance") return (
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:2}}>
        {["Yes – Integrated","Yes – Freestanding","Yes – Client Supplying","No","TBC"].map(opt => (
          <button key={opt} onClick={()=>up(fd.id,opt)}
            style={{padding:"4px 10px",borderRadius:6,border:`1px solid ${val===opt?C.blue:C.border}`,
              background:val===opt?C.blueLt:C.white,color:val===opt?C.blueDk:C.slateLt,
              cursor:"pointer",fontSize:11,fontWeight:600,fontFamily:"inherit"}}>
            {opt}
          </button>
        ))}
      </div>
    );
    return null;
  };

  return (
    <div style={{display:"flex",height:"66vh",margin:"0 -22px -22px",borderTop:`1px solid ${C.border}`}}>
      {/* Nav */}
      <div style={{width:185,borderRight:`1px solid ${C.border}`,overflow:"auto",padding:"8px 0",flexShrink:0}}>
        <div style={{padding:"8px 14px 10px",fontSize:11,fontWeight:700,color:C.slateLt,textTransform:"uppercase"}}>
          {completedCount}/{sections.length} sections
        </div>
        {sections.map(s => {
          const req = s.fields.filter(f => f.required);
          const done = req.length===0 || req.every(f => draft[f.id] && draft[f.id]!=="");
          const isA = activeId===s.id;
          return (
            <button key={s.id} onClick={()=>setActiveId(s.id)}
              style={{display:"flex",alignItems:"center",gap:7,width:"100%",padding:"8px 14px",
                background:isA?C.blueLt:"transparent",border:"none",cursor:"pointer",
                textAlign:"left",color:isA?C.blueDk:C.slate,fontSize:12,fontWeight:isA?700:500,fontFamily:"inherit"}}>
              <span>{s.icon}</span>
              <span style={{flex:1,lineHeight:"16px"}}>{s.title}</span>
              {req.length>0 && (done ? <span style={{color:C.green,fontSize:13}}>✓</span> : <span style={{color:C.amber}}>!</span>)}
            </button>
          );
        })}
      </div>
      {/* Content */}
      <div style={{flex:1,overflow:"auto",padding:"18px 20px",display:"flex",flexDirection:"column"}}>
        <div style={{flex:1}}>
          {curr && <>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
              <span style={{fontSize:20}}>{curr.icon}</span>
              <h3 style={{margin:0,fontSize:15,fontWeight:700,color:C.slate}}>{curr.title}</h3>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {curr.fields.map(fd => (
                <Field key={fd.id} label={fd.label} required={fd.required}>
                  {fd.note && <div style={{fontSize:11,color:C.slateLt,marginBottom:4}}>{fd.note}</div>}
                  {renderField(fd)}
                </Field>
              ))}
            </div>
          </>}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:16,marginTop:16,borderTop:`1px solid ${C.border}`}}>
          <div style={{fontSize:12,color:C.slateLt}}>{completedCount}/{sections.length} sections complete</div>
          <div style={{display:"flex",gap:10}}>
            <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
            <Btn onClick={()=>onSave(projectId, draft)}>Save Brief</Btn>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── ITEM FORM ────────────────────────────────────────────────────────────────
const ItemForm = ({item={}, onSave, onClose}) => {
  const [f,setF] = useState({
    category:item.category||ITEM_CATS[0], description:item.description||"",
    supplier:item.supplier||SUPPLIERS[0], ordered:item.ordered||false,
    orderedDate:item.orderedDate||"", orderedBy:item.orderedBy||TEAM[0],
    costPrice:item.costPrice||"", salePrice:item.salePrice||"",
    expectedDelivery:item.expectedDelivery||"", delivered:item.delivered||false,
    deliveredDate:item.deliveredDate||"", signedBy:item.signedBy||"",
    installed:item.installed||false, installedBy:item.installedBy||TEAM[0],
    installedDate:item.installedDate||"", notes:item.notes||"",
  });
  const upE = k => e => setF(p=>({...p,[k]:e.target.value}));
  const upC = k => e => setF(p=>({...p,[k]:e.target.checked}));
  return (
    <div style={{display:"flex",flexDirection:"column",gap:13}}>
      <div style={grid("1fr 1fr")}>
        <Field label="Category"><Sel options={ITEM_CATS} value={f.category} onChange={upE("category")}/></Field>
        <Field label="Supplier"><Sel options={SUPPLIERS} value={f.supplier} onChange={upE("supplier")}/></Field>
      </div>
      <Field label="Description"><Inp value={f.description} onChange={upE("description")} placeholder="e.g. 18mm Egger White, Bosch HHF113BA0B…"/></Field>
      <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12}}>
        <div style={grid("auto 1fr 1fr")}>
          <Field label="Ordered"><label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",marginTop:6}}><input type="checkbox" checked={f.ordered} onChange={upC("ordered")} style={{accentColor:C.blue}}/> Yes</label></Field>
          {f.ordered && <>
            <Field label="Order Date"><Inp type="date" value={f.orderedDate} onChange={upE("orderedDate")}/></Field>
            <Field label="Ordered By"><Sel options={TEAM} value={f.orderedBy} onChange={upE("orderedBy")}/></Field>
          </>}
        </div>
        {f.ordered && <div style={{...grid("1fr 1fr"),marginTop:12}}>
          <Field label="Cost Price (£)"><Inp type="number" value={f.costPrice} onChange={upE("costPrice")}/></Field>
          <Field label="Sale Price (£)"><Inp type="number" value={f.salePrice} onChange={upE("salePrice")}/></Field>
        </div>}
      </div>
      <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12}}>
        <Field label="Expected Delivery"><Inp type="date" value={f.expectedDelivery} onChange={upE("expectedDelivery")}/></Field>
        <div style={{...grid("auto 1fr 1fr"),marginTop:12}}>
          <Field label="Delivered"><label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",marginTop:6}}><input type="checkbox" checked={f.delivered} onChange={upC("delivered")} style={{accentColor:C.blue}}/> Yes</label></Field>
          {f.delivered && <>
            <Field label="Delivery Date"><Inp type="date" value={f.deliveredDate} onChange={upE("deliveredDate")}/></Field>
            <Field label="Signed By"><Inp value={f.signedBy} onChange={upE("signedBy")} placeholder="Name"/></Field>
          </>}
        </div>
      </div>
      <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12}}>
        <div style={grid("auto 1fr 1fr")}>
          <Field label="Installed"><label style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",marginTop:6}}><input type="checkbox" checked={f.installed} onChange={upC("installed")} style={{accentColor:C.blue}}/> Yes</label></Field>
          {f.installed && <>
            <Field label="Install Date"><Inp type="date" value={f.installedDate} onChange={upE("installedDate")}/></Field>
            <Field label="Installed By"><Sel options={TEAM} value={f.installedBy} onChange={upE("installedBy")}/></Field>
          </>}
        </div>
      </div>
      <Field label="Notes"><textarea value={f.notes} onChange={upE("notes")} style={{...inp,height:52,resize:"vertical"}}/></Field>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,borderTop:`1px solid ${C.border}`,paddingTop:13}}>
        <Btn variant="secondary" onClick={onClose}>Cancel</Btn>
        <Btn onClick={()=>onSave(f)}>Save Item</Btn>
      </div>
    </div>
  );
};

// ─── LOGIN SCREEN ─────────────────────────────────────────────────────────────
const LoginScreen = ({onLogin}) => {
  const [name, setName]  = useState(USERS[0].name);
  const [pass, setPass]  = useState("");
  const [error, setError]= useState("");
  const attempt = () => {
    const user = USERS.find(u => u.name===name && u.password===pass);
    if (user) { onLogin(user); setError(""); }
    else setError("Incorrect password. Please try again.");
  };
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh",background:`linear-gradient(135deg, ${C.blueDk} 0%, ${C.blue} 100%)`}}>
      <div style={{background:C.white,borderRadius:16,padding:40,width:380,boxShadow:"0 24px 64px rgba(0,0,0,0.3)"}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{width:56,height:56,background:C.blue,borderRadius:14,display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:14}}>
            <span style={{fontSize:26}}>🏗</span>
          </div>
          <h1 style={{fontSize:20,fontWeight:800,color:C.slate,margin:"0 0 4px"}}>PM Kitchens</h1>
          <p style={{fontSize:13,color:C.slateLt,margin:0}}>Project Management System</p>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Field label="Your Name">
            <Sel options={USERS.map(u=>u.name)} value={name} onChange={e=>setName(e.target.value)}/>
          </Field>
          <Field label="Password">
            <Inp type="password" value={pass} onChange={e=>setPass(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&attempt()}
              placeholder="Enter your password"/>
          </Field>
          {error && <div style={{fontSize:12,color:C.red,background:C.redLt,padding:"8px 12px",borderRadius:6}}>{error}</div>}
          <Btn full onClick={attempt}>Sign In →</Btn>
        </div>
        <p style={{fontSize:11,color:C.slateLt,textAlign:"center",marginTop:20,marginBottom:0}}>Philip Morrison Kitchens Ltd · Internal Use Only</p>
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser]         = useState(() => {
    try { const s = sessionStorage.getItem("pmk_user"); return s ? JSON.parse(s) : null; } catch { return null; }
  });
  const [projects,  setProjects]  = useStore("pmk_projects",  SEED.projects);
  const [flats,     setFlats]     = useStore("pmk_flats",     SEED.flats);
  const [items,     setItems]     = useStore("pmk_items",     SEED.items);
  const [remedials, setRemedials] = useStore("pmk_remedials", SEED.remedials);
  const [briefs,    setBriefs]    = useStore("pmk_briefs",    SEED.briefs);
  const [invoices,  setInvoices]  = useStore("pmk_invoices",  SEED.invoices);

  const [view,    setView]    = useState("dashboard");
  const [selProj, setSelProj] = useState(null);
  const [selFlat, setSelFlat] = useState(null);
  const [modal,   setModal]   = useState(null);

  const login = u => {
    sessionStorage.setItem("pmk_user", JSON.stringify(u));
    setUser(u);
  };
  const logout = () => {
    sessionStorage.removeItem("pmk_user");
    setUser(null);
  };

  if (!user) return <LoginScreen onLogin={login}/>;

  // data helpers
  const projFlats = pid => flats.filter(f=>f.projectId===pid);
  const flatItems = fid => items.filter(i=>i.flatId===fid);
  const projItems = pid => items.filter(i=>i.projectId===pid);
  const projRems  = pid => remedials.filter(r=>r.projectId===pid);
  const projInvs  = pid => invoices.filter(i=>i.projectId===pid);
  const projProg  = pid => {
    const its = projItems(pid);
    return {total:its.length, ordered:its.filter(i=>i.ordered).length, delivered:its.filter(i=>i.delivered).length, installed:its.filter(i=>i.installed).length};
  };

  // CRUD
  const addProject   = f => { const p={...f,id:uid(),createdAt:today()}; const n=parseInt(f.flats)||1; const nf=Array.from({length:n},(_,i)=>({id:uid(),projectId:p.id,number:String(i+1),notes:""})); setProjects([...projects,p]); setFlats([...flats,...nf]); setModal(null); };
  const addItem      = (fid,pid,f) => { setItems([...items,{id:uid(),flatId:fid,projectId:pid,...f}]); setModal(null); };
  const editItem     = (id,f)      => { setItems(items.map(i=>i.id===id?{...i,...f}:i)); setModal(null); };
  const deleteItem   = id          => setItems(items.filter(i=>i.id!==id));
  const addRemedial  = (pid,fid,f) => { setRemedials([...remedials,{id:uid(),projectId:pid,flatId:fid||f.flatId,...f,photos:[]}]); setModal(null); };
  const editRemedial = (id,f)      => { setRemedials(remedials.map(r=>r.id===id?{...r,...f}:r)); setModal(null); };
  const saveBrief    = (pid,b)     => { setBriefs({...briefs,[pid]:b}); setModal(null); };
  const addInvoice   = (pid,f)     => { setInvoices([...invoices,{id:uid(),projectId:pid,...f,paid:0,due:Number(f.amount),status:"AUTHORISED"}]); setModal(null); };
  const recordPayment = (id,amt)   => { setInvoices(invoices.map(i=>i.id===id?{...i,paid:i.paid+amt,due:Math.max(0,i.due-amt),status:i.due-amt<=0?"PAID":"PARTIAL"}:i)); setModal(null); };

  // nav
  const navTo = (page) => { setView(page); setSelProj(null); setSelFlat(null); };
  const NavBtn = ({label, page, icon}) => (
    <button onClick={()=>navTo(page)}
      style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"9px 14px",
        background:view===page?C.blueLt:"transparent",borderRadius:8,border:"none",cursor:"pointer",
        fontSize:13,fontWeight:view===page?700:500,color:view===page?C.blueDk:C.slateLt,
        textAlign:"left",fontFamily:"inherit"}}>
      <span style={{fontSize:15}}>{icon}</span>{label}
    </button>
  );

  const ItemRow = ({item, showFlat}) => {
    const flat = flats.find(f=>f.id===item.flatId);
    return (
      <tr style={{borderBottom:`1px solid ${C.border}`}}>
        {showFlat && <td style={{padding:"8px 11px",fontSize:12,color:C.slateLt,fontWeight:600}}>Flat {flat?.number}</td>}
        <td style={{padding:"8px 11px"}}><Badge label={item.category} color="blue"/></td>
        <td style={{padding:"8px 11px",fontSize:12,color:C.slate}}>{item.description||"—"}</td>
        <td style={{padding:"8px 11px",fontSize:11,color:C.slateLt}}>{item.supplier}</td>
        <td style={{padding:"8px 11px"}}><Badge label={itemSL(item)} color={itemSC(item)}/></td>
        <td style={{padding:"8px 11px",fontSize:11,color:C.slateLt}}>{item.ordered?fmt(item.orderedDate):"—"}</td>
        <td style={{padding:"8px 11px",fontSize:11,color:C.slateLt}}>{item.expectedDelivery?fmt(item.expectedDelivery):"—"}</td>
        <td style={{padding:"8px 11px",fontSize:11,color:C.slateLt}}>{item.delivered?fmt(item.deliveredDate):"—"}</td>
        <td style={{padding:"8px 11px",fontSize:11,color:C.slateLt}}>{item.installed?fmt(item.installedDate):"—"}</td>
        <td style={{padding:"8px 11px",fontSize:11,color:C.slateLt}}>{item.signedBy||"—"}</td>
        <td style={{padding:"8px 11px",fontSize:11}}>{item.costPrice?£(item.costPrice):"—"}</td>
        <td style={{padding:"8px 11px",fontSize:11}}>{item.salePrice?£(item.salePrice):"—"}</td>
        <td style={{padding:"8px 11px"}}>
          <div style={{display:"flex",gap:3}}>
            <Btn small variant="ghost" onClick={()=>setModal({type:"editItem",data:item})}>✏️</Btn>
            <Btn small variant="ghost" onClick={()=>deleteItem(item.id)}>🗑</Btn>
          </div>
        </td>
      </tr>
    );
  };

  // ── VIEWS ──────────────────────────────────────────────────────────────────
  const Dashboard = () => {
    const active   = projects.filter(p=>p.stage!=="Complete");
    const noBrief  = projects.filter(p=>!briefs[p.id]||Object.keys(briefs[p.id]).length===0);
    const unord    = items.filter(i=>!i.ordered);
    const awaitDel = items.filter(i=>i.ordered&&!i.delivered);
    const awaitIns = items.filter(i=>i.delivered&&!i.installed);
    const openRems = remedials.filter(r=>r.status!=="Resolved");
    const overdue  = invoices.filter(i=>i.status==="OVERDUE");
    return (
      <div>
        <h1 style={{fontSize:22,fontWeight:800,color:C.slate,margin:"0 0 4px"}}>Dashboard</h1>
        <p style={{color:C.slateLt,margin:"0 0 20px",fontSize:13}}>Welcome back, {user.name}</p>
        <div style={{display:"flex",gap:11,marginBottom:22,flexWrap:"wrap"}}>
          {[
            {l:"Active Projects",    v:active.length,    c:C.blue,   i:"🏗",  pg:"projects"},
            {l:"No Brief Yet",       v:noBrief.length,   c:C.amber,  i:"📋"},
            {l:"Not Ordered",        v:unord.length,     c:C.amber,  i:"🛒"},
            {l:"Awaiting Delivery",  v:awaitDel.length,  c:C.purple, i:"🚚"},
            {l:"Awaiting Install",   v:awaitIns.length,  c:C.blue,   i:"🔧"},
            {l:"Open Remedials",     v:openRems.length,  c:C.red,    i:"⚠️",  pg:"remedials"},
            {l:"Overdue Invoices",   v:overdue.length,   c:C.red,    i:"💸",  pg:"xero"},
          ].map(({l,v,c,i,pg})=>(
            <div key={l} onClick={()=>pg&&navTo(pg)}
              style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,padding:"14px 18px",flex:1,minWidth:100,cursor:pg?"pointer":"default"}}>
              <div style={{fontSize:20,marginBottom:2}}>{i}</div>
              <div style={{fontSize:26,fontWeight:800,color:c,lineHeight:1}}>{v}</div>
              <div style={{fontSize:11,color:C.slateLt,marginTop:3}}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:14}}>
          <div style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,overflow:"hidden"}}>
            <div style={{padding:"13px 17px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h3 style={{margin:0,fontSize:14,fontWeight:700}}>Active Projects</h3>
              <Btn small onClick={()=>setModal({type:"addProject"})}>+ New</Btn>
            </div>
            {active.map(p=>{
              const pg=projProg(p.id); const rems=projRems(p.id).filter(r=>r.status!=="Resolved"); const hb=briefs[p.id]&&Object.keys(briefs[p.id]).length>0; const ov=projInvs(p.id).filter(i=>i.status==="OVERDUE");
              return (
                <div key={p.id} onClick={()=>{setSelProj(p.id);setSelFlat(null);setView("project");}}
                  style={{padding:"11px 17px",borderBottom:`1px solid ${C.border}`,cursor:"pointer"}}
                  onMouseEnter={e=>e.currentTarget.style.background=C.blueXlt}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
                    <div><div style={{fontWeight:700,fontSize:13}}>{p.name}</div><div style={{fontSize:11,color:C.slateLt}}>{p.flats} units · {p.assignedTo}</div></div>
                    <div style={{display:"flex",gap:5,flexWrap:"wrap",justifyContent:"flex-end"}}>
                      {!hb&&<Badge label="No Brief" color="amber"/>}
                      {rems.length>0&&<Badge label={`${rems.length} remedials`} color="red"/>}
                      {ov.length>0&&<Badge label="Overdue" color="red"/>}
                      <Badge label={p.stage} color={stageColor(p.stage)}/>
                    </div>
                  </div>
                  <ProgBar value={pg.installed} max={pg.total} color={C.green}/>
                  <div style={{display:"flex",gap:12,marginTop:4,fontSize:11,color:C.slateLt}}>
                    <span>📋 {pg.ordered}/{pg.total}</span><span>🚚 {pg.delivered}/{pg.total}</span><span>✅ {pg.installed}/{pg.total}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,overflow:"hidden"}}>
              <div style={{padding:"11px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
                <h3 style={{margin:0,fontSize:13,fontWeight:700}}>Open Remedials</h3>
                <Btn small variant="secondary" onClick={()=>navTo("remedials")}>All</Btn>
              </div>
              {remedials.filter(r=>r.status!=="Resolved").slice(0,4).map(r=>{
                const proj=projects.find(p=>p.id===r.projectId); const flat=flats.find(f=>f.id===r.flatId);
                return <div key={r.id} style={{padding:"9px 16px",borderBottom:`1px solid ${C.border}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",gap:6}}><span style={{fontSize:12,fontWeight:600,color:C.slate,flex:1}}>{r.description}</span><Badge label={r.status} color={remC(r.status)}/></div>
                  <div style={{fontSize:11,color:C.slateLt,marginTop:2}}>{proj?.name} · Flat {flat?.number} · {r.assignedTo}</div>
                </div>;
              })}
              {remedials.filter(r=>r.status!=="Resolved").length===0&&<div style={{padding:"18px",textAlign:"center",color:C.slateLt,fontSize:12}}>All clear 🎉</div>}
            </div>
            <div style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,overflow:"hidden"}}>
              <div style={{padding:"11px 16px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
                <h3 style={{margin:0,fontSize:13,fontWeight:700}}>Overdue Invoices</h3>
                <Btn small variant="secondary" onClick={()=>navTo("xero")}>Accounts</Btn>
              </div>
              {invoices.filter(i=>i.status==="OVERDUE").map(inv=>{const proj=projects.find(p=>p.id===inv.projectId);return(
                <div key={inv.id} style={{padding:"9px 16px",borderBottom:`1px solid ${C.border}`}}>
                  <div style={{fontSize:12,fontWeight:700,color:C.red}}>{£(inv.due)}</div>
                  <div style={{fontSize:11,color:C.slateLt}}>{proj?.name} · due {fmt(inv.dueDate)}</div>
                </div>
              );})}
              {invoices.filter(i=>i.status==="OVERDUE").length===0&&<div style={{padding:"18px",textAlign:"center",color:C.slateLt,fontSize:12}}>No overdue ✅</div>}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProjectsList = () => (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
        <div><h1 style={{fontSize:20,fontWeight:800,color:C.slate,margin:0}}>All Projects</h1><p style={{color:C.slateLt,margin:"3px 0 0",fontSize:12}}>{projects.length} projects</p></div>
        <Btn onClick={()=>setModal({type:"addProject"})}>+ New Project</Btn>
      </div>
      {projects.map(p=>{
        const pg=projProg(p.id); const rems=projRems(p.id).filter(r=>r.status!=="Resolved"); const hb=briefs[p.id]&&Object.keys(briefs[p.id]).length>0;
        return (
          <div key={p.id} onClick={()=>{setSelProj(p.id);setSelFlat(null);setView("project");}}
            style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,padding:"15px 20px",cursor:"pointer",marginBottom:9}}
            onMouseEnter={e=>e.currentTarget.style.boxShadow=`0 4px 12px rgba(45,106,159,0.1)`}
            onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:9}}>
              <div><div style={{fontWeight:800,fontSize:15}}>{p.name}</div><div style={{fontSize:12,color:C.slateLt}}>{p.address} · {p.flats} units · {p.assignedTo}</div></div>
              <div style={{display:"flex",gap:6}}>{!hb&&<Badge label="No Brief" color="amber"/>}{rems.length>0&&<Badge label={`${rems.length} remedials`} color="red"/>}<Badge label={p.stage} color={stageColor(p.stage)}/></div>
            </div>
            <ProgBar value={pg.installed} max={pg.total} color={C.green}/>
            <div style={{display:"flex",gap:18,marginTop:6,fontSize:11,color:C.slateLt}}><span>📋 {pg.ordered}/{pg.total} ordered</span><span>🚚 {pg.delivered}/{pg.total} delivered</span><span>🔧 {pg.installed}/{pg.total} installed</span></div>
          </div>
        );
      })}
    </div>
  );

  const ProjectDetail = () => {
    const proj=projects.find(p=>p.id===selProj); if(!proj)return null;
    const pFlats=projFlats(selProj); const pRems=projRems(selProj).filter(r=>r.status!=="Resolved");
    const [tab,setTab]=useState("flats");
    const tabBtn=(k,l)=><button onClick={()=>setTab(k)} style={{padding:"7px 14px",border:"none",background:"none",cursor:"pointer",fontSize:13,fontWeight:tab===k?700:500,color:tab===k?C.blueDk:C.slateLt,borderBottom:tab===k?`2px solid ${C.blue}`:"2px solid transparent",marginBottom:-1,fontFamily:"inherit"}}>{l}</button>;
    return (
      <div>
        <button onClick={()=>setView("projects")} style={{background:"none",border:"none",cursor:"pointer",color:C.blue,fontSize:12,padding:"0 0 8px",fontWeight:600,fontFamily:"inherit"}}>← All Projects</button>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
          <div><h1 style={{fontSize:20,fontWeight:800,color:C.slate,margin:"0 0 3px"}}>{proj.name}</h1><div style={{fontSize:12,color:C.slateLt,display:"flex",gap:8,alignItems:"center"}}>{proj.address} · {proj.flats} units · {proj.assignedTo} · <Badge label={proj.stage} color={stageColor(proj.stage)}/></div></div>
          <div style={{display:"flex",gap:7}}><Btn small variant="secondary" onClick={()=>setModal({type:"addRemedial",projectId:selProj})}>+ Remedial</Btn><Btn small variant="secondary" onClick={()=>setModal({type:"addFlat",projectId:selProj})}>+ Flat</Btn></div>
        </div>
        {pRems.length>0&&<div style={{background:C.redLt,border:`1px solid #FCA5A5`,borderRadius:8,padding:"9px 14px",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:13,color:C.red,fontWeight:600}}>⚠️ {pRems.length} open remedial{pRems.length>1?"s":""}</span><Btn small variant="danger" onClick={()=>navTo("remedials")}>View</Btn></div>}
        <div style={{display:"flex",gap:3,marginBottom:14,borderBottom:`1px solid ${C.border}`}}>
          {tabBtn("flats","🏠 Flats")}
          {tabBtn("brief",`📋 Brief${(!briefs[selProj]||!Object.keys(briefs[selProj]).length)?" ⚠️":""}`)}
          {tabBtn("accounts","💷 Accounts")}
        </div>
        {tab==="flats"&&(
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(195px,1fr))",gap:10}}>
            {pFlats.map(flat=>{
              const its=flatItems(flat.id); const notO=its.filter(i=>!i.ordered).length; const notD=its.filter(i=>i.ordered&&!i.delivered).length; const notI=its.filter(i=>i.delivered&&!i.installed).length; const done=its.length>0&&its.every(i=>i.installed); const fR=remedials.filter(r=>r.flatId===flat.id&&r.status!=="Resolved");
              return <div key={flat.id} onClick={()=>{setSelFlat(flat.id);setView("flat");}} style={{background:C.white,borderRadius:10,border:`1px solid ${done?C.green:C.border}`,padding:"13px",cursor:"pointer"}} onMouseEnter={e=>e.currentTarget.style.background=C.blueXlt} onMouseLeave={e=>e.currentTarget.style.background=C.white}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}><span style={{fontWeight:800,fontSize:17}}>{`Flat ${flat.number}`}</span>{done?<Badge label="Done" color="green"/>:fR.length>0?<Badge label="Remedial" color="red"/>:null}</div>
                <div style={{fontSize:11,color:C.slateLt,display:"flex",flexDirection:"column",gap:2}}>
                  {notO>0&&<span style={{color:C.amber}}>📋 {notO} not ordered</span>}
                  {notD>0&&<span style={{color:C.amber}}>🚚 {notD} awaiting delivery</span>}
                  {notI>0&&<span style={{color:C.blue}}>🔧 {notI} awaiting install</span>}
                  {its.length===0&&<span>No items yet</span>}
                  {done&&<span style={{color:C.green}}>✅ Complete</span>}
                </div>
              </div>;
            })}
          </div>
        )}
        {tab==="brief"&&(
          <div>
            {briefs[selProj]&&Object.keys(briefs[selProj]).length>0
              ? <div style={{display:"flex",justifyContent:"flex-end",marginBottom:14}}><Btn small variant="secondary" onClick={()=>setModal({type:"brief",projectId:selProj,jobType:proj.jobType})}>✏️ Edit Brief</Btn></div>
              : <div style={{textAlign:"center",padding:"32px",background:C.amberLt,borderRadius:10,border:`1px solid ${C.amber}30`,marginBottom:16}}>
                  <div style={{fontSize:28,marginBottom:6}}>📋</div>
                  <div style={{fontWeight:700,color:C.amber,marginBottom:4}}>Brief not yet completed</div>
                  <div style={{fontSize:13,color:C.slateLt,marginBottom:14}}>Complete the brief before design starts to avoid costly mistakes.</div>
                  <Btn onClick={()=>setModal({type:"brief",projectId:selProj,jobType:proj.jobType})}>Start Brief</Btn>
                </div>
            }
            {briefs[selProj]&&<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              {[
                {title:"Client",items:[["Name",briefs[selProj].clientName],["Phone",briefs[selProj].clientPhone],["Budget",briefs[selProj].budget?£(briefs[selProj].budget):null],["Timeline",briefs[selProj].timeline?fmt(briefs[selProj].timeline):null]]},
                {title:"Room",items:[["Address",briefs[selProj].address],["Dimensions",briefs[selProj].roomWidth?`${briefs[selProj].roomWidth}×${briefs[selProj].roomLength}mm`:null],["Ceiling",briefs[selProj].ceilingHeight?`${briefs[selProj].ceilingHeight}mm`:null],["Layout",briefs[selProj].layoutType]]},
                {title:"Finishes",items:[["Door Style",briefs[selProj].doorStyle],["Colour",briefs[selProj].doorColour],["Worktop",briefs[selProj].worktopMaterial],["Handles",briefs[selProj].handleStyle]]},
                {title:"Services",items:[["Cooking",briefs[selProj].gasCooker],["Plumber",briefs[selProj].plumberAppointed],["Electrician",briefs[selProj].electricianAppointed],["Next Step",briefs[selProj].nextStep]]},
              ].map(({title,items})=>(
                <div key={title} style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,padding:"13px 15px"}}>
                  <div style={{fontWeight:700,fontSize:11,color:C.slateLt,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:8}}>{title}</div>
                  {items.map(([l,v])=>v?<div key={l} style={{display:"flex",gap:8,padding:"4px 0",borderBottom:`1px solid ${C.border}`}}><span style={{fontSize:12,color:C.slateLt,minWidth:120,flexShrink:0}}>{l}</span><span style={{fontSize:12,color:C.slate,fontWeight:500}}>{v}</span></div>:null)}
                </div>
              ))}
            </div>}
            {briefs[selProj]?.internalNotes&&<div style={{marginTop:12,background:C.amberLt,borderRadius:8,padding:"9px 13px",fontSize:12,color:C.amber}}><strong>Internal note:</strong> {briefs[selProj].internalNotes}</div>}
          </div>
        )}
        {tab==="accounts"&&(
          <div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:13}}><h3 style={{margin:0,fontSize:14,fontWeight:700}}>Invoices</h3><Btn small onClick={()=>setModal({type:"addInvoice",projectId:selProj})}>+ Invoice</Btn></div>
            <div style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,overflow:"auto",marginBottom:13}}>
              <table style={{width:"100%",borderCollapse:"collapse",minWidth:650}}>
                <TH cols={["Invoice #","Reference","Amount","Paid","Outstanding","Status","Due Date",""]}/>
                <tbody>
                  {projInvs(selProj).map(inv=>(
                    <tr key={inv.id} style={{borderBottom:`1px solid ${C.border}`}}>
                      <td style={{padding:"8px 11px",fontSize:12,color:C.blue,fontWeight:600}}>{inv.xeroId}</td>
                      <td style={{padding:"8px 11px",fontSize:12}}>{inv.reference}</td>
                      <td style={{padding:"8px 11px",fontSize:12,fontWeight:600}}>{£(inv.amount)}</td>
                      <td style={{padding:"8px 11px",fontSize:12,color:C.green}}>{£(inv.paid)}</td>
                      <td style={{padding:"8px 11px",fontSize:12,color:inv.due>0?C.red:C.slateLt,fontWeight:inv.due>0?700:400}}>{inv.due>0?£(inv.due):"—"}</td>
                      <td style={{padding:"8px 11px"}}><Badge label={inv.status} color={invC(inv.status)}/></td>
                      <td style={{padding:"8px 11px",fontSize:12,color:inv.status==="OVERDUE"?C.red:C.slateLt}}>{fmt(inv.dueDate)}</td>
                      <td style={{padding:"8px 11px"}}>{inv.status!=="PAID"&&<Btn small variant="ghost" onClick={()=>setModal({type:"recordPayment",inv})}>💰 Record</Btn>}</td>
                    </tr>
                  ))}
                  {projInvs(selProj).length===0&&<tr><td colSpan={8} style={{padding:"20px",textAlign:"center",color:C.slateLt,fontSize:12}}>No invoices yet</td></tr>}
                </tbody>
              </table>
            </div>
            {projInvs(selProj).length>0&&<div style={{display:"flex",gap:12}}>
              {[["Total",projInvs(selProj).reduce((s,i)=>s+i.amount,0),C.slate],["Received",projInvs(selProj).reduce((s,i)=>s+i.paid,0),C.green],["Outstanding",projInvs(selProj).reduce((s,i)=>s+i.due,0),C.red]].map(([l,v,c])=>(
                <div key={l} style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,padding:"11px 16px",flex:1}}><div style={{fontSize:20,fontWeight:800,color:c}}>{£(v)}</div><div style={{fontSize:11,color:C.slateLt}}>{l}</div></div>
              ))}
            </div>}
          </div>
        )}
      </div>
    );
  };

  const FlatDetail = () => {
    const flat=flats.find(f=>f.id===selFlat); if(!flat)return null;
    const proj=projects.find(p=>p.id===flat.projectId);
    const its=flatItems(selFlat);
    const margin=its.reduce((s,i)=>s+(Number(i.salePrice||0)-Number(i.costPrice||0)),0);
    const bycat=ITEM_CATS.reduce((a,c)=>{const ci=its.filter(i=>i.category===c);if(ci.length)a[c]=ci;return a},{});
    return (
      <div>
        <div style={{display:"flex",gap:5,marginBottom:8,fontSize:12,alignItems:"center"}}>
          <button onClick={()=>setView("projects")} style={{background:"none",border:"none",cursor:"pointer",color:C.slateLt,padding:0,fontFamily:"inherit"}}>Projects</button>
          <span style={{color:C.slateLt}}>›</span>
          <button onClick={()=>{setView("project");setSelFlat(null);}} style={{background:"none",border:"none",cursor:"pointer",color:C.blue,fontWeight:600,padding:0,fontFamily:"inherit"}}>{proj?.name}</button>
          <span style={{color:C.slateLt}}>›</span>
          <span style={{color:C.slate,fontWeight:600}}>Flat {flat.number}</span>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
          <div><h1 style={{fontSize:20,fontWeight:800,color:C.slate,margin:"0 0 2px"}}>Flat {flat.number}</h1><div style={{fontSize:12,color:C.slateLt}}>{proj?.name}{flat.notes?` · ${flat.notes}`:""}</div></div>
          <div style={{display:"flex",gap:7}}><Btn small variant="secondary" onClick={()=>setModal({type:"addRemedial",projectId:flat.projectId,flatId:selFlat})}>+ Remedial</Btn><Btn small onClick={()=>setModal({type:"addItem",flatId:selFlat,projectId:flat.projectId})}>+ Add Item</Btn></div>
        </div>
        <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap"}}>
          {[{l:"Not Ordered",v:its.filter(i=>!i.ordered).length,c:C.amber},{l:"Ordered",v:its.filter(i=>i.ordered&&!i.delivered).length,c:C.blue},{l:"Delivered",v:its.filter(i=>i.delivered&&!i.installed).length,c:C.purple},{l:"Installed",v:its.filter(i=>i.installed).length,c:C.green},{l:"Margin",v:£(margin),c:margin>=0?C.green:C.red}].map(({l,v,c})=>(
            <div key={l} style={{background:C.white,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 13px",minWidth:85}}><div style={{fontSize:18,fontWeight:800,color:c}}>{v}</div><div style={{fontSize:11,color:C.slateLt}}>{l}</div></div>
          ))}
        </div>
        {Object.entries(bycat).map(([cat,catItems])=>(
          <div key={cat} style={{marginBottom:16}}>
            <h3 style={{fontSize:13,fontWeight:700,color:C.slate,margin:"0 0 6px"}}>{cat}</h3>
            <div style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,overflow:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",minWidth:860}}>
                <TH cols={["Category","Description","Supplier","Status","Ordered","Exp.Del","Delivered","Installed","Signed By","Cost","Sale",""]}/>
                <tbody>{catItems.map(item=><ItemRow key={item.id} item={item}/>)}</tbody>
              </table>
            </div>
          </div>
        ))}
        {its.length===0&&<div style={{textAlign:"center",padding:"36px",color:C.slateLt,fontSize:13}}>No items yet. <button style={{background:"none",border:"none",color:C.blue,cursor:"pointer",fontWeight:600,fontSize:13,fontFamily:"inherit"}} onClick={()=>setModal({type:"addItem",flatId:selFlat,projectId:flat.projectId})}>Add first item →</button></div>}
        {remedials.filter(r=>r.flatId===selFlat).length>0&&(
          <div style={{marginTop:18}}>
            <h3 style={{fontSize:13,fontWeight:700,color:C.slate,margin:"0 0 7px"}}>Remedials</h3>
            {remedials.filter(r=>r.flatId===selFlat).map(r=>(
              <div key={r.id} style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
                <div><div style={{fontWeight:600,fontSize:13}}>{r.description}</div><div style={{fontSize:11,color:C.slateLt}}>via {r.reportedVia} · {fmt(r.reportedDate)} · {r.assignedTo}</div></div>
                <div style={{display:"flex",gap:7}}><Badge label={r.status} color={remC(r.status)}/><Btn small variant="ghost" onClick={()=>setModal({type:"editRemedial",data:r})}>✏️</Btn></div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const Remedials = () => {
    const [filter,setFilter]=useState("Open");
    const filtered=remedials.filter(r=>filter==="All"?true:r.status===filter);
    return (
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
          <div><h1 style={{fontSize:20,fontWeight:800,color:C.slate,margin:0}}>Remedials</h1><p style={{color:C.slateLt,margin:"3px 0 0",fontSize:12}}>Report via WhatsApp or Email — logged here automatically once connected.</p></div>
          <Btn onClick={()=>setModal({type:"addRemedial",projectId:projects[0]?.id})}>+ Log Remedial</Btn>
        </div>
        <div style={{background:C.blueLt,borderRadius:8,padding:"10px 14px",marginBottom:14,fontSize:12,color:C.blueDk,display:"flex",gap:20,flexWrap:"wrap"}}>
          <span><strong>📱 WhatsApp:</strong> +44 XXXX XXX XXX</span>
          <span><strong>📧 Email:</strong> remedials@philipmorrison.co.uk</span>
        </div>
        <div style={{display:"flex",gap:5,marginBottom:12}}>
          {["Open","In Progress","Resolved","All"].map(s=>(
            <button key={s} onClick={()=>setFilter(s)} style={{padding:"5px 12px",borderRadius:20,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:filter===s?C.blue:"#F1F5F9",color:filter===s?C.white:C.slateLt,fontFamily:"inherit"}}>
              {s}{s!=="All"?` (${remedials.filter(r=>r.status===s).length})`:""}
            </button>
          ))}
        </div>
        {filtered.map(r=>{const proj=projects.find(p=>p.id===r.projectId);const flat=flats.find(f=>f.id===r.flatId);return(
          <div key={r.id} style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,padding:"13px 17px",marginBottom:7}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
              <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{r.description}</div><div style={{fontSize:11,color:C.slateLt,display:"flex",gap:10,flexWrap:"wrap"}}><span>🏗 {proj?.name}</span><span>🚪 Flat {flat?.number||"—"}</span><span>📅 {fmt(r.reportedDate)}</span><span>👤 {r.reportedBy}</span><span>📲 {r.reportedVia}</span><span>🔧 {r.assignedTo}</span></div>{r.notes&&<div style={{fontSize:11,color:C.slateLt,marginTop:3,fontStyle:"italic"}}>"{r.notes}"</div>}</div>
              <div style={{display:"flex",gap:7,marginLeft:12}}><Badge label={r.status} color={remC(r.status)}/><Btn small variant="ghost" onClick={()=>setModal({type:"editRemedial",data:r})}>✏️</Btn></div>
            </div>
          </div>
        );})}
        {filtered.length===0&&<div style={{textAlign:"center",padding:"36px",color:C.slateLt,fontSize:13}}>No {filter.toLowerCase()} remedials</div>}
      </div>
    );
  };

  const Reports = () => {
    const [rType,setRType]=useState("outstanding");
    const [rProj,setRProj]=useState(projects[0]?.id||"");
    const [rCat,setRCat]=useState(ITEM_CATS[0]);
    const pFlats=projFlats(rProj); const pItems=projItems(rProj);
    return (
      <div>
        <h1 style={{fontSize:20,fontWeight:800,color:C.slate,margin:"0 0 16px"}}>Reports</h1>
        <div style={{display:"flex",gap:10,marginBottom:16,flexWrap:"wrap",alignItems:"flex-end"}}>
          <Field label="Project"><select style={{...inp,width:"auto"}} value={rProj} onChange={e=>setRProj(e.target.value)}>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
          <Field label="View"><div style={{display:"flex",gap:5}}>
            {[["outstanding","Outstanding"],["byFlat","By Flat"],["byCat","By Category"]].map(([k,l])=>(
              <button key={k} onClick={()=>setRType(k)} style={{padding:"7px 12px",borderRadius:6,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,background:rType===k?C.blue:"#F1F5F9",color:rType===k?C.white:C.slateLt,fontFamily:"inherit"}}>{l}</button>
            ))}
          </div></Field>
          {rType==="byCat"&&<Field label="Category"><select style={{...inp,width:"auto"}} value={rCat} onChange={e=>setRCat(e.target.value)}>{ITEM_CATS.map(c=><option key={c}>{c}</option>)}</select></Field>}
        </div>
        {rType==="outstanding"&&(
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {[{label:"🟡 Not Yet Ordered",items:pItems.filter(i=>!i.ordered),color:C.amber},{label:"🚚 Ordered – Awaiting Delivery",items:pItems.filter(i=>i.ordered&&!i.delivered),color:C.blue},{label:"🔧 Delivered – Awaiting Installation",items:pItems.filter(i=>i.delivered&&!i.installed),color:C.purple}].map(({label,items:its,color})=>(
              <div key={label}>
                <h3 style={{margin:"0 0 6px",fontSize:13,fontWeight:700,color}}>{label} ({its.length})</h3>
                {its.length>0&&<div style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,overflow:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:800}}><TH cols={["Flat","Category","Description","Supplier","Status","Ordered","Exp.Del","Delivered","Installed","Signed By","Cost","Sale",""]}/><tbody>{its.map(item=><ItemRow key={item.id} item={item} showFlat/>)}</tbody></table></div>}
                {its.length===0&&<div style={{color:C.slateLt,fontSize:12,padding:"6px 0"}}>All clear ✅</div>}
              </div>
            ))}
          </div>
        )}
        {rType==="byFlat"&&pFlats.map(flat=>{const its=flatItems(flat.id);const margin=its.reduce((s,i)=>s+(Number(i.salePrice||0)-Number(i.costPrice||0)),0);return(
          <div key={flat.id} style={{marginBottom:16}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><h3 style={{margin:0,fontSize:14,fontWeight:700}}>Flat {flat.number}</h3><div style={{fontSize:12,color:C.slateLt}}>Cost: <strong>{£(its.reduce((s,i)=>s+Number(i.costPrice||0),0))}</strong> · Sale: <strong>{£(its.reduce((s,i)=>s+Number(i.salePrice||0),0))}</strong> · Margin: <strong style={{color:C.green}}>{£(margin)}</strong></div></div>
            <div style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,overflow:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:800}}><TH cols={["Category","Description","Supplier","Status","Ordered","Exp.Del","Delivered","Installed","Signed By","Cost","Sale",""]}/><tbody>{its.map(item=><ItemRow key={item.id} item={item}/>)}{its.length===0&&<tr><td colSpan={12} style={{padding:"12px",textAlign:"center",color:C.slateLt,fontSize:12}}>No items</td></tr>}</tbody></table></div>
          </div>
        );})}
        {rType==="byCat"&&(<div><h3 style={{margin:"0 0 7px",fontSize:14,fontWeight:700}}>{rCat} — all flats ({pItems.filter(i=>i.category===rCat).length})</h3><div style={{background:C.white,borderRadius:8,border:`1px solid ${C.border}`,overflow:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",minWidth:860}}><TH cols={["Flat","Category","Description","Supplier","Status","Ordered","Exp.Del","Delivered","Installed","Signed By","Cost","Sale",""]}/><tbody>{pItems.filter(i=>i.category===rCat).map(item=><ItemRow key={item.id} item={item} showFlat/>)}</tbody></table></div></div>)}
      </div>
    );
  };

  const Xero = () => {
    const [selP,setSelP]=useState("all");
    const filtered=selP==="all"?invoices:invoices.filter(i=>i.projectId===selP);
    const totOut=invoices.filter(i=>i.status!=="PAID").reduce((s,i)=>s+i.due,0);
    const totOv=invoices.filter(i=>i.status==="OVERDUE").reduce((s,i)=>s+i.due,0);
    const totRec=invoices.reduce((s,i)=>s+i.paid,0);
    return (
      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
          <div><h1 style={{fontSize:20,fontWeight:800,color:C.slate,margin:"0 0 3px"}}>Accounts & Xero</h1><p style={{color:C.slateLt,margin:0,fontSize:12}}>Client invoices, payments and credit control</p></div>
          <div style={{display:"flex",gap:8}}>
            <div style={{background:C.blueLt,border:`1px solid ${C.blue}40`,borderRadius:8,padding:"10px 14px",fontSize:12,color:C.blueDk}}>
              <strong>Connect Xero</strong> — add your Client ID once you have it from developer.xero.com
              <div style={{marginTop:7}}><Btn teal small onClick={()=>alert("Once your app is hosted at app.philipmorrison.co.uk:\n\n1. Go to developer.xero.com\n2. Create App → get Client ID\n3. Add Client ID to the app config\n4. Click this button to authorise\n\nSpeak to your developer or come back to this chat and I will configure it for you.")}>🔗 Connect to Xero</Btn></div>
            </div>
            <Btn onClick={()=>setModal({type:"addInvoice",projectId:projects[0]?.id})}>+ New Invoice</Btn>
          </div>
        </div>
        <div style={{display:"flex",gap:12,marginBottom:20,flexWrap:"wrap"}}>
          {[{l:"Total Received",v:£(totRec),c:C.green,i:"✅"},{l:"Outstanding",v:£(totOut),c:C.amber,i:"🕐"},{l:"Overdue",v:£(totOv),c:C.red,i:"⚠️"},{l:"Total Invoiced",v:£(invoices.reduce((s,i)=>s+i.amount,0)),c:C.blue,i:"📄"}].map(({l,v,c,i})=>(
            <div key={l} style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,padding:"16px 20px",flex:1,minWidth:120}}>
              <div style={{fontSize:22,marginBottom:3}}>{i}</div><div style={{fontSize:24,fontWeight:800,color:c,lineHeight:1}}>{v}</div><div style={{fontSize:11,color:C.slateLt,marginTop:3}}>{l}</div>
            </div>
          ))}
        </div>
        {totOv>0&&<div style={{background:C.redLt,border:`1px solid #FCA5A5`,borderRadius:8,padding:"10px 14px",marginBottom:14,display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:13,color:C.red,fontWeight:600}}>⚠️ {invoices.filter(i=>i.status==="OVERDUE").length} overdue invoice{invoices.filter(i=>i.status==="OVERDUE").length>1?"s":""} totalling {£(totOv)}</span><Btn small variant="danger" onClick={()=>alert("Once Xero is connected, this will send automated chase emails to overdue clients directly from Xero.")}>📧 Send Reminders</Btn></div>}
        <div style={{marginBottom:10}}><select style={{...inp,width:"auto"}} value={selP} onChange={e=>setSelP(e.target.value)}><option value="all">All Projects</option>{projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <div style={{background:C.white,borderRadius:10,border:`1px solid ${C.border}`,overflow:"auto",marginBottom:20}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:850}}>
            <TH cols={["Invoice #","Reference","Project","Amount","Paid","Outstanding","Status","Invoice Date","Due Date",""]}/>
            <tbody>
              {filtered.map(inv=>{const proj=projects.find(p=>p.id===inv.projectId);return(
                <tr key={inv.id} style={{borderBottom:`1px solid ${C.border}`}}>
                  <td style={{padding:"8px 11px",fontSize:12,color:C.blue,fontWeight:600}}>{inv.xeroId}</td>
                  <td style={{padding:"8px 11px",fontSize:12}}>{inv.reference}</td>
                  <td style={{padding:"8px 11px",fontSize:12,color:C.slateLt}}>{proj?.name||"—"}</td>
                  <td style={{padding:"8px 11px",fontSize:12,fontWeight:600}}>{£(inv.amount)}</td>
                  <td style={{padding:"8px 11px",fontSize:12,color:C.green}}>{£(inv.paid)}</td>
                  <td style={{padding:"8px 11px",fontSize:12,color:inv.due>0?C.red:C.slateLt,fontWeight:inv.due>0?700:400}}>{inv.due>0?£(inv.due):"—"}</td>
                  <td style={{padding:"8px 11px"}}><Badge label={inv.status} color={invC(inv.status)}/></td>
                  <td style={{padding:"8px 11px",fontSize:12,color:C.slateLt}}>{fmt(inv.date)}</td>
                  <td style={{padding:"8px 11px",fontSize:12,color:inv.status==="OVERDUE"?C.red:C.slateLt}}>{fmt(inv.dueDate)}</td>
                  <td style={{padding:"8px 11px"}}>{inv.status!=="PAID"&&<Btn small variant="ghost" onClick={()=>setModal({type:"recordPayment",inv})}>💰 Record</Btn>}</td>
                </tr>
              );})}
              {filtered.length===0&&<tr><td colSpan={10} style={{padding:"28px",textAlign:"center",color:C.slateLt,fontSize:12}}>No invoices</td></tr>}
            </tbody>
          </table>
        </div>
        <h3 style={{fontSize:14,fontWeight:700,color:C.slate,margin:"0 0 10px"}}>Account Summary by Project</h3>
        {projects.map(proj=>{const pInvs=projInvs(proj.id);if(!pInvs.length)return null;const total=pInvs.reduce((s,i)=>s+i.amount,0);const paid=pInvs.reduce((s,i)=>s+i.paid,0);const due=pInvs.reduce((s,i)=>s+i.due,0);const ov=pInvs.some(i=>i.status==="OVERDUE");return(
          <div key={proj.id} style={{background:C.white,borderRadius:8,border:`1px solid ${ov?C.red:C.border}`,padding:"13px 17px",display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
            <div><div style={{fontWeight:700,fontSize:14}}>{proj.name}</div><div style={{fontSize:11,color:C.slateLt}}>{pInvs.length} invoice{pInvs.length>1?"s":""}</div></div>
            <div style={{display:"flex",gap:20,fontSize:13,alignItems:"center"}}>
              <div style={{textAlign:"right"}}><div style={{fontWeight:600}}>{£(total)}</div><div style={{fontSize:11,color:C.slateLt}}>Total</div></div>
              <div style={{textAlign:"right"}}><div style={{fontWeight:600,color:C.green}}>{£(paid)}</div><div style={{fontSize:11,color:C.slateLt}}>Received</div></div>
              <div style={{textAlign:"right"}}><div style={{fontWeight:700,color:due>0?(ov?C.red:C.amber):C.green}}>{due>0?£(due):"Paid ✓"}</div><div style={{fontSize:11,color:C.slateLt}}>Outstanding</div></div>
              {ov&&<Badge label="OVERDUE" color="red"/>}
            </div>
          </div>
        );})}
      </div>
    );
  };

  // ── MODALS ────────────────────────────────────────────────────────────────
  const AddProjectModal = () => {
    const [f,setF]=useState({name:"",client:"",address:"",flats:"",stage:"Design",jobType:JOB_TYPES[0],assignedTo:TEAM[0],source:SOURCES[0]});
    const up=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return <Modal title="New Project" onClose={()=>setModal(null)}>
      <div style={{display:"flex",flexDirection:"column",gap:13}}>
        <Field label="Project Name" required><Inp value={f.name} onChange={up("name")}/></Field>
        <div style={grid("1fr 1fr")}><Field label="Client"><Inp value={f.client} onChange={up("client")}/></Field><Field label="Job Type"><Sel options={JOB_TYPES} value={f.jobType} onChange={up("jobType")}/></Field></div>
        <Field label="Address"><Inp value={f.address} onChange={up("address")}/></Field>
        <div style={grid("1fr 1fr")}><Field label="No. of Units"><Inp type="number" value={f.flats} onChange={up("flats")}/></Field><Field label="Source"><Sel options={SOURCES} value={f.source} onChange={up("source")}/></Field></div>
        <div style={grid("1fr 1fr")}><Field label="Stage"><Sel options={STAGES} value={f.stage} onChange={up("stage")}/></Field><Field label="Assigned To"><Sel options={TEAM} value={f.assignedTo} onChange={up("assignedTo")}/></Field></div>
        <div style={{display:"flex",justifyContent:"flex-end",gap:10,paddingTop:8}}><Btn variant="secondary" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={()=>addProject(f)} disabled={!f.name}>Create Project</Btn></div>
      </div>
    </Modal>;
  };

  const AddInvoiceModal = () => {
    const pid = modal.projectId;
    const [f,setF]=useState({xeroId:"",reference:"",amount:"",date:today(),dueDate:""});
    const up=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return <Modal title="New Invoice" onClose={()=>setModal(null)}>
      <div style={{display:"flex",flexDirection:"column",gap:13}}>
        <div style={grid("1fr 1fr")}><Field label="Invoice Number"><Inp value={f.xeroId} onChange={up("xeroId")} placeholder="INV-0001"/></Field><Field label="Amount (£)"><Inp type="number" value={f.amount} onChange={up("amount")}/></Field></div>
        <Field label="Reference"><Inp value={f.reference} onChange={up("reference")} placeholder="e.g. Deposit – Stage 1"/></Field>
        <div style={grid("1fr 1fr")}><Field label="Invoice Date"><Inp type="date" value={f.date} onChange={up("date")}/></Field><Field label="Due Date"><Inp type="date" value={f.dueDate} onChange={up("dueDate")}/></Field></div>
        <div style={{display:"flex",justifyContent:"flex-end",gap:10,paddingTop:8}}><Btn variant="secondary" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={()=>{addInvoice(pid,f);}} disabled={!f.amount||!f.reference}>Save Invoice</Btn></div>
      </div>
    </Modal>;
  };

  const RecordPaymentModal = () => {
    const inv=modal.inv; const [amt,setAmt]=useState("");
    return <Modal title="Record Payment" onClose={()=>setModal(null)}>
      <div style={{display:"flex",flexDirection:"column",gap:13}}>
        <div style={{background:C.blueXlt,borderRadius:8,padding:"11px 13px",fontSize:13}}><div style={{fontWeight:600,color:C.slate}}>{inv.reference}</div><div style={{color:C.slateLt}}>Outstanding: <strong style={{color:C.red}}>{£(inv.due)}</strong></div></div>
        <Field label="Amount Received (£)"><Inp type="number" value={amt} onChange={e=>setAmt(e.target.value)} placeholder="0"/></Field>
        <Btn small variant="secondary" onClick={()=>setAmt(String(inv.due))}>Pay full amount ({£(inv.due)})</Btn>
        <div style={{display:"flex",justifyContent:"flex-end",gap:10,paddingTop:8}}><Btn variant="secondary" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={()=>recordPayment(inv.id,Number(amt))} disabled={!amt||Number(amt)<=0}>Record Payment</Btn></div>
      </div>
    </Modal>;
  };

  const RemedialModal = () => {
    const isEdit=modal.type==="editRemedial"; const rem=isEdit?modal.data:{};
    const pid=isEdit?rem.projectId:modal.projectId;
    const pFlats=projFlats(pid);
    const [f,setF]=useState({flatId:rem.flatId||pFlats[0]?.id||"",description:rem.description||"",reportedBy:rem.reportedBy||"",reportedDate:rem.reportedDate||today(),reportedVia:rem.reportedVia||"WhatsApp",status:rem.status||"Open",assignedTo:rem.assignedTo||TEAM[0],notes:rem.notes||"",resolvedDate:rem.resolvedDate||""});
    const up=k=>e=>setF(p=>({...p,[k]:e.target.value}));
    return <Modal title={isEdit?"Edit Remedial":"Log Remedial"} onClose={()=>setModal(null)}>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {pFlats.length>0&&<Field label="Flat"><select style={inp} value={f.flatId} onChange={up("flatId")}>{pFlats.map(fl=><option key={fl.id} value={fl.id}>Flat {fl.number}</option>)}</select></Field>}
        <Field label="Description"><textarea value={f.description} onChange={up("description")} style={{...inp,height:70,resize:"vertical"}} placeholder="Describe the issue…"/></Field>
        <div style={grid("1fr 1fr")}><Field label="Reported By"><Inp value={f.reportedBy} onChange={up("reportedBy")}/></Field><Field label="Via"><Sel options={["WhatsApp","Email","Phone","On Site","App"]} value={f.reportedVia} onChange={up("reportedVia")}/></Field></div>
        <div style={grid("1fr 1fr")}><Field label="Date"><Inp type="date" value={f.reportedDate} onChange={up("reportedDate")}/></Field><Field label="Assigned To"><Sel options={TEAM} value={f.assignedTo} onChange={up("assignedTo")}/></Field></div>
        <div style={grid("1fr 1fr")}><Field label="Status"><Sel options={REM_STATUS} value={f.status} onChange={up("status")}/></Field>{f.status==="Resolved"&&<Field label="Resolved Date"><Inp type="date" value={f.resolvedDate} onChange={up("resolvedDate")}/></Field>}</div>
        <Field label="Notes"><textarea value={f.notes} onChange={up("notes")} style={{...inp,height:52,resize:"vertical"}}/></Field>
        <div style={{display:"flex",justifyContent:"flex-end",gap:10,paddingTop:10}}>
          <Btn variant="secondary" onClick={()=>setModal(null)}>Cancel</Btn>
          <Btn onClick={()=>isEdit?editRemedial(rem.id,f):addRemedial(pid,modal.flatId||f.flatId,f)}>Save</Btn>
        </div>
      </div>
    </Modal>;
  };

  // ── RENDER ────────────────────────────────────────────────────────────────
  return (
    <div style={{display:"flex",height:"100vh",background:C.bg,fontFamily:"'DM Sans',system-ui,sans-serif",fontSize:13}}>
      {/* Sidebar */}
      <div style={{width:205,background:C.white,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",padding:"0 8px",flexShrink:0}}>
        <div style={{padding:"16px 8px 13px",borderBottom:`1px solid ${C.border}`,marginBottom:5}}>
          <div style={{fontWeight:800,fontSize:13,color:C.blueDk,letterSpacing:"-0.02em"}}>PM Kitchens</div>
          <div style={{fontSize:11,color:C.slateLt}}>Project Management</div>
        </div>
        <nav style={{flex:1,display:"flex",flexDirection:"column",gap:2,paddingTop:4}}>
          <NavBtn label="Dashboard"  page="dashboard" icon="🏠"/>
          <NavBtn label="Projects"   page="projects"  icon="🏗"/>
          <NavBtn label="Remedials"  page="remedials" icon="⚠️"/>
          <NavBtn label="Reports"    page="reports"   icon="📊"/>
          <NavBtn label="Accounts"   page="xero"      icon="💷"/>
        </nav>
        <div style={{padding:"10px 8px",borderTop:`1px solid ${C.border}`}}>
          <div style={{fontSize:12,fontWeight:600,color:C.slate}}>{user.name}</div>
          <div style={{fontSize:11,color:C.slateLt,marginBottom:7}}>{user.role}</div>
          <Btn small variant="ghost" full onClick={logout}>Sign Out</Btn>
        </div>
      </div>

      {/* Main */}
      <div style={{flex:1,overflow:"auto",padding:"22px 26px"}}>
        {view==="dashboard" && <Dashboard/>}
        {view==="projects"  && <ProjectsList/>}
        {view==="project"   && <ProjectDetail/>}
        {view==="flat"      && <FlatDetail/>}
        {view==="remedials" && <Remedials/>}
        {view==="reports"   && <Reports/>}
        {view==="xero"      && <Xero/>}
      </div>

      {/* Modals */}
      {modal?.type==="addProject"    && <AddProjectModal/>}
      {modal?.type==="brief"         && <Modal title={`Kitchen Brief — ${projects.find(p=>p.id===modal.projectId)?.name}`} onClose={()=>setModal(null)} wider><BriefForm projectId={modal.projectId} jobType={modal.jobType} brief={briefs[modal.projectId]} onSave={saveBrief} onClose={()=>setModal(null)}/></Modal>}
      {modal?.type==="addItem"       && <Modal title="Add Item" onClose={()=>setModal(null)} wide><ItemForm onClose={()=>setModal(null)} onSave={f=>addItem(modal.flatId,modal.projectId,f)}/></Modal>}
      {modal?.type==="editItem"      && <Modal title="Edit Item" onClose={()=>setModal(null)} wide><ItemForm item={modal.data} onClose={()=>setModal(null)} onSave={f=>editItem(modal.data.id,f)}/></Modal>}
      {modal?.type==="addFlat"       && <Modal title="Add Flat" onClose={()=>setModal(null)}><div style={{display:"flex",flexDirection:"column",gap:12}}><Field label="Flat Number"><Inp id="fn" placeholder="e.g. 12"/></Field><Field label="Notes"><Inp id="fn2" placeholder="e.g. Corner unit"/></Field><div style={{display:"flex",justifyContent:"flex-end",gap:10,paddingTop:8}}><Btn variant="secondary" onClick={()=>setModal(null)}>Cancel</Btn><Btn onClick={()=>{const n=document.getElementById("fn")?.value;if(n){setFlats([...flats,{id:uid(),projectId:modal.projectId,number:n,notes:document.getElementById("fn2")?.value||""}]);}setModal(null);}}>Add</Btn></div></div></Modal>}
      {(modal?.type==="addRemedial"||modal?.type==="editRemedial") && <RemedialModal/>}
      {modal?.type==="addInvoice"    && <AddInvoiceModal/>}
      {modal?.type==="recordPayment" && <RecordPaymentModal/>}
    </div>
  );
}
