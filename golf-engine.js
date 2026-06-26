/* ============================================================================
   GOLF ENGINE — deterministic season generator + connected state store.
   Runs AFTER golf-data.js. Keeps every hero record and field shape intact,
   then inflates window.GOLF into a full season (≈45 tours, ~1,000 golfers,
   70+ courses, 25 hotels, suppliers, 12 months revenue, proposals, threads,
   activity). Seeded → identical on every reload. No backend, session only.
   ============================================================================ */
(function(){
  const G = window.GOLF;
  if(!G){ console.error("golf-engine: window.GOLF missing — load golf-data.js first"); return; }

  /* ---------- seeded PRNG (mulberry32) ---------- */
  function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
  const rng = mulberry32(20260625);
  const rnd = (lo,hi)=> lo + Math.floor(rng()*(hi-lo+1));         // inclusive int
  const pick = arr => arr[Math.floor(rng()*arr.length)];
  const chance = p => rng() < p;
  const shuffle = arr => { const a=arr.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const sample = (arr,n)=> shuffle(arr).slice(0,n);

  /* ---------- pools ---------- */
  const FIRST = ["James","Michael","Robert","David","William","Richard","Thomas","Mark","Daniel","Paul","Brian","Kevin","Steven","Edward","Greg","Sean","Patrick","Brendan","Conor","Liam","Declan","Eoin","Cian","Aidan","Niall","Gary","Karen","Susan","Linda","Patricia","Nancy","Lisa","Sandra","Donna","Carol","Sharon","Cynthia","Angela","Maria","Aoife","Niamh","Saoirse","Ciara","Orla","Roisin","Frank","Carl","Hank","Pete","Sal","Vince","Rick","Joe","Tom","Walt","Chuck","Marcus","Andre","Desmond","Roman","Hideki","Kenji","Sung","Min","Jorge","Diego","Mateo"];
  const LAST = ["Murphy","Kelly","O'Brien","Walsh","Smith","O'Connor","Byrne","Ryan","O'Sullivan","Doyle","McCarthy","Gallagher","Doherty","Kennedy","Lynch","Murray","Quinn","Moore","McLoughlin","Carroll","Connolly","Daly","Thompson","Anderson","Reilly","Bradley","Okafor","Whitmore","Jansen","Calloway","Petrakis","DeLuca","Moretti","Sorrentino","Lindqvist","Hartman","Delaney","Hennessy","Brady","Devlin","Murtagh","Sullivan","Hoffman","Castellano","Brennan","Fitzgerald","Nakamura","Park","Vance","Holloway","Sutherland","Castillo","Ferreira","Lombardi","Okonkwo","Beaumont","Ashworth"];
  const SOCIETY = ["Society","Golf Society","Buddies Trip","Golf Group","Captains XI","Wanderers","Links Society","Golf Club","Outing","Golf Tours","Travelers","Foursomes","Fairway Club","Bogey Boys","Sandbaggers","Golf Crew","Players Club"];
  const COMPANY = ["Capital","Partners","Holdings","Worldwide","Group","Advisory","Ventures","Industries","Corporate","Financial","Logistics","Properties","Consulting","Insurance","Securities","Medical","Energy","Realty"];
  const US_CITY = ["Boston","Chicago","New York","Atlanta","Dallas","Denver","Charlotte","Seattle","Phoenix","San Francisco","Philadelphia","Houston","Minneapolis","Nashville","Columbus","Detroit","Tampa","Cleveland","Cincinnati","Pittsburgh"];
  const AREA = {Boston:"617",Chicago:"312","New York":"212",Atlanta:"404",Dallas:"214",Denver:"303",Charlotte:"704",Seattle:"206",Phoenix:"602","San Francisco":"415",Philadelphia:"215",Houston:"713",Minneapolis:"612",Nashville:"615",Columbus:"614",Detroit:"313",Tampa:"813",Cleveland:"216",Cincinnati:"513",Pittsburgh:"412"};
  const LEAD = ["Inbound · website form","Referral · existing client","Returning client","Inbound · Instagram","Referral · supplier intro","Inbound · Google","Trade show · PGA Show","Returning · word of mouth"];

  /* 70+ Irish & UK courses across regions (real names, plausible green fees) */
  const REGIONS = ["South West","North West","East","West","South East"];
  const COURSE_POOL = [
    // South West
    ["Ballybunion (Cashen)","South West",295],["Dooks","South West",165],["Killarney (Killeen)","South West",185],["Killarney (Mahony's Point)","South West",165],["Ring of Kerry","South West",120],["Castlegregory","South West",95],["Ceann Sibeal","South West",140],["Skellig Bay","South West",110],["Bantry Bay","South West",95],["Dingle (Ceann Sibéal)","South West",135],["Cork Golf Club","South West",150],["Fota Island","South West",140],["Kinsale","South West",90],["Charleville","South West",70],
    // North West
    ["Ballyliffin (Glashedy)","North West",160],["Ballyliffin (Old)","North West",150],["Portstewart (Strand)","North West",225],["Castlerock","North West",160],["County Sligo (Rosses Point)","North West",180],["Enniscrone","North West",150],["Donegal (Murvagh)","North West",110],["Narin & Portnoo","North West",95],["Strandhill","North West",90],["Bundoran","North West",80],["Rosapenna (Sandy Hills)","North West",165],["Rosapenna (Old Tom Morris)","North West",140],["City of Derry","North West",75],["North West Golf Club","North West",70],
    // East
    ["Portmarnock Links","East",250],["The Island","East",225],["Royal Dublin","East",200],["County Louth (Baltray)","East",185],["The European Club","East",195],["Druids Glen","East",160],["Powerscourt (East)","East",140],["Powerscourt (West)","East",140],["Carton House (Montgomerie)","East",160],["Carton House (O'Meara)","East",150],["K Club (Palmer North)","East",250],["K Club (Palmer South)","East",220],["Luttrellstown Castle","East",120],["Corballis Links","East",60],["Malahide","East",90],["Howth","East",80],
    // West
    ["Carne (Belmullet)","West",150],["Connemara Championship","West",110],["Galway Bay","West",120],["Westport","West",95],["Bearna","West",85],["Galway Golf Club","West",90],["Ballinrobe","West",70],["Oughterard","West",65],["Athlone","West",70],["Roscommon","West",60],
    // South East
    ["Mount Juliet","South East",195],["Waterford Castle","South East",110],["Faithlegg","South East",100],["Tramore","South East",95],["Rosslare","South East",90],["Mount Wolseley","South East",110],["Carlow","South East",85],["Kilkenny","South East",80],["Dunmore East","South East",70],["The Heritage","South East",130],["Esker Hills","South East",75],["Tullamore","South East",70]
  ];

  const HOTEL_POOL = [
    ["Trump Doonbeg Lodge","South West","5★ Lodge",420],["Killarney Park","South West","5★",330],["The Europe Hotel & Resort","South West","5★ Spa",360],["Sheen Falls Lodge","South West","5★",340],["Parknasilla Resort","South West","4★",240],["Aghadoe Heights","South West","5★",300],["The Lodge at Adare","South West","5★",520],
    ["Slieve Donard Resort","North West","5★",290],["Lough Eske Castle","North West","5★ Castle",330],["Rosapenna Hotel","North West","4★",210],["Harvey's Point","North West","4★",230],["Bishop's Gate","North West","4★",180],["The Bushmills Inn","North West","4★",200],
    ["The Shelbourne","East","5★",380],["The Merrion","East","5★",420],["InterContinental Dublin","East","5★",340],["Carton House","East","5★ Estate",300],["The K Club","East","5★ Resort",450],["Powerscourt Hotel","East","5★",330],
    ["The g Hotel","West","5★",240],["Glenlo Abbey","West","5★ Estate",280],["Ashford Castle","West","5★ Castle",780],
    ["Mount Juliet Estate","South East","5★ Estate",340],["Faithlegg House","South East","4★",190],["Lyrath Estate","South East","5★",250]
  ];

  /* ---------- 1. courses (70+) ---------- */
  const existingCourseNames = new Set(G.courses.map(c=>c.name));
  let cid = 0; const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
  const availOpts = [["Open","green"],["Open · good season","green"],["Limited 2026","amber"],["Limited summer","amber"],["Booked to 2027","red"]];
  COURSE_POOL.forEach(([name,region,fee])=>{
    if(existingCourseNames.has(name)) return;
    const a = pick(availOpts);
    G.courses.push({ id:"gc"+(cid++)+"-"+slug(name).slice(0,16), name, region, greenFee:fee,
      avail:a[0], availTone:a[1], expiry:`Rate held to ${pick(["Aug","Sep","Oct","Nov","Dec"])} 2026`,
      img:`https://picsum.photos/seed/${slug(name)}-links/480/320` });
  });

  /* ---------- hotels (25) ---------- */
  const existingHotelNames = new Set(G.hotels.map(h=>h.name));
  let hid=0;
  HOTEL_POOL.forEach(([name,region,tier,nightly])=>{
    if(existingHotelNames.has(name)) return;
    const a = pick(availOpts);
    G.hotels.push({ id:"gh"+(hid++)+"-"+slug(name).slice(0,14), name, region, tier, nightly,
      avail:a[0], availTone:a[1], img:`https://picsum.photos/seed/${slug(name)}-hotel/480/320` });
  });

  /* ---------- transport operators (coach + executive) ---------- */
  const TOWNS = ["Killarney","Tralee","Kenmare","Limerick","Galway","Westport","Sligo","Donegal","Letterkenny","Derry","Belfast","Newcastle","Dublin","Kilkenny","Waterford","Cork","Ennis","Shannon","Adare","Dingle","Bushmills","Portrush"];
  const COACH_CO = ["Executive Coaches","Luxury Transfers","Coachways","Bus & Tours","Chauffeur Drive","Travel Group","Coach Hire","Private Transfers","Tour Coaches","Motors"];
  const FLEETS = ["49 + 33 seat","33 seat","16 + 8 seat","53 seat","Mercedes V-Class ×6","Mercedes S-Class ×4","19 seat","49 seat","33 + 16 seat","Range Rover ×3"];
  const existingTransport = new Set(G.transport.map(t=>t.name));
  let txn=0;
  for(let i=0;i<16;i++){
    const town=pick(TOWNS); const name=`${pick([town, pick(LAST)])} ${pick(COACH_CO)}`;
    if(existingTransport.has(name)){ i--; continue; }
    existingTransport.add(name);
    const exec = chance(0.3);
    const a = pick([["Open","green"],["Open","green"],["Limited","amber"]]);
    G.transport.push({ id:"tx"+(txn++), name, type: exec?"Executive":"Coach", base:town,
      fleet: exec? pick(["Mercedes V-Class ×6","Mercedes S-Class ×4","Range Rover ×3","Audi A8 ×4"]) : pick(FLEETS),
      rate:`€${rnd(38,72)*10}/day`, avail:a[0] });
  }

  /* ---------- caddie pools (per area) ---------- */
  const CADDIE_AREAS = [["Kerry / Clare","South West"],["Cork / Kerry","South West"],["West Limerick","South West"],["Down / Antrim","North West"],["Derry / Donegal","North West"],["Sligo / Mayo","North West"],["Dublin Coast","East"],["Louth / Meath","East"],["Wicklow","East"],["Connemara","West"],["Galway Bay","West"],["Kilkenny","South East"],["Waterford","South East"]];
  const existingCaddies = new Set(G.caddies.map(c=>c.name));
  let cdn=0;
  CADDIE_AREAS.forEach(([area,region])=>{
    const name = `${area.split(" / ")[0]} Caddie Pool`;
    if(existingCaddies.has(name)) return;
    existingCaddies.add(name);
    G.caddies.push({ id:"cd"+(cdn++), name, base:area, region, size:`${rnd(14,46)} caddies`, rate:`€${rnd(65,85)}/round`, avail:"Open" });
  });

  /* ---------- restaurants ---------- */
  const REST_NAMES = [["Packie's","Kenmare","Bistro","€85pp"],["The Lobster Bar","Waterville","Seafood","€70pp"],["Vintage Lahinch","Lahinch","Steak & links","€78pp"],["The Oak Room · Adare Manor","Adare","Fine dining","€145pp"],["QC's Seafood","Cahersiveen","Seafood","€72pp"],["The Mustard Seed","Ballingarry","Fine dining","€95pp"],["Cronin's","Crosshaven","Seafood","€68pp"],["Aniar","Galway","Tasting menu","€120pp"],["Kai","Galway","Modern Irish","€85pp"],["Campagne","Kilkenny","Fine dining","€98pp"],["The Tannery","Dungarvan","Modern Irish","€82pp"],["Chapter One","Dublin","Michelin","€165pp"],["The Greenhouse","Dublin","Michelin","€155pp"],["Mourne Seafood Bar","Belfast","Seafood","€66pp"],["Ox","Belfast","Tasting menu","€110pp"],["Harry's Shack","Portstewart","Seafood","€60pp"],["Wild Honey Inn","Lisdoonvarna","Bistro","€90pp"],["The Pot Duggans","Ennistymon","Gastropub","€55pp"],["Cliff House","Ardmore","Fine dining","€125pp"],["The Strawberry Tree","Aughrim","Organic","€88pp"],["Gallagher's Boxty","Dublin","Traditional","€48pp"],["Moran's Oyster Cottage","Kilcolgan","Seafood","€64pp"],["Out of the Blue","Dingle","Seafood","€75pp"],["The Chart House","Dingle","Modern Irish","€80pp"]];
  const existingRest = new Set(G.restaurants.map(r=>r.name));
  let rsn=0;
  REST_NAMES.forEach(([name,base,type,rate])=>{
    if(existingRest.has(name)) return;
    existingRest.add(name);
    const a = pick([["Open","green"],["Open","green"],["Open","green"],["Book ahead","amber"]]);
    G.restaurants.push({ id:"rs"+(rsn++), name, base, type, covers:`Up to ${pick([24,30,40,50,60,80])}`, rate, avail:a[0] });
  });

  /* ---------- coaches (legacy alias list used elsewhere) ---------- */
  G.transport.filter(t=>t.type==="Coach").slice(0,6).forEach(t=>{
    if(!G.coaches.find(c=>c.name===t.name)) G.coaches.push({ id:t.id, name:t.name, base:t.base, fleet:t.fleet, rate:t.rate, avail:t.avail });
  });

  /* courses grouped by region for tour assembly */
  const coursesByRegion = {};
  REGIONS.forEach(r => coursesByRegion[r] = G.courses.filter(c=>c.region===r));

  /* ---------- 2. clients / tours (inflate to ~45, heroes kept) ---------- */
  const NONHERO_OWNERS = ["philip","cormac","shane","gary","michael"];
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const ck = (label,tone,note)=>({label,tone,note});

  // checklist tone profile by stage
  const checklistFor = stage => {
    const t = {
      enquiry:["grey","grey","grey","grey"], pipeline:["grey","grey","grey","grey"],
      proposal:["amber","amber","grey","grey"], deposit:["green","amber","amber","grey"],
      confirmed:["green","green","green","green"], travelling:["green","green","green","green"],
    }[stage] || ["grey","grey","grey","grey"];
    const notes = ["Tee times","Hotels","Coaches","Caddies"];
    return notes.map((n,i)=>ck(n, t[i], t[i]==="green"?"Confirmed":t[i]==="amber"?"Held, not confirmed":"Not started"));
  };

  // month window per stage (2026), drives dates + daysSince
  const stagePlan = {
    enquiry:   { months:[8,9,10], days:[0,3], retP:0.15 },
    proposal:  { months:[8,9,10,11], days:[3,12], retP:0.25 },
    deposit:   { months:[7,8,9], days:[15,45], retP:0.35 },
    confirmed: { months:[6,7,8,9], days:[40,90], retP:0.45 },
    travelling:{ months:[5,6], days:[150,260], retP:0.6 },
    pipeline:  { months:[0], days:[60,180], retP:0.2 },   // 2027
  };

  function makeName(){
    const r = rng();
    if(r < 0.4){ return `${pick(LAST)} ${pick(SOCIETY)}`; }
    if(r < 0.7){ return `${pick(LAST)} ${pick(COMPANY)}`; }
    if(r < 0.85){ return `The ${pick(LAST)} ${pick(["Group","Party","Four","Eight"])}`; }
    return `${pick(US_CITY)} ${pick(SOCIETY)}`;
  }
  function makeContact(){
    const fn=pick(FIRST), ln=pick(LAST), city=pick(US_CITY), area=AREA[city];
    const handle = (fn[0]+ln).toLowerCase().replace(/[^a-z]/g,"");
    const dom = pick(["gmail.com","outlook.com","icloud.com","me.com",`${ln.toLowerCase().replace(/[^a-z]/g,"")}cap.com`]);
    return { name:`${fn} ${ln}`, email:`${handle}@${dom}`, phone:`+1 (${area}) 555 0${rnd(100,199)}` };
  }
  function dateRange(month, nights){
    const d1 = rnd(2, 24); const d2 = Math.min(d1+nights, 28);
    const yr = month===0 ? "2027" : "2026";
    const mn = month===0 ? "May" : MONTHS[month];
    return `${d1}–${d2} ${mn} ${yr}`;
  }

  const distribution = { enquiry:9, proposal:8, deposit:6, confirmed:8, travelling:4, pipeline:4 };
  let tn = 0;
  Object.entries(distribution).forEach(([stage,count])=>{
    const plan = stagePlan[stage];
    for(let i=0;i<count;i++){
      const region = pick(REGIONS);
      const pool = coursesByRegion[region].length>=2 ? coursesByRegion[region] : G.courses;
      const courseIds = sample(pool, rnd(2, Math.min(4,pool.length))).map(c=>c.id);
      const golfers = pick([8,8,12,12,16,16,16,20,24,24,28,32,40,48,52,64,72]);
      const nonGolfers = chance(0.3) ? rnd(2,6) : 0;
      const golferRate = rnd(42,62)*100;
      const nonGolferRate = nonGolfers ? rnd(19,26)*100 : 0;
      const total = golfers*golferRate + nonGolfers*nonGolferRate;
      const nights = pick([5,6,6,7,7,8]);
      const month = pick(plan.months);
      const daysSince = rnd(plan.days[0], plan.days[1]);
      const returning = chance(plan.retP);

      // payments by stage
      const depositDue = Math.round(total*0.25/100)*100;
      let depositPaid=0, balance=0, supplierDue=0;
      if(stage==="proposal"){ balance = total; }
      else if(stage==="deposit"){ depositPaid=depositDue; balance=total-depositPaid; supplierDue= chance(0.5)?rnd(20,90)*100:0; }
      else if(stage==="confirmed"){ depositPaid=Math.round(total*rnd(35,55)/100/100)*100; balance=total-depositPaid; supplierDue= chance(0.4)?rnd(20,90)*100:0; }
      else if(stage==="travelling"){ depositPaid=Math.round(total*rnd(55,90)/100/100)*100; balance= chance(0.5)?0:total-depositPaid; supplierDue= chance(0.3)?rnd(20,70)*100:0; }

      const id = "tour-"+(tn++);
      const owner = pick(NONHERO_OWNERS);
      const name = makeName();
      const t = {
        id, name, stage, golfers, nonGolfers, country:"USA", region,
        courses:courseIds, dates: stage==="pipeline" ? "2027 wave" : dateRange(month, nights),
        nights, daysSince, golferRate, nonGolferRate, owner,
        contact: makeContact(),
        lead: returning ? "Returning client" : pick(LEAD),
        pastSpend: returning ? rnd(40,260)*1000 : 0,
        returning,
        preferences: pick(["Single rooms, two caddies per fourball.","Mix of links and parkland, late dinners.","Premium fleet, branded gifts on arrival.","Spa stay for non-golfers, flexible tee times.","Old-course links only, group dinners nightly.","Corporate incentive, single rooms, fine dining."]),
        history: returning ? [ `${pick(["South West","North West","East"])} tour · ${pick([2022,2023,2024])}`, `Booked this tour · ${pick(MONTHS)} 2026` ] : [ `First enquiry · ${rnd(1,28)} ${pick(MONTHS)} 2026` ],
        checklist: checklistFor(stage),
        payments:{ depositDue: (stage==="enquiry"||stage==="pipeline")?0:depositDue, depositPaid, balance, supplierDue },
        generated:true,
      };
      if(stage==="confirmed" || stage==="travelling"){ t.logistics = { submitted: rnd(Math.floor(golfers*0.5), golfers), total: golfers }; }
      G.clients.push(t);
    }
  });

  /* ---------- 3. golfers / rosters (~1,000) ---------- */
  const ROOMS=["Single","Single","Twin","Twin","Double"];
  const DIETS=["—","—","—","—","Gluten free","Dairy free","Vegetarian","No shellfish"];
  const AIRLINES=["AA","UA","DL","BA","EI"];
  G.golfers = G.golfers || [];
  G.roster = G.roster || {};
  // keep the hand-authored thompson passengers; build rosters for the rest
  G.clients.forEach(c=>{
    if(G.passengers && G.passengers[c.id]){ G.roster[c.id]=G.passengers[c.id]; }
    const n = c.golfers + (c.nonGolfers||0);
    if(G.roster[c.id]) { G.roster[c.id].forEach(p=>G.golfers.push({tour:c.id, name:p.name, room:p.room, diet:p.diet})); return; }
    const submittedCount = c.logistics ? c.logistics.submitted : (["confirmed","travelling"].includes(c.stage)? Math.floor(n*0.7) : 0);
    const roster=[];
    for(let i=0;i<n;i++){
      const nm = `${pick(FIRST)} ${pick(LAST)}`;
      const submitted = i < submittedCount;
      const al=pick(AIRLINES);
      roster.push({
        name:nm,
        flight: submitted ? `${al} ${rnd(10,320)} · ${c.dates.split("–")[0]} ${rnd(8,18)}:${pick(["05","20","40","55"])} ${pick(["DUB","SNN"])}` : "Not submitted",
        room: submitted ? pick(ROOMS) : "—",
        diet: submitted ? pick(DIETS) : "—",
        in: submitted,
      });
      G.golfers.push({ tour:c.id, name:nm });
    }
    G.roster[c.id]=roster;
    if(!G.passengers) G.passengers={};
    G.passengers[c.id]=roster;
  });

  /* ---------- 4. proposals (one per non-enquiry tour) ---------- */
  const propStatusByStage = { proposal:"sent", deposit:"accepted", confirmed:"accepted", travelling:"accepted", pipeline:"viewed" };
  G.clients.forEach(c=>{
    if(!c.generated) return;
    const ps = propStatusByStage[c.stage]; if(!ps) return;
    const total = c.golfers*c.golferRate + c.nonGolfers*c.nonGolferRate;
    G.proposals.push({
      id:"prop-"+c.id, client:c.id, title:`${c.name} · ${c.region}`,
      status: ps, owner:c.owner, value:total, pages:rnd(14,18), views: ps==="sent"?rnd(0,2): rnd(1,6),
      sentWhen: ps==="sent"?`Sent ${c.daysSince}d ago`:`Sent ${rnd(1,8)} ${pick(MONTHS)}`,
      updated: ps==="accepted"?`Accepted ${rnd(1,20)} ${pick(MONTHS)}`: ps==="viewed"?`Viewed ${rnd(1,5)}d ago`:`Sent ${c.daysSince}d ago`,
      generated:true,
    });
  });

  /* ---------- 5. calendar blocks for booked tours ---------- */
  const monthIdx = { Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11 };
  G.clients.forEach(c=>{
    if(!c.generated) return;
    if(!["confirmed","travelling","deposit"].includes(c.stage)) return;
    const mtch = c.dates.match(/(\d+)–(\d+)\s+(\w+)\s+2026/);
    if(!mtch) return;
    const m = monthIdx[mtch[3]]; if(m==null) return;
    G.calendar.push({ tour:c.id, m, d1:+mtch[1], d2:+mtch[2], label:`${c.name.split(" ").slice(0,2).join(" ")} · ${c.region}`, generated:true });
  });

  /* ---------- 6. invoices + payouts for generated tours ---------- */
  let invn = 4830;
  G.clients.forEach(c=>{
    if(!c.generated) return;
    if(c.payments.depositPaid>0){
      G.invoices.push({ id:"INV-"+(invn++), party:c.name, tour:c.id, kind:"in", amount:c.payments.depositPaid, status:"paid", due:`Paid ${c.daysSince}d ago` });
    }
    if(c.payments.balance>0 && ["confirmed","travelling"].includes(c.stage)){
      G.invoices.push({ id:"INV-"+(invn++), party:c.name, tour:c.id, kind:"in", amount:c.payments.balance, status: chance(0.3)?"outstanding":"due", due:`Due ${rnd(1,28)} ${pick(MONTHS)}` });
    }
    if(c.payments.supplierDue>0){
      const sup = pick(["Adare Manor","Dromoland Castle","Clifford Executive Coaches","Ulster Coachways","South West Caddie Pool"]);
      G.payouts.push({ supplier:sup, tour:c.id, amount:c.payments.supplierDue, due:`${rnd(1,28)} ${pick(MONTHS)}`, state: chance(0.3)?"due":"scheduled" });
      G.invoices.push({ id:"BILL-"+(invn++), party:sup, tour:c.id, kind:"out", amount:c.payments.supplierDue, status: chance(0.4)?"due":"scheduled", due:`Due ${rnd(1,28)} ${pick(MONTHS)}` });
    }
  });

  /* ---------- 7. activity log (a few hundred entries) ---------- */
  const ACT_HUMAN = ["Logged a call with the client","Updated the rooming list","Confirmed tee times","Sent the final balance reminder","Opened the proposal studio","Moved the tour forward a stage","Reviewed supplier terms","Added a note to the file","Adjusted the pricing margin","Approved the itinerary"];
  const ACT_AI = ["Drafted a reply to the enquiry","Summarised the latest thread","Drafted a deposit reminder","Built a first-pass proposal","Flagged an outstanding supplier balance","Drafted a supplier confirmation","Matched courses to the brief"];
  const ACT_AUTO = ["Deposit chase scheduled","Itinerary email sent","Pre-trip countdown started","Flight-details nudge sent","Post-trip review queued","Supplier reminder dispatched"];
  const TIMES = ["just now","6m ago","18m ago","40m ago","1h ago","2h ago","3h ago","5h ago","Yesterday","2d ago","3d ago","4d ago","1w ago"];
  const actorIds = G.team.map(t=>t.id);
  const genClients = G.clients.filter(c=>c.generated);
  for(let i=0;i<260;i++){
    const r = rng();
    const c = pick(genClients.concat(G.clients.slice(0,6)));
    if(r<0.5) G.activity.push({ who:pick(actorIds), client:c.id, text:pick(ACT_HUMAN), time:pick(TIMES), kind:"human" });
    else if(r<0.8) G.activity.push({ who:"ai", client:c.id, text:pick(ACT_AI), time:pick(TIMES), kind:"ai" });
    else G.activity.push({ who:"auto", client:c.id, text:pick(ACT_AUTO), time:pick(TIMES), kind:"auto" });
  }

  /* ---------- 8. recompute finance + insights aggregates ---------- */
  const sum = (arr,f)=>arr.reduce((s,x)=>s+f(x),0);
  G.finance.depositsCollected = sum(G.clients,c=>c.payments.depositPaid);
  G.finance.outstanding = sum(G.clients.filter(c=>["confirmed","travelling"].includes(c.stage)), c=>c.payments.balance);
  G.finance.payoutsDue = sum(G.clients,c=>c.payments.supplierDue);
  G.finance.usdExposure = Math.round(sum(G.clients,c=>c.payments.balance)*G.FX);

  // revenue by month from booked tours (deposit+) → €k
  const rev = new Array(12).fill(0);
  G.clients.forEach(c=>{
    if(["enquiry","pipeline","proposal"].includes(c.stage)) return;
    const mtch = c.dates.match(/(\w+)\s+2026/); const m = mtch?monthIdx[mtch[1]]:null;
    const val = (c.payments.depositPaid + (c.payments.balance||0))/1000;
    if(m!=null) rev[m]+=val; else rev[rnd(0,11)]+=val;
  });
  G.insights.revenueTrend = rev.map(v=>Math.max(60, Math.round(v)));

  // top courses by usage across all tours
  const usage={};
  G.clients.forEach(c=>c.courses.forEach(id=>{ usage[id]=(usage[id]||0)+1; }));
  G.insights.topCourses = Object.entries(usage).map(([id,n])=>({ name:(G.course(id)||{name:id}).name, n }))
    .sort((a,b)=>b.n-a.n).slice(0,6);

  const stageCount = s => G.clients.filter(c=>c.stage===s).length;
  G.insights.winLoss = { won: stageCount("confirmed")+stageCount("travelling"), lost: rnd(7,14) };

  /* ---------- season summary (for headers / "showing X of Y") ---------- */
  G.season = {
    tours: G.clients.length,
    golfers: G.golfers.length,
    courses: G.courses.length,
    hotels: G.hotels.length,
    proposals: G.proposals.length,
    activity: G.activity.length,
    bookedValue: sum(G.clients, c=>c.golfers*c.golferRate + c.nonGolfers*(c.nonGolferRate||0)),
  };

  /* convenience accessors */
  G.proposal = id => G.proposals.find(p=>p.id===id);
  G.toursByStage = stage => G.clients.filter(c=>c.stage===stage);
  G.activityFor = id => G.activity.filter(a=>a.client===id);

  console.log("golf-engine: season ready —", G.season);

  /* snapshot of generated season for Reset demo (deep clone of mutable collections) */
  G._snapshot = JSON.parse(JSON.stringify({
    clients:G.clients, proposals:G.proposals, finance:G.finance, activity:G.activity,
    feed:G.feed, invoices:G.invoices, payouts:G.payouts, threads:G.threads, calendar:G.calendar, insights:G.insights,
  }));
})();

/* ============================================================================
   CONNECTED STATE STORE — event bus + mutations. Actions mutate one store;
   every subscribed view re-renders together. Session only.
   ============================================================================ */
(function(){
  const G = window.GOLF; if(!G) return;
  const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
  const totalOf = c => c.golfers*c.golferRate + c.nonGolfers*(c.nonGolferRate||0);

  function recomputeFinance(){
    G.finance.depositsCollected = sum(G.clients,c=>c.payments.depositPaid);
    G.finance.outstanding = sum(G.clients.filter(c=>["confirmed","travelling"].includes(c.stage)), c=>c.payments.balance);
    G.finance.payoutsDue = sum(G.clients,c=>c.payments.supplierDue);
    G.finance.usdExposure = Math.round(sum(G.clients,c=>c.payments.balance)*G.FX);
  }
  G.recomputeFinance = recomputeFinance;

  /* event bus */
  const listeners = {};
  G.bus = {
    on(evt, fn){ (listeners[evt]=listeners[evt]||[]).push(fn); return ()=>{ listeners[evt]=listeners[evt].filter(f=>f!==fn); }; },
    emit(evt, p){ (listeners[evt]||[]).forEach(fn=>{ try{ fn(p); }catch(e){ console.error("bus",evt,e); } });
                  (listeners["*"]||[]).forEach(fn=>{ try{ fn(evt,p); }catch(e){} }); },
  };

  /* write helpers — every mutation routes through these so views stay in sync */
  G.logActivity = entry => { G.activity.unshift(Object.assign({ time:"just now", kind:"human" }, entry)); };
  G.notify = n => { G.feed.unshift(Object.assign({ time:"just now" }, n)); };

  G.actions = {
    setStage(id, stage, opts={}){
      const c = G.client(id); if(!c || c.stage===stage) return;
      const from = c.stage; c.stage = stage;
      if(!opts.silent) G.logActivity({ who:opts.by||"michael", client:id, text:`Moved to ${stage}`, kind:"human" });
      recomputeFinance();
      G.bus.emit("stage", { id, from, to:stage });
      G.bus.emit("change", { type:"stage", id });
    },
    markDepositPaid(id, opts={}){
      const c = G.client(id); if(!c) return null;
      const amt = c.payments.depositDue || Math.round(totalOf(c)*0.25/100)*100;
      if(c.payments.depositPaid >= amt) { return amt; } // already paid
      c.payments.depositPaid = amt;
      if(!c.payments.balance) c.payments.balance = totalOf(c) - amt;
      if(["enquiry","proposal"].includes(c.stage)) c.stage = "deposit";
      if(c.checklist && c.checklist[0]) { c.checklist[0].tone="green"; c.checklist[0].note="Confirmed & paid"; }
      G.logActivity({ who:opts.by||"michael", client:id, text:`Logged deposit of ${G.eurFmt(amt)}`, kind:"human" });
      G.notify({ app:"stripe", appName:"Stripe", title:"Deposit received", body:`${c.name} paid a deposit of ${G.eurFmt(amt)}.` });
      G.invoices.unshift({ id:"INV-"+G.eurFmt(amt).length+Date_safe(), party:c.name, tour:id, kind:"in", amount:amt, status:"paid", due:"Paid just now" });
      recomputeFinance();
      G.bus.emit("deposit", { id, amount:amt });
      G.bus.emit("change", { type:"deposit", id });
      return amt;
    },
    confirmSupplier(id, label, opts={}){
      const c = G.client(id); if(!c) return;
      const item = (c.checklist||[]).find(k => k.label.toLowerCase().includes((label||"").toLowerCase())) || (c.checklist||[]).find(k=>k.tone!=="green");
      if(item){ item.tone="green"; item.note="Confirmed"; }
      let cleared = 0;
      if(c.flag){ cleared = c.flag.amount; c.payments.supplierDue = Math.max(0, c.payments.supplierDue - cleared); delete c.flag; }
      G.logActivity({ who:opts.by||"cormac", client:id, text:`Confirmed ${item?item.label:"supplier"}${cleared?` · cleared ${G.eurFmt(cleared)}`:""}`, kind:"human" });
      recomputeFinance();
      G.bus.emit("supplier", { id, cleared });
      G.bus.emit("change", { type:"supplier", id });
    },
    sendProposal(pid, opts={}){
      const p = G.proposal(pid); if(!p) return;
      p.status="sent"; p.sentWhen="Sent just now"; p.updated="Sent just now";
      const c = G.client(p.client); if(c && c.stage==="enquiry") c.stage="proposal";
      G.logActivity({ who:opts.by||"philip", client:p.client, text:"Sent the proposal", kind:"human" });
      G.notify({ app:"gmail", appName:"Gmail", title:"Proposal sent", body:`${c?c.name:"Client"} proposal delivered.` });
      G.bus.emit("change", { type:"proposal", id:pid });
    },
    acceptProposal(pid, opts={}){
      const p = G.proposal(pid); if(!p) return;
      p.status="accepted"; p.updated="Accepted just now";
      const c = G.client(p.client);
      G.logActivity({ who:"ai", client:p.client, text:"Proposal accepted by client", kind:"ai" });
      if(c) G.actions.markDepositPaid(c.id, { by:opts.by });
      G.bus.emit("change", { type:"proposal", id:pid });
    },
  };

  /* restore initial generated season (Reset demo) */
  G.resetDemo = function(){
    const s = JSON.parse(JSON.stringify(G._snapshot));
    ["clients","proposals","activity","feed","invoices","payouts","threads","calendar"].forEach(k=>{ G[k].length=0; s[k].forEach(x=>G[k].push(x)); });
    Object.assign(G.finance, s.finance); Object.assign(G.insights, s.insights);
    G.bus.emit("change", { type:"reset" });
  };

  /* tiny monotonic suffix so generated invoice ids stay unique without Date.now in data gen */
  let _seq = 0; function Date_safe(){ return (++_seq).toString().padStart(3,"0"); }

  recomputeFinance();
})();
