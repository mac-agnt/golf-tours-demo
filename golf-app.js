/* ============================================================================
   GOLF DEMO APP — golf-specific screens layered onto the ACMR command centre.
   Loads AFTER the main inline script (so it can read its globals) and BEFORE
   settings-addon.js. Chrome (rail, search, chat, theme) is left exactly as-is;
   only data + module pages are golf. All data comes from window.GOLF.
   ============================================================================ */
(function(){
  if (typeof ICONS === "undefined" || typeof icon !== "function" || !window.GOLF){
    console.warn("[golf-app] load after command-centre.html main script and golf-data.js"); return;
  }
  const G = window.GOLF;

  /* ---------------------------------------------------------------- icons -- */
  Object.assign(ICONS, {
    euro:'<path d="M14.5 4A7 7 0 1 0 14.5 20"/><path d="M4 9h9"/><path d="M4 13h9"/>',
    phone:'<rect width="12" height="20" x="6" y="2" rx="3"/><path d="M11 18h2"/>',
    flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V4s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5S18 3 16.5 4.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    bed:'<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
    bus:'<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v8c0 .4.1.8.2 1.2C2.5 16.3 3 18 3 18h3"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    refresh:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
    send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    wand:'<path d="m3 21 9-9"/><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8 19 13"/><path d="M15 9h0"/><path d="M17.8 6.2 19 5"/><path d="m3 21 9-9"/><path d="M12.2 6.2 11 5"/>',
    cal:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 2v4"/><path d="M16 2v4"/>',
    building:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M16 14h.01"/>',
    bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
    link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    filter:'<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
    chevleft:'<path d="m15 18-6-6 6-6"/>',
    mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    chefhat:'<path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><path d="M6 17h12"/>',
    arrowdown:'<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    trendingDown:'<path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/>',
  });

  /* brand SVGs for notification + connector tiles (single/standard marks) */
  Object.assign(GOOGLE, {
    stripe:'<svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#635BFF"/><path fill="#fff" d="M11.9 9.6c0-.5.4-.7 1-.7.9 0 2 .3 2.9.8V7.1a7 7 0 0 0-2.9-.6c-2.4 0-4 1.2-4 3.3 0 3.2 4.4 2.7 4.4 4.1 0 .5-.5.7-1.1.7-1 0-2.2-.4-3.2-1v2.5c1 .4 2.1.7 3.2.7 2.4 0 4.1-1.2 4.1-3.3 0-3.5-4.4-2.9-4.4-4.1z"/></svg>',
    quickbooks:'<svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#2CA01C"/><circle cx="12" cy="12" r="7.2" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 7.3v9.4" stroke="#fff" stroke-width="2"/></svg>',
    website:'<svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#356859"/><circle cx="12" cy="12" r="6" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M6 12h12M12 6c2 2 2 10 0 12M12 6c-2 2-2 10 0 12" fill="none" stroke="#fff" stroke-width="1.6"/></svg>',
    canva:'<svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#00C4CC"/><path fill="#fff" d="M15.6 14.4a4 4 0 1 1-.2-5.2l-1.4 1a2.2 2.2 0 1 0 .1 3z"/></svg>',
    hubspot:'<svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#FF7A59"/><circle cx="16" cy="9" r="2.2" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="8" cy="15" r="2.6" fill="#fff"/><path d="M16 11v2l-5.5 2" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M16 7V4" stroke="#fff" stroke-width="1.6"/></svg>',
  });

  /* ---------------------------------------------------------------- config -- */
  brand.ownerSub = "Fairway & Coast";   // operator the demo represents; ACMR wordmark stays

  NAV.length = 0;
  NAV.push(
    { id:"overview",   label:"Home",       icon:"home" },
    { id:"calendar",   label:"Calendar",   icon:"cal", children:[
      { id:"cal-month", label:"Month", icon:"cal" },
      { id:"cal-week",  label:"Week",  icon:"clock" },
      { id:"cal-list",  label:"List",  icon:"table" },
    ]},
    { id:"operations", label:"Operations", icon:"layers", children:[
      { id:"ops-board",     label:"Tour board", icon:"layers" },
      { id:"ops-proposals", label:"Proposals",  icon:"doc" },
      { id:"ops-logistics", label:"Logistics",  icon:"bus" },
    ]},
    { id:"clients",    label:"Clients",    icon:"users", children:[
      { id:"clients-board", label:"Board", icon:"layers" },
      { id:"clients-table", label:"Table", icon:"table" },
    ]},
    { id:"suppliers",  label:"Suppliers",  icon:"building", children:[
      { id:"sup-courses",     label:"Courses",     icon:"flag" },
      { id:"sup-hotels",      label:"Hotels",      icon:"bed" },
      { id:"sup-transport",   label:"Transport",   icon:"bus" },
      { id:"sup-caddies",     label:"Caddies",     icon:"users" },
      { id:"sup-restaurants", label:"Restaurants", icon:"chefhat" },
    ]},
    { id:"finance",    label:"Finance",    icon:"euro" },
    { id:"insights",   label:"Insights",   icon:"trending" },
    { id:"automations",label:"Automations",icon:"bolt" },
    { id:"settings",   label:"Settings",   icon:"gear" },
  );
  Object.assign(SUBTITLES, {
    "cal-month":"The season at a glance.",
    "cal-week":"This week's tees and transfers.",
    "cal-list":"Every tour, sorted by date.",
    "ops-board":"Live tours and where each one stands.",
    "ops-proposals":"Draft, send and track proposals.",
    "ops-logistics":"Tee times, transport and caddies.",
    "clients-board":"Pipeline from enquiry to travelling.",
    "clients-table":"Every client in one table.",
    "sup-courses":"Green fees, availability and rate holds.",
    "sup-hotels":"Tiers, nightly rates and availability.",
    "sup-transport":"Operators, fleets and day rates.",
    "sup-caddies":"Caddie pools and rates by region.",
    "sup-restaurants":"Dinners, covers and rates.",
    finance:"Money in, money out and supplier payouts.",
    insights:"How the business is performing this season.",
    automations:"Triggered email and task sequences.",
    settings:"Company, team, connectors and templates.",
  });
  /* map each child page to its parent (for the page-header eyebrow + default route) */
  const NAV_SECTION={};
  NAV.forEach(p=>{ if(p.children) p.children.forEach(ch=>{ NAV_SECTION[ch.id]=p.label; }); });
  window.__navSection=id=>NAV_SECTION[id]||null;

  CHATS.length = 0;
  CHATS.push(
    { id:"g1", title:"Murphy Group proposal",       when:"Today",     blurb:"Drafting Ballybunion and Lahinch for 8 golfers in May." },
    { id:"g2", title:"Waterville green fee",         when:"Today",     blurb:"Chasing the outstanding green fee on the Chasing Scratch tour." },
    { id:"g3", title:"Thompson flight details",      when:"Yesterday", blurb:"Five of twelve still to send flights and rooming." },
    { id:"g4", title:"Adare 2027 availability",      when:"Yesterday", blurb:"Tracking Ryder Cup year tee times for the Delaney Society." },
    { id:"g5", title:"September conversion review",   when:"2 days ago",blurb:"Why the new proposal flow lifted conversion." },
  );

  NOTIFICATIONS.length = 0;
  G.feed.forEach(n => NOTIFICATIONS.push(n));

  /* ---------------------------------------------------------------- styles -- */
  const css = document.createElement("style");
  css.textContent = `
  :root{ --g-green:var(--accent); --g-amber:#B8862F; --g-red:#B1573F; --g-grey:var(--ink-3); }
  [data-theme="dark"]{ --g-amber:#D7A646; --g-red:#D6735A; }

  /* status atoms */
  .dot{width:8px;height:8px;border-radius:99px;flex:none;display:inline-block}
  .dot.green{background:var(--g-green)} .dot.amber{background:var(--g-amber)}
  .dot.red{background:var(--g-red)} .dot.grey{background:var(--g-grey);opacity:.5}
  .pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;font-size:11.5px;font-weight:600;letter-spacing:.01em;border:1px solid var(--hairline-2);color:var(--ink-2);background:var(--surface-2);white-space:nowrap}
  .pill.green{color:var(--g-green);background:var(--accent-soft);border-color:transparent}
  .pill.amber{color:var(--g-amber);background:color-mix(in srgb,var(--g-amber) 12%,transparent);border-color:transparent}
  .pill.red{color:var(--g-red);background:color-mix(in srgb,var(--g-red) 12%,transparent);border-color:transparent}
  .pill.flat{background:transparent}

  /* AI accent badge — sparkle treatment reused from the Insights card */
  .aibadge{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}
  .aibadge .ic{color:var(--accent)}

  /* stage stepper */
  .stepper{display:flex;gap:4px;align-items:center}
  .stepper .seg{width:20px;height:5px;border-radius:99px;background:var(--hairline-2)}
  .stepper .seg.on{background:var(--accent)}
  .stepper.pipeline .seg{background:repeating-linear-gradient(90deg,var(--hairline-2),var(--hairline-2) 3px,transparent 3px,transparent 6px)}

  /* checklist mini icons */
  .checks{display:flex;gap:14px}
  .checks .ck{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--ink-2)}
  .checks .ck .ic{color:var(--ink-3)}
  .checks .ck .dot{margin-left:-2px}

  /* segmented sub-nav */
  .subnav{display:inline-flex;gap:2px;padding:4px;border-radius:13px;background:var(--surface-2);border:1px solid var(--hairline)}
  .subnav button{padding:8px 16px;border-radius:9px;font-size:13px;font-weight:500;color:var(--ink-2);background:transparent;transition:color var(--dur) var(--ease),background-color var(--dur) var(--ease)}
  .subnav button:hover{color:var(--ink)}
  .subnav button.on{color:var(--ink);background:var(--surface);box-shadow:var(--shadow-sm);font-weight:600}
  .toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:4px}
  .toolbar .spacer{flex:1}

  /* generic clickable list row */
  .grow{display:flex;align-items:center;gap:16px;width:100%;text-align:left;padding:15px 18px;border-bottom:1px solid var(--hairline);transition:background-color var(--dur) var(--ease)}
  .grow:last-child{border-bottom:none}
  .grow:hover{background:var(--surface-2)}
  .grow .ava{width:38px;height:38px;flex:none;border-radius:11px;display:grid;place-items:center;font-size:12.5px;font-weight:600;color:var(--ink-2);background:var(--surface-2);border:1px solid var(--hairline)}
  .grow .gm{min-width:0}
  .grow .gm b{display:block;font-size:14px;font-weight:600;letter-spacing:-.01em}
  .grow .gm span{font-size:12.5px;color:var(--ink-3)}
  .cardlist{padding:0;overflow:hidden}
  .tbl tbody tr.clickable{cursor:pointer;transition:background-color var(--dur) var(--ease)}
  .tbl tbody tr.clickable:hover{background:var(--surface-2)}

  .gflag{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--g-red)}

  /* KPI highlight */
  .card.flash{box-shadow:0 0 0 2px var(--accent),var(--shadow-lift);border-color:transparent}

  /* hero prompt chips */
  .hero-chips{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;max-width:var(--home-max);margin:18px auto 0;padding:0 24px}
  .chatpage[data-mode="chat"] .hero-chips{display:none}
  .chip{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border-radius:13px;font-size:13px;font-weight:500;color:var(--ink-2);
        border:1px solid var(--hairline);background:var(--surface);box-shadow:var(--shadow-sm);text-align:left;
        transition:transform var(--dur) var(--ease),color var(--dur) var(--ease),box-shadow var(--dur) var(--ease),border-color var(--dur) var(--ease)}
  .chip .ic{color:var(--accent)}
  .chip:hover{color:var(--ink);border-color:var(--hairline-2);box-shadow:var(--shadow)}
  @media (prefers-reduced-motion:no-preference){ .chip:hover{transform:translateY(-1px)} .chip:active{transform:scale(.97)} }

  /* notification red alert */
  .note.alert{box-shadow:var(--shadow),inset 3px 0 0 var(--g-red)}
  .note.alert .note-title{color:var(--g-red)}

  /* kanban */
  .kboard-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:-2px 0 4px}
  .kstat{background:var(--surface);border:1px solid var(--hairline);border-radius:14px;padding:12px 14px;box-shadow:var(--shadow-sm)}
  .kstat .kk{font-size:10.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}
  .kstat .kv{font-size:20px;font-weight:650;letter-spacing:-.02em;margin-top:4px;font-variant-numeric:tabular-nums;line-height:1}
  .kstat .ks{font-size:11.5px;color:var(--ink-3);margin-top:4px}

  .kanban{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;align-items:start}
  .kcol{display:flex;flex-direction:column;gap:9px;min-width:0;background:var(--surface-2);border:1px solid var(--hairline);border-radius:16px;padding:10px 10px 12px;min-height:170px;
        transition:background-color var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
  .kcol-h{display:flex;align-items:center;gap:8px;padding:3px 3px 0}
  .kcol-h .kdot{width:8px;height:8px;border-radius:99px;flex:none;background:var(--stage,var(--ink-3))}
  .kcol-h b{font-size:11px;font-weight:650;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2)}
  .kcol-h .kcount{margin-left:auto;font-size:11px;font-weight:600;color:var(--ink-3);background:var(--surface);border:1px solid var(--hairline);border-radius:99px;min-width:20px;text-align:center;padding:1px 7px;font-variant-numeric:tabular-nums}
  .kcol-sum{font-size:11px;color:var(--ink-3);padding:0 3px 2px;font-variant-numeric:tabular-nums;margin-top:-5px}
  .kcol-drop{font-size:11.5px;color:var(--ink-3);text-align:center;padding:20px 4px;border:1px dashed var(--hairline-2);border-radius:11px;background:var(--surface)}

  .kcard{position:relative;text-align:left;width:100%;padding:12px 13px 11px;border-radius:13px;background:var(--surface);border:1px solid var(--hairline);box-shadow:var(--shadow-sm);overflow:hidden;
         display:flex;flex-direction:column;gap:8px;transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease),border-color var(--dur) var(--ease)}
  .kcard::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--stage,var(--ink-3));opacity:.9}
  .kcard:hover{box-shadow:var(--shadow-lift);border-color:var(--hairline-2)}
  @media (prefers-reduced-motion:no-preference){ .kcard:hover{transform:translateY(-2px)} }
  .kcard .ktop{display:flex;align-items:flex-start;gap:8px}
  .kcard b{font-size:13px;font-weight:600;letter-spacing:-.01em;line-height:1.25;flex:1}
  .kcard .kmeta{font-size:11.5px;color:var(--ink-3);line-height:1.4}
  .kcard .kvrow{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
  .kcard .kval{font-size:14.5px;font-weight:650;letter-spacing:-.02em;font-variant-numeric:tabular-nums;color:var(--ink)}
  .kcard .kbar{height:4px;border-radius:99px;background:var(--hairline-2);overflow:hidden}
  .kcard .kbar i{display:block;height:100%;border-radius:99px;background:var(--g-green);transition:width var(--dur) var(--ease)}
  .kcard .kchecks{display:flex;align-items:center;gap:5px}
  .kcard .kchecks .dot{width:6px;height:6px}
  .kcard .kfoot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:1px}
  .kcard .ktime{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--ink-3);font-variant-numeric:tabular-nums}
  @media (max-width:1080px){ .kboard-stats{grid-template-columns:repeat(2,1fr)} }

  /* progress bar */
  .pbar{height:7px;border-radius:99px;background:var(--hairline-2);overflow:hidden}
  .pbar i{display:block;height:100%;border-radius:99px;background:var(--accent)}

  /* proposal studio */
  .studio{display:grid;grid-template-columns:340px 1fr;gap:22px;align-items:start}
  .spec label{display:block;font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);margin:0 0 6px}
  .spec .fld{margin-bottom:14px}
  .spec input,.spec .fakeinput{width:100%;font-family:inherit;font-size:13.5px;color:var(--ink);background:var(--surface-2);border:1px solid var(--hairline);border-radius:10px;padding:10px 12px}
  .spec input:focus{outline:none;border-color:var(--hairline-2)}
  .price-card{margin-top:6px;padding:16px;border-radius:14px;background:var(--accent-soft);border:1px solid transparent}
  .price-card .pr{display:flex;justify-content:space-between;align-items:baseline;padding:6px 0}
  .price-card .pr b{font-size:18px;font-weight:600;letter-spacing:-.02em;color:var(--ink);font-variant-numeric:tabular-nums}
  .price-card .pr span{font-size:12.5px;color:var(--ink-2)}
  .price-card .usd{font-size:12px;color:var(--ink-3)}
  .pv-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap}
  .pv-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
  .pg{position:relative;aspect-ratio:3/4;border-radius:10px;overflow:hidden;background:var(--surface-2);border:1px solid var(--hairline);box-shadow:var(--shadow-sm);
      display:flex;flex-direction:column;justify-content:flex-end;transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
  @media (prefers-reduced-motion:no-preference){ .pg{opacity:0;animation:rise .5s var(--ease) forwards;animation-delay:calc(var(--i,0)*45ms)} .pg:hover{transform:translateY(-3px);box-shadow:var(--shadow-lift)} }
  .pg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .pg .pg-ov{position:relative;padding:9px 10px;background:linear-gradient(transparent,rgba(10,10,8,.72));color:#fff}
  .pg .pg-ov b{display:block;font-size:11px;font-weight:600;line-height:1.25}
  .pg .pg-ov span{font-size:9.5px;opacity:.85}
  .pg.text{justify-content:center;align-items:flex-start;padding:14px}
  .pg.text .pt-k{font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
  .pg.text .pt-h{font-family:var(--font-serif);font-size:15px;line-height:1.15;color:var(--ink);margin-top:8px}
  .pg .pgno{position:absolute;top:7px;right:8px;font-size:9px;font-weight:600;color:#fff;background:rgba(0,0,0,.35);border-radius:6px;padding:2px 5px;z-index:2}
  .pg.text .pgno{color:var(--ink-3);background:var(--surface)}

  /* drawer */
  .gdrawer-back{position:fixed;inset:0;z-index:95;display:none;background:rgba(20,19,15,.18)}
  [data-theme="dark"] .gdrawer-back{background:rgba(0,0,0,.46)}
  .gdrawer-back.open{display:block}
  .gdrawer{position:fixed;top:0;right:0;bottom:0;width:540px;max-width:94vw;z-index:96;background:var(--surface);border-left:1px solid var(--hairline);
           box-shadow:-24px 0 60px -30px rgba(20,19,15,.5);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .34s var(--ease)}
  .gdrawer.wide{width:780px}
  .gdrawer-back.open .gdrawer{transform:none}
  @media (prefers-reduced-motion:reduce){ .gdrawer{transition:none} }
  .gd-head{display:flex;align-items:flex-start;gap:12px;padding:20px 24px 14px;border-bottom:1px solid var(--hairline)}
  .gd-head .gm{flex:1;min-width:0}
  .gd-crumb{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);margin-bottom:7px;display:flex;align-items:center;gap:5px}
  .gd-head h3{margin:0;font-size:18px;font-weight:600;letter-spacing:-.02em}
  .gd-head p{margin:5px 0 0;font-size:13px;color:var(--ink-3)}
  .gd-qa{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
  .gd-tabs{display:flex;gap:2px;padding:6px 16px 0;border-bottom:1px solid var(--hairline);overflow-x:auto;scrollbar-width:none}
  .gd-tabs::-webkit-scrollbar{display:none}
  .gd-tabs button{padding:9px 13px;font-size:12.5px;font-weight:500;color:var(--ink-3);white-space:nowrap;border-bottom:2px solid transparent;transition:color var(--dur) var(--ease),border-color var(--dur) var(--ease)}
  .gd-tabs button:hover{color:var(--ink-2)}
  .gd-tabs button.on{color:var(--ink);border-bottom-color:var(--accent);font-weight:600}
  .gd-body{flex:1;overflow-y:auto;padding:20px 24px 28px;display:flex;flex-direction:column;gap:22px}
  .gd-sec h4{margin:0 0 12px;font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3)}
  .gd-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .minicard{padding:13px 15px;border-radius:12px;background:var(--surface-2);border:1px solid var(--hairline)}
  .minicard .mk-k{font-size:11px;color:var(--ink-3);margin-bottom:5px}
  .minicard .mk-v{font-size:17px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  .minicard .mk-v.red{color:var(--g-red)} .minicard .mk-v.green{color:var(--accent)}
  .minicard .mk-s{font-size:11.5px;color:var(--ink-3);margin-top:4px}
  .supp{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--hairline)}
  .supp:last-child{border-bottom:none}
  .supp .sm{flex:1;min-width:0}
  .supp .sm b{display:block;font-size:13.5px;font-weight:600}
  .supp .sm span{font-size:12px;color:var(--ink-3)}
  .supp .mini-act{font-size:11.5px;font-weight:600;color:var(--accent);display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border-radius:8px;background:var(--accent-soft);white-space:nowrap;transition:opacity var(--dur) var(--ease)}
  .supp .mini-act:hover{opacity:.8}
  .ditin{display:flex;gap:14px;padding:13px 0;border-bottom:1px solid var(--hairline)}
  .ditin:last-child{border-bottom:none}
  .ditin .dd{width:64px;flex:none}
  .ditin .dd b{font-size:13px;font-weight:600;display:block}
  .ditin .dm{flex:1;min-width:0}
  .ditin .dm b{font-size:13.5px;font-weight:600;display:block}
  .ditin .dm span{font-size:12px;color:var(--ink-3);display:block;margin-top:2px}
  .ditin .ttee{font-size:12.5px;font-weight:600;color:var(--accent);font-variant-numeric:tabular-nums}
  .docrow{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--hairline)}
  .docrow:last-child{border-bottom:none}
  .docrow .di{width:34px;height:34px;flex:none;border-radius:9px;display:grid;place-items:center;color:var(--ink-3);background:var(--surface-2);border:1px solid var(--hairline)}
  .docrow .dm{flex:1;min-width:0}
  .docrow .dm b{display:block;font-size:13.5px;font-weight:600}
  .docrow .dm span{font-size:12px;color:var(--ink-3)}
  .timeline{display:flex;flex-direction:column;gap:0}
  .tl{display:flex;gap:12px;padding-bottom:16px;position:relative}
  .tl:last-child{padding-bottom:0}
  .tl .tl-dot{width:10px;height:10px;border-radius:99px;background:var(--accent);flex:none;margin-top:4px;position:relative;z-index:1}
  .tl:not(:last-child)::before{content:"";position:absolute;left:4.5px;top:14px;bottom:0;width:1px;background:var(--hairline-2)}
  .tl .tl-m{font-size:13px;color:var(--ink-2)}
  .tl .tl-t{font-size:11.5px;color:var(--ink-3);display:block;margin-top:2px}
  .gd-foot{padding:14px 24px;border-top:1px solid var(--hairline);display:flex;gap:10px;flex-wrap:wrap}
  .gprimary{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:12px;font-size:13px;font-weight:600;color:#fff;background:var(--accent);
            transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease)}
  .gprimary:hover{opacity:.9}
  @media (prefers-reduced-motion:no-preference){ .gprimary:active{transform:scale(.97)} }

  /* email draft block */
  .draft{border:1px solid var(--hairline);border-radius:14px;background:var(--surface-2);padding:16px;font-size:13px;line-height:1.6;color:var(--ink-2)}
  .draft .dh{font-size:11.5px;color:var(--ink-3);margin-bottom:8px}
  .draft b{color:var(--ink)}

  /* charts */
  .chart{width:100%;height:auto;display:block}
  .barrow{display:flex;align-items:center;gap:12px;padding:9px 0}
  .barrow .bl{width:140px;flex:none;font-size:13px;color:var(--ink-2)}
  .barrow .bt{flex:1;height:9px;border-radius:99px;background:var(--hairline-2);overflow:hidden}
  .barrow .bt i{display:block;height:100%;background:var(--accent);border-radius:99px}
  .barrow .bn{width:44px;text-align:right;font-size:12.5px;color:var(--ink-3);font-variant-numeric:tabular-nums}
  .funnel{display:flex;flex-direction:column;gap:8px}
  .fstep{display:flex;align-items:center;gap:12px}
  .fbar{height:34px;border-radius:9px;background:var(--accent-soft);display:flex;align-items:center;padding:0 12px;color:var(--accent);font-weight:600;font-size:13px;min-width:60px}
  .fstep .fl{flex:none;width:120px;font-size:13px;color:var(--ink-2)}
  .fstep .fn{font-size:12.5px;color:var(--ink-3);font-variant-numeric:tabular-nums}

  /* ===================== INSIGHTS v2 ===================== */
  .ins-kpi{display:flex;flex-direction:column;min-height:160px}
  .ins-kpi .ik-val{font-size:clamp(1.85rem,3.1vw,2.35rem);font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1;margin:14px 0 0}
  .ins-kpi .ik-sub{color:var(--ink-2);font-size:12.5px;margin-top:9px;line-height:1.4}
  .ins-kpi .ik-foot{margin-top:auto;padding-top:16px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
  .ins-kpi .spark{width:62px;height:24px;flex:none;display:block}
  .delta{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;font-variant-numeric:tabular-nums}
  .delta.up{color:var(--accent)} .delta.down{color:var(--g-red)} .delta.flat{color:var(--ink-3)}
  .delta .dpts{color:var(--ink-3);font-weight:500}

  /* line chart v2 */
  .lchart{position:relative;width:100%;margin-top:4px}
  .lchart svg.lc{width:100%;height:auto;display:block;overflow:visible}
  .lc-line{stroke:var(--accent);stroke-width:2.5;fill:none;stroke-linejoin:round;stroke-linecap:round}
  .lc-prev{stroke:var(--ink-3);stroke-width:1.5;fill:none;stroke-dasharray:3 4;opacity:.5}
  .lc-grid{stroke:var(--hairline);stroke-width:1}
  .lc-ylab,.lc-xlab{font-size:10px;fill:var(--ink-3);font-variant-numeric:tabular-nums}
  .lc-guide{stroke:var(--hairline-2);stroke-width:1;opacity:0;transition:opacity var(--dur-fast) var(--ease)}
  .lc-hd{fill:var(--surface);stroke:var(--accent);stroke-width:2;opacity:0;transition:opacity var(--dur-fast) var(--ease)}
  .lchart.hot .lc-guide,.lchart.hot .lc-hd{opacity:1}
  .lc-tip{position:absolute;top:0;left:0;transform:translate(-50%,-122%);pointer-events:none;opacity:0;z-index:3;
          background:var(--ink);color:var(--surface);border-radius:9px;padding:7px 10px;white-space:nowrap;
          font-size:13px;font-weight:600;box-shadow:var(--shadow);transition:opacity var(--dur-fast) var(--ease)}
  [data-theme="dark"] .lc-tip{color:var(--bg)}
  .lc-tip .tm{color:var(--ink-3);font-weight:600;display:block;font-size:10px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:2px}
  .lchart.hot .lc-tip{opacity:1}
  .lc-legend{display:flex;gap:18px;margin-top:12px;flex-wrap:wrap}
  .lc-legend span{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;color:var(--ink-3)}
  .lc-legend i{width:16px;height:2px;border-radius:2px;background:var(--accent);flex:none}
  .lc-legend i.prev{background:var(--ink-3);opacity:.55}
  @media (prefers-reduced-motion:no-preference){
    .lc-line{stroke-dasharray:var(--len);stroke-dashoffset:var(--len);animation:lcdraw 1.05s var(--ease) forwards}
    @keyframes lcdraw{to{stroke-dashoffset:0}}
  }

  /* ranked bars v2 */
  .rbar{display:grid;grid-template-columns:16px minmax(96px,150px) 1fr 56px;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid var(--hairline)}
  .rbar:last-child{border-bottom:none}
  .rbar .rk{font-size:11px;color:var(--ink-3);font-variant-numeric:tabular-nums;text-align:center}
  .rbar .rl{font-size:13px;color:var(--ink);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .rbar .rt{height:10px;border-radius:99px;background:var(--surface-2);border:1px solid var(--hairline);overflow:hidden}
  .rbar .rt i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--accent) 62%,transparent),var(--accent));transform-origin:left center}
  .rbar .rn{text-align:right;font-size:13px;color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}
  .rbar .rn small{color:var(--ink-3);font-weight:500;font-size:11px}
  @media (prefers-reduced-motion:no-preference){ .rbar .rt i{animation:barx .7s var(--ease) both} @keyframes barx{from{transform:scaleX(0)}to{transform:scaleX(1)}} }
  @media (max-width:520px){ .rbar{grid-template-columns:14px 1fr 46px;gap:9px} .rbar .rt{display:none} }

  /* funnel v2 */
  .fnl{display:flex;flex-direction:column;gap:1px;margin-top:6px}
  .fnl-bar{height:48px;border-radius:11px;background:var(--accent-soft);display:flex;align-items:center;gap:11px;padding:0 16px;transform-origin:left center;min-width:128px}
  .fnl-bar b{font-size:17px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
  .fnl-bar span{font-size:12.5px;color:var(--ink-2)}
  .fnl-drop{display:flex;align-items:center;gap:7px;padding:4px 0 4px 16px;font-size:11.5px;color:var(--ink-3);height:22px}
  .fnl-drop b{color:var(--accent);font-weight:600}
  .fnl-drop .dr{margin-left:auto;color:var(--ink-3)}
  @media (prefers-reduced-motion:no-preference){ .fnl-bar{animation:barx .6s var(--ease) both} }
  .ins-cap{display:flex;align-items:baseline;gap:8px;margin-top:14px;font-size:12.5px;color:var(--ink-3)}
  .ins-cap b{color:var(--ink-2);font-weight:600}

  /* phone frame (portal) */
  .portal-wrap{display:flex;justify-content:center;padding:8px 0 16px}
  .phone{width:340px;max-width:100%;border-radius:42px;background:var(--surface);border:1px solid var(--hairline-2);
         box-shadow:var(--shadow-lift);padding:12px;position:relative}
  .phone::before{content:"";position:absolute;top:16px;left:50%;transform:translateX(-50%);width:80px;height:6px;border-radius:99px;background:var(--hairline-2)}
  .pscreen{border-radius:30px;overflow:hidden;background:var(--bg);border:1px solid var(--hairline)}
  .phero{position:relative;padding:38px 20px 24px;color:#fff;background-size:cover;background-position:center}
  .phero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,20,16,.25),rgba(10,20,16,.78))}
  .phero>*{position:relative;z-index:1}
  .phero .pk{font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;opacity:.9}
  .phero .pcount{font-family:var(--font-serif);font-size:38px;line-height:1;margin:10px 0 4px}
  .pbody{padding:16px}
  .pitin{display:flex;gap:12px;padding:11px 0;border-bottom:1px solid var(--hairline)}
  .pitin:last-child{border-bottom:none}
  .pitin .pd{width:42px;flex:none;text-align:center}
  .pitin .pd b{display:block;font-size:16px;font-weight:600;line-height:1}
  .pitin .pd span{font-size:10px;color:var(--ink-3);text-transform:uppercase;letter-spacing:.06em}
  .pitin .pm b{font-size:13.5px;font-weight:600;display:block}
  .pitin .pm span{font-size:12px;color:var(--ink-3)}
  .pbtns{display:flex;gap:10px;margin-top:14px}
  .pbtn{flex:1;text-align:center;padding:11px;border-radius:12px;font-size:12.5px;font-weight:600;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:6px}
  .pbtn.sec{background:var(--surface-2);color:var(--ink);border:1px solid var(--hairline)}
  .preview-tag{display:inline-flex;align-items:center;gap:7px;padding:7px 14px;border-radius:99px;font-size:12px;font-weight:600;color:var(--accent);background:var(--accent-soft);margin-bottom:8px}

  .comingsoon{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:48px 24px;border:1px dashed var(--hairline-2);border-radius:18px;background:var(--surface-2);color:var(--ink-3)}
  .comingsoon .cs-ic{width:52px;height:52px;border-radius:14px;display:grid;place-items:center;color:var(--ink-3);background:var(--surface)}
  .comingsoon b{font-size:15px;color:var(--ink-2)}

  .connrow{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--hairline)}
  .connrow:last-child{border-bottom:none}
  .conn-tile{width:40px;height:40px;flex:none;border-radius:11px;display:grid;place-items:center;border:1px solid var(--hairline-2);overflow:hidden;background:var(--surface)}
  .connrow .cm{flex:1;min-width:0}
  .connrow .cm b{display:block;font-size:14px;font-weight:600}
  .connrow .cm span{font-size:12.5px;color:var(--ink-3)}

  /* ---- INBOX two-pane ---- */
  .inbox{display:grid;grid-template-columns:330px 1fr;gap:18px;align-items:start;height:calc(100vh - var(--topbar-h) - 150px);min-height:480px}
  .thread-list{display:flex;flex-direction:column;overflow-y:auto;height:100%}
  .ti{display:flex;flex-direction:column;gap:5px;width:100%;text-align:left;padding:14px 16px;border-bottom:1px solid var(--hairline);transition:background-color var(--dur) var(--ease)}
  .ti:hover{background:var(--surface-2)}
  .ti.on{background:var(--accent-soft)}
  .ti-top{display:flex;align-items:center;gap:8px}
  .ti-top b{font-size:13.5px;font-weight:600;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ti-top .t{font-size:11px;color:var(--ink-3);white-space:nowrap}
  .ti-sub{font-size:12.5px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ti-meta{display:flex;align-items:center;gap:7px}
  .thread-view{display:flex;flex-direction:column;height:100%;overflow:hidden}
  .tv-head{padding:16px 20px;border-bottom:1px solid var(--hairline)}
  .tv-head h3{margin:0 0 4px;font-size:15px;font-weight:600}
  .tv-head .tv-meta{font-size:12.5px;color:var(--ink-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .tv-link{font-size:12px;font-weight:600;color:var(--accent);display:inline-flex;align-items:center;gap:5px}
  .tv-body{flex:1;overflow-y:auto;padding:18px 20px;display:flex;flex-direction:column;gap:14px}
  .bubble{max-width:80%;padding:12px 15px;border-radius:14px;font-size:13.5px;line-height:1.55}
  .bubble.in{align-self:flex-start;background:var(--surface-2);border:1px solid var(--hairline);color:var(--ink)}
  .bubble.out{align-self:flex-end;background:var(--accent-soft);color:var(--ink)}
  .bubble .bf{font-size:11.5px;color:var(--ink-3);margin-bottom:5px}
  .tv-foot{border-top:1px solid var(--hairline);padding:14px 20px}

  /* ---- CALENDAR ---- */
  .cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
  .cal-dow{font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3);text-align:center;padding:4px 0}
  .cal-cell{position:relative;min-height:118px;border-radius:12px;border:1px solid var(--hairline);background:var(--surface);padding:8px 8px 7px;display:flex;flex-direction:column;gap:5px;overflow:hidden;transition:border-color var(--dur) var(--ease),box-shadow var(--dur) var(--ease)}
  .cal-cell.empty{background:transparent;border-color:transparent;min-height:0}
  .cal-cell.in-tour{background:var(--tcsoft,var(--surface-2))}
  .cal-cell .cd{font-size:12px;color:var(--ink-3);font-variant-numeric:tabular-nums;display:flex;align-items:center;justify-content:space-between;gap:6px}
  .cal-cell.today{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
  .cal-cell.today .cd{color:var(--accent);font-weight:700}
  .cal-tband{height:5px;border-radius:99px;background:var(--tc);margin:1px 0 2px}
  .cal-tband.s0{border-top-left-radius:0;border-bottom-left-radius:0;margin-left:-8px}
  .cal-tband.e0{border-top-right-radius:0;border-bottom-right-radius:0;margin-right:-8px}
  .cal-tname{font-size:10px;font-weight:700;letter-spacing:.02em;color:var(--tc);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cal-ev{display:block;width:100%;text-align:left;border-radius:7px;padding:4px 7px;line-height:1.2;transition:transform var(--dur) var(--ease),opacity var(--dur) var(--ease)}
  .cal-ev:hover{opacity:.88}
  @media (prefers-reduced-motion:no-preference){ .cal-ev:hover{transform:translateY(-1px)} }
  .cal-ev .evt{font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:4px}
  .cal-ev .evs{font-size:10px;opacity:.82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cal-ev.fill{background:var(--tc);color:#fff}
  .cal-ev.fill .evs{opacity:.9}
  .cal-ev.mile{background:var(--surface-2);border:1px solid var(--hairline)}
  .cal-ev.mile .evt{color:var(--ink-2)}
  .cal-ev.mile .mdot{width:6px;height:6px;border-radius:99px;flex:none;background:var(--mc,var(--ink-3))}
  .cal-more{font-size:10px;color:var(--ink-3);padding:1px 3px 0}
  .cal-block{width:100%;text-align:left;font-size:11px;font-weight:600;color:#fff;padding:4px 7px;border-radius:7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity var(--dur) var(--ease)}
  .cal-block:hover{opacity:.85}
  .cal-week{display:flex;flex-direction:column;gap:8px}
  .cw-row{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;border:1px solid var(--hairline);background:var(--surface)}
  .cw-row .cwd{width:60px;flex:none;text-align:center}
  .cw-row .cwd b{display:block;font-size:18px;font-weight:600;line-height:1}
  .cw-row .cwd span{font-size:10.5px;color:var(--ink-3);text-transform:uppercase}
  .cal-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:12px;color:var(--ink-2)}
  .cal-legend span{display:inline-flex;align-items:center;gap:6px}
  .cal-legend i{width:10px;height:10px;border-radius:4px;display:inline-block}

  /* ---- toggle switch (automations) ---- */
  .gtog{position:relative;width:42px;height:24px;flex:none;border-radius:99px;background:var(--hairline-2);transition:background-color var(--dur) var(--ease)}
  .gtog.on{background:var(--accent)}
  .gtog::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:99px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform var(--dur) var(--ease)}
  .gtog.on::after{transform:translateX(18px)}
  .autorow{display:flex;align-items:center;gap:16px;padding:16px 18px;border-bottom:1px solid var(--hairline)}
  .autorow:last-child{border-bottom:none}
  .autorow .ai-ic{width:40px;height:40px;flex:none;border-radius:11px;display:grid;place-items:center;color:var(--accent);background:var(--accent-soft)}
  .autorow .am{flex:1;min-width:0}
  .autorow .am b{display:block;font-size:14px;font-weight:600}
  .autorow .am .trig{font-size:12.5px;color:var(--ink-3);display:flex;align-items:center;gap:7px;margin-top:3px;flex-wrap:wrap}
  .autorow .am .trig .arr{color:var(--accent)}
  .seq{display:flex;flex-direction:column;gap:0}
  .seqstep{display:flex;gap:14px;position:relative;padding-bottom:18px}
  .seqstep:last-child{padding-bottom:0}
  .seqstep .sq-ic{width:36px;height:36px;flex:none;border-radius:10px;display:grid;place-items:center;color:var(--accent);background:var(--accent-soft);z-index:1}
  .seqstep:not(:last-child)::before{content:"";position:absolute;left:17.5px;top:36px;bottom:0;width:1px;background:var(--hairline-2)}
  .seqstep .sqm b{display:block;font-size:13.5px;font-weight:600}
  .seqstep .sqm span{font-size:12.5px;color:var(--ink-3)}
  .seqadd{display:flex;align-items:center;gap:10px;margin-top:14px;padding:12px;border:1px dashed var(--hairline-2);border-radius:12px;color:var(--ink-3);font-size:13px;font-weight:500;width:100%;transition:color var(--dur) var(--ease),border-color var(--dur) var(--ease)}
  .seqadd:hover{color:var(--ink-2);border-color:var(--ink-3)}

  /* ---- automation row: clickable, with live audience summary ---- */
  .autorow.clickable{cursor:pointer;transition:background-color var(--dur) var(--ease)}
  .autorow.clickable:hover{background:var(--surface-2)}
  .autorow .am .sum{display:flex;align-items:center;gap:10px;margin-top:5px;font-size:11.5px;color:var(--ink-3);flex-wrap:wrap}
  .autorow .am .sum i{font-style:normal;display:inline-flex;align-items:center;gap:5px}
  .autorow .am .sum i::before{content:"";width:6px;height:6px;border-radius:99px;background:var(--g-grey);opacity:.5}
  .autorow .am .sum i.g::before{background:var(--g-green);opacity:1}
  .autorow .am .sum i.b::before{background:#3F6F8F;opacity:1}
  .autorow .am .sum i.a::before{background:var(--g-amber);opacity:1}
  .autorow .am .sum i.r::before{background:var(--g-red);opacity:1}
  .autorow .seemore{color:var(--ink-3);display:inline-flex;flex:none}

  /* ---- automation detail (drawer) ---- */
  .auto-hero{display:flex;gap:14px;align-items:flex-start;margin-bottom:6px}
  .auto-hero .ai-ic{width:46px;height:46px;flex:none;border-radius:13px;display:grid;place-items:center;color:var(--accent);background:var(--accent-soft)}
  .auto-hero h3{margin:0;font-size:18px;letter-spacing:-.01em}
  .auto-hero .trig{font-size:13px;color:var(--ink-3);display:flex;align-items:center;gap:7px;margin-top:5px;flex-wrap:wrap}
  .auto-hero .trig .arr{color:var(--accent);display:inline-flex}
  .auto-stats{display:flex;gap:10px;margin:18px 0 4px;flex-wrap:wrap}
  .auto-stat{flex:1;min-width:84px;padding:13px 15px;border-radius:13px;background:var(--surface-2);border:1px solid var(--hairline)}
  .auto-stat b{display:block;font-size:21px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums}
  .auto-stat span{font-size:11px;color:var(--ink-3);margin-top:6px;display:block;letter-spacing:.02em}
  .aud-row{display:flex;gap:13px;align-items:center;padding:13px 12px;margin:0 -12px;border-radius:12px;border-bottom:1px solid var(--hairline);width:calc(100% + 24px);text-align:left;background:none;transition:background-color var(--dur) var(--ease)}
  .aud-row:last-child{border-bottom:none}
  .aud-row.clickable{cursor:pointer}
  .aud-row.clickable:hover{background:var(--surface-2)}
  .aud-row .ava{width:38px;height:38px;flex:none;border-radius:11px;display:grid;place-items:center;font-size:12.5px;font-weight:600;color:var(--ink-2);background:var(--surface-2);border:1px solid var(--hairline)}
  .aud-m{flex:1;min-width:0}
  .aud-m b{display:block;font-size:13.5px;font-weight:600}
  .aud-m span{font-size:12px;color:var(--ink-3);display:block;margin-top:1px}
  .aud-r{display:flex;flex-direction:column;align-items:flex-end;gap:5px;flex:none}
  .aud-r .aud-when{font-size:11px;color:var(--ink-3);white-space:nowrap}

  /* ===================== AUTOMATIONS v2 ===================== */
  /* status-coloured avatar atom (shared by gallery + flow + panel) */
  .fava{width:25px;height:25px;flex:none;border-radius:99px;display:grid;place-items:center;font-size:9.5px;font-weight:600;color:#fff;border:2px solid var(--surface)}
  .fava.g{background:var(--g-green)} .fava.b{background:#3F6F8F} .fava.a{background:var(--g-amber)} .fava.r{background:var(--g-red)} .fava.x{background:var(--ink-3)}
  .fava.more{background:var(--surface-2);color:var(--ink-3)}
  .avstack{display:flex} .avstack .fava+.fava{margin-left:-8px}

  /* gallery */
  .auto-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
  .acard{position:relative;background:var(--surface);border:1px solid var(--hairline);border-radius:var(--radius);box-shadow:var(--shadow);padding:18px;cursor:pointer;text-align:left;width:100%;font:inherit;color:inherit;transition:box-shadow var(--dur) var(--ease),border-color var(--dur) var(--ease)}
  .acard:hover{box-shadow:var(--shadow-lift);border-color:var(--hairline-2)}
  @media (prefers-reduced-motion:no-preference){ .acard{transition:transform var(--dur) var(--ease),box-shadow var(--dur) var(--ease),border-color var(--dur) var(--ease)} .acard:hover{transform:translateY(-2px)} }
  .acard.off{opacity:.74}
  .acard-h{display:flex;align-items:center;gap:11px;margin-bottom:14px}
  .acard-h .ai-ic{width:36px;height:36px;flex:none;border-radius:10px;display:grid;place-items:center;color:var(--accent);background:var(--accent-soft)}
  .acard.off .ai-ic{filter:grayscale(1);color:var(--ink-3);background:var(--surface-2)}
  .acard-h .am{flex:1;min-width:0}
  .acard-h .am b{display:block;font-size:14.5px;font-weight:600;letter-spacing:-.01em}
  .acard-h .am span{font-size:11.5px;color:var(--ink-3)}
  .aflag{position:absolute;top:15px;right:60px;width:7px;height:7px;border-radius:99px;background:var(--g-red)}
  .miniflow{display:flex;align-items:center;gap:6px;margin-bottom:14px}
  .miniflow .mf{flex:1;height:30px;border-radius:8px;background:var(--surface-2);border:1px solid var(--hairline);display:grid;place-items:center;color:var(--accent)}
  .miniflow .mf.dim{color:var(--ink-3)}
  .acard.off .miniflow .mf{filter:grayscale(1);color:var(--ink-3)}
  .miniflow .mfa{color:var(--ink-3);display:inline-flex;flex:none}
  .acard-sum{display:flex;align-items:center;gap:12px;font-size:11.5px;color:var(--ink-2);flex-wrap:wrap;margin-bottom:13px;min-height:14px}
  .acard-sum i{font-style:normal;display:inline-flex;align-items:center;gap:5px}
  .acard-sum i::before{content:"";width:7px;height:7px;border-radius:99px;background:var(--g-grey);opacity:.5}
  .acard-sum i.g::before{background:var(--g-green);opacity:1}
  .acard-sum i.b::before{background:#3F6F8F;opacity:1}
  .acard-sum i.a::before{background:var(--g-amber);opacity:1}
  .acard-sum i.r::before{background:var(--g-red);opacity:1}
  .acard-f{display:flex;align-items:center;justify-content:space-between;gap:12px}
  .acard-spark{display:flex;align-items:center;gap:9px}
  .acard-spark svg{width:54px;height:20px;display:block}
  .acard-runs{font-size:11.5px;color:var(--ink-3);white-space:nowrap}

  /* detail page */
  @media (prefers-reduced-motion:no-preference){ .auto-detail{animation:autoIn .4s var(--ease) both} @keyframes autoIn{from{opacity:0;transform:translateX(22px)}to{opacity:1;transform:none}} }
  .auto-back{display:flex;align-items:center;gap:11px;margin-bottom:16px}
  .crumb-back{display:inline-flex;align-items:center;gap:5px;padding:7px 12px 7px 9px;border-radius:10px;background:var(--surface);border:1px solid var(--hairline);font-size:13px;font-weight:500;color:var(--ink-2);cursor:pointer;transition:background-color var(--dur) var(--ease),border-color var(--dur) var(--ease),color var(--dur) var(--ease)}
  .crumb-back:hover{background:var(--surface-2);border-color:var(--hairline-2);color:var(--ink)}
  @media (prefers-reduced-motion:no-preference){ .crumb-back:active{transform:scale(.97)} }
  .crumb-trail{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--ink-3)}
  .crumb-trail b{color:var(--ink);font-weight:600}
  .auto-spacer{flex:1}

  /* flow canvas */
  .flow{display:flex;align-items:flex-start;gap:0;margin:16px 0 2px}
  .fnode{flex:1 1 0;min-width:0;background:transparent;border:0;text-align:center;cursor:pointer;padding:0;font:inherit;color:inherit}
  .fnode-card{background:var(--surface-2);border:1px solid var(--hairline);border-radius:13px;padding:13px 10px;transition:border-color var(--dur) var(--ease),box-shadow var(--dur) var(--ease),background-color var(--dur) var(--ease)}
  .fnode:hover .fnode-card{border-color:var(--hairline-2)}
  .fnode.sel .fnode-card{background:var(--surface);border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}
  .fnode .sq{width:30px;height:30px;border-radius:9px;background:var(--accent-soft);color:var(--accent);display:inline-grid;place-items:center;margin-bottom:8px;transition:background-color var(--dur) var(--ease),color var(--dur) var(--ease)}
  .fnode.sel .sq{background:var(--accent);color:#fff}
  .fnm{display:block}
  .fnode b{display:block;font-size:12.5px;font-weight:600}
  .fnode .fsub{font-size:10.5px;color:var(--ink-3);margin-top:2px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .fnode-av{margin-top:10px;min-height:48px}
  .fnode-av .row{display:flex;justify-content:center}
  .fnode-av .lab{font-size:9.5px;color:var(--ink-3);margin-top:5px}
  .fconn{flex:0 0 36px;align-self:flex-start;margin-top:36px;position:relative;height:2px}
  .fconn .ln{position:absolute;inset:0;background:var(--hairline-2);border-radius:2px}
  .fconn .clab{position:absolute;top:8px;left:50%;transform:translateX(-50%);font-size:9px;color:var(--ink-3);background:var(--surface);padding:1px 6px;border:1px solid var(--hairline);border-radius:99px;white-space:nowrap}
  .fconn .dot{position:absolute;top:-2.5px;left:0;width:7px;height:7px;border-radius:99px;background:var(--accent);opacity:0}
  @media (prefers-reduced-motion:no-preference){ .flow.on .fconn .dot{animation:flowdot 2.4s var(--ease) infinite} @keyframes flowdot{0%{left:0;opacity:0}12%{opacity:1}88%{opacity:1}100%{left:100%;opacity:0}} }
  .flow.off .fnode-card{opacity:.72}
  .flow.off .fnode .sq{filter:grayscale(1);background:var(--hairline);color:var(--ink-3)}

  /* step panel */
  .steppanel{background:var(--surface-2);border:1px solid var(--hairline);border-radius:15px;padding:16px;margin-top:16px}
  .steppanel-h{display:flex;align-items:center;gap:10px;margin-bottom:14px}
  .steppanel-h .sq{width:32px;height:32px;flex:none;border-radius:9px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center}
  .steppanel-h b{font-size:13.5px;font-weight:600;display:block}
  .steppanel-h .sd{font-size:11.5px;color:var(--ink-3);display:block;margin-top:1px}
  .artifact{background:var(--surface);border:1px solid var(--hairline-2);border-radius:13px;padding:14px;margin-bottom:14px}
  .artifact-h{display:flex;align-items:center;gap:9px;margin-bottom:9px}
  .artifact-h .sq{width:27px;height:27px;flex:none;border-radius:8px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center}
  .artifact-h .am{flex:1;min-width:0}
  .artifact-h .am b{font-size:12.5px;font-weight:600;display:block}
  .artifact-h .am span{font-size:10.5px;color:var(--ink-3)}
  .artifact-tag{font-size:10px;font-weight:600;color:var(--g-amber);background:color-mix(in srgb,var(--g-amber) 13%,transparent);padding:3px 9px;border-radius:99px;white-space:nowrap;flex:none}
  .artifact-body{font-size:12.5px;color:var(--ink-2);line-height:1.55;border-top:1px solid var(--hairline);padding-top:10px}
  .artifact-act{display:flex;gap:8px;margin-top:13px}
  .artifact-act button{font-size:12px;font-weight:600;padding:8px 15px;border-radius:9px;cursor:pointer;display:inline-flex;align-items:center;gap:7px}
  .artifact-act .ap{color:#fff;background:var(--accent);border:0;transition:opacity var(--dur) var(--ease)}
  .artifact-act .ap:hover{opacity:.9}
  .artifact-act .ae{color:var(--ink-2);background:var(--surface-2);border:1px solid var(--hairline-2);font-weight:500}
  @media (prefers-reduced-motion:no-preference){ .artifact-act .ap:active{transform:scale(.97)} }
  .step-empty{font-size:12.5px;color:var(--ink-3);padding:4px 2px}
  .step-clients{display:flex;flex-direction:column;gap:7px}
  .scli{display:flex;align-items:center;gap:11px;padding:9px 11px;background:var(--surface);border:1px solid var(--hairline);border-radius:11px;width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;transition:background-color var(--dur) var(--ease)}
  .scli:hover{background:var(--surface-2)}
  .scli .fava{width:30px;height:30px;font-size:11px;border:0}
  .scli .scm{flex:1;min-width:0}
  .scli .scm b{font-size:12.5px;font-weight:600;display:block}
  .scli .scm span{font-size:10.5px;color:var(--ink-3);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .scli .scr{display:flex;align-items:center;gap:9px;flex:none}
  .scli .scw{font-size:10.5px;color:var(--ink-3);white-space:nowrap}
  .idle-strip{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:13px;padding-top:13px;border-top:1px dashed var(--hairline-2)}
  .idle-strip .il{font-size:11px;color:var(--ink-3);font-weight:500}
  .idle-chip{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:var(--ink-2);background:var(--surface);border:1px solid var(--hairline);border-radius:99px;padding:4px 10px}

  @media (max-width:680px){
    .auto-grid{grid-template-columns:1fr}
    .flow{flex-direction:column;gap:0}
    .fnode{width:100%}
    .fnode-card{display:flex;align-items:center;gap:12px;text-align:left}
    .fnode .sq{margin-bottom:0}
    .fnm{flex:1;min-width:0}
    .fnode .fsub{-webkit-line-clamp:1}
    .fnode-av{margin:8px 0 0 42px;min-height:0}
    .fnode-av .row{justify-content:flex-start}
    .fconn{flex:none;width:2px;height:20px;margin:0 0 0 24px;align-self:flex-start}
    .fconn .clab{display:none}
    .scli .scm span{white-space:normal}
    .artifact-h{flex-wrap:wrap;align-items:flex-start}
    .artifact-h .am{flex:1 1 auto;min-width:0}
    .artifact-tag{flex-basis:100%;margin-top:6px}
  }

  /* ---- notifications panel (topbar) ---- */
  .notif-btn{position:relative}
  .notif-dot{position:absolute;top:8px;right:8px;width:7px;height:7px;border-radius:99px;background:var(--g-red);border:1.5px solid var(--surface)}
  .notif-panel{position:fixed;top:54px;right:24px;z-index:88;width:360px;max-width:calc(100vw - 32px);max-height:70vh;overflow-y:auto;
    background:var(--surface);border:1px solid var(--hairline-2);border-radius:18px;box-shadow:var(--shadow-lift);padding:8px;
    opacity:0;visibility:hidden;transform:translateY(-8px) scale(.98);transform-origin:top right;transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease),visibility 0s linear var(--dur)}
  .notif-panel.open{opacity:1;visibility:visible;transform:none;transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease),visibility 0s}
  .notif-panel .np-head{display:flex;align-items:center;justify-content:space-between;padding:10px 12px 8px}
  .notif-panel .np-head b{font-size:14px;font-weight:600}
  .notif-panel .np-head span{font-size:12px;color:var(--accent);font-weight:600;cursor:pointer}
  .npi{display:flex;gap:12px;align-items:flex-start;padding:11px 12px;border-radius:12px;transition:background-color var(--dur) var(--ease)}
  .npi:hover{background:var(--surface-2)}
  .npi.alert{box-shadow:inset 3px 0 0 var(--g-red)}
  .npi .npt{width:34px;height:34px;flex:none;border-radius:10px;display:grid;place-items:center;overflow:hidden;border:1px solid var(--hairline-2)}
  .npi .npt svg{width:20px;height:20px}
  .npi .npm{flex:1;min-width:0}
  .npi .npm .npn{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;color:var(--ink-3)}
  .npi .npm b{font-size:13px;font-weight:600;display:block;margin:1px 0}
  .npi.alert .npm b{color:var(--g-red)}
  .npi .npm p{margin:0;font-size:12px;color:var(--ink-2);line-height:1.4}

  @media (max-width:1100px){ .studio{grid-template-columns:1fr} .pv-strip{grid-template-columns:repeat(3,1fr)} .inbox{grid-template-columns:1fr;height:auto} .gd-grid{grid-template-columns:1fr} }
  @media (max-width:900px){ .kanban{grid-template-columns:repeat(2,1fr)} }
  @media (max-width:680px){ .kanban{grid-template-columns:1fr} .pv-strip{grid-template-columns:repeat(2,1fr)} .gdrawer,.gdrawer.wide{width:100%} .cal-grid{font-size:10px} }
  `;
  document.head.appendChild(css);

  /* --------------------------------------------------------------- helpers -- */
  const STAGES = ["enquiry","proposal","deposit","confirmed","travelling"];
  const stageLabel = { enquiry:"Enquiry", proposal:"Proposal", deposit:"Deposit", confirmed:"Confirmed", travelling:"Travelling", pipeline:"Pipeline 2027" };
  function stepper(stage){
    if(stage==="pipeline") return `<span class="stepper pipeline">${STAGES.map(()=>`<span class="seg"></span>`).join("")}</span>`;
    const idx = STAGES.indexOf(stage);
    return `<span class="stepper">${STAGES.map((s,i)=>`<span class="seg ${i<=idx?"on":""}"></span>`).join("")}</span>`;
  }
  function checklistMini(c){
    const map=[["Tee","pin"],["Hotel","bed"],["Coach","bus"],["Caddie","flag"]];
    return `<span class="checks">${c.checklist.map((ck,i)=>`<span class="ck">${icon(map[i][1],14)}<span class="dot ${ck.tone}"></span></span>`).join("")}</span>`;
  }
  function paymentMarker(c){
    if(c.flag) return `<span class="gflag">${icon("alert",13)}${c.flag.supplier} ${G.eurFmt(c.flag.amount)}</span>`;
    if(c.stage==="pipeline") return `<span class="pill flat">Not started</span>`;
    if(c.payments.depositPaid>0 && c.payments.balance>0) return `<span class="pill green">${icon("check",12)}Deposit paid</span>`;
    if(c.stage==="proposal") return `<span class="pill amber">Awaiting deposit</span>`;
    if(c.payments.depositPaid>0) return `<span class="pill green">Paid up</span>`;
    return `<span class="pill flat">New</span>`;
  }
  const courseNames = c => c.courses.map(id=>G.course(id)?.name||id).join(", ");
  const paxLabel = c => c.nonGolfers ? `${c.golfers} golfers · ${c.nonGolfers} guests` : `${c.golfers} golfers`;
  const ppTotal = c => c.golfers*c.golferRate + c.nonGolfers*c.nonGolferRate;
  const tourColours = { murphy:"#7C9C6B", chasing:"#356859", thompson:"#3F6F8F", anderson:"#9A6E3A", delaney:"#7A5C8F" };

  /* ---------------------------------------------------------- multi-user -- */
  let currentUser = "michael";
  const me = () => G.member(currentUser);
  const memberAva = (id,size=22) => { const m=G.member(id); if(!m) return ""; return `<span class="oava" title="${m.name}" style="width:${size}px;height:${size}px;font-size:${Math.round(size*0.42)}px;background:${m.colour}">${initials(m.name)}</span>`; };
  const visibleClients   = () => G.clients;
  const visibleProposals = () => G.proposals;
  function scopeToggle(){ return ""; }
  function actorChip(a){
    if(a.who==="ai")   return `<span class="act-ic ai">${icon("spark",13)}</span>`;
    if(a.who==="auto") return `<span class="act-ic auto">${icon("bolt",13)}</span>`;
    return memberAva(a.who,26);
  }
  const actorName = a => a.who==="ai"?"AI":a.who==="auto"?"Automation":(G.member(a.who)?.name.split(" ")[0]||a.who);
  function activityFor(clientId){ return G.activity.filter(a=>a.client===clientId); }
  function activityRow(a){
    return `<div class="actrow">${actorChip(a)}<div class="am"><div class="at"><b>${actorName(a)}</b><span class="ak ${a.kind}">${a.kind==="ai"?"AI":a.kind==="auto"?"Automation":"Team"}</span></div><p>${a.text}${a.client?` · <span class="muted">${G.client(a.client)?G.client(a.client).name:""}</span>`:""}</p></div><span class="atime">${a.time}</span></div>`;
  }

  /* extra styles for the v3 business layer */
  const css2 = document.createElement("style");
  css2.textContent = `
  /* owner avatar chip */
  .oava{display:inline-grid;place-items:center;border-radius:7px;color:#fff;font-weight:700;line-height:1;flex:none;letter-spacing:.02em;vertical-align:middle}

  /* Home notification stack — clean offset pile, no stray edges */
  .notes.collapsed{position:relative}
  .notes.collapsed .note:not(:first-child){opacity:0 !important;pointer-events:none !important}
  .notes.collapsed::before,.notes.collapsed::after{content:"";position:absolute;left:24px;right:24px;top:0;height:64px;border-radius:18px;background:var(--note-bg);border:1px solid var(--hairline);box-shadow:var(--shadow);z-index:0}
  .notes.collapsed::after{transform:translateY(7px) scale(.972)}
  .notes.collapsed::before{transform:translateY(14px) scale(.945);opacity:.55}
  .notes.collapsed .note:first-child{box-shadow:var(--shadow-lift)}

  /* user switcher */
  .uswitch-back{position:fixed;inset:0;z-index:101;display:none}
  .uswitch-back.open{display:block}
  .uswitch{position:fixed;left:14px;bottom:74px;z-index:102;width:264px;padding:7px;border-radius:18px;background:var(--surface);border:1px solid var(--hairline-2);box-shadow:var(--shadow-lift);
    opacity:0;transform:translateY(8px) scale(.97);transform-origin:left bottom;transition:opacity var(--dur) var(--ease),transform var(--dur) var(--ease);pointer-events:none}
  .uswitch-back.open .uswitch{opacity:1;transform:none;pointer-events:auto}
  .uswitch .uh{font-size:10.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-3);padding:8px 10px 6px}
  .urow{display:flex;align-items:center;gap:11px;width:100%;text-align:left;padding:9px 10px;border-radius:11px;transition:background-color var(--dur) var(--ease)}
  .urow:hover{background:var(--surface-2)}
  .urow.on{background:var(--accent-soft)}
  .urow .um{flex:1;min-width:0}
  .urow .um b{display:block;font-size:13px;font-weight:600}
  .urow .um span{font-size:11.5px;color:var(--ink-3)}
  .urow .uc{color:var(--accent)}
  .usep{height:1px;background:var(--hairline);margin:5px 8px}
  .urow.sub{color:var(--ink-2);font-size:13px;gap:11px}
  .urow.sub .ic{color:var(--ink-3)}

  /* activity panel (bell) + logs */
  .actrow{display:flex;gap:11px;align-items:flex-start;padding:11px 12px;border-radius:12px;transition:background-color var(--dur) var(--ease)}
  .actrow:hover{background:var(--surface-2)}
  .act-ic{width:26px;height:26px;flex:none;border-radius:8px;display:grid;place-items:center}
  .act-ic.ai{color:var(--accent);background:var(--accent-soft)}
  .act-ic.auto{color:var(--g-amber);background:color-mix(in srgb,var(--g-amber) 14%,transparent)}
  .actrow .am{flex:1;min-width:0}
  .actrow .am .at{display:flex;align-items:center;gap:7px}
  .actrow .am .at b{font-size:12.5px;font-weight:600}
  .actrow .am .ak{font-size:9.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:1px 6px;border-radius:6px;color:var(--ink-3);background:var(--surface-2);border:1px solid var(--hairline)}
  .actrow .am .ak.ai{color:var(--accent);background:var(--accent-soft);border-color:transparent}
  .actrow .am .ak.auto{color:var(--g-amber);background:color-mix(in srgb,var(--g-amber) 12%,transparent);border-color:transparent}
  .actrow .am p{margin:2px 0 0;font-size:12.5px;color:var(--ink-2);line-height:1.4}
  .actrow .atime{font-size:11px;color:var(--ink-3);white-space:nowrap;padding-top:2px}

  /* kanban drag */
  .kcard{cursor:grab}
  .kcard.dragging{opacity:.4;cursor:grabbing}
  .kcol.dragover{background:var(--accent-soft);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--accent) 45%,transparent)}
  .kcard .kowner{display:flex;align-items:center;gap:6px}
  .kcard .grip{margin-left:auto;color:var(--ink-3);opacity:.5}

  /* proposal results strip + status */
  .results{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
  .rcard{padding:16px 18px;border-radius:14px;background:var(--surface);border:1px solid var(--hairline);box-shadow:var(--shadow-sm)}
  .rcard .rk{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}
  .rcard .rv{font-size:1.5rem;font-weight:600;letter-spacing:-.02em;margin-top:8px;font-variant-numeric:tabular-nums}
  .rcard .rs{font-size:12px;color:var(--ink-3);margin-top:4px}
  .pstatus.draft{color:var(--ink-3);background:var(--surface-2)}
  .pstatus.sent{color:var(--g-amber);background:color-mix(in srgb,var(--g-amber) 12%,transparent)}
  .pstatus.viewed{color:#3F6F8F;background:color-mix(in srgb,#3F6F8F 13%,transparent)}
  .pstatus.accepted{color:var(--accent);background:var(--accent-soft)}
  .pstatus.declined{color:var(--g-red);background:color-mix(in srgb,var(--g-red) 12%,transparent)}

  /* inline edit */
  .editfield{border:1px solid transparent;border-radius:8px;padding:2px 6px;margin:-2px -6px;transition:border-color var(--dur) var(--ease),background-color var(--dur) var(--ease)}
  .editing .editfield{border-color:var(--hairline-2);background:var(--surface-2);outline:none}
  .editing .editfield:focus{border-color:var(--accent)}

  /* pricing controls in studio */
  .pctl{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0}
  .pctl label{font-size:12.5px;color:var(--ink-2)}
  .pctl input[type=number]{width:96px;font-family:inherit;font-size:13.5px;color:var(--ink);background:var(--surface-2);border:1px solid var(--hairline);border-radius:9px;padding:7px 10px;text-align:right}
  .pctl input[type=range]{flex:1;accent-color:var(--accent)}

  /* CLIENT-FACING overlay (warm, branded preview) */
  .cv-back{position:fixed;inset:0;z-index:110;display:none;overflow-y:auto;background:#F3EEE4}
  [data-theme="dark"] .cv-back{background:#15140F}
  .cv-back.open{display:block}
  .cv-bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:12px;padding:14px 22px;background:color-mix(in srgb,#F3EEE4 86%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid rgba(120,100,70,.18)}
  [data-theme="dark"] .cv-bar{background:color-mix(in srgb,#15140F 86%,transparent);border-color:rgba(255,255,255,.08)}
  .cv-bar .cv-tag{flex:1;font-size:12px;font-weight:600;letter-spacing:.04em;color:#8A6E45;display:flex;align-items:center;gap:8px}
  [data-theme="dark"] .cv-bar .cv-tag{color:#C9A875}
  .cv-x{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;color:#5A4A30;background:rgba(255,255,255,.6);border:1px solid rgba(120,100,70,.2)}
  [data-theme="dark"] .cv-x{color:#E8DCC4;background:rgba(255,255,255,.06)}
  .cvw{--cv-ink:#2A2317;--cv-ink2:#6B5E45;--cv-accent:#356859;--cv-surface:#FBF7EF;--cv-hair:rgba(120,100,70,.2)}
  [data-theme="dark"] .cvw{--cv-ink:#F2EAD9;--cv-ink2:#B6A688;--cv-accent:#7FCBAE;--cv-surface:#1E1B14;--cv-hair:rgba(255,255,255,.1)}
  .cvw{max-width:760px;margin:0 auto;padding:34px 22px 80px;color:var(--cv-ink)}
  .cv-hero{position:relative;border-radius:22px;overflow:hidden;min-height:340px;display:flex;flex-direction:column;justify-content:flex-end;padding:32px;color:#fff;box-shadow:0 30px 70px -30px rgba(40,30,10,.5)}
  .cv-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .cv-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(20,30,20,.15),rgba(20,30,20,.82))}
  .cv-hero>*{position:relative;z-index:1}
  .cv-hero .cvk{font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;opacity:.92}
  .cv-hero h1{font-family:var(--font-serif);font-weight:400;font-size:clamp(2rem,5vw,3rem);line-height:1.05;margin:14px 0 8px;letter-spacing:-.01em}
  .cv-hero p{margin:0;font-size:15px;opacity:.95}
  .cv-sec{margin-top:34px}
  .cv-eye{font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--cv-accent)}
  .cv-h{font-family:var(--font-serif);font-weight:400;font-size:1.7rem;letter-spacing:-.01em;margin:8px 0 16px;color:var(--cv-ink)}
  .cv-deck{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
  .cv-pg{position:relative;aspect-ratio:3/4;border-radius:14px;overflow:hidden;box-shadow:0 14px 30px -16px rgba(40,30,10,.4)}
  .cv-pg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .cv-pg .cvov{position:absolute;left:0;right:0;bottom:0;padding:12px;background:linear-gradient(transparent,rgba(20,20,12,.78));color:#fff}
  .cv-pg .cvov b{display:block;font-size:12.5px;font-weight:600}
  .cv-pg .cvov span{font-size:10.5px;opacity:.85}
  .cv-day{display:flex;gap:16px;padding:15px 0;border-bottom:1px solid var(--cv-hair)}
  .cv-day:last-child{border-bottom:none}
  .cv-day .cvd{width:74px;flex:none;font-weight:600;color:var(--cv-ink)}
  .cv-day .cvm b{display:block;font-size:14.5px;font-weight:600;color:var(--cv-ink)}
  .cv-day .cvm span{font-size:12.5px;color:var(--cv-ink2)}
  .cv-day .cvt{margin-left:auto;font-weight:600;color:var(--cv-accent);font-variant-numeric:tabular-nums}
  .cv-price{margin-top:34px;border-radius:18px;background:var(--cv-surface);border:1px solid var(--cv-hair);padding:26px;box-shadow:0 18px 44px -26px rgba(40,30,10,.4)}
  .cv-prow{display:flex;justify-content:space-between;align-items:baseline;padding:11px 0;border-bottom:1px solid var(--cv-hair)}
  .cv-prow:last-of-type{border-bottom:none}
  .cv-prow .pl{font-size:14px;color:var(--cv-ink2)}
  .cv-prow .pv{font-size:20px;font-weight:600;color:var(--cv-ink);letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  .cv-prow .pv small{display:block;font-size:12px;font-weight:500;color:var(--cv-ink2);text-align:right}
  .cv-cta{display:flex;gap:12px;margin-top:22px;flex-wrap:wrap}
  .cv-accept{flex:1;min-width:200px;text-align:center;padding:16px;border-radius:14px;font-size:15px;font-weight:600;color:#fff;background:var(--cv-accent);transition:opacity var(--dur) var(--ease)}
  .cv-accept:hover{opacity:.9}
  .cv-ghost{padding:16px 22px;border-radius:14px;font-size:14px;font-weight:600;color:var(--cv-ink);background:transparent;border:1px solid var(--cv-hair)}
  /* client trip view countdown */
  .cv-count{display:flex;gap:14px;margin-top:18px;flex-wrap:wrap}
  .cv-cbox{flex:1;min-width:120px;background:var(--cv-surface);border:1px solid var(--cv-hair);border-radius:16px;padding:20px;text-align:center}
  .cv-cbox b{display:block;font-family:var(--font-serif);font-size:2.4rem;line-height:1;color:var(--cv-ink)}
  .cv-cbox span{font-size:12px;color:var(--cv-ink2);text-transform:uppercase;letter-spacing:.08em;margin-top:6px;display:block}

  /* LOGISTICS — rich per-group cards */
  .logi-card{padding:0;overflow:hidden}
  .logi-h{display:flex;align-items:center;gap:14px;padding:18px 20px 14px}
  .logi-h .lava{width:44px;height:44px;flex:none;border-radius:12px;color:#fff;display:grid;place-items:center;font-weight:600;font-size:13.5px}
  .logi-h .lm{flex:1;min-width:0}
  .logi-h .lm b{font-size:15.5px;font-weight:600;display:block;letter-spacing:-.01em}
  .logi-h .lm span{font-size:12.5px;color:var(--ink-3)}
  .logi-h .lr{display:flex;align-items:center;gap:10px;flex:none}
  .logi-prog{padding:0 20px 18px}
  .logi-prog .lp-top{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:9px}
  .logi-prog .lp-top b{font-size:14.5px;font-variant-numeric:tabular-nums}
  .logi-prog .lp-top b .mut{color:var(--ink-3);font-weight:400}
  .logi-prog .pbar{height:9px}
  .logi-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--hairline);border-top:1px solid var(--hairline)}
  .logi-m{background:var(--surface);padding:15px 18px;display:flex;flex-direction:column;gap:7px}
  .logi-m .lk{display:flex;align-items:center;gap:7px;font-size:11px;color:var(--ink-3);font-weight:600;letter-spacing:.05em;text-transform:uppercase}
  .logi-m .lk .ic{color:var(--ink-3)}
  .logi-m .lv{font-size:17px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
  .logi-m .lv small{font-size:12px;font-weight:500;color:var(--ink-3)}
  .logi-m .lv.warn{color:var(--g-amber)}
  .logi-m .lv.ok{color:var(--accent)}
  .logi-foot{display:flex;gap:10px;padding:14px 20px;flex-wrap:wrap;align-items:center}
  .logi-foot .spacer{flex:1}
  .daypill{display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:99px;font-size:12px;font-weight:600;background:var(--accent-soft);color:var(--accent)}
  .daypill.soon{background:color-mix(in srgb,var(--g-amber) 14%,transparent);color:var(--g-amber)}
  @media (max-width:680px){ .results{grid-template-columns:repeat(2,1fr)} .cv-deck{grid-template-columns:repeat(2,1fr)} .logi-metrics{grid-template-columns:repeat(2,1fr)} }
  `;
  document.head.appendChild(css2);

  /* ============================================================ OPERATIONS == */
  let propOpen = null;      // proposal id when the studio is open

  function opsBoard(){
    const list=visibleClients().filter(c=>c.stage!=="pipeline");
    if(!list.length) return emptyState("layers","Nothing assigned to you","Switch to Team to see every live tour.");
    const rows = list.map(c=>`
      <button class="grow" data-tour="${c.id}">
        <span class="ava">${initials(c.name)}</span>
        <span class="gm" style="flex:1.4"><b>${c.name}</b><span>${paxLabel(c)} · ${c.dates}</span></span>
        <span style="flex:1">${stepper(c.stage)}<span class="muted" style="font-size:11px;display:block;margin-top:5px">${stageLabel[c.stage]}</span></span>
        <span style="flex:1">${checklistMini(c)}</span>
        <span style="flex:none" title="Owner">${memberAva(c.owner,26)}</span>
        <span style="flex:1;text-align:right">${paymentMarker(c)}</span>
      </button>`).join("");
    return `<section class="card cardlist lift rise">${rows}</section>`;
  }
  function emptyState(ic,title,sub){ return `<section class="card lift rise"><div class="comingsoon"><span class="cs-ic">${icon(ic,24)}</span><b>${title}</b><span>${sub||""}</span></div></section>`; }

  const propLbl={ draft:"Draft", sent:"Sent", viewed:"Viewed", accepted:"Accepted", declined:"Declined" };
  function opsProposals(){
    if(propOpen) return proposalStudio(propOpen);
    const all=visibleProposals();
    const sentish=all.filter(p=>p.status!=="draft");
    const accepted=all.filter(p=>p.status==="accepted");
    const viewRate=sentish.length?Math.round(sentish.filter(p=>p.status==="viewed"||p.status==="accepted").length/sentish.length*100):0;
    const acceptRate=sentish.length?Math.round(accepted.length/sentish.length*100):0;
    const pipeline=all.filter(p=>p.status!=="accepted"&&p.status!=="declined").reduce((s,p)=>s+(p.value||0),0);
    const results=`<div class="results rise">
      <div class="rcard"><div class="rk">Sent this week</div><div class="rv">${sentish.length}</div><div class="rs">${all.length} proposals total</div></div>
      <div class="rcard"><div class="rk">View rate</div><div class="rv">${viewRate}%</div><div class="rs">Opened by the client</div></div>
      <div class="rcard"><div class="rk">Acceptance rate</div><div class="rv">${acceptRate}%</div><div class="rs">${accepted.length} accepted</div></div>
      <div class="rcard"><div class="rk">Value in pipeline</div><div class="rv">${G.eurFmt(pipeline)}</div><div class="rs">Awaiting decision</div></div>
    </div>`;
    if(!all.length) return `<div class="stack">${emptyState("doc","No proposals assigned to you","Switch to Team to see the full funnel.")}</div>`;
    const rows = all.map(p=>{
      const c=G.client(p.client);
      return `<button class="grow" data-prop="${p.id}">
        <span class="ava">${initials(c.name)}</span>
        <span class="gm" style="flex:1.6"><b>${p.title}</b><span>${p.pages} pages · ${p.sentWhen||p.updated}${p.views?` · ${p.views} views`:""}</span></span>
        <span style="flex:none" title="Owner">${memberAva(p.owner,26)}</span>
        <span style="flex:0 0 130px;text-align:right">${p.value?`<b style="font-size:13px;font-variant-numeric:tabular-nums">${G.eurFmt(p.value)}</b>`:""}</span>
        <span style="flex:0 0 110px;text-align:right"><span class="pill pstatus ${p.status}">${propLbl[p.status]}</span></span>
      </button>`;
    }).join("");
    return `<div class="stack">
      ${results}
      <div style="display:flex;justify-content:flex-end;margin-top:-4px">${GhostButton("New proposal",{icon:"plus"})}</div>
      <section class="card cardlist lift rise">${rows}</section>
    </div>`;
  }

  const priceState={};
  function pstate(c){ if(!priceState[c.id]) priceState[c.id]={golfer:c.golferRate,nong:c.nonGolferRate,margin:22}; return priceState[c.id]; }
  function proposalStudio(pid){
    const p=G.proposals.find(x=>x.id===pid); const c=G.client(p.client);
    const ps=pstate(c);
    const tot=()=>c.golfers*ps.golfer+c.nonGolfers*ps.nong;
    const courseImgs=c.courses.map(id=>G.course(id));
    const pages=[];
    pages.push({t:"text",k:"Fairway & Coast",h:`${c.name}`,sub:c.dates});
    pages.push({t:"text",k:"Your trip",h:`A bespoke ${c.region} links tour`});
    courseImgs.forEach(cr=>pages.push({t:"img",img:cr.img,b:cr.name,s:"Championship links"}));
    pages.push({t:"img",img:G.hotels[2].img,b:"Dromoland Castle",s:"Five-star stay"});
    pages.push({t:"text",k:"Day by day",h:"Your itinerary, hole by hole"});
    pages.push({t:"img",img:"https://picsum.photos/seed/irish-coast-road-trip/480/640",b:"Transfers",s:"Private luxury coach"});
    pages.push({t:"img",img:"https://picsum.photos/seed/links-caddie-bag/480/640",b:"Caddies",s:"Local knowledge on every tee"});
    pages.push({t:"text",k:"Investment",h:`From ${G.eurFmt(c.golferRate)} per golfer`});
    pages.push({t:"img",img:"https://picsum.photos/seed/irish-clubhouse-dinner/480/640",b:"Evenings",s:"Group dinners arranged"});
    pages.push({t:"img",img:"https://picsum.photos/seed/cliffs-of-moher-clare/480/640",b:"Beyond golf",s:"Guest day experiences"});
    pages.push({t:"text",k:"Next",h:"Approve and we secure your tee times"});
    while(pages.length<p.pages) pages.push({t:"img",img:`https://picsum.photos/seed/irish-links-extra-${pages.length}/480/640`,b:"Gallery",s:"Course imagery"});
    const strip=pages.slice(0,p.pages).map((pg,i)=>{
      if(pg.t==="text") return `<div class="pg text" style="--i:${i}"><span class="pgno">${i+1}</span><span class="pt-k">${pg.k}</span><span class="pt-h">${pg.h}</span>${pg.sub?`<span class="muted" style="font-size:10px;margin-top:6px">${pg.sub}</span>`:""}</div>`;
      return `<div class="pg text" style="--i:${i};justify-content:flex-end"><span class="pgno">${i+1}</span><span class="pt-k">${pg.s}</span><span class="pt-h">[${pg.b}]</span></div>`;
    }).join("");

    return `<div class="stack">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <button class="ghost" data-ops-back="1">${icon("chevleft",15)} All proposals</button>
        <span class="muted" style="font-size:12.5px"><span class="pill pstatus ${p.status}" style="margin-right:8px">${propLbl[p.status]}</span>Version 3 · <span style="color:var(--accent);font-weight:600;cursor:pointer" data-toast="Version history: v3 (now), v2 (yesterday), v1 (12 May)">Version history</span></span>
      </div>
      <div class="studio">
        <section class="card spec lift rise">
          <div class="card-h"><div><div class="aibadge">${icon("spark",14)} Extracted spec</div><h3 style="margin-top:6px">${c.name}</h3></div>${icon("wand",18)}</div>
          <div class="fld"><label>Client</label><input value="${c.contact.name} · ${c.name}"/></div>
          <div class="fld"><label>Dates</label><input value="${c.dates}"/></div>
          <div class="fld"><label>Region</label><input value="${c.region}"/></div>
          <div class="fld"><label>Courses</label><div class="fakeinput">${courseNames(c)}</div></div>
          <div class="fld" style="display:flex;gap:12px">
            <div style="flex:1"><label>Golfers</label><input value="${c.golfers}"/></div>
            <div style="flex:1"><label>Non-golfers</label><input value="${c.nonGolfers}"/></div>
          </div>
          <div class="price-card" data-studio="${c.id}">
            <div class="eyebrow" style="margin-bottom:8px">Editable pricing</div>
            <div class="pctl"><label>Golfer rate (€)</label><input type="number" data-price="golfer" value="${ps.golfer}" step="50"/></div>
            ${c.nonGolfers?`<div class="pctl"><label>Non-golfer rate (€)</label><input type="number" data-price="nong" value="${ps.nong}" step="50"/></div>`:""}
            <div class="pctl"><label>Margin <span id="stMarginPct">${ps.margin}</span>%</label><input type="range" min="10" max="40" data-price="margin" value="${ps.margin}"/></div>
            <div class="pr" style="border-top:1px solid var(--hairline-2);margin-top:8px;padding-top:10px"><span>Golfer · per person</span><div style="text-align:right"><b id="stGolferEur">${G.eurFmt(ps.golfer)}</b><div class="usd" id="stGolferUsd">${G.usdFmt(G.usd(ps.golfer))}</div></div></div>
            ${c.nonGolfers?`<div class="pr"><span>Non-golfer · per person</span><div style="text-align:right"><b id="stNongEur">${G.eurFmt(ps.nong)}</b><div class="usd" id="stNongUsd">${G.usdFmt(G.usd(ps.nong))}</div></div></div>`:""}
            <div class="pr" style="border-top:1px solid var(--hairline-2);margin-top:4px"><span>Trip total</span><div style="text-align:right"><b id="stTotalEur">${G.eurFmt(tot())}</b><div class="usd" id="stTotalUsd">${G.usdFmt(G.usd(tot()))}</div></div></div>
            <div class="pr"><span>Your margin</span><div style="text-align:right"><b id="stMarginVal" style="color:var(--accent)">${G.eurFmt(Math.round(tot()*ps.margin/100))}</b></div></div>
          </div>
        </section>
        <section class="card lift rise">
          <div class="pv-head">
            <div><div class="eyebrow">Live preview · Canva template</div><h3 style="margin:4px 0 0;font-size:15px">Tour Proposal · ${c.region==="North West"?"Castle":"Links"} · ${p.pages} pages</h3></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="ghost" data-client-proposal="${c.id}">${icon("eye",15)} Preview client view</button>
              ${GhostButton("Open in Canva",{icon:"image"})}
              <button class="gprimary" data-toast="Proposal sent to ${c.contact.name}. Tee times held.">${icon("send",15)} Approve &amp; Send</button>
            </div>
          </div>
          <div class="pv-strip">${strip}</div>
        </section>
      </div>
    </div>`;
  }

  function logiData(c){
    const pax=G.passengers[c.id];
    const l = c.logistics || { submitted: c.id==="chasing"?40:Math.round(c.golfers*0.6), total:c.golfers };
    const dietary = pax ? pax.filter(p=>p.in && p.diet && p.diet!=="—").length : Math.max(1,Math.round(l.submitted*0.13));
    const days = portalCountdown[c.id]!=null ? portalCountdown[c.id] : 30;
    return { c, l, pct:Math.round(l.submitted/l.total*100), dietary, days };
  }
  function opsLogistics(){
    const gl=visibleClients().filter(c=>["confirmed","travelling"].includes(c.stage));
    if(!gl.length) return emptyState("layers","No groups to manage","Confirmed and travelling groups appear here as deposits land.");
    const data=gl.map(logiData).sort((a,b)=>a.days-b.days);
    const totalPax=data.reduce((s,d)=>s+d.l.total,0);
    const submitted=data.reduce((s,d)=>s+d.l.submitted,0);
    const outstanding=totalPax-submitted;
    const next=data[0];
    const stats=`<div class="grid grid-4">
      ${StatCard({eyebrow:"Travellers",value:totalPax,sub:`Across ${data.length} active groups`,icon:"users"})}
      <section class="card stat lift rise"><div class="stat-top"><div class="eyebrow">Submitted</div>${icon("check",17)}</div><div class="stat-val" style="color:var(--accent)">${submitted}<span style="font-size:1rem;color:var(--ink-3);font-weight:500"> / ${totalPax}</span></div><div class="stat-sub">Flights and rooming in</div></section>
      <section class="card stat lift rise"><div class="stat-top"><div class="eyebrow">Outstanding</div>${icon("alert",17)}</div><div class="stat-val" style="color:${outstanding?'var(--g-amber)':'var(--accent)'}">${outstanding}</div><div class="stat-sub">Travellers still to submit</div></section>
      ${StatCard({eyebrow:"Next departure",value:next.days>0?next.days+" days":"On tour",sub:`${next.c.name.split(" ").slice(0,2).join(" ")} · ${next.c.dates}`,icon:"plane"})}
    </div>`;
    const cards=data.map(d=>{
      const c=d.c, l=d.l;
      const soon=d.days<=14;
      const flightsWarn=l.submitted<l.total;
      return `<section class="card logi-card lift rise">
        <div class="logi-h">
          <span class="lava" style="background:${tourColours[c.id]||'var(--accent)'}">${initials(c.name)}</span>
          <div class="lm"><b>${c.name}</b><span>${c.dates} · ${c.region} · ${paxLabel(c)}</span></div>
          <div class="lr">
            <span class="daypill ${soon?'soon':''}">${icon("clock",13)} ${d.days>0?d.days+" days to travel":"Travelling now"}</span>
            <span title="Owner">${memberAva(c.owner,28)}</span>
          </div>
        </div>
        <div class="logi-prog">
          <div class="lp-top"><span class="muted" style="font-size:12.5px">Traveller details</span><b>${l.submitted}<span class="mut"> / ${l.total} submitted · ${d.pct}%</span></b></div>
          <div class="pbar"><i style="width:${d.pct}%"></i></div>
        </div>
        <div class="logi-metrics">
          <div class="logi-m"><div class="lk">${icon("plane",13)} Flights</div><div class="lv ${flightsWarn?'warn':'ok'}">${l.submitted}<small>/${l.total}</small></div></div>
          <div class="logi-m"><div class="lk">${icon("bed",13)} Rooming</div><div class="lv">${l.submitted}<small>/${l.total} assigned</small></div></div>
          <div class="logi-m"><div class="lk">${icon("chefhat",13)} Dietary</div><div class="lv">${d.dietary}<small> noted</small></div></div>
          <div class="logi-m"><div class="lk">${icon("flag",13)} Caddies</div><div class="lv ok">${c.golfers}<small> arranged</small></div></div>
        </div>
        <div class="logi-foot">
          ${outstandingChip(l)}
          <span class="spacer"></span>
          ${l.total-l.submitted>0?`<button class="ghost" data-nudge="${c.id}">${icon("send",14)} Nudge ${l.total-l.submitted} stragglers</button>`:""}
          <button class="gprimary" data-log="${c.id}" style="padding:9px 16px">${icon("bus",14)} Manage manifest</button>
        </div>
      </section>`;
    }).join("");
    return `<div class="stack">${stats}${cards}</div>`;
  }
  function outstandingChip(l){
    const out=l.total-l.submitted;
    if(!out) return `<span class="pill green">${icon("check",12)} Everyone submitted</span>`;
    return `<span class="pill amber">${icon("alert",12)} ${out} awaiting flights or rooming</span>`;
  }

  PAGES["ops-board"]=function(){ return opsBoard(); };
  PAGES["ops-proposals"]=function(){ return opsProposals(); };
  PAGES["ops-logistics"]=function(){ return opsLogistics(); };

  /* ============================================================== SUPPLIERS == */
  let supTab = "courses";
  function supRow(cells, id){
    return `<tr class="clickable" data-supplier="${id}">${cells.map(c=>`<td>${c}</td>`).join("")}</tr>`;
  }
  function supTable(cols, rows, addLabel){
    return `<section class="card lift rise"><div class="card-h"><h3 style="text-transform:capitalize">${supTab}</h3>${GhostButton(addLabel,{icon:"plus"})}</div>
      <div class="tbl-wrap"><table class="tbl"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div></section>`;
  }
  const tone={green:"green",amber:"amber",red:"red"};
  function supplierBody(){
    if(supTab==="courses"){
      const rows=G.courses.map(c=>supRow([
        `<div style="display:flex;align-items:center;gap:12px"><img src="${c.img}" alt="" loading="lazy" style="width:46px;height:34px;border-radius:7px;object-fit:cover;border:1px solid var(--hairline)"/><b style="color:var(--ink);font-weight:600">${c.name}</b></div>`,
        c.region, G.eurFmt(c.greenFee), `<span class="pill ${tone[c.availTone]}">${c.avail}</span>`, c.expiry
      ], c.id)).join("");
      return supTable(["Course","Region","Green fee","Availability","Rate / contract"], rows, "Add course");
    }
    if(supTab==="hotels"){
      const rows=G.hotels.map(h=>supRow([
        `<b style="color:var(--ink);font-weight:600">${h.name}</b>`, h.tier, h.region, `${G.eurFmt(h.nightly)}/night`, `<span class="pill ${tone[h.availTone]}">${h.avail}</span>`
      ], h.id)).join("");
      return supTable(["Hotel","Tier","Region","Rate","Availability"], rows, "Add hotel");
    }
    if(supTab==="transport"){
      const rows=G.transport.map(t=>supRow([
        `<b style="color:var(--ink);font-weight:600">${t.name}</b>`, t.type, t.base, t.fleet, t.rate, `<span class="pill ${t.avail==="Open"?"green":"amber"}">${t.avail}</span>`
      ], t.id)).join("");
      return supTable(["Operator","Type","Base","Fleet","Rate","Availability"], rows, "Add operator");
    }
    if(supTab==="caddies"){
      const rows=G.caddies.map(c=>supRow([
        `<b style="color:var(--ink);font-weight:600">${c.name}</b>`, c.base, c.size, c.rate, `<span class="pill green">Open</span>`
      ], c.id)).join("");
      return supTable(["Caddie pool","Region","Size","Rate","Availability"], rows, "Add caddie pool");
    }
    const rows=G.restaurants.map(r=>supRow([
      `<b style="color:var(--ink);font-weight:600">${r.name}</b>`, r.type, r.base, r.covers, r.rate, `<span class="pill ${r.avail==="Open"?"green":"amber"}">${r.avail}</span>`
    ], r.id)).join("");
    return supTable(["Restaurant","Type","Base","Covers","Rate","Availability"], rows, "Add restaurant");
  }
  function suppliersPage(tab){
    supTab=tab;
    return `<div class="stack">
      ${supplierBody()}
    </div>`;
  }
  PAGES["sup-courses"]=()=>suppliersPage("courses");
  PAGES["sup-hotels"]=()=>suppliersPage("hotels");
  PAGES["sup-transport"]=()=>suppliersPage("transport");
  PAGES["sup-caddies"]=()=>suppliersPage("caddies");
  PAGES["sup-restaurants"]=()=>suppliersPage("restaurants");

  /* ============================================================== INSIGHTS == */
  let insSeason="2026", insRegion="All";
  const MONTHS_FULL=["January","February","March","April","May","June","July","August","September","October","November","December"];
  /* deterministic season + region model so the filters actually reshape the data */
  const INS_SF={ "2024":0.66, "2025":0.82, "2026":1, "2027":0.34 };
  const INS_RG={
    "All":        { f:1,    conv:0,  p2d:0,  tk:1     },
    "South West": { f:0.46, conv:3,  p2d:4,  tk:1.04  },
    "North West": { f:0.31, conv:-2, p2d:1,  tk:0.97  },
    "East":       { f:0.23, conv:1,  p2d:-3, tk:1.12  },
  };
  const INS_SCONV={ "2024":-7, "2025":-4, "2026":0, "2027":2 };
  const INS_SP2D ={ "2024":-16,"2025":-9, "2026":0, "2027":1 };
  const insClamp=v=>Math.max(2,Math.min(99,Math.round(v)));
  function insMetrics(season,region){
    const B=G.insights, sf=INS_SF[season]||1, rg=INS_RG[region]||INS_RG.All, f=sf*rg.f;
    const conversion=insClamp(B.conversion.value+rg.conv+(INS_SCONV[season]||0));
    const p2d=insClamp(B.propToDeposit.value+rg.p2d+(INS_SP2D[season]||0));
    const tkS=season==="2027"?1.06:season==="2025"?0.95:season==="2024"?0.9:1;
    const avgTicket=Math.round(B.avgTicket.value*rg.tk*tkS/100)*100;
    const proposalsWk=Math.max(0,Math.round(B.proposalsThisWeek.value*f));
    const revenue=B.revenueTrend.map(v=>Math.round(v*f));
    const courses=B.topCourses.map(c=>({name:c.name,n:Math.max(1,Math.round(c.n*f))})).sort((a,b)=>b.n-a.n);
    const enq=Math.max(6,Math.round(60*f));
    const props=Math.round(enq*0.76);
    const deps=Math.round(props*p2d/100);
    const done=Math.max(0,Math.round(deps*0.82));
    const funnel=[{label:"Enquiries",n:enq},{label:"Proposals",n:props},{label:"Deposits",n:deps},{label:"Travelling",n:done}];
    const leads=[["Returning client",9],["Referral",7],["Website form",6],["2027 interest",1]]
      .map(([name,n])=>({name,n:Math.max(1,Math.round(n*f))})).sort((a,b)=>b.n-a.n);
    return { conversion,p2d,avgTicket,proposalsWk,revenue,courses,funnel,leads,f };
  }

  /* tiny KPI sparkline */
  function sparkSeries(key,dir){
    const seed=[...key].reduce((s,c)=>s+c.charCodeAt(0),0), n=11, arr=[];
    for(let i=0;i<n;i++){
      const t=i/(n-1);
      const trend=dir>0 ? t : dir<0 ? (1-t)*0.7+0.15 : 0.5;
      arr.push(trend*0.66+0.17+Math.sin(seed+i*1.7)*0.11);
    }
    return arr;
  }
  function sparkPath(arr){
    const w=62,h=24, mn=Math.min(...arr), mx=Math.max(...arr), r=(mx-mn)||1;
    return arr.map((v,i)=>`${(i/(arr.length-1)*w).toFixed(1)},${(h-2-((v-mn)/r)*(h-4)).toFixed(1)}`).join(" ");
  }
  function insKpi({ eyebrow, value, sub, cur, prev, unit="", fmt="" , key }){
    const diff=cur-prev, dir=diff>0?1:diff<0?-1:0;
    const cls=dir>0?"up":dir<0?"down":"flat";
    const ic=dir>0?"trending":dir<0?"trendingDown":"";
    const sign=diff>=0?"+":"-";
    const mag=Math.abs(diff);
    const dtxt = fmt==="eur" ? sign+G.eurFmt(mag) : sign+mag+(unit?" "+unit:"");
    const col=dir>0?"var(--accent)":dir<0?"var(--g-red)":"var(--ink-3)";
    return `<section class="card ins-kpi lift rise">
      <div class="eyebrow">${eyebrow}</div>
      <div class="ik-val">${value}</div>
      <div class="ik-sub">${sub}</div>
      <div class="ik-foot">
        <span class="delta ${cls}">${ic?icon(ic,13):""}${dtxt} <span class="dpts">vs ${String(+insSeason-1)}</span></span>
        <svg class="spark" viewBox="0 0 62 24" preserveAspectRatio="none"><polyline points="${sparkPath(sparkSeries(key,dir))}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
    </section>`;
  }

  /* revenue line chart with prior-season ghost line, gridlines and hover tooltip */
  function revChart(data,prev){
    const w=720,h=212,padL=30,padR=8,padT=14,padB=24;
    const x0=padL,x1=w-padR,n=data.length;
    const vmax=Math.max(...data,...prev,1)*1.12;
    const X=i=>x0+i*(x1-x0)/(n-1);
    const Y=v=>padT+(1-v/vmax)*(h-padT-padB);
    const poly=d=>d.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ");
    const cur=poly(data), pv=poly(prev);
    let len=0; for(let i=1;i<n;i++){ len+=Math.hypot(X(i)-X(i-1),Y(data[i])-Y(data[i-1])); }
    const area=`${X(0)},${Y(0)} ${cur} ${X(n-1)},${Y(0)}`;
    const grid=[0,.25,.5,.75,1].map(t=>{
      const gy=padT+t*(h-padT-padB), val=Math.round(vmax*(1-t));
      return `<line class="lc-grid" x1="${x0}" y1="${gy.toFixed(1)}" x2="${x1}" y2="${gy.toFixed(1)}"/><text class="lc-ylab" x="${x0-6}" y="${(gy+3).toFixed(1)}" text-anchor="end">${val}</text>`;
    }).join("");
    const xlab=G.insights.revenueMonths.map((m,i)=>`<text class="lc-xlab" x="${X(i).toFixed(1)}" y="${h-7}" text-anchor="middle">${m}</text>`).join("");
    const dots=data.map((v,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="${i===n-1?3.5:1.8}" fill="var(--accent)"/>`).join("");
    const geo=JSON.stringify({ w,h,x0,x1,padT,padB,vmax,full:MONTHS_FULL });
    return `<div class="lchart" data-series='${JSON.stringify(data)}' data-geo='${geo}'>
      <svg class="lc" viewBox="0 0 ${w} ${h}">
        <defs><linearGradient id="lcg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--accent)" stop-opacity="0.16"/>
          <stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
        ${grid}
        <polygon points="${area}" fill="url(#lcg)"/>
        <polyline class="lc-prev" points="${pv}"/>
        <polyline class="lc-line" points="${cur}" style="--len:${Math.round(len)}"/>
        ${dots}${xlab}
        <line class="lc-guide" x1="0" y1="${padT}" x2="0" y2="${h-padB}"/>
        <circle class="lc-hd" r="4.5" cx="0" cy="0"/>
      </svg>
      <div class="lc-tip"></div>
    </div>`;
  }
  /* hover handler wired once, survives re-renders via delegation */
  if(!window.__lcWired){
    window.__lcWired=true;
    const clear=()=>document.querySelectorAll(".lchart.hot").forEach(el=>el.classList.remove("hot"));
    document.addEventListener("pointermove",e=>{
      const lc=e.target.closest&&e.target.closest(".lchart");
      if(!lc){ clear(); return; }
      const rect=lc.getBoundingClientRect();
      const data=JSON.parse(lc.dataset.series), geo=JSON.parse(lc.dataset.geo), n=data.length;
      let r=(e.clientX-rect.left)/rect.width; r=Math.max(0,Math.min(1,r));
      const idx=Math.round(r*(n-1));
      const fx=geo.x0+idx*(geo.x1-geo.x0)/(n-1);
      const fy=geo.padT+(1-data[idx]/geo.vmax)*(geo.h-geo.padT-geo.padB);
      const guide=lc.querySelector(".lc-guide"), hd=lc.querySelector(".lc-hd"), tip=lc.querySelector(".lc-tip");
      guide.setAttribute("x1",fx); guide.setAttribute("x2",fx);
      hd.setAttribute("cx",fx); hd.setAttribute("cy",fy);
      tip.style.left=(fx/geo.w*rect.width).toFixed(1)+"px";
      tip.style.top=(fy/geo.h*rect.height).toFixed(1)+"px";
      tip.innerHTML=`<span class="tm">${geo.full[idx]}</span>€${data[idx]}k booked`;
      lc.classList.add("hot");
    },{passive:true});
    document.addEventListener("pointerleave",clear,true);
    document.addEventListener("scroll",clear,{passive:true});
  }

  /* ranked horizontal bars */
  function rankedBars(rows,share){
    const max=Math.max(...rows.map(r=>r.n)), total=rows.reduce((s,r)=>s+r.n,0)||1;
    return rows.map((r,i)=>`<div class="rbar">
      <span class="rk">${i+1}</span>
      <span class="rl">${r.name}</span>
      <span class="rt"><i style="width:${Math.round(r.n/max*100)}%;animation-delay:${i*70}ms"></i></span>
      <span class="rn">${r.n}${share?` <small>${Math.round(r.n/total*100)}%</small>`:""}</span>
    </div>`).join("");
  }
  /* tapering conversion funnel */
  function funnelV(steps){
    const top=steps[0].n||1;
    return `<div class="fnl">`+steps.map((s,i)=>{
      const w=Math.max(20,Math.round(s.n/top*100)), pct=Math.round(s.n/top*100);
      let drop="";
      if(i<steps.length-1){
        const nx=steps[i+1].n, conv=s.n?Math.round(nx/s.n*100):0;
        drop=`<div class="fnl-drop">${icon("trending",11)} <b>${conv}%</b> advance to ${steps[i+1].label.toLowerCase()}<span class="dr">${s.n-nx} drop off</span></div>`;
      }
      return `<div class="fnl-step">
        <div class="fnl-bar" style="width:${w}%;animation-delay:${i*80}ms"><b>${s.n}</b><span>${s.label} · ${pct}% of enquiries</span></div>
        ${drop}</div>`;
    }).join("")+`</div>`;
  }

  PAGES["insights"]=function(){
    const prevS=String(+insSeason-1);
    const cur=insMetrics(insSeason,insRegion), prv=insMetrics(prevS,insRegion);
    const projected=insSeason==="2027";
    const peakI=cur.revenue.indexOf(Math.max(...cur.revenue));
    const totalK=cur.revenue.reduce((a,b)=>a+b,0);
    const totalFmt=totalK>=1000?`€${(totalK/1000).toFixed(1)}m`:`€${totalK}k`;
    const courseTotal=cur.courses.reduce((s,c)=>s+c.n,0);
    const top=cur.courses[0];
    const cDiff=cur.conversion-prv.conversion;
    const scope=insRegion==="All"?"Across every region":`In the ${insRegion}`;
    const narration=`${scope} for ${insSeason}, conversion is running at ${cur.conversion}% (${cDiff>=0?"up":"down"} ${Math.abs(cDiff)} ${Math.abs(cDiff)===1?"point":"points"} on ${prevS}). ${top.name} is the most-booked course with ${top.n} tours, and proposal-to-deposit sits at ${cur.p2d}%.`;
    return `<div class="stack">
      <div class="toolbar">
        <div class="subnav">${["2025","2026"].map(s=>`<button data-ins-season="${s}" class="${insSeason===s?"on":""}">${s}</button>`).join("")}</div>
        <div class="subnav">${["All","South West","North West","East"].map(r=>`<button data-ins-region="${r}" class="${insRegion===r?"on":""}">${r}</button>`).join("")}</div>
        <div class="spacer"></div>
        ${GhostButton("Export",{icon:"download"})}
      </div>
      <section class="card brief lift rise"><div class="b-top">${icon("spark",17)}<span class="eyebrow">${projected?"Projected season":"This season"}</span></div><p>${narration}</p></section>
      <div class="grid grid-4">
        ${insKpi({eyebrow:"Conversion rate",value:cur.conversion+"%",sub:"Enquiries that became a booked tour",cur:cur.conversion,prev:prv.conversion,unit:"pts",key:"conversion"})}
        ${insKpi({eyebrow:"Proposal to deposit",value:cur.p2d+"%",sub:"Sent proposals that paid a deposit",cur:cur.p2d,prev:prv.p2d,unit:"pts",key:"prop2dep"})}
        ${insKpi({eyebrow:"Average ticket",value:G.eurFmt(cur.avgTicket),sub:"Average booked tour value",cur:cur.avgTicket,prev:prv.avgTicket,fmt:"eur",key:"avgticket"})}
        ${insKpi({eyebrow:"Proposals this week",value:cur.proposalsWk,sub:"Proposals sent this week",cur:cur.proposalsWk,prev:prv.proposalsWk,key:"propweek"})}
      </div>
      <div class="grid grid-2">
        <section class="card lift rise"><div class="card-h"><div><div class="eyebrow">Revenue</div><h3>Booked revenue by month</h3></div><span class="muted" style="font-size:12px">€k</span></div>
          ${revChart(cur.revenue,prv.revenue)}
          <div class="lc-legend"><span><i></i>${insSeason}</span><span><i class="prev"></i>${prevS}</span></div>
          <div class="ins-cap">${icon("trending",13)}<span><b>${MONTHS_FULL[peakI]}</b> was the strongest month at <b>€${cur.revenue[peakI]}k</b>. ${totalK>0?`Full year totals <b>${totalFmt}</b> booked.`:""}</span></div>
        </section>
        <section class="card lift rise"><div class="card-h"><div><div class="eyebrow">Demand</div><h3>Top-selling courses</h3></div><span class="muted" style="font-size:12px">${courseTotal} tours</span></div>
          <div style="margin-top:8px">${rankedBars(cur.courses,true)}</div>
        </section>
      </div>
      <div class="grid grid-2">
        <section class="card lift rise"><div class="card-h"><div><div class="eyebrow">Pipeline</div><h3>Conversion funnel</h3></div><span class="muted" style="font-size:12px">${cur.funnel[0].n?Math.round(cur.funnel[3].n/cur.funnel[0].n*100):0}% end to end</span></div>
          ${funnelV(cur.funnel)}
        </section>
        <section class="card lift rise"><div class="card-h"><div><div class="eyebrow">Acquisition</div><h3>Lead source</h3></div></div>
          <div style="margin-top:8px">${rankedBars(cur.leads,true)}</div>
        </section>
      </div>
      <section class="card brief lift rise"><div class="b-top">${icon("spark",17)}<span class="eyebrow">Forecast</span></div>
        <p>Pipeline points to ${G.eurFmt(1840000)} of bookable value into 2027, with the Ryder Cup wave at Adare Manor the single biggest driver. The Delaney Society alone carries ${G.eurFmt(ppTotal(G.client("delaney")))}. Quote Adare and Old Head early to hold margin.</p>
      </section>
    </div>`;
  };

  /* =============================================================== CLIENTS == */
  let clientsView="board";
  function clientsBody(){
    const toolbar=`<div class="toolbar"><div class="spacer"></div>${scopeToggle()}<button class="ghost" data-newenq="1">${icon("plus",15)}New enquiry</button></div>`;
    const data=visibleClients();
    if(clientsView==="table"){
      const rows=data.map(c=>`<tr class="clickable" data-client="${c.id}">
        <td><b style="color:var(--ink);font-weight:600">${c.name}</b>${c.returning?` <span class="pill green flat" style="padding:1px 7px;margin-left:4px">Returning</span>`:""}</td>
        <td>${paxLabel(c)}</td><td>${c.region}</td>
        <td><span class="pill ${c.stage==="pipeline"?"amber":"flat"}">${stageLabel[c.stage]}</span></td>
        <td><span style="display:inline-flex;align-items:center;gap:7px">${memberAva(c.owner,22)} ${G.member(c.owner).name.split(" ")[0]}</span></td>
        <td>${c.lead}</td>
        <td>${ppTotal(c)?G.eurFmt(ppTotal(c)):"—"}</td></tr>`).join("");
      return `<div class="stack">${toolbar}
        <section class="card lift rise"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Client</th><th>Group</th><th>Region</th><th>Stage</th><th>Owner</th><th>Lead source</th><th>Trip value</th></tr></thead><tbody>${rows}</tbody></table></div></section>
      </div>`;
    }
    const cols=[["enquiry","Enquiry"],["proposal","Proposal"],["deposit","Deposit"],["confirmed","Confirmed"],["travelling","Travelling"]];
    const stageHue={ enquiry:"var(--ink-3)", proposal:"var(--g-amber)", deposit:"#3D6A8E", confirmed:"var(--accent)", travelling:"#6E5C9E" };
    const inCol = stage => data.filter(c=> c.stage===stage || (stage==="enquiry"&&c.stage==="pipeline"));
    const payChip = c => {
      if(c.flag) return `<span class="pill red" style="padding:2px 8px">${icon("alert",11)} ${G.eurFmt(c.flag.amount)} owed</span>`;
      if(c.payments.depositPaid>0 && c.payments.balance>0) return `<span class="pill green" style="padding:2px 8px">${icon("check",11)} Deposit paid</span>`;
      if(c.payments.depositPaid>0) return `<span class="pill green" style="padding:2px 8px">${icon("check",11)} Paid up</span>`;
      if(c.stage==="proposal") return `<span class="pill amber" style="padding:2px 8px">Awaiting deposit</span>`;
      return "";
    };
    const checkDots = c => `<span class="kchecks" title="Tee times · Hotels · Coaches · Caddies">${(c.checklist||[]).slice(0,4).map(k=>`<span class="dot ${k.tone}" title="${k.label}: ${k.note}"></span>`).join("")}</span>`;
    const kanban=cols.map(col=>{
      const list=inCol(col[0]);
      const colValue=list.reduce((s,c)=>s+ppTotal(c),0);
      const cards=list.map(c=>{
        const total=ppTotal(c), pct=total?Math.min(100,Math.round((c.payments.depositPaid/total)*100)):0;
        const chip=payChip(c);
        return `<div class="kcard" draggable="true" data-client="${c.id}" data-cstage="${c.stage}" style="--stage:${stageHue[c.stage]||"var(--ink-3)"}">
        <div class="ktop"><b>${c.name}</b><span title="${G.member(c.owner)?G.member(c.owner).name:""}">${memberAva(c.owner,22)}</span></div>
        <span class="kmeta">${paxLabel(c)} · ${c.region}<br>${c.dates}</span>
        <div class="kvrow"><span class="kval">${total?G.eurFmt(total):"—"}</span>${chip}</div>
        ${c.payments.depositPaid>0?`<div class="kbar"><i style="width:${pct}%"></i></div>`:""}
        <div class="kfoot">
          ${checkDots(c)}
          <span style="display:flex;align-items:center;gap:7px">
            <span class="ktime">${icon("clock",12)}${c.daysSince}d</span>
            ${c.returning?`<span class="pill green flat" style="padding:1px 7px">Returning</span>`:c.stage==="pipeline"?`<span class="pill amber flat" style="padding:1px 7px">2027</span>`:""}
          </span>
        </div>
      </div>`;}).join("");
      return `<div class="kcol" data-stage="${col[0]}" style="--stage:${stageHue[col[0]]}">
        <div class="kcol-h"><span class="kdot"></span><b>${col[1]}</b><span class="kcount">${list.length}</span></div>
        ${colValue?`<div class="kcol-sum">${G.eurFmt(colValue)} in stage</div>`:""}
        ${cards||`<div class="kcol-drop">Drop here</div>`}</div>`;
    }).join("");
    const active=data.filter(c=>c.stage!=="pipeline");
    const pipelineValue=active.reduce((s,c)=>s+ppTotal(c),0);
    const collected=data.reduce((s,c)=>s+c.payments.depositPaid,0);
    const outstanding=data.reduce((s,c)=>s+c.payments.balance,0);
    const flags=data.filter(c=>c.flag).length;
    const stats=`<div class="kboard-stats rise">
      <div class="kstat"><div class="kk">Active pipeline</div><div class="kv">${G.eurFmt(pipelineValue)}</div><div class="ks">${active.length} live ${active.length===1?"tour":"tours"}</div></div>
      <div class="kstat"><div class="kk">Deposits collected</div><div class="kv">${G.eurFmt(collected)}</div><div class="ks">Secured across the board</div></div>
      <div class="kstat"><div class="kk">Outstanding balance</div><div class="kv">${G.eurFmt(outstanding)}</div><div class="ks">Due before travel</div></div>
      <div class="kstat"><div class="kk">Needs attention</div><div class="kv" style="${flags?"color:var(--g-red)":""}">${flags}</div><div class="ks">${flags?"Supplier balance flagged":"All suppliers clear"}</div></div>
    </div>`;
    return `<div class="stack">${toolbar}<div class="muted" style="font-size:12.5px;margin:-8px 0 0">Drag a card between columns to move a client through the pipeline.</div>${stats}<div class="kanban rise">${kanban}</div></div>`;
  }
  PAGES["clients-board"]=function(){ clientsView="board"; return clientsBody(); };
  PAGES["clients-table"]=function(){ clientsView="table"; return clientsBody(); };

  /* =============================================================== FINANCE == */
  let financeFlash=false;
  PAGES["finance"]=function(){
    const F=G.finance;
    const tourRows=G.clients.filter(c=>c.payments.depositPaid>0||c.payments.balance>0||c.flag).map(c=>{
      const p=c.payments;
      const margin=Math.round(ppTotal(c)*0.22);
      return `<tr class="clickable" data-tour="${c.id}">
        <td><b style="color:var(--ink);font-weight:600">${c.name}</b></td>
        <td>${G.eurFmt(p.depositPaid)}</td>
        <td>${p.balance?`<span style="color:${c.flag?'var(--g-red)':'var(--ink-2)'}">${G.eurFmt(p.balance)}</span>`:"—"}</td>
        <td>${p.supplierDue?G.eurFmt(p.supplierDue):"—"}</td>
        <td>${G.eurFmt(margin)}</td></tr>`;
    }).join("");
    const sched=F.schedule.map(s=>{
      const t={due:"amber",scheduled:"flat",pending:"flat"}[s.state];
      return `<tr><td><b style="color:var(--ink);font-weight:600">${s.tour}</b></td><td>${s.milestone}</td><td>${s.due}</td><td>${G.eurFmt(s.amount)}</td><td><span class="pill ${t}">${s.state}</span></td></tr>`;
    }).join("");
    const payoutTone={due:"amber",scheduled:"flat"};
    const payouts=G.payouts.map((p,i)=>`<tr><td><b style="color:var(--ink);font-weight:600">${p.supplier}</b></td><td>${G.client(p.tour)?G.client(p.tour).name:p.tour}</td><td>${G.eurFmt(p.amount)}</td><td>${p.due}</td>
      <td style="text-align:right"><button class="ghost" data-toast="${p.supplier} marked paid. Remittance queued in QuickBooks." style="padding:6px 12px">${icon("check",14)} Mark paid</button></td></tr>`).join("");
    const invTone={paid:"green",outstanding:"red",due:"amber",scheduled:"flat"};
    const invoices=G.invoices.map(v=>`<tr><td><b style="color:var(--ink);font-weight:600">${v.id}</b></td><td>${v.party}</td>
      <td>${v.kind==="in"?'<span class="pill flat">Client</span>':'<span class="pill flat">Supplier</span>'}</td>
      <td>${G.eurFmt(v.amount)}</td><td>${v.due}</td><td><span class="pill ${invTone[v.status]}">${v.status}</span></td></tr>`).join("");
    const flash = financeFlash ? "flash" : ""; financeFlash=false;
    return `<div class="stack">
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="pill green">${GOOGLE.stripe} Stripe connected</span><span class="pill green">${GOOGLE.quickbooks} QuickBooks connected</span></div>
      <div class="grid grid-4">
        ${StatCard({eyebrow:"Deposits collected",value:G.eurFmt(F.depositsCollected),sub:"Across all live tours",icon:"coins"})}
        <section class="card stat lift rise ${flash}"><div class="stat-top"><div class="eyebrow">Outstanding balances</div>${icon("alert",17)}</div><div class="stat-val" style="color:var(--g-red)">${G.eurFmt(F.outstanding)}</div><div class="stat-sub">Chasing Scratch final balance due</div></section>
        ${StatCard({eyebrow:"Supplier payouts due",value:G.eurFmt(F.payoutsDue),sub:"Next 30 days",icon:"send"})}
        ${StatCard({eyebrow:"USD exposure",value:G.usdFmt(F.usdExposure),sub:"Invoiced in USD, settled in EUR",icon:"euro"})}
      </div>
      <section class="card lift rise"><div class="card-h"><div><div class="eyebrow">Exposure</div><h3>FX · USD in, EUR out</h3></div><span class="muted" style="font-size:12px">1 EUR = ${G.usdFmt(1).replace("$","$")} ${(G.FX).toFixed(2)}</span></div>
        <div class="gd-grid" style="grid-template-columns:1fr 1fr 1fr">
          <div class="minicard"><div class="mk-k">Invoiced in USD</div><div class="mk-v">${G.usdFmt(F.usdExposure)}</div><div class="mk-s">US client deposits and balances</div></div>
          <div class="minicard"><div class="mk-k">Settled in EUR</div><div class="mk-v">${G.eurFmt(Math.round(F.usdExposure/G.FX))}</div><div class="mk-s">Supplier payouts in euro</div></div>
          <div class="minicard"><div class="mk-k">Rate moved 30d</div><div class="mk-v green">+1.4%</div><div class="mk-s">In your favour this month</div></div>
        </div>
      </section>
      <section class="card lift rise"><div class="card-h"><h3>Per tour</h3><span class="muted" style="font-size:12px">Rows open the tour</span></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tour</th><th>Collected</th><th>Outstanding</th><th>Payouts due</th><th>Margin</th></tr></thead><tbody>${tourRows}</tbody></table></div></section>
      <section class="card lift rise"><div class="card-h"><div><h3>Supplier payout queue</h3></div><span class="muted" style="font-size:12px">Mark-paid posts to QuickBooks</span></div>
        <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Supplier</th><th>Tour</th><th>Amount</th><th>Due</th><th></th></tr></thead><tbody>${payouts}</tbody></table></div></section>
      <section class="card lift rise"><div class="card-h"><h3>Invoices</h3></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Ref</th><th>Party</th><th>Type</th><th>Amount</th><th>Due</th><th>Status</th></tr></thead><tbody>${invoices}</tbody></table></div></section>
      <section class="card lift rise"><div class="card-h"><h3>Staged payment schedule</h3></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tour</th><th>Milestone</th><th>Due</th><th>Amount</th><th>Status</th></tr></thead><tbody>${sched}</tbody></table></div></section>
    </div>`;
  };

  /* ================================================================= INBOX == */
  /* ============================================================== CALENDAR == */
  let calView="month", calMonth=6; // default July (Chasing Scratch travels)
  const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const TODAY={m:5,d:24}; // 24 Jun 2026
  const calVis=()=>G.calendar;
  function calBlocksForMonth(m){ return calVis().filter(b=>b.m===m); }
  /* ops milestones across the season — payments, prep and enquiries tied to real tours.
     kind drives the marker colour: pay=amber, alert=red, deposit/done=green, task=blue, enquiry=grey */
  const MILE_COL={ pay:"var(--g-amber)", alert:"var(--g-red)", deposit:"var(--accent)", done:"var(--accent)", task:"#3D6A8E", enquiry:"var(--ink-3)" };
  const calMilestones=[
    { m:4, d:4,  tour:"murphy",   kind:"task",    label:"Murphy departs" },
    { m:4, d:20, tour:"murphy",   kind:"done",    label:"Murphy wrap-up" },
    { m:5, d:18, tour:"murphy",   kind:"enquiry", label:"Murphy enquiry" },
    { m:5, d:23, tour:"walsh",    kind:"enquiry", label:"Walsh enquiry" },
    { m:5, d:24, tour:"anderson", kind:"deposit", label:"Anderson deposit", sub:"€18,000 in" },
    { m:5, d:27, tour:"murphy",   kind:"pay",     label:"Murphy deposit due", sub:"€9,700" },
    { m:6, d:1,  tour:"chasing",  kind:"alert",   label:"Waterville fee", sub:"€15,340 due" },
    { m:6, d:5,  tour:"thompson", kind:"pay",     label:"Thompson balance", sub:"€64,800 due" },
    { m:6, d:17, tour:"anderson", kind:"task",    label:"Anderson rooming list" },
    { m:7, d:7,  tour:"thompson", kind:"task",    label:"Thompson flights" },
    { m:7, d:14, tour:"anderson", kind:"pay",     label:"Adare balance", sub:"€6,800 due" },
    { m:8, d:4,  tour:"anderson", kind:"task",    label:"Anderson final pack" },
  ];
  /* build a per-day model for a month: tour span + tee events (from itineraries) + milestones */
  function calModel(m){
    const days={};
    const ensure=d=>(days[d]=days[d]||{span:null,events:[],miles:[]});
    calBlocksForMonth(m).forEach(b=>{
      const c=G.client(b.tour);
      for(let d=b.d1; d<=b.d2; d++){ const o=ensure(d); o.span={tour:b.tour, start:d===b.d1, end:d===b.d2, name:c.name.split(" ").slice(0,2).join(" ")}; }
      (G.itineraries[b.tour]||[]).forEach(it=>{
        const num=parseInt(it.day.split(" ")[1],10); if(!num) return;
        const o=ensure(num);
        if(it.course==="Arrival") o.events.push({tour:b.tour, t:"Arrival", s:it.transfer.replace(/^.*→\s*/,"")||"Transfer"});
        else o.events.push({tour:b.tour, t:it.course, s:it.tee!=="—"?it.tee+" tee":it.meal});
      });
      ensure(b.d2).events.push({tour:b.tour, t:"Departure", s:"Travel home"});
    });
    calMilestones.filter(x=>x.m===m).forEach(x=>ensure(x.d).miles.push(x));
    return days;
  }
  function calendarBody(){
    const legend=calVis().map(b=>`<span><i style="background:${tourColours[b.tour]}"></i>${G.client(b.tour).name.split(" ").slice(0,2).join(" ")}</span>`).filter((v,i,a)=>a.indexOf(v)===i).join("");
    const toolbar=legend?`<div class="toolbar"><div class="spacer"></div><div class="cal-legend">${legend}</div></div>`:"";

    if(calView==="list"){
      const vis=calVis().slice().sort((a,b)=>a.m-b.m||a.d1-b.d1);
      if(!vis.length) return `<div class="stack">${toolbar}${emptyState("cal","No tours assigned to you","Switch to Team to see the whole season.")}</div>`;
      const rows=vis.map(b=>{
        const c=G.client(b.tour);
        return `<div class="grow" data-tour="${b.tour}" style="cursor:pointer">
          <span class="ava" style="background:${tourColours[b.tour]};color:#fff;border-color:transparent">${initials(c.name)}</span>
          <span class="gm" style="flex:1.4"><b>${c.name}</b><span>${c.dates} · ${c.region} · ${paxLabel(c)}</span></span>
          <span style="flex:none">${memberAva(c.owner,24)}</span>
          <span style="flex:1">${stepper(c.stage)}</span>
          <button class="ghost" data-trip="${b.tour}" style="padding:6px 12px">${icon("eye",14)} Trip view</button>
        </div>`;
      }).join("");
      return `<div class="stack">${toolbar}<section class="card cardlist lift rise">${rows}</section></div>`;
    }

    if(calView==="week"){
      const c=G.client("chasing");
      const itin=G.itineraries.chasing;
      const days=itin.map(d=>`<div class="cw-row">
        <div class="cwd"><b>${d.day.split(" ")[1]}</b><span>${d.day.split(" ")[2]}</span></div>
        <div style="flex:1.4;min-width:0"><b style="font-size:13.5px;display:block">${d.course}</b><span class="muted" style="font-size:12px">${d.transfer} · ${d.meal}</span></div>
        <div style="flex:none;text-align:right">${d.tee!=="—"?`<span class="ttee" style="font-size:13px;font-weight:600;color:var(--accent)">${d.tee}</span><div class="muted" style="font-size:11px;margin-top:2px">${d.caddies}</div>`:`<span class="muted" style="font-size:12px">${d.caddies}</span>`}</div>
      </div>`).join("");
      return `<div class="stack">${toolbar}
        <section class="card lift rise"><div class="card-h"><div><div class="eyebrow">Week of 3 Jul · first tees by course</div><h3>${c.name} · ${c.region}</h3></div><div style="display:flex;gap:8px"><button class="ghost" data-trip="chasing">${icon("eye",14)} Client trip view</button><button class="ghost" data-tour="chasing">Open tour ${icon("chevron",14)}</button></div></div>
          <div class="cal-week">${days}</div></section>
        <div class="muted" style="font-size:12.5px;text-align:center">Week view follows the active tour. Switch tours from the Calendar list or the Tour Board.</div>
      </div>`;
    }

    // month grid
    const m=calMonth;
    const firstDow=new Date(2026,m,1).getDay(); // 0 Sun
    const daysIn=new Date(2026,m+1,0).getDate();
    const model=calModel(m);
    const dows=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const MAX=2; // events shown before "+N more"
    let cells="";
    for(let i=0;i<firstDow;i++) cells+=`<div class="cal-cell empty"></div>`;
    for(let d=1; d<=daysIn; d++){
      const isToday = m===TODAY.m && d===TODAY.d;
      const o=model[d]||{span:null,events:[],miles:[]};
      const tc = o.span ? tourColours[o.span.tour] : null;
      const band = o.span ? `<div class="cal-tband ${o.span.start?'':'s0'} ${o.span.end?'':'e0'}" style="--tc:${tc}"></div>` : "";
      const tname = (o.span&&o.span.start) ? `<span class="cal-tname" style="--tc:${tc}">${o.span.name}</span>` : "";
      const shown=[];
      o.events.forEach(ev=>shown.push(`<button class="cal-ev fill" data-tour="${ev.tour}" style="--tc:${tourColours[ev.tour]}" title="${ev.t} · ${ev.s}"><span class="evt">${ev.t}</span><span class="evs">${ev.s}</span></button>`));
      o.miles.forEach(x=>shown.push(`<button class="cal-ev mile" data-tour="${x.tour}" title="${x.label}${x.sub?' · '+x.sub:''}"><span class="evt"><span class="mdot" style="--mc:${MILE_COL[x.kind]||'var(--ink-3)'}"></span>${x.label}</span>${x.sub?`<span class="evs">${x.sub}</span>`:""}</button>`));
      const vis=shown.slice(0,MAX).join("");
      const more=shown.length>MAX?`<span class="cal-more">+${shown.length-MAX} more</span>`:"";
      const tint = tc?`--tcsoft:color-mix(in srgb,${tc} 7%,var(--surface))`:"";
      cells+=`<div class="cal-cell ${isToday?"today":""} ${o.span?"in-tour":""}" style="${tint}">
        <span class="cd"><span>${isToday?"Today · ":""}${d}</span>${tname}</span>${band}${vis}${more}</div>`;
    }
    const monthBlocks=calBlocksForMonth(m);
    const sub = monthBlocks.length ? `${monthBlocks.length} ${monthBlocks.length===1?"tour":"tours"} travelling · ${calMilestones.filter(x=>x.m===m).length} milestones`
                                    : `${calMilestones.filter(x=>x.m===m).length} milestones · no tours travelling`;
    return `<div class="stack">${toolbar}
      <section class="card lift rise">
        <div class="card-h"><div style="display:flex;align-items:center;gap:12px">
          <button class="ghost" data-cal-nav="-1" style="padding:7px 10px">${icon("chevleft",15)}</button>
          <div><h3 style="margin:0">${MONTHS[m]} 2026</h3><span class="muted" style="font-size:12px">${sub}</span></div>
          <button class="ghost" data-cal-nav="1" style="padding:7px 10px">${icon("chevron",15)}</button>
        </div></div>
        <div class="cal-grid" style="margin-bottom:6px">${dows.map(d=>`<div class="cal-dow">${d}</div>`).join("")}</div>
        <div class="cal-grid">${cells}</div>
      </section>
    </div>`;
  }
  PAGES["cal-month"]=function(){ calView="month"; return calendarBody(); };
  PAGES["cal-week"]=function(){ calView="week"; return calendarBody(); };
  PAGES["cal-list"]=function(){ calView="list"; return calendarBody(); };

  /* ============================================================ AUTOMATIONS == */
  /* automations navigation state: null = gallery, id = in-page detail */
  let autoOpen=null, autoStepSel=0;
  window.__autoReset=()=>{ autoOpen=null; autoStepSel=0; };

  /* how each rule fires, step by step */
  const autoSteps={
    a1:[["bolt","Trigger","A deposit is recorded against a tour"],["clock","Wait","10 days, so the welcome lands after the thank-you"],["mail","Action","Assistant drafts the itinerary email, sent on your approval"]],
    a2:[["bolt","Trigger","Deposit still unpaid 7 days after the quote goes out"],["mail","Action","A warm reminder is drafted to the lead contact"],["refresh","Repeat","Re-sends every 5 days until paid, or you pause it"]],
    a3:[["bolt","Trigger","A supplier balance is outstanding 30 days before travel"],["bell","Notify","Ops gets a heads-up on the at-risk booking"],["wand","Draft","A chase email to the supplier is prepared"]],
    a4:[["cal","Day -14","Two weeks to Ireland. Weather, packing and a Killarney history note"],["pin","Day -7","Irish driving rules, a Ring of Kerry primer and dinner picks"],["mail","Day -2","Tee times, transfers and the rooming list confirmed"],["flag","Day +2","A thank-you and a review request once the tour ends"]],
    a5:[["flag","Trigger","Tour end + 2 days"],["mail","Action","A review request goes to the lead traveller"],["coins","Follow-up","Replies route back to the owner for a reply"]],
  };
  /* header icon per rule, for visual variety */
  const autoIcon={ a1:"mail", a2:"coins", a3:"building", a4:"plane", a5:"flag" };
  /* connector labels between steps (length = steps - 1) */
  const autoConn={ a1:["10 days",""], a2:["","re-sends"], a3:["",""], a4:["","",""], a5:["",""] };
  /* the step that produces a draft, and the artifact it prepares */
  const actionStepFor=id=>{ const s=autoSteps[id]||[]; const i=s.findIndex(x=>x[0]==="mail"||x[0]==="wand"); return i<0?Math.max(0,s.length-1):i; };
  const autoArtifacts={
    a1:{to:"client",subject:"Your Ireland itinerary is ready",body:"Hi {name}, your day-by-day is ready. Ballybunion, Lahinch and Royal County Down, with transfers and tee times confirmed. Have a look and I will send the moment you are happy."},
    a2:{to:"client",subject:"A quick note on your deposit",body:"Hi {name}, a gentle reminder that the deposit holds your tee times and rooms. Here is the secure link whenever you are ready, and shout if anything needs changing."},
    a3:{to:"ops",subject:"Supplier balance outstanding 30 days out",body:"Heads up, Waterville green fees are still outstanding with travel approaching. A chase to the supplier is drafted and ready for your ok."},
    a4:{to:"client",subject:"Two weeks to Ireland",body:"Hi {name}, two weeks to go. Here is the weather, what to pack and a short Killarney primer. Tee times and the rooming list follow next week."},
    a5:{to:"client",subject:"How was the trip?",body:"Hi {name}, hope the golf was kind. If you have two minutes, a short review helps us no end, and tell me anything we could sharpen for next time."},
  };
  /* per-automation client interaction — derived from the real book of business.
     tone g/b/a/r/x maps to a pill + avatar colour; step = which node they sit under. */
  function autoAudience(id){
    const A=(cid,status,tone,when,detail,step)=>{ const c=G.client(cid); return c?{c,status,tone,when,detail,step}:null; };
    const map={
      a1:[
        A("anderson","Sent","g","3d ago","Itinerary delivered, opened twice",2),
        A("chasing","Sent","g","Jan","Full itinerary live in the client portal",2),
        A("thompson","Sent","g","3w ago","Itinerary v1 sent, awaiting flight details",2),
        A("murphy","Holding","a","—","Starts once the deposit lands",0),
        A("walsh","Holding","a","—","No deposit due yet",0),
      ],
      a2:[
        A("murphy","Scheduled","b","Sends tomorrow","Day 7 reminder drafted for Daniel Murphy",1),
        A("walsh","Scheduled","b","Queued 3h ago","Chase waits until the quote is accepted",0),
        A("anderson","Settled","x","—","Deposit already paid",2),
        A("thompson","Settled","x","—","Deposit paid",2),
        A("chasing","Settled","x","—","Paid in full",2),
      ],
      a3:[
        A("chasing","Ops notified","r","5h ago","Waterville green fee €15,340 outstanding, chase drafted",2),
        A("anderson","Scheduled","b","Due in 5 days","Adare Manor balance €6,800 nudge queued",0),
        A("thompson","Watching","a","30 days out","Dromoland and caddie pool on track",0),
      ],
      a4:[
        A("chasing","Running","g","On tour soon","Countdown live for 52 travellers",0),
        A("thompson","Scheduled","b","Starts 8 Aug","Begins 14 days before arrival",0),
        A("anderson","Scheduled","b","Starts 29 Aug","Queued for the arrival window",0),
      ],
      a5:[
        A("chasing","Paused","x","—","Would send 2 days after the tour ends",1),
        A("anderson","Paused","x","—","Queued behind the chasing tour",1),
      ],
    };
    return (map[id]||[]).filter(Boolean);
  }
  const toneClass={g:"green",a:"amber",r:"red",b:"flat",x:"flat"};
  const toneIcon ={g:"check",b:"clock",a:"clock",r:"alert",x:"check"};
  const toneWord ={g:"sent",b:"queued",a:"waiting",r:"flagged",x:"idle"};

  /* ---- gallery ---- */
  function automationCard(a){
    const aud=autoAudience(a.id), steps=autoSteps[a.id]||[], act=actionStepFor(a.id);
    const flagged=aud.some(e=>e.tone==="r");
    const mf=steps.slice(0,4).map((s,i)=>`<span class="mf ${i===act?"":"dim"}">${icon(s[0],14)}</span>`).join(`<span class="mfa">${icon("chevron",12)}</span>`);
    const n=t=>aud.filter(e=>e.tone===t).length;
    const sum=[];
    if(n("g"))sum.push(`<i class="g">${n("g")} sent</i>`);
    if(n("b"))sum.push(`<i class="b">${n("b")} scheduled</i>`);
    if(n("a"))sum.push(`<i class="a">${n("a")} waiting</i>`);
    if(n("r"))sum.push(`<i class="r">${n("r")} flagged</i>`);
    if(!sum.length && n("x"))sum.push(`<i>${n("x")} idle</i>`);
    const active=aud.filter(e=>e.tone!=="x");
    const avs=active.slice(0,3).map(e=>`<span class="fava ${e.tone}">${initials(e.c.name)}</span>`).join("");
    const extra=active.length>3?`<span class="fava more">+${active.length-3}</span>`:"";
    return `<button class="acard rise ${a.on?"":"off"}" data-autoview="${a.id}">
      ${flagged?`<span class="aflag" title="Needs attention"></span>`:""}
      <div class="acard-h">
        <span class="ai-ic">${icon(autoIcon[a.id]||"bolt",18)}</span>
        <div class="am"><b>${a.name}</b><span>${a.trigger}</span></div>
        <span class="gtog ${a.on?"on":""}" data-auto="${a.id}" role="switch" aria-checked="${a.on}"></span>
      </div>
      <div class="miniflow">${mf}</div>
      <div class="acard-sum">${sum.join("")}</div>
      <div class="acard-f">
        <span class="avstack">${avs||`<span class="acard-runs">No clients yet</span>`}${extra}</span>
        <span class="acard-spark"><svg viewBox="0 0 62 24" preserveAspectRatio="none"><polyline points="${sparkPath(sparkSeries(a.id,1))}" fill="none" stroke="${a.on?"var(--accent)":"var(--ink-3)"}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="acard-runs">${a.runs} runs</span></span>
      </div>
    </button>`;
  }
  function automationGallery(){
    const list=[...G.automations].sort((a,b)=>{
      const fa=autoAudience(a.id).some(e=>e.tone==="r"), fb=autoAudience(b.id).some(e=>e.tone==="r");
      if(fa!==fb) return fa?-1:1;
      return (b.on?1:0)-(a.on?1:0);
    });
    return `<div class="stack">
      <div class="auto-grid">${list.map(automationCard).join("")}</div>
    </div>`;
  }

  /* ---- flow canvas: clients sit under the step they are parked at ---- */
  function flowCanvas(id,on){
    const steps=autoSteps[id]||[], aud=autoAudience(id), conns=autoConn[id]||[];
    const nodes=steps.map((s,i)=>{
      const here=aud.filter(e=>e.step===i && e.tone!=="x");
      const avs=here.slice(0,4).map(e=>`<span class="fava ${e.tone}">${initials(e.c.name)}</span>`).join("");
      const extra=here.length>4?`<span class="fava more">+${here.length-4}</span>`:"";
      const lab=here.length?`<div class="lab">${here.length} ${toneWord[here[0].tone]||""}</div>`:"";
      return `<button class="fnode ${i===autoStepSel?"sel":""}" data-autostep="${i}">
        <div class="fnode-card"><span class="sq">${icon(s[0],16)}</span><span class="fnm"><b>${s[1]}</b><span class="fsub">${s[2]}</span></span></div>
        <div class="fnode-av">${here.length?`<div class="row">${avs}${extra}</div>${lab}`:""}</div>
      </button>`;
    });
    let out="";
    nodes.forEach((nd,i)=>{ out+=nd; if(i<nodes.length-1){ const lb=conns[i]?`<span class="clab">${conns[i]}</span>`:""; out+=`<div class="fconn"><span class="ln"></span>${lb}<span class="dot"></span></div>`; } });
    return `<div class="flow ${on?"on":"off"}">${out}</div>`;
  }

  /* ---- step detail panel (swapped in place when a node is clicked) ---- */
  function stepPanelInner(id,sel){
    const steps=autoSteps[id]||[], st=steps[sel]||steps[0], aud=autoAudience(id);
    const here=aud.filter(e=>e.step===sel && e.tone!=="x");
    const idle=aud.filter(e=>e.tone==="x");
    let html=`<div class="steppanel-h"><span class="sq">${icon(st[0],16)}</span><div><b>${st[1]}</b><span class="sd">${st[2]}</span></div></div>`;
    if(actionStepFor(id)===sel){
      const art=autoArtifacts[id]||{subject:"Draft ready",body:"",to:"client"};
      const recip=(here[0]&&here[0].c)||(aud[0]&&aud[0].c);
      const toLine=art.to==="ops"?"Cormac Devlin · Ops":(recip?`${recip.contact?recip.contact.name:recip.name} · ${recip.name}`:"the lead contact");
      const first=art.to==="ops"?"team":(recip&&recip.contact?recip.contact.name.split(" ")[0]:"there");
      html+=`<div class="artifact">
        <div class="artifact-h"><span class="sq">${icon("mail",14)}</span><div class="am"><b>${art.subject}</b><span>To ${toLine}</span></div><span class="artifact-tag">Drafted · awaiting you</span></div>
        <div class="artifact-body">${(art.body||"").replace("{name}",first)}</div>
        <div class="artifact-act"><button class="ap" data-toast="Sent to ${toLine.split(" · ")[0]}. The assistant logged it on the tour.">${icon("send",14)} Approve &amp; send</button><button class="ae" data-toast="Opening the draft to edit.">${icon("pencil",13)} Edit draft</button></div>
      </div>`;
    }
    if(here.length){
      html+=`<div class="step-clients">${here.map(e=>`<button class="scli" data-client="${e.c.id}">
        <span class="fava ${e.tone}">${initials(e.c.name)}</span>
        <span class="scm"><b>${e.c.name}</b><span>${e.detail}</span></span>
        <span class="scr"><span class="pill ${toneClass[e.tone]}">${icon(toneIcon[e.tone],11)} ${e.status}</span>${e.when!=="—"?`<span class="scw">${e.when}</span>`:""}</span>
      </button>`).join("")}</div>`;
    } else {
      html+=`<div class="step-empty">No clients are parked at this step right now.</div>`;
    }
    if(idle.length){
      html+=`<div class="idle-strip"><span class="il">Settled / idle</span>${idle.map(e=>`<span class="idle-chip"><span class="fava x" style="width:18px;height:18px;font-size:8px;border:0">${initials(e.c.name)}</span>${e.c.name}</span>`).join("")}</div>`;
    }
    return html;
  }

  /* ---- in-page detail ---- */
  function automationPage(id){
    const a=G.automations.find(x=>x.id===id); if(!a) return automationGallery();
    if(autoStepSel>=(autoSteps[id]||[]).length) autoStepSel=actionStepFor(id);
    const aud=autoAudience(id);
    const live=aud.filter(e=>e.tone==="g"||e.tone==="b").length;
    return `<div class="auto-detail">
      <div class="auto-back">
        <button class="crumb-back" data-autoback>${icon("chevleft",15)} Back</button>
        <div class="crumb-trail">${icon("bolt",12)} Automations ${icon("chevron",11)} <b>${a.name}</b></div>
        <div class="auto-spacer"></div>
        <span class="gtog ${a.on?"on":""}" data-auto="${a.id}" role="switch" aria-checked="${a.on}"></span>
      </div>
      <section class="card lift rise">
        <div class="auto-hero">
          <span class="ai-ic">${icon(autoIcon[id]||"bolt",20)}</span>
          <div style="flex:1;min-width:0"><h3>${a.name}</h3><div class="trig">${a.trigger}<span class="arr">${icon("chevron",13)}</span>${a.action}</div></div>
        </div>
        <div class="auto-stats">
          <div class="auto-stat"><b>${a.runs}</b><span>RUNS ALL-TIME</span></div>
          <div class="auto-stat"><b>${live}</b><span>${a.on?"LIVE ON TOURS":"WOULD QUEUE"}</span></div>
          <div class="auto-stat"><b>${a.on?"On":"Off"}</b><span>STATUS</span></div>
        </div>
        <div class="card-h" style="margin:20px 0 0"><div><div class="eyebrow">How it runs</div></div><span class="muted" style="font-size:11.5px;display:inline-flex;align-items:center;gap:6px"><span style="width:6px;height:6px;border-radius:99px;background:var(--accent)"></span>a dot travels the line while it is on</span></div>
        ${flowCanvas(id,a.on)}
        <div class="steppanel" id="autoStepPanel">${stepPanelInner(id,autoStepSel)}</div>
      </section>
    </div>`;
  }

  PAGES["automations"]=function(){ return autoOpen ? automationPage(autoOpen) : automationGallery(); };

  /* =============================================================== SETTINGS == */
  PAGES["settings"]=function(){
    const teamRows=G.team.map(t=>`<div class="connrow">
      <span class="ava" style="width:40px;height:40px;border-radius:11px">${initials(t.name)}</span>
      <div class="cm"><b>${t.name}</b><span>${t.role}</span></div>
      <span class="pill ${t.badge==="Admin"?"green":"flat"}">${t.badge}</span>
    </div>`).join("");
    const connRows=G.connectors.map(c=>`<div class="connrow">
      <span class="conn-tile">${GOOGLE[c.app]||icon("plug",18)}</span>
      <div class="cm"><b>${c.name}</b><span>${c.sub}</span></div>
      <span class="pill green">${icon("check",12)} Connected</span>
    </div>`).join("");
    const tmplRows=G.templates.map(t=>`<div class="connrow">
      <span class="conn-tile">${GOOGLE.canva}</span>
      <div class="cm"><b>${t.name}</b><span>${t.pages} pages · maps: ${t.fields}</span></div>
      ${GhostButton("Edit mapping",{})}
    </div>`).join("");
    return `<div class="stack">
      <div class="grid grid-2">
        <section class="card lift rise"><div class="card-h"><h3>Company profile</h3></div>
          <div class="connrow"><span class="conn-tile">${icon("building",18)}</span><div class="cm"><b>Fairway &amp; Coast</b><span>Bespoke Irish golf tours · Killarney, Co. Kerry</span></div></div>
          <div class="connrow"><span class="conn-tile">${icon("euro",18)}</span><div class="cm"><b>Base currency</b><span>EUR, USD shown alongside via FX</span></div>${GhostButton("Change",{})}</div>
          <div class="connrow"><span class="conn-tile">${icon("mail",18)}</span><div class="cm"><b>Reply-to address</b><span>tours@fairwayandcoast.ie</span></div>${GhostButton("Change",{})}</div>
        </section>
        <section class="card lift rise"><div class="card-h"><h3>Notifications</h3></div>
          <div class="connrow"><div class="cm"><b>Daily digest</b><span>Morning summary of what needs attention</span></div><span class="gtog on" data-toast="Daily digest stays on"></span></div>
          <div class="connrow"><div class="cm"><b>Supplier outstanding alerts</b><span>Flag any unpaid supplier 30 days out</span></div><span class="gtog on" data-toast="Supplier alerts stay on"></span></div>
          <div class="connrow"><div class="cm"><b>New enquiry push</b><span>Notify sales the moment a form lands</span></div><span class="gtog on" data-toast="Enquiry push stays on"></span></div>
          <div class="connrow"><div class="cm"><b>Weekly owner report</b><span>Sent to Michael and Gary on Mondays</span></div><span class="gtog" data-toast="Weekly report off"></span></div>
        </section>
      </div>
      <section class="card lift rise"><div class="card-h"><h3>Team &amp; roles</h3>${GhostButton("Invite member",{icon:"plus"})}</div>${teamRows}</section>
      <section class="card lift rise"><div class="card-h"><h3>Connectors</h3></div>${connRows}</section>
      <section class="card lift rise"><div class="card-h"><div><h3>Brand template registry</h3><span class="muted" style="font-size:12.5px">Canva templates and the data fields each one maps</span></div></div>${tmplRows}</section>
    </div>`;
  };

  /* ================================================================ DRAWER == */
  const dback=document.createElement("div");
  dback.className="gdrawer-back"; dback.id="gDrawerBack";
  dback.innerHTML=`<aside class="gdrawer" role="dialog" aria-modal="true" id="gDrawer"></aside>`;
  document.body.appendChild(dback);
  const drawer=dback.querySelector("#gDrawer");
  function openDrawer(html, wide){
    drawer.classList.toggle("wide", !!wide);
    drawer.innerHTML=html; dback.classList.add("open");
    drawer.scrollTop=0;
  }
  function closeDrawer(){ dback.classList.remove("open"); }
  dback.addEventListener("click",e=>{ if(e.target===dback) closeDrawer(); });
  document.addEventListener("keydown",e=>{
    if(e.key!=="Escape") return;
    if(dback.classList.contains("open")){ e.preventDefault(); closeDrawer(); return; }
    if(autoOpen && currentPage==="automations"){ e.preventDefault(); autoOpen=null; renderMain(); window.scrollTo({top:0}); }
  });

  /* ---- portal phone (relocated traveller view), per tour ---- */
  const portalCountdown={ chasing:9, thompson:59, anderson:80, murphy:-1, delaney:300 };
  function portalPhone(id){
    const c=G.client(id);
    const itin=G.itineraries[id];
    const hero=G.course(c.courses[0])?.img || G.course("waterville").img;
    const days=portalCountdown[id]!=null?portalCountdown[id]:30;
    const rows=(itin||[]).map(d=>`<div class="pitin"><div class="pd"><b>${d.day.split(" ")[1]}</b><span>${d.day.split(" ")[2]||""}</span></div><div class="pm"><b>${d.course}</b><span>${d.tee!=="—"?d.tee+" first tee · ":""}${d.meal}</span></div></div>`).join("")
      || `<div class="muted" style="font-size:13px;padding:8px 0">Itinerary publishes once tee times are confirmed.</div>`;
    return `<div class="portal-wrap"><div class="phone"><div class="pscreen">
      <div class="phero" style="background-image:url('${hero}')">
        <div class="pk">${c.name} · Ireland</div>
        <div class="pcount">${days>0?days+" days":days===0?"Today":"On tour"}</div>
        <div style="font-size:13px;opacity:.95">${days>0?`to your ${c.region} tour`:"enjoy every round"}</div>
      </div>
      <div class="pbody">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
          <b style="font-size:13px">Your itinerary</b>${c.payments.depositPaid>0?`<span class="pill green" style="padding:3px 9px">Deposit paid</span>`:`<span class="pill flat" style="padding:3px 9px">Awaiting deposit</span>`}
        </div>
        ${rows}
        <div class="pbtns"><div class="pbtn">${icon("plane",15)} Upload flights</div><div class="pbtn sec">${icon("flag",15)} Caddie request</div></div>
      </div>
    </div></div></div>`;
  }

  /* ---- TOUR DETAIL (tabbed) ---- */
  let tourOpen=null, tourTab="itinerary";
  function openTour(id, tab){ tourOpen=id; tourTab=tab||"itinerary"; openDrawer(tourDetail(), true); }
  function tourDetail(){
    const c=G.client(tourOpen);
    const tabs=[["itinerary","Itinerary"],["suppliers","Suppliers"],["payments","Payments"],["people","People"],["documents","Documents"],["portal","Client portal"],["activity","Activity"]];
    const total=ppTotal(c);
    let body="";

    if(tourTab==="itinerary"){
      const itin=G.itineraries[tourOpen];
      if(itin){
        body=`<div class="gd-sec"><h4>Day by day</h4>${itin.map(d=>`<div class="ditin">
          <div class="dd"><b>${d.day}</b></div>
          <div class="dm"><b>${d.course}</b><span>${d.transfer} · ${d.meal} · ${d.caddies}</span></div>
          <div style="text-align:right">${d.tee!=="—"?`<span class="ttee">${d.tee}</span>`:`<span class="muted" style="font-size:12px">—</span>`}<button class="ghost" data-toast="Day editor ready to wire" style="padding:4px 8px;margin-top:6px">${icon("pencil",13)}</button></div>
        </div>`).join("")}</div>`;
      } else {
        body=`<div class="comingsoon"><span class="cs-ic">${icon("cal",24)}</span><b>Itinerary builds after deposit</b><span>Tee times draft automatically once ${c.contact.name} confirms.</span></div>`;
      }
    }
    else if(tourTab==="suppliers"){
      body=`<div class="gd-sec"><h4>Supplier checklist</h4>${c.checklist.map(ck=>`<div class="supp">
        <span class="dot ${ck.tone}" style="margin-top:6px"></span>
        <span class="sm"><b>${ck.label}</b><span>${ck.note}</span></span>
        <span class="pill ${ck.tone==="green"?"green":ck.tone==="red"?"red":ck.tone==="amber"?"amber":"flat"}">${ck.tone==="green"?"Confirmed · paid":ck.tone==="red"?"Outstanding":ck.tone==="amber"?"On hold":"To do"}</span>
        <button class="mini-act" data-toast="Drafting confirmation email for ${ck.label.toLowerCase()}…">${icon("wand",12)} Draft</button>
      </div>`).join("")}</div>`;
    }
    else if(tourTab==="payments"){
      const p=c.payments;
      const sched=G.finance.schedule.filter(s=>s.tour===c.name);
      body=`<div class="gd-sec"><h4>Summary</h4><div class="gd-grid">
          <div class="minicard"><div class="mk-k">Deposit</div><div class="mk-v ${p.depositPaid>0?"green":""}">${p.depositPaid>0?G.eurFmt(p.depositPaid):G.eurFmt(p.depositDue)}</div><div class="mk-s">${p.depositPaid>0?"Paid":"Due"}</div></div>
          <div class="minicard"><div class="mk-k">Balance</div><div class="mk-v ${c.flag?"red":""}">${p.balance?G.eurFmt(p.balance):"—"}</div><div class="mk-s">${p.balance?"Outstanding":"Settled"}</div></div>
          <div class="minicard"><div class="mk-k">Trip total</div><div class="mk-v">${G.eurFmt(total)}</div><div class="mk-s">${G.usdFmt(G.usd(total))}</div></div>
          <div class="minicard"><div class="mk-k">Supplier due</div><div class="mk-v">${p.supplierDue?G.eurFmt(p.supplierDue):"—"}</div><div class="mk-s">Payouts owed</div></div>
        </div></div>
        ${sched.length?`<div class="gd-sec"><h4>Staged schedule</h4>${sched.map(s=>`<div class="supp"><span class="sm"><b>${s.milestone}</b><span>${s.due}</span></span><b style="font-size:13.5px">${G.eurFmt(s.amount)}</b><span class="pill ${s.state==="due"?"amber":"flat"}">${s.state}</span></div>`).join("")}</div>`:""}`;
    }
    else if(tourTab==="people"){
      const pax=G.passengers[tourOpen];
      const l=c.logistics||{submitted:(pax||[]).filter(p=>p.in).length||Math.round(c.golfers*0.6),total:c.golfers};
      const rows=(pax||Array.from({length:c.golfers},(_,i)=>({name:`Golfer ${i+1}`,flight:i<l.submitted?"Submitted":"Not submitted",room:i<l.submitted?"Single":"—",diet:"—",in:i<l.submitted}))).map(p=>`<div class="supp">
        <span class="dot ${p.in?"green":"grey"}" style="margin-top:6px"></span>
        <span class="sm"><b>${p.name}</b><span>${p.flight} · ${p.room}${p.diet&&p.diet!=="—"?" · "+p.diet:""}</span></span>
        <span class="pill ${p.in?"green":"flat"}">${p.in?"In":"Pending"}</span></div>`).join("");
      body=`<div class="gd-sec"><h4>Passenger list · ${l.submitted} of ${l.total} in</h4>${rows}</div>
        <div class="gd-sec"><h4>Auto-rolled rooming</h4><p style="margin:0;font-size:13.5px;color:var(--ink-2)">${l.submitted} rooms assigned from submitted preferences. ${l.total-l.submitted} pending traveller input.</p></div>`;
    }
    else if(tourTab==="documents"){
      const docs=G.documents[tourOpen];
      body=docs?`<div class="gd-sec"><h4>Documents</h4>${docs.map(d=>`<div class="docrow"><span class="di">${icon("doc",16)}</span><div class="dm"><b>${d.name}</b><span>${d.kind} · ${d.when}</span></div><button class="ghost" data-toast="Downloading ${d.name}" style="padding:6px 10px">${icon("download",14)}</button></div>`).join("")}</div>`
        :`<div class="comingsoon"><span class="cs-ic">${icon("doc",24)}</span><b>No documents yet</b><span>Vouchers and confirmations collect here as suppliers confirm.</span></div>`;
    }
    else if(tourTab==="portal"){
      body=`<div class="gd-sec"><div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:6px">
          <span class="preview-tag">${icon("eye",14)} Traveller-facing preview</span>
          <button class="ghost" data-toast="Portal link copied to clipboard">${icon("copy",14)} Copy portal link</button>
        </div>${portalPhone(tourOpen)}
        <p class="muted" style="font-size:12.5px;text-align:center;margin:4px 0 0">fairwayandcoast.app/t/${tourOpen}</p></div>`;
    }
    else { // activity
      const events=[
        ...(c.flag?[[`${c.flag.supplier} flagged ${c.flag.kind.toLowerCase()} (${G.eurFmt(c.flag.amount)})`,"1h ago"]]:[]),
        ...c.history.map((h,i)=>[h, i===c.history.length-1?"Recent":""]),
      ];
      body=`<div class="gd-sec"><h4>Activity</h4><div class="timeline">${events.map(e=>`<div class="tl"><span class="tl-dot"></span><span class="tl-m">${e[0]}${e[1]?`<span class="tl-t">${e[1]}</span>`:""}</span></div>`).join("")}</div></div>`;
    }

    const flagBlock=c.flag&&tourTab==="itinerary"?`<div class="gd-sec"><div class="draft" style="border-color:color-mix(in srgb,var(--g-red) 40%,transparent)"><div class="dh" style="color:var(--g-red);font-weight:600;display:flex;align-items:center;gap:6px">${icon("alert",13)} Needs attention</div><b>${c.flag.supplier} ${c.flag.kind.toLowerCase()}</b>, ${G.eurFmt(c.flag.amount)} unpaid. Flagged before the group travels.</div></div>`:"";

    return `<div class="gd-head">
        <span class="ava" style="width:44px;height:44px;border-radius:12px;background:${tourColours[tourOpen]||'var(--surface-2)'};color:#fff;border-color:transparent">${initials(c.name)}</span>
        <div class="gm">
          <div class="gd-crumb">${icon("layers",12)} Tour board ${icon("chevron",11)} ${c.name}</div>
          <h3>${c.name}</h3>
          <p>${stageLabel[c.stage]} · ${c.dates} · ${c.region} · ${paxLabel(c)} · ${G.eurFmt(total)}</p>
          <div class="gd-qa">
            <button class="gprimary" data-toast="Drafting confirmation emails for ${c.checklist.length} suppliers…" style="padding:9px 14px">${icon("wand",14)} Draft confirmations</button>
            ${GhostButton("Open client",{icon:"users"})}
            <button class="ghost" data-copy="1" data-toast="Portal link copied">${icon("copy",14)} Portal link</button>
          </div>
        </div>
        <button class="ghost" data-close="1">${icon("x",15)}</button>
      </div>
      <div class="gd-tabs">${tabs.map(t=>`<button data-ttab="${t[0]}" class="${tourTab===t[0]?"on":""}">${t[1]}</button>`).join("")}</div>
      <div class="gd-body">${flagBlock}${body}</div>`;
  }

  /* ---- CLIENT DETAIL (activity log + inline editing) ---- */
  let clientOpen=null, clientEditing=false;
  function openClient(id){ clientOpen=id; clientEditing=false; openDrawer(clientDetail()); }
  function clientDetail(){
    const id=clientOpen, c=G.client(id);
    const ed=clientEditing;
    const acts=activityFor(id);
    const log=acts.length?acts.map(activityRow).join(""):`<p class="muted" style="font-size:13px;margin:0">No activity logged yet.</p>`;
    const linkedTours=c.payments.depositPaid>0||c.stage!=="enquiry"?[c]:[];
    const ef=(val,key)=>ed?`<span class="editfield" contenteditable="true" data-edit="${key}">${val}</span>`:val;
    return `<div class="gd-head">
        <span class="ava" style="width:44px;height:44px;border-radius:12px">${initials(c.name)}</span>
        <div class="gm">
          <div class="gd-crumb">${icon("users",12)} Clients ${icon("chevron",11)} ${c.name} · owned by ${G.member(c.owner).name.split(" ")[0]}</div>
          <h3>${c.name}${c.returning?` <span class="pill green flat" style="padding:2px 8px;vertical-align:middle">Returning</span>`:""}</h3>
          <p>${stageLabel[c.stage]} · ${c.lead}</p>
          <div class="gd-qa">
            ${ed?`<button class="gprimary" data-client-save="1" style="padding:9px 14px">${icon("check",14)} Save</button><button class="ghost" data-client-edit="0">Cancel</button>`
                :`<button class="gprimary" data-toast="Opening proposal for ${c.name}…" style="padding:9px 14px">${icon("wand",14)} Build proposal</button><button class="ghost" data-client-edit="1">${icon("pencil",14)} Edit</button>`}
            ${linkedTours.length&&!ed?`<button class="ghost" data-tour="${c.id}">${icon("layers",14)} Open tour</button>`:""}
          </div>
        </div>
        <button class="ghost" data-close="1">${icon("x",15)}</button>
      </div>
      <div class="gd-body ${ed?"editing":""}">
        <div class="gd-grid">
          <div class="minicard"><div class="mk-k">Lifetime value</div><div class="mk-v">${(c.pastSpend+ppTotal(c))?G.eurFmt(c.pastSpend+ppTotal(c)):"—"}</div><div class="mk-s">${c.pastSpend?G.eurFmt(c.pastSpend)+" past":"First trip"}</div></div>
          <div class="minicard"><div class="mk-k">This trip</div><div class="mk-v">${ppTotal(c)?G.eurFmt(ppTotal(c)):"—"}</div><div class="mk-s">${paxLabel(c)}</div></div>
        </div>
        <div class="gd-sec"><h4>Contact</h4>
          <p style="margin:0;font-size:13.5px;color:var(--ink-2)"><b style="color:var(--ink)">${ef(c.contact.name,"cname")}</b><br>${ef(c.contact.email,"cemail")}<br>${ef(c.contact.phone,"cphone")} · ${c.country}</p></div>
        <div class="gd-sec"><h4>Preferences</h4><p style="margin:0;font-size:13.5px;color:var(--ink-2)">${ef(c.preferences,"prefs")}</p>
          <p style="margin:8px 0 0;font-size:12.5px;color:var(--ink-3)">Courses: ${courseNames(c)}</p></div>
        ${thread?`<div class="gd-sec"><h4>Latest message</h4><div class="bubble in" style="max-width:100%">${thread.messages[0].body}</div></div>`:""}
        <div class="gd-sec"><h4>Activity</h4><div style="margin:0 -12px">${log}</div></div>
      </div>`;
  }

  /* ---- SUPPLIER DETAIL ---- */
  function findSupplier(id){
    let r;
    if((r=G.courses.find(x=>x.id===id))) return {...r, cat:"Course", rate:G.eurFmt(r.greenFee)+" green fee", avail:r.avail, availTone:r.availTone};
    if((r=G.hotels.find(x=>x.id===id))) return {...r, cat:"Hotel", rate:G.eurFmt(r.nightly)+"/night", avail:r.avail, availTone:r.availTone};
    if((r=G.transport.find(x=>x.id===id))) return {...r, cat:"Transport", rate:r.rate, avail:r.avail, availTone:r.avail==="Open"?"green":"amber"};
    if((r=G.caddies.find(x=>x.id===id))) return {...r, cat:"Caddies", rate:r.rate, avail:"Open", availTone:"green", base:r.base};
    if((r=G.restaurants.find(x=>x.id===id))) return {...r, cat:"Restaurant", rate:r.rate, avail:r.avail, availTone:r.avail==="Open"?"green":"amber", base:r.base};
    return null;
  }
  function supplierDetail(id){
    const s=findSupplier(id); if(!s) return;
    const meta=G.supplierMeta[id]||{};
    const contact=meta.contact||{name:"Reservations", email:"bookings@"+id+".ie", phone:"+353 1 000 0000"};
    const terms=meta.terms||"Deposit on booking, balance before arrival";
    const spend=meta.spend||0;
    const tours=(meta.tours||[]).map(t=>G.client(t)).filter(Boolean);
    const conf=meta.conf||[];
    return `<div class="gd-head">
        <span class="ava" style="width:44px;height:44px;border-radius:12px">${initials(s.name)}</span>
        <div class="gm">
          <div class="gd-crumb">${icon("building",12)} Suppliers ${icon("chevron",11)} ${s.cat}</div>
          <h3>${s.name}</h3>
          <p>${s.cat} · ${s.region||s.base||""}</p>
          <div class="gd-qa">
            <button class="gprimary" data-toast="Drafting an availability request to ${s.name}…" style="padding:9px 14px">${icon("wand",14)} Draft request</button>
            ${GhostButton("Add to a tour",{icon:"plus"})}
          </div>
        </div>
        <button class="ghost" data-close="1">${icon("x",15)}</button>
      </div>
      <div class="gd-body">
        <div class="gd-grid">
          <div class="minicard"><div class="mk-k">Rate card</div><div class="mk-v" style="font-size:15px">${s.rate}</div><div class="mk-s">Held rate</div></div>
          <div class="minicard"><div class="mk-k">Availability</div><div class="mk-v" style="font-size:15px"><span class="pill ${tone[s.availTone]||"flat"}">${s.avail}</span></div><div class="mk-s">${s.expiry||"Current season"}</div></div>
          <div class="minicard"><div class="mk-k">Spend to date</div><div class="mk-v">${spend?G.eurFmt(spend):"—"}</div><div class="mk-s">Across all tours</div></div>
          <div class="minicard"><div class="mk-k">Tours using</div><div class="mk-v">${tours.length}</div><div class="mk-s">Currently booked</div></div>
        </div>
        <div class="gd-sec"><h4>Contact</h4><p style="margin:0;font-size:13.5px;color:var(--ink-2)"><b style="color:var(--ink)">${contact.name}</b><br>${contact.email}<br>${contact.phone}</p></div>
        <div class="gd-sec"><h4>Contract &amp; payment terms</h4><p style="margin:0;font-size:13.5px;color:var(--ink-2)">${terms}</p></div>
        ${tours.length?`<div class="gd-sec"><h4>Tours currently using</h4>${tours.map(t=>`<button class="supp" data-tour="${t.id}" style="width:100%;text-align:left;background:none;border:none;border-bottom:1px solid var(--hairline)"><span class="sm"><b>${t.name}</b><span>${t.dates} · ${t.region}</span></span>${icon("chevron",15)}</button>`).join("")}</div>`:""}
        ${conf.length?`<div class="gd-sec"><h4>Confirmation history</h4><div class="timeline">${conf.map(c=>`<div class="tl"><span class="tl-dot"></span><span class="tl-m">${c}</span></div>`).join("")}</div></div>`:""}
      </div>`;
  }

  /* ---- LOGISTICS DRAWER (nudge stragglers) ---- */
  function logisticsDrawer(id,draftNudge){
    const c=G.client(id);
    const pax=G.passengers[id]||[];
    const l=c.logistics||{submitted:pax.filter(p=>p.in).length,total:c.golfers};
    const rows=(pax.length?pax:Array.from({length:c.golfers},(_,i)=>({name:`Golfer ${i+1}`,flight:i<l.submitted?"Submitted":"Not submitted",room:i<l.submitted?"Single":"—",diet:"—",in:i<l.submitted}))).map(p=>`
      <div class="supp"><span class="dot ${p.in?"green":"grey"}" style="margin-top:6px"></span>
        <span class="sm"><b>${p.name}</b><span>${p.flight} · ${p.room}${p.diet&&p.diet!=="—"?" · "+p.diet:""}</span></span>
        <span class="pill ${p.in?"green":"flat"}">${p.in?"In":"Pending"}</span></div>`).join("");
    const draft = draftNudge ? `<div class="gd-sec"><h4>Drafted nudge</h4><div class="draft"><div class="dh"><span class="aibadge">${icon("spark",13)} AI draft</span> · To ${l.total-l.submitted} travellers</div>Hi all, we are <b>${l.submitted} of ${l.total}</b> in for the ${c.name.split(" ")[0]} trip. To lock your tee times and rooming we need your flight details and room preference by Friday. Two minutes on the portal does it. Thanks.</div></div>` : "";
    return `<div class="gd-head">
        <span class="ava" style="width:44px;height:44px;border-radius:12px">${initials(c.name)}</span>
        <div class="gm"><div class="gd-crumb">${icon("layers",12)} Logistics ${icon("chevron",11)} ${c.name}</div><h3>${c.name}</h3><p>${l.submitted} of ${l.total} submitted · ${c.dates}</p></div>
        <button class="ghost" data-close="1">${icon("x",15)}</button>
      </div>
      <div class="gd-body">
        ${draft}
        <div class="gd-sec"><h4>Passenger list</h4>${rows}</div>
        <div class="gd-sec"><h4>Transfer manifest</h4><p style="margin:0;font-size:13.5px;color:var(--ink-2)">${l.submitted} on the confirmed coach from ${c.region==="North West"?"Dublin":"Shannon"}. ${l.total-l.submitted} await flight times before seating.</p></div>
        <div class="gd-sec"><h4>Auto-rolled rooming</h4><p style="margin:0;font-size:13.5px;color:var(--ink-2)">${l.submitted} rooms assigned from submitted preferences. ${l.total-l.submitted} pending traveller input.</p></div>
      </div>
      <div class="gd-foot"><button class="gprimary" data-toast="Nudge sent to ${l.total-l.submitted} travellers">${icon("send",15)} Nudge stragglers</button>${GhostButton("Transfer manifest",{icon:"bus"})}</div>`;
  }

  /* ========================================================= NOTIFICATIONS == */
  const notifPanel=document.createElement("div");
  notifPanel.className="notif-panel"; notifPanel.id="notifPanel";
  function renderNotifPanel(){
    notifPanel.innerHTML=`<div class="np-head"><b>Activity</b><span data-notif-clear="1">Mark all read</span></div>`+
      `<div class="np-head" style="padding-top:0"><span class="muted" style="font-size:11.5px;font-weight:500">People, AI and automations across the business</span></div>`+
      G.activity.map(activityRow).join("");
  }
  renderNotifPanel();
  document.body.appendChild(notifPanel);
  const notifBtn=document.createElement("button");
  notifBtn.className="iconbtn notif-btn"; notifBtn.id="notifBtn"; notifBtn.setAttribute("aria-label","Notifications");
  notifBtn.style.cssText="position:fixed!important;top:10px!important;right:70px!important;z-index:60;width:38px!important;height:38px!important;border-radius:13px!important;color:var(--ink)!important;margin:0!important";
  notifBtn.innerHTML=icon("bell",18)+`<span class="notif-dot"></span>`;
  document.body.appendChild(notifBtn);
  function toggleNotif(){ const open=notifPanel.classList.toggle("open"); if(open){ const d=notifBtn.querySelector(".notif-dot"); if(d) d.style.display="none"; } }
  notifBtn.addEventListener("click",e=>{ e.stopPropagation(); toggleNotif(); });
  document.addEventListener("click",e=>{ if(notifPanel.classList.contains("open") && !e.target.closest("#notifPanel") && !e.target.closest("#notifBtn")) notifPanel.classList.remove("open"); });

  /* ===================================================== CLIENT-FACING views */
  const cvBack=document.createElement("div");
  cvBack.className="cv-back"; cvBack.id="cvBack";
  document.body.appendChild(cvBack);
  function openCV(html){ cvBack.innerHTML=html; cvBack.classList.add("open"); cvBack.scrollTop=0; document.body.style.overflow="hidden";
    cvBack.querySelectorAll("[data-toast]").forEach(b=>b.addEventListener("click",()=>showToast(b.dataset.toast))); }
  function closeCV(){ cvBack.classList.remove("open"); document.body.style.overflow=""; }
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&cvBack.classList.contains("open")){ closeCV(); } });

  function openClientProposal(cid){
    const c=G.client(cid); const ps=pstate(c);
    const tot=c.golfers*ps.golfer+c.nonGolfers*ps.nong;
    const imgs=c.courses.map(id=>G.course(id));
    const deck=[
      {img:imgs[0].img,b:imgs[0].name,s:"Championship links"},
      {img:G.hotels[2].img,b:"Dromoland Castle",s:"Five-star stay"},
      ...imgs.slice(1).map(cr=>({img:cr.img,b:cr.name,s:"Championship links"})),
      {img:"https://picsum.photos/seed/irish-clubhouse-dinner/480/640",b:"Evenings",s:"Group dinners arranged"},
      {img:"https://picsum.photos/seed/cliffs-of-moher-clare/480/640",b:"Beyond golf",s:"Guest experiences"},
      {img:"https://picsum.photos/seed/links-caddie-bag/480/640",b:"Caddies",s:"Local knowledge"},
    ].slice(0,6);
    const itin=G.itineraries[cid];
    const days=itin?itin.map(d=>`<div class="cv-day"><div class="cvd">${d.day}</div><div class="cvm"><b>${d.course}</b><span>${d.transfer} · ${d.meal}</span></div>${d.tee!=="—"?`<span class="cvt">${d.tee}</span>`:""}</div>`).join(""):"";
    return openCV(`
      <div class="cv-bar"><span class="cv-tag">${icon("eye",15)} Preview · what ${c.contact.name.split(" ")[0]} receives</span><button class="cv-x" data-cv-close="1">${icon("x",16)}</button></div>
      <div class="cvw">
        <div class="cv-hero"><img src="${imgs[0].img}" alt=""/>
          <div class="cvk">Fairway &amp; Coast · Ireland</div>
          <h1>${c.name}</h1>
          <p>${c.dates} · ${c.region} · ${paxLabel(c)}</p>
        </div>
        <div class="cv-sec"><div class="cv-eye">Your trip</div><div class="cv-h">A bespoke ${c.region} links tour</div>
          <div class="cv-deck">${deck.map(p=>`<div class="cv-pg"><img src="${p.img}" alt="${p.b}" loading="lazy"/><div class="cvov"><b>${p.b}</b><span>${p.s}</span></div></div>`).join("")}</div>
        </div>
        ${days?`<div class="cv-sec"><div class="cv-eye">Day by day</div><div class="cv-h">Your itinerary</div>${days}</div>`:""}
        <div class="cv-price">
          <div class="cv-eye">Investment</div><div class="cv-h" style="margin-bottom:18px">Per person</div>
          <div class="cv-prow"><span class="pl">Golfer</span><span class="pv">${G.eurFmt(ps.golfer)}<small>${G.usdFmt(G.usd(ps.golfer))}</small></span></div>
          ${c.nonGolfers?`<div class="cv-prow"><span class="pl">Non-golfer</span><span class="pv">${G.eurFmt(ps.nong)}<small>${G.usdFmt(G.usd(ps.nong))}</small></span></div>`:""}
          <div class="cv-prow"><span class="pl"><b>Trip total · ${paxLabel(c)}</b></span><span class="pv">${G.eurFmt(tot)}<small>${G.usdFmt(G.usd(tot))}</small></span></div>
          <div class="cv-cta">
            <button class="cv-accept" data-toast="Accepted. Deposit checkout would open here.">Accept &amp; pay deposit</button>
            <button class="cv-ghost" data-toast="Questions sent to Fairway & Coast.">Ask a question</button>
          </div>
        </div>
        <p style="text-align:center;margin:28px 0 0;font-size:12.5px;color:var(--cv-ink2)">Prepared by ${G.member(G.proposals.find(p=>p.client===cid)?.owner||c.owner).name} · Fairway &amp; Coast</p>
      </div>`);
  }

  function openClientTrip(tid){
    const c=G.client(tid);
    const itin=G.itineraries[tid];
    const days=portalCountdown[tid]!=null?portalCountdown[tid]:30;
    const imgs=c.courses.map(id=>G.course(id));
    const rows=itin?itin.map(d=>`<div class="cv-day"><div class="cvd">${d.day}</div><div class="cvm"><b>${d.course}</b><span>${d.tee!=="—"?d.tee+" first tee · ":""}${d.meal}</span></div></div>`).join(""):`<p style="color:var(--cv-ink2)">Itinerary publishes once tee times confirm.</p>`;
    const p=c.payments;
    return openCV(`
      <div class="cv-bar"><span class="cv-tag">${icon("eye",15)} Preview · traveller trip view</span><button class="cv-x" data-cv-close="1">${icon("x",16)}</button></div>
      <div class="cvw">
        <div class="cv-hero"><img src="${imgs[0].img}" alt=""/>
          <div class="cvk">${c.name} · Ireland</div>
          <h1>${days>0?days+" days to go":"You're on tour"}</h1>
          <p>${c.dates} · your ${c.region} tour</p>
        </div>
        <div class="cv-count">
          <div class="cv-cbox"><b>${days>0?days:"0"}</b><span>Days to go</span></div>
          <div class="cv-cbox"><b>${c.courses.length}</b><span>Courses</span></div>
          <div class="cv-cbox"><b>${c.nights}</b><span>Nights</span></div>
        </div>
        <div class="cv-sec"><div class="cv-eye">Your itinerary</div><div class="cv-h">Day by day</div>${rows}</div>
        <div class="cv-price">
          <div class="cv-eye">Payments</div><div class="cv-h" style="margin-bottom:18px">Your balance</div>
          <div class="cv-prow"><span class="pl">Deposit</span><span class="pv">${p.depositPaid>0?"Paid":G.eurFmt(p.depositDue)}</span></div>
          <div class="cv-prow"><span class="pl">Balance</span><span class="pv">${p.balance?G.eurFmt(p.balance):"Settled"}</span></div>
          <div class="cv-cta">
            <button class="cv-accept" data-toast="Flight upload would open here.">Upload your flights</button>
            <button class="cv-ghost" data-toast="Caddie request sent.">Request a caddie</button>
          </div>
        </div>
      </div>`);
  }

  /* ===================================================== USER SWITCHER (avatar) */
  const usBack=document.createElement("div");
  usBack.className="uswitch-back"; usBack.id="usBack";
  usBack.innerHTML=`<div class="uswitch" id="usPanel"></div>`;
  document.body.appendChild(usBack);
  const usPanel=usBack.querySelector("#usPanel");
  function renderSwitcher(){
    usPanel.innerHTML=`<div class="uh">Signed in as</div>`+
      G.team.map(m=>`<button class="urow ${m.id===currentUser?"on":""}" data-user="${m.id}">
        ${memberAva(m.id,30)}<span class="um"><b>${m.name}</b><span>${m.role}${m.owner?" · sees everything":""}</span></span>
        ${m.id===currentUser?`<span class="uc">${icon("check",16)}</span>`:""}
      </button>`).join("")+
      `<div class="usep"></div>
       <button class="urow sub" data-us-settings="1">${icon("gear",16)} Settings</button>
       <button class="urow sub" data-toast="Signed out. Wire this to your auth.">${icon("send",16)} Sign out</button>`;
  }
  function openSwitcher(){ renderSwitcher(); usBack.classList.add("open"); }
  function closeSwitcher(){ usBack.classList.remove("open"); }
  usBack.addEventListener("click",e=>{ if(e.target===usBack) closeSwitcher(); });
  usPanel.addEventListener("click",e=>{
    const u=e.target.closest("[data-user]"); if(u){ switchUser(u.dataset.user); closeSwitcher(); return; }
    if(e.target.closest("[data-us-settings]")){ closeSwitcher(); setPage("settings"); return; }
    const t=e.target.closest("[data-toast]"); if(t){ showToast(t.dataset.toast); closeSwitcher(); }
  });
  /* capture the profile-pill click BEFORE settings-addon's own handler */
  document.addEventListener("click",e=>{
    if(e.target.closest("#profileBtn")){ e.preventDefault(); e.stopImmediatePropagation(); usBack.classList.contains("open")?closeSwitcher():openSwitcher(); }
  },true);
  function switchUser(id){
    currentUser=id; const m=me();
    brand.owner=m.name; brand.ownerSub=m.role;
    renderSidebar();
    renderMain();
    showToast(`Signed in as ${m.name}`);
  }

  /* ========================================================= CLICK DELEGATION */
  document.addEventListener("click",e=>{
    const notifClear=e.target.closest("[data-notif-clear]"); if(notifClear){ showToast("All notifications marked read"); notifPanel.classList.remove("open"); return; }
    const close=e.target.closest("[data-close]"); if(close){ closeDrawer(); return; }
    // automation step selection (in-place panel swap, keeps the flow animation running)
    const ast=e.target.closest("[data-autostep]"); if(ast){ autoStepSel=+ast.dataset.autostep; if(autoOpen){ const p=document.getElementById("autoStepPanel"); if(p) p.innerHTML=stepPanelInner(autoOpen,autoStepSel); document.querySelectorAll(".fnode").forEach(fn=>fn.classList.toggle("sel",+fn.dataset.autostep===autoStepSel)); } return; }
    // ops: proposal studio open / back
    const back=e.target.closest("[data-ops-back]"); if(back){ propOpen=null; renderMain(); return; }
    const prop=e.target.closest("[data-prop]"); if(prop){ propOpen=prop.dataset.prop; renderMain(); window.scrollTo({top:0}); return; }
    // supplier detail
    const sup=e.target.closest("[data-supplier]"); if(sup){ openDrawer(supplierDetail(sup.dataset.supplier)); return; }
    // insights filters
    const isn=e.target.closest("[data-ins-season]"); if(isn){ insSeason=isn.dataset.insSeason; renderMain(); return; }
    const irg=e.target.closest("[data-ins-region]"); if(irg){ insRegion=irg.dataset.insRegion; renderMain(); return; }
    // calendar month nav
    const cnav=e.target.closest("[data-cal-nav]"); if(cnav){ calMonth=Math.max(0,Math.min(11,calMonth+ +cnav.dataset.calNav)); renderMain(); return; }
    // automations toggle
    const at=e.target.closest("[data-auto]"); if(at){ e.stopPropagation(); const a=G.automations.find(x=>x.id===at.dataset.auto); if(a){ a.on=!a.on; showToast(`${a.name} ${a.on?"on":"off"}`); renderMain(); } return; }
    // automation: open in-page detail
    const av=e.target.closest("[data-autoview]"); if(av){ autoOpen=av.dataset.autoview; autoStepSel=actionStepFor(autoOpen); renderMain(); window.scrollTo({top:0}); return; }
    // automation: back to gallery
    const aback=e.target.closest("[data-autoback]"); if(aback){ autoOpen=null; renderMain(); window.scrollTo({top:0}); return; }
    // tour detail
    const ttab=e.target.closest("[data-ttab]"); if(ttab){ tourTab=ttab.dataset.ttab; openDrawer(tourDetail(), true); return; }
    // scope (mine / team)
    // client edit / save
    const ce=e.target.closest("[data-client-edit]"); if(ce){ clientEditing = ce.dataset.clientEdit==="1"; openDrawer(clientDetail()); return; }
    const csv=e.target.closest("[data-client-save]"); if(csv){ saveClientEdits(); return; }
    // client-facing views
    const trip=e.target.closest("[data-trip]"); if(trip){ openClientTrip(trip.dataset.trip); return; }
    const cprop=e.target.closest("[data-client-proposal]"); if(cprop){ openClientProposal(cprop.dataset.clientProposal); return; }
    const cvx=e.target.closest("[data-cv-close]"); if(cvx){ closeCV(); return; }
    const tour=e.target.closest("[data-tour]"); if(tour){ openTour(tour.dataset.tour); return; }
    const cl=e.target.closest("[data-client]"); if(cl && !e.target.closest(".kcard.dragging")){ openClient(cl.dataset.client); return; }
    const nd=e.target.closest("[data-nudge]"); if(nd){ openDrawer(logisticsDrawer(nd.dataset.nudge,true)); return; }
    const lg=e.target.closest("[data-log]"); if(lg){ openDrawer(logisticsDrawer(lg.dataset.log)); return; }
    const chip=e.target.closest("[data-chip]"); if(chip){ const c=CHIPS.find(x=>x.id===chip.dataset.chip); if(c) chipRun(c); return; }
    const tst=e.target.closest("[data-toast]"); if(tst){ showToast(tst.dataset.toast); return; }
  });

  /* save inline client edits (contenteditable -> object) */
  function saveClientEdits(){
    const c=G.client(clientOpen); if(!c) return;
    drawer.querySelectorAll("[data-edit]").forEach(el=>{
      const v=el.textContent.trim(), k=el.dataset.edit;
      if(k==="cname") c.contact.name=v; else if(k==="cemail") c.contact.email=v;
      else if(k==="cphone") c.contact.phone=v; else if(k==="prefs") c.preferences=v;
    });
    G.activity.unshift({ who:currentUser, client:clientOpen, text:"Updated client record", time:"just now", kind:"human" });
    renderNotifPanel();
    clientEditing=false; openDrawer(clientDetail()); showToast("Client record saved");
  }

  /* live pricing recompute in the proposal studio */
  document.addEventListener("input",e=>{
    const pc=e.target.closest("[data-price]"); if(!pc) return;
    const wrap=e.target.closest("[data-studio]"); if(!wrap) return;
    const c=G.client(wrap.dataset.studio); const ps=pstate(c);
    const key=pc.dataset.price; ps[key]= +pc.value;
    const g=ps.golfer, n=ps.nong, tot=c.golfers*g+c.nonGolfers*n, mv=Math.round(tot*ps.margin/100);
    const set=(id,v)=>{ const el=document.getElementById(id); if(el) el.textContent=v; };
    set("stGolferEur",G.eurFmt(g)); set("stGolferUsd",G.usdFmt(G.usd(g)));
    set("stNongEur",G.eurFmt(n)); set("stNongUsd",G.usdFmt(G.usd(n)));
    set("stTotalEur",G.eurFmt(tot)); set("stTotalUsd",G.usdFmt(G.usd(tot)));
    set("stMarginVal",G.eurFmt(mv)); set("stMarginPct",ps.margin);
  });

  /* ---- Kanban drag and drop (session only) ---- */
  let dragId=null;
  document.addEventListener("dragstart",e=>{ const k=e.target.closest(".kcard"); if(!k)return; dragId=k.dataset.client; k.classList.add("dragging"); e.dataTransfer.effectAllowed="move"; });
  document.addEventListener("dragend",e=>{ const k=e.target.closest(".kcard"); if(k)k.classList.remove("dragging"); document.querySelectorAll(".kcol.dragover").forEach(c=>c.classList.remove("dragover")); dragId=null; });
  document.addEventListener("dragover",e=>{ const col=e.target.closest(".kcol"); if(!col||!dragId)return; e.preventDefault(); document.querySelectorAll(".kcol.dragover").forEach(c=>{if(c!==col)c.classList.remove("dragover")}); col.classList.add("dragover"); });
  document.addEventListener("drop",e=>{
    const col=e.target.closest(".kcol"); if(!col||!dragId)return; e.preventDefault();
    const c=G.client(dragId); const stage=col.dataset.stage;
    if(c && c.stage!==stage){
      G.actions.setStage(c.id, stage, { by:currentUser });   // routes through store: finance, activity, bus
      renderNotifPanel(); showToast(`${c.name} moved to ${stageLabel[stage]}`);
    }
    dragId=null;
  });

  /* ========================================================= COMMAND PALETTE */
  /* records + quick actions, searchable via the existing ⌘K launcher */
  G.clients.forEach(c=>{
    SHORTCUTS.push({ label:`Go to ${c.name}`, hint:c.stage==="pipeline"?"2027":stageLabel[c.stage], run:()=>{ if(c.stage==="enquiry"||c.stage==="pipeline"||c.stage==="proposal") openDrawer(clientDetail(c.id)); else openTour(c.id); } });
  });
  G.proposals.forEach(p=>{ SHORTCUTS.push({ label:`Proposal · ${p.title}`, hint:"Studio", run:()=>{ propOpen=p.id; setPage("ops-proposals"); } }); });
  [...G.courses,...G.hotels,...G.transport,...G.caddies,...G.restaurants].forEach(s=>{
    SHORTCUTS.push({ label:`Supplier · ${s.name}`, hint:"Suppliers", run:()=>openDrawer(supplierDetail(s.id)) });
  });
  SHORTCUTS.push(
    { label:"New proposal", hint:"Create", run:()=>{ propOpen=null; setPage("ops-proposals"); } },
    { label:"Mark Waterville paid", hint:"Finance", run:()=>showToast("Waterville green fee marked paid. Remittance queued in QuickBooks.") },
  );

  /* ============================================================ HERO CHIPS == */
  const CHIPS=[
    { id:"murphy", icon:"wand", label:"Build a proposal for the Murphy group",
      prompt:"Build a proposal for the Murphy group, 8 golfers, Ballybunion and Lahinch in May.",
      reply:"On it. I pulled the Murphy enquiry: 8 golfers, Ballybunion and Lahinch, 4–11 May. Green fees and a Dromoland stay are in. Opening the proposal studio with the spec filled and pricing computed.",
      run(){ propOpen="p-murphy"; setPage("ops-proposals"); } },
    { id:"chasing", icon:"alert", label:"What's outstanding on the Chasing Scratch trip?",
      prompt:"What's outstanding on the Chasing Scratch trip?",
      reply:"One red flag: Waterville green fee of €15,340 is unpaid, and the group travels in 9 days. Everything else is confirmed. Opening the tour.",
      run(){ setPage("ops-board"); setTimeout(()=>openTour("chasing","suppliers"),360); } },
    { id:"deposit", icon:"coins", label:"Who owes a deposit?",
      prompt:"Who owes a deposit?",
      reply:"The Murphy Group deposit of €9,700 is due on approval. Chasing Scratch has a final balance of €135,200 due 15 Jun. Opening Finance.",
      run(){ financeFlash=true; setPage("finance"); } },
    { id:"conversion", icon:"trending", label:"Show me this month's conversion rate",
      prompt:"Show me this month's conversion rate.",
      reply:"Conversion is 38%, up 4 points since the new proposal flow. Proposal-to-deposit is 61%. Opening Insights.",
      run(){ setPage("insights"); setTimeout(()=>{ const k=document.querySelector("#main .card.kpi"); if(k){ k.classList.add("flash"); setTimeout(()=>k.classList.remove("flash"),2200);} },300); } },
    { id:"thompson", icon:"plane", label:"Chase the Thompson group for flight details",
      prompt:"Chase the Thompson group for their flight details.",
      reply:"Thompson is 7 of 12 submitted. I drafted a nudge to the 5 outstanding travellers asking for flights and rooming by Friday. Opening Logistics.",
      run(){ setPage("ops-logistics"); setTimeout(()=>openDrawer(logisticsDrawer("thompson",true)),360); } },
    { id:"attention", icon:"spark", label:"What needs my attention today?",
      prompt:"What needs my attention today?",
      reply:"Three things today:\n\n1. Waterville green fee €15,340 is unpaid for Chasing Scratch, who travel in 9 days.\n2. Adare Manor supplier invoice €6,800 is due in 5 days.\n3. The Walsh Family enquiry came in 1 day ago and has no proposal yet.\n\nThe Anderson deposit just landed, so nothing needed there.",
      run:null },
  ];
  function chipRun(c){
    homeMsgs=[{role:"user",text:c.prompt},{role:"bot",text:c.reply}];
    renderMain();
    if(c.run) setTimeout(c.run,1400);
  }

  /* inject chips into the home composer, and give alert notes a red class */
  const _homeBody=homeBody;
  homeBody=function(){
    let html=_homeBody();
    if(!homeMsgs.length){
      const chips=`<div class="hero-chips" id="heroChips">${CHIPS.map(c=>`<button class="chip" data-chip="${c.id}">${icon(c.icon,15)} ${c.label}</button>`).join("")}</div>`;
      html=html.replace('<div class="notes-wrap"', chips+'<div class="notes-wrap"');
    }
    return html;
  };
  const _noteCard=noteCard;
  noteCard=function(n){ let h=_noteCard(n); if(n.alert) h=h.replace('class="note"','class="note alert"'); return h; };

  /* ===================================================== NEW ENQUIRY (sheet) */
  const nqCss=document.createElement("style");
  nqCss.textContent=`
  .nq-back{position:fixed;inset:0;z-index:108;display:none;align-items:flex-start;justify-content:center;padding:6vh 18px 18px;
    background:rgba(20,19,15,.28);-webkit-backdrop-filter:blur(8px) saturate(120%);backdrop-filter:blur(8px) saturate(120%)}
  [data-theme="dark"] .nq-back{background:rgba(0,0,0,.5)}
  .nq-back.open{display:flex}
  .nq-sheet{width:100%;max-width:560px;max-height:88vh;overflow-y:auto;background:var(--surface);border:1px solid var(--hairline-2);border-radius:22px;box-shadow:0 30px 80px -28px rgba(20,19,15,.55);
    transform:translateY(14px) scale(.98);opacity:0;transition:transform .34s var(--ease),opacity .26s var(--ease)}
  .nq-back.open .nq-sheet{transform:none;opacity:1}
  @media (prefers-reduced-motion:reduce){ .nq-sheet{transition:none} }
  .nq-head{display:flex;align-items:flex-start;gap:12px;padding:22px 24px 16px;border-bottom:1px solid var(--hairline)}
  .nq-head .gm{flex:1;min-width:0}
  .nq-head h3{margin:0;font-size:18px;font-weight:600;letter-spacing:-.02em}
  .nq-head p{margin:5px 0 0;font-size:13px;color:var(--ink-3)}
  .nq-body{padding:20px 24px;display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .nq-fld{display:flex;flex-direction:column;gap:6px;min-width:0}
  .nq-fld.full{grid-column:1 / -1}
  .nq-fld label{font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3)}
  .nq-fld label .req{color:var(--g-red)}
  .nq-fld input,.nq-fld select{width:100%;font-family:inherit;font-size:13.5px;color:var(--ink);background:var(--surface-2);border:1px solid var(--hairline);border-radius:10px;padding:10px 12px;transition:border-color var(--dur) var(--ease)}
  .nq-fld input:focus,.nq-fld select:focus{outline:none;border-color:var(--accent)}
  .nq-fld input.err{border-color:var(--g-red)}
  .nq-foot{display:flex;gap:10px;justify-content:flex-end;padding:14px 24px 20px;border-top:1px solid var(--hairline);position:sticky;bottom:0;background:var(--surface)}
  `;
  document.head.appendChild(nqCss);

  const REGION_OPTS=["South West","North West","East","West","South East"];
  const nqBack=document.createElement("div");
  nqBack.className="nq-back"; nqBack.id="nqBack";
  function nqForm(){
    const owners=G.team.map(m=>`<option value="${m.id}" ${m.id===currentUser?"selected":""}>${m.name}</option>`).join("");
    const stages=["enquiry","proposal","deposit","confirmed"].map(s=>`<option value="${s}">${stageLabel[s]}</option>`).join("");
    const regions=REGION_OPTS.map(r=>`<option value="${r}">${r}</option>`).join("");
    return `<div class="nq-sheet" role="dialog" aria-modal="true" aria-label="New enquiry">
      <div class="nq-head">
        <span class="ava" style="width:42px;height:42px;border-radius:12px;background:var(--accent-soft);color:var(--accent);border-color:transparent">${icon("userplus",20)}</span>
        <div class="gm"><h3>New enquiry</h3><p>Log a fresh enquiry. It lands on the board and in the pipeline.</p></div>
        <button class="ghost" data-nq-close="1">${icon("x",15)}</button>
      </div>
      <div class="nq-body">
        <div class="nq-fld full"><label>Client / group name <span class="req">*</span></label><input id="nqName" placeholder="e.g. The Donnelly Society" autocomplete="off"/></div>
        <div class="nq-fld"><label>Contact name</label><input id="nqContact" placeholder="Full name" autocomplete="off"/></div>
        <div class="nq-fld"><label>Contact email</label><input id="nqEmail" placeholder="name@email.com" autocomplete="off"/></div>
        <div class="nq-fld"><label>Golfers</label><input id="nqGolfers" type="number" min="1" value="8"/></div>
        <div class="nq-fld"><label>Non-golfers</label><input id="nqNon" type="number" min="0" value="0"/></div>
        <div class="nq-fld"><label>Region</label><select id="nqRegion">${regions}</select></div>
        <div class="nq-fld"><label>Stage</label><select id="nqStage">${stages}</select></div>
        <div class="nq-fld"><label>Owner</label><select id="nqOwner">${owners}</select></div>
        <div class="nq-fld"><label>Lead source</label><select id="nqLead">
          <option>Inbound · website form</option><option>Referral · existing client</option><option>Returning client</option>
          <option>Inbound · Instagram</option><option>Trade show · PGA Show</option><option>Inbound · Google</option></select></div>
        <div class="nq-fld"><label>Target dates</label><input id="nqDates" placeholder="e.g. Sep 2026 (flexible)" value="Sep 2026 (flexible)"/></div>
        <div class="nq-fld"><label>Est. golfer rate (€)</label><input id="nqRate" type="number" min="0" step="50" value="4800"/></div>
        <div class="nq-fld full"><label>Preferences / notes</label><input id="nqPrefs" placeholder="Courses, rooming, anything they mentioned" autocomplete="off"/></div>
      </div>
      <div class="nq-foot">
        <button class="ghost" data-nq-close="1">Cancel</button>
        <button class="gprimary" data-nq-save="1">${icon("check",15)} Add enquiry</button>
      </div>
    </div>`;
  }
  function openNewEnquiry(){ nqBack.innerHTML=nqForm(); nqBack.classList.add("open"); document.body.style.overflow="hidden"; setTimeout(()=>{ const n=document.getElementById("nqName"); if(n) n.focus(); },40); }
  function closeNewEnquiry(){ nqBack.classList.remove("open"); document.body.style.overflow=""; }
  function saveNewEnquiry(){
    const val=id=>{ const el=document.getElementById(id); return el?el.value.trim():""; };
    const num=id=>{ const v=parseInt(val(id),10); return isNaN(v)?0:v; };
    const name=val("nqName");
    if(!name){ const n=document.getElementById("nqName"); if(n){ n.classList.add("err"); n.focus(); } showToast("Add a client name"); return; }
    const golfers=Math.max(1,num("nqGolfers")), nonG=num("nqNon");
    const rate=num("nqRate")||4800, stage=val("nqStage")||"enquiry", owner=val("nqOwner")||currentUser, region=val("nqRegion")||"South West";
    const lead=val("nqLead")||"Inbound · website form";
    const total=golfers*rate+nonG*(nonG?2100:0);
    const id="enq-"+(G.clients.length+1)+"-"+Math.round(rate);
    const c={
      id, name, stage, golfers, nonGolfers:nonG, country:"USA", region,
      courses:[], dates:val("nqDates")||"Flexible", nights:7, daysSince:0,
      golferRate:rate, nonGolferRate:nonG?2100:0, owner,
      contact:{ name:val("nqContact")||"New contact", email:val("nqEmail")||"hello@example.com", phone:"+1 (000) 555 0000" },
      lead, pastSpend:0, returning:/returning/i.test(lead),
      preferences:val("nqPrefs")||"No preferences noted yet.",
      history:[ "Enquiry logged · just now" ],
      checklist:[{label:"Tee times",tone:"grey",note:"Not started"},{label:"Hotels",tone:"grey",note:"Not started"},{label:"Coaches",tone:"grey",note:"Not started"},{label:"Caddies",tone:"grey",note:"Not started"}],
      payments:{ depositDue: stage==="enquiry"?0:Math.round(total*0.25/100)*100, depositPaid:0, balance: stage==="enquiry"?0:total, supplierDue:0 },
      generated:true,
    };
    G.clients.unshift(c);
    if(G.logActivity) G.logActivity({ who:currentUser, client:id, text:`Logged new enquiry · ${name}`, kind:"human" });
    else G.activity.unshift({ who:currentUser, client:id, text:`Logged new enquiry · ${name}`, time:"just now", kind:"human" });
    if(typeof renderNotifPanel==="function") renderNotifPanel();
    closeNewEnquiry();
    if(typeof renderMain==="function") renderMain();
    showToast(`${name} added to the pipeline`);
    setTimeout(()=>openClient(id),260);
  }
  document.body.appendChild(nqBack);
  nqBack.addEventListener("click",e=>{ if(e.target===nqBack) closeNewEnquiry(); });
  nqBack.addEventListener("click",e=>{
    if(e.target.closest("[data-nq-close]")) return closeNewEnquiry();
    if(e.target.closest("[data-nq-save]")) return saveNewEnquiry();
  });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&nqBack.classList.contains("open")) closeNewEnquiry(); });
  document.addEventListener("click",e=>{ if(e.target.closest("[data-newenq]")){ openNewEnquiry(); } });

  /* ---------------------------------------------------------------- reboot -- */
  (function initUser(){ const m=me(); brand.owner=m.name; brand.ownerSub=m.role; })();

  /* connected store: any mutation re-renders the active view + notification panel together */
  if(G.bus){
    G.bus.on("change", ()=>{ if(typeof renderMain==="function") renderMain(); if(typeof renderNotifPanel==="function") renderNotifPanel(); });
  }

  renderSidebar();
  setPage("overview");
})();
