/* ============================================================================
   GOLF DEMO — single shared dataset.  Every screen imports from window.GOLF.
   No screen invents its own names. EUR is canonical; USD shown alongside via FX.
   ============================================================================ */
(function(){
  const FX = 1.08;                                   // EUR -> USD, display only
  const usd = eur => Math.round(eur * FX);
  const eurFmt = n => "€" + n.toLocaleString("en-IE");
  const usdFmt = n => "$" + n.toLocaleString("en-US");
  const money  = eur => `${eurFmt(eur)} · ${usdFmt(usd(eur))}`;

  /* ---- courses / hotels / coaches / caddies (the Library, feeds proposals) ---- */
  const courses = [
    { id:"rcd",        name:"Royal County Down",  region:"North West", greenFee:495, avail:"Booked to 2028", availTone:"red",   expiry:"Rate held to Dec 2026", img:"https://picsum.photos/seed/royalcountydown-links/480/320" },
    { id:"ballybunion",name:"Ballybunion (Old)",  region:"South West", greenFee:325, avail:"Open · good May",  availTone:"green", expiry:"Rate held to Oct 2026", img:"https://picsum.photos/seed/ballybunion-old-course/480/320" },
    { id:"lahinch",    name:"Lahinch",            region:"South West", greenFee:285, avail:"Open · good May",  availTone:"green", expiry:"Rate held to Oct 2026", img:"https://picsum.photos/seed/lahinch-golf-clare/480/320" },
    { id:"tralee",     name:"Tralee",             region:"South West", greenFee:265, avail:"Limited Jun",      availTone:"amber", expiry:"Rate held to Sep 2026", img:"https://picsum.photos/seed/tralee-golf-kerry/480/320" },
    { id:"waterville", name:"Waterville",         region:"South West", greenFee:295, avail:"Open",             availTone:"green", expiry:"Rate held to Sep 2026", img:"https://picsum.photos/seed/waterville-links-kerry/480/320" },
    { id:"portrush",   name:"Royal Portrush",     region:"North West", greenFee:445, avail:"Limited 2026",     availTone:"amber", expiry:"Rate held to Dec 2026", img:"https://picsum.photos/seed/royalportrush-dunluce/480/320" },
    { id:"portmarnock",name:"Portmarnock",        region:"East",       greenFee:310, avail:"Open",             availTone:"green", expiry:"Rate held to Nov 2026", img:"https://picsum.photos/seed/portmarnock-dublin-links/480/320" },
    { id:"oldhead",    name:"Old Head",           region:"South West", greenFee:550, avail:"Limited Jul",      availTone:"amber", expiry:"Rate held to Aug 2026", img:"https://picsum.photos/seed/oldhead-kinsale-cliffs/480/320" },
    { id:"doonbeg",    name:"Trump Doonbeg",      region:"South West", greenFee:340, avail:"Open",             availTone:"green", expiry:"Rate held to Oct 2026", img:"https://picsum.photos/seed/doonbeg-clare-links/480/320" },
    { id:"adare",      name:"Adare Manor",        region:"South West", greenFee:495, avail:"Ryder Cup 2027",   availTone:"amber", expiry:"Rate held to Dec 2026", img:"https://picsum.photos/seed/adaremanor-golf-limerick/480/320" },
  ];
  const hotels = [
    { id:"adareh",    name:"Adare Manor",      region:"South West", tier:"5★ Manor",  nightly:760, avail:"Limited 2026", availTone:"amber", img:"https://picsum.photos/seed/adaremanor-hotel-suite/480/320" },
    { id:"doonbegh",  name:"Trump Doonbeg",    region:"South West", tier:"5★ Lodge",  nightly:420, avail:"Open",         availTone:"green", img:"https://picsum.photos/seed/doonbeg-lodge-room/480/320" },
    { id:"dromoland", name:"Dromoland Castle", region:"South West", tier:"5★ Castle", nightly:540, avail:"Open",         availTone:"green", img:"https://picsum.photos/seed/dromoland-castle-clare/480/320" },
  ];
  const coaches = [
    { id:"clifford", name:"Clifford Executive Coaches", base:"Killarney", fleet:"49 + 33 seat", rate:"€640/day", avail:"Open" },
    { id:"barrons",  name:"Barron Luxury Transfers",   base:"Tralee",    fleet:"16 + 8 seat",  rate:"€480/day", avail:"Open" },
    { id:"ulster",   name:"Ulster Coachways",          base:"Belfast",   fleet:"33 seat",      rate:"€590/day", avail:"Limited" },
  ];
  const caddies = [
    { id:"swcaddies", name:"South West Caddie Pool", base:"Kerry / Clare",  size:"40 caddies", rate:"€70/round" },
    { id:"nwcaddies", name:"North West Caddie Pool", base:"Down / Antrim",  size:"24 caddies", rate:"€75/round" },
  ];

  /* checklist tone helper: green=confirmed+paid, amber=confirmed unpaid / pending, red=outstanding */
  const ck = (label, tone, note) => ({ label, tone, note });

  /* ---- the 6 clients / tours (used on Home, Ops, Clients, Finance, Portal) ---- */
  const clients = [
    {
      id:"murphy", name:"The Murphy Group", stage:"proposal",
      golfers:8, nonGolfers:0, country:"USA", region:"South West",
      courses:["ballybunion","lahinch"], dates:"4–11 May 2026", nights:7, daysSince:6,
      golferRate:4850, nonGolferRate:2400,
      contact:{ name:"Daniel Murphy", email:"dan.murphy@murphycap.com", phone:"+1 (617) 555 0148" },
      lead:"Inbound · website form", pastSpend:0, returning:false,
      preferences:"Old-course links only, single rooms, two caddies per fourball.",
      history:[ "First enquiry · 18 Jun 2026" ],
      checklist:[ ck("Tee times","amber","Ballybunion + Lahinch held, not confirmed"), ck("Hotels","amber","Dromoland on hold"), ck("Coaches","grey","Not started"), ck("Caddies","grey","Not started") ],
      payments:{ depositDue:9700, depositPaid:0, balance:38800, supplierDue:0 }
    },
    {
      id:"chasing", name:"Chasing Scratch Society", stage:"travelling",
      golfers:52, nonGolfers:0, country:"USA", region:"South West",
      courses:["ballybunion","waterville","tralee","lahinch"], dates:"3–10 Jul 2026", nights:7, daysSince:212,
      golferRate:5200, nonGolferRate:0,
      contact:{ name:"Mike Hartman", email:"mike@chasingscratchgolf.com", phone:"+1 (312) 555 0117" },
      lead:"Returning · 3rd tour", pastSpend:241000, returning:true,
      preferences:"Podcast crew, recording on coach, two flights of caddies, group dinners nightly.",
      history:[ "South West tour · 2023", "Ailsa + South West · 2024", "Booked this tour · Jan 2026" ],
      checklist:[ ck("Tee times","green","All four courses confirmed"), ck("Hotels","green","Dromoland + Doonbeg confirmed & paid"), ck("Coaches","green","Clifford 49-seat confirmed"), ck("Caddies","red","Waterville green fee outstanding") ],
      flag:{ supplier:"Waterville", kind:"Green fee outstanding", amount:15340, tone:"red" },
      payments:{ depositDue:0, depositPaid:135200, balance:135200, supplierDue:15340 }
    },
    {
      id:"anderson", name:"Anderson Corporate", stage:"deposit",
      golfers:16, nonGolfers:0, country:"USA", region:"North West",
      courses:["rcd","portrush"], dates:"12–18 Sep 2026", nights:6, daysSince:34,
      golferRate:5650, nonGolferRate:0,
      contact:{ name:"Karen Anderson", email:"k.anderson@andersonww.com", phone:"+1 (415) 555 0193" },
      lead:"Referral · existing partner", pastSpend:88000, returning:true,
      preferences:"Corporate incentive trip, branded gifts on arrival, single rooms, premium fleet.",
      history:[ "Incentive tour · 2024", "Booked this tour · May 2026" ],
      checklist:[ ck("Tee times","amber","RCD confirmed, Portrush on request"), ck("Hotels","green","Adare Manor confirmed"), ck("Coaches","green","Ulster Coachways confirmed"), ck("Caddies","amber","North West pool holding") ],
      payments:{ depositDue:18000, depositPaid:18000, balance:72400, supplierDue:6800 }
    },
    {
      id:"walsh", name:"Walsh Family", stage:"enquiry",
      golfers:4, nonGolfers:2, country:"USA", region:"South West",
      courses:["lahinch","doonbeg"], dates:"Sep 2026 (flexible)", nights:6, daysSince:1,
      golferRate:4300, nonGolferRate:2100,
      contact:{ name:"Brian Walsh", email:"bwalsh74@gmail.com", phone:"+1 (203) 555 0166" },
      lead:"Inbound · website form", pastSpend:0, returning:false,
      preferences:"Two non-golfers want spa + Cliffs of Moher day, family rooms.",
      history:[ "First enquiry · 23 Jun 2026" ],
      checklist:[ ck("Tee times","grey","Awaiting proposal"), ck("Hotels","grey","Awaiting proposal"), ck("Coaches","grey","Not started"), ck("Caddies","grey","Not started") ],
      payments:{ depositDue:0, depositPaid:0, balance:0, supplierDue:0 }
    },
    {
      id:"thompson", name:"Thompson Buddies Trip", stage:"confirmed",
      golfers:12, nonGolfers:0, country:"USA", region:"North West",
      courses:["rcd","portrush"], dates:"22–28 Aug 2026", nights:6, daysSince:71,
      golferRate:5400, nonGolferRate:0,
      contact:{ name:"Greg Thompson", email:"greg.thompson@outlook.com", phone:"+1 (704) 555 0129" },
      lead:"Returning · buddies trip", pastSpend:62000, returning:true,
      preferences:"Three fourballs, friendly rivalry, betting sheet, late dinners.",
      history:[ "South West buddies tour · 2023", "Booked this tour · Apr 2026" ],
      checklist:[ ck("Tee times","green","RCD + Portrush confirmed"), ck("Hotels","green","Dromoland confirmed"), ck("Coaches","green","Ulster Coachways confirmed"), ck("Caddies","green","North West pool confirmed") ],
      logistics:{ submitted:7, total:12 },
      payments:{ depositDue:0, depositPaid:32400, balance:64800, supplierDue:0 }
    },
    {
      id:"delaney", name:"Delaney Society", stage:"pipeline",
      golfers:24, nonGolfers:0, country:"USA", region:"South West",
      courses:["adare","ballybunion","oldhead"], dates:"2027 wave (Ryder Cup)", nights:8, daysSince:120,
      golferRate:5950, nonGolferRate:0,
      contact:{ name:"Pat Delaney", email:"pat@delaneysociety.com", phone:"+1 (215) 555 0184" },
      lead:"Pipeline · 2027 interest", pastSpend:0, returning:false,
      preferences:"Wants Adare Manor in Ryder Cup year, 24 pax, premium everything.",
      history:[ "Expressed interest · 24 Feb 2026" ],
      checklist:[ ck("Tee times","grey","2027 availability tracking"), ck("Hotels","grey","Adare waitlist"), ck("Coaches","grey","Not started"), ck("Caddies","grey","Not started") ],
      payments:{ depositDue:0, depositPaid:0, balance:0, supplierDue:0 }
    },
  ];

  /* ---- Home notification feed (golf events; one subtle red alert) ---- */
  const feed = [
    { app:"stripe",     appName:"Stripe",     title:"Deposit received",         body:"Anderson Corporate paid a deposit of $4,200.",                       time:"6m ago" },
    { app:"gmail",      appName:"Gmail",      title:"Tee times confirmed",       body:"Royal County Down confirmed times for the Thompson group.",          time:"40m ago" },
    { app:"gmail",      appName:"Gmail",      title:"Green fee outstanding",     body:"Waterville flagged the green fee unpaid for Chasing Scratch.",        time:"1h ago", alert:true },
    { app:"website",    appName:"Website",    title:"New enquiry",               body:"The Walsh Family enquired about a South West trip for 6.",            time:"3h ago" },
    { app:"quickbooks", appName:"QuickBooks", title:"Supplier payment due",      body:"Adare Manor invoice of €6,800 is due in 5 days.",                     time:"5h ago" },
    { app:"calendar",   appName:"Calendar",   title:"Group travels in 9 days",   body:"Chasing Scratch Society arrives in Ireland on 3 Jul.",                time:"Yesterday" },
  ];

  /* ---- proposals (Operations → Proposals) ---- */
  const proposals = [
    { id:"p-murphy",   client:"murphy",   title:"The Murphy Group · South West", status:"draft",    updated:"Updated 2m ago", pages:16 },
    { id:"p-walsh",    client:"walsh",    title:"Walsh Family · South West",     status:"draft",    updated:"Updated 3h ago", pages:15 },
    { id:"p-anderson", client:"anderson", title:"Anderson Corporate · North West", status:"approved", updated:"Sent 12 May", pages:16 },
    { id:"p-thompson", client:"thompson", title:"Thompson Buddies · North West", status:"approved", updated:"Sent 9 Apr",  pages:16 },
    { id:"p-delaney",  client:"delaney",  title:"Delaney Society · 2027 wave",   status:"awaiting", updated:"Draft held", pages:18 },
  ];

  /* ---- insights (owner metrics) ---- */
  const insights = {
    narration:"Conversion is up 4 points since the new proposal flow went live. Proposal-to-deposit is the fastest it has been all year.",
    conversion:{ value:38, delta:"+4 pts", sub:"Enquiries that became a booked tour" },
    propToDeposit:{ value:61, delta:"+9 pts", sub:"Sent proposals that paid a deposit" },
    avgTicket:{ value:48200, sub:"Average booked tour value" },
    proposalsThisWeek:{ value:34, sub:"Proposals sent this week" },
    revenueTrend:[ 182, 196, 174, 241, 268, 252, 289, 312, 298, 341, 366, 392 ], // €k by month
    revenueMonths:["J","F","M","A","M","J","J","A","S","O","N","D"],
    topCourses:[ { name:"Ballybunion", n:38 }, { name:"Lahinch", n:34 }, { name:"Royal County Down", n:29 }, { name:"Tralee", n:22 }, { name:"Waterville", n:19 } ],
    winLoss:{ won:23, lost:9 },
  };

  /* ---- finance ---- */
  const finance = {
    depositsCollected:217600, outstanding:135200, payoutsDue:51980, usdExposure:412000,
    schedule:[
      { tour:"Chasing Scratch Society", milestone:"Final balance", due:"15 Jun 2026", amount:135200, state:"due" },
      { tour:"Anderson Corporate",      milestone:"Stage 2 of 3",  due:"01 Jul 2026", amount:36200,  state:"scheduled" },
      { tour:"Thompson Buddies Trip",   milestone:"Final balance", due:"22 Jul 2026", amount:64800,  state:"scheduled" },
      { tour:"The Murphy Group",        milestone:"Deposit",       due:"On approval", amount:9700,   state:"pending" },
    ],
  };

  /* ---- settings: connectors + Canva brand-template registry + roles ---- */
  const connectors = [
    { app:"gmail",      name:"Gmail",      sub:"Enquiries and supplier mail", state:"connected" },
    { app:"stripe",     name:"Stripe",     sub:"Deposits and card payments",  state:"connected" },
    { app:"quickbooks", name:"QuickBooks", sub:"Invoices and payouts",        state:"connected" },
    { app:"canva",      name:"Canva",      sub:"Proposal brand templates",    state:"connected" },
    { app:"hubspot",    name:"HubSpot",    sub:"Client pipeline and CRM",     state:"connected" },
  ];
  const templates = [
    { name:"Tour Proposal · Links",   pages:16, fields:"Client, dates, courses, golfer & non-golfer rate, hotel" },
    { name:"Tour Proposal · Castle",  pages:18, fields:"Client, dates, courses, manor stay, transfers" },
    { name:"Itinerary · Day by day",  pages:9,  fields:"Daily tee times, hotels, transfers, dinners" },
    { name:"Final Confirmation Pack", pages:6,  fields:"Confirmed suppliers, payment summary, contacts" },
  ];
  const roles = [ { name:"Sales", count:3 }, { name:"Ops", count:2 }, { name:"Admin", count:1 } ];

  /* ---- logistics passengers (sample, drives lists / rooming / manifest) ---- */
  const passengers = {
    thompson:[
      { name:"Greg Thompson",  flight:"AA 292 · 22 Aug 14:05 DUB", room:"Single",  diet:"—",        in:true },
      { name:"Marcus Reilly",  flight:"AA 292 · 22 Aug 14:05 DUB", room:"Single",  diet:"Gluten free", in:true },
      { name:"Tom Bradley",    flight:"UA 23 · 22 Aug 12:40 DUB",  room:"Twin",    diet:"—",        in:true },
      { name:"Steve Okafor",   flight:"UA 23 · 22 Aug 12:40 DUB",  room:"Twin",    diet:"—",        in:true },
      { name:"Hank Whitmore",  flight:"DL 176 · 22 Aug 13:20 DUB", room:"Single",  diet:"Dairy free", in:true },
      { name:"Carl Jansen",    flight:"DL 176 · 22 Aug 13:20 DUB", room:"Single",  diet:"—",        in:true },
      { name:"Pete Sorrentino",flight:"AA 292 · 22 Aug 14:05 DUB", room:"Single",  diet:"—",        in:true },
      { name:"Dave Lindqvist", flight:"Not submitted",             room:"—",       diet:"—",        in:false },
      { name:"Rick Calloway",  flight:"Not submitted",             room:"—",       diet:"—",        in:false },
      { name:"Joe Petrakis",   flight:"Not submitted",             room:"—",       diet:"—",        in:false },
      { name:"Frank DeLuca",   flight:"Not submitted",             room:"—",       diet:"—",        in:false },
      { name:"Sal Moretti",    flight:"Not submitted",             room:"—",       diet:"—",        in:false },
    ],
  };

  /* ---- transport (coaches + executive fleet) and restaurants ---- */
  const transport = [
    { id:"clifford", name:"Clifford Executive Coaches", base:"Killarney", fleet:"49 + 33 seat", rate:"€640/day", avail:"Open",    type:"Coach" },
    { id:"barrons",  name:"Barron Luxury Transfers",   base:"Tralee",    fleet:"16 + 8 seat",  rate:"€480/day", avail:"Open",    type:"Coach" },
    { id:"ulster",   name:"Ulster Coachways",          base:"Belfast",   fleet:"33 seat",      rate:"€590/day", avail:"Limited", type:"Coach" },
    { id:"vclass",   name:"Shannon Executive · V-Class",base:"Shannon",  fleet:"Mercedes V-Class ×6", rate:"€420/day", avail:"Open", type:"Executive" },
  ];
  const restaurants = [
    { id:"oakroom",  name:"The Oak Room · Adare Manor", base:"Adare",     covers:"Up to 60", rate:"€145pp", avail:"Book ahead", type:"Fine dining" },
    { id:"packies",  name:"Packie's",                   base:"Kenmare",   covers:"Up to 30", rate:"€85pp",  avail:"Open",       type:"Bistro" },
    { id:"lobster",  name:"The Lobster Bar",            base:"Waterville",covers:"Up to 24", rate:"€70pp",  avail:"Open",       type:"Seafood" },
    { id:"vintage",  name:"Vintage Lahinch",            base:"Lahinch",   covers:"Up to 40", rate:"€78pp",  avail:"Open",       type:"Steak & links" },
  ];

  /* common supplier metadata keyed by id (contact, terms, spend, confirmation history) */
  const supplierMeta = {
    rcd:        { contact:{name:"Aoife Bell",   email:"bookings@royalcountydown.org", phone:"+44 28 4372 3314"}, terms:"50% on booking, balance 30 days out", spend:128400, tours:["anderson","thompson"], conf:["Confirmed Thompson tee times · 40m ago","Held Anderson on request · 12 May"] },
    ballybunion:{ contact:{name:"Sean Fitz",    email:"office@ballybuniongolfclub.com", phone:"+353 68 27146"},  terms:"Deposit per fourball, balance on day", spend:96250, tours:["murphy","chasing"], conf:["Held Murphy May times · 6d ago","Confirmed Chasing Jul · Jan 2026"] },
    waterville: { contact:{name:"Niamh Cronin", email:"reservations@watervillegolflinks.ie", phone:"+353 66 947 4102"}, terms:"Full green fee 14 days out", spend:41300, tours:["chasing"], conf:["Green fee invoice issued · 1h ago","Flagged outstanding · 1h ago"] },
    lahinch:    { contact:{name:"Mark Ryan",    email:"info@lahinchgolf.com", phone:"+353 65 708 1003"}, terms:"Deposit per fourball, balance on day", spend:73900, tours:["murphy","chasing","walsh"], conf:["Held Murphy + Walsh · 6d ago"] },
    adareh:     { contact:{name:"Ciara Walsh",  email:"reservations@adaremanor.com", phone:"+353 61 605200"}, terms:"30% deposit, balance 21 days out", spend:88000, tours:["anderson"], conf:["Anderson rooms confirmed · 8 May","Invoice €6,800 due · 5h ago"] },
    clifford:   { contact:{name:"John Clifford",email:"john@cliffordcoaches.ie", phone:"+353 64 663 1855"}, terms:"Net 14 after tour", spend:34200, tours:["chasing","anderson"], conf:["Chasing 49-seat confirmed · Feb 2026"] },
  };

  /* ---- Inbox: unified client + supplier comms ---- */
  const threads = [
    { id:"t1", party:"supplier", name:"Waterville Golf Links", tour:"chasing", subject:"Green fee balance — Chasing Scratch (3 Jul)", time:"1h ago", unread:true, needsReply:true,
      messages:[
        { dir:"in",  from:"Niamh Cronin · Waterville", time:"1h ago", body:"Hi, the green fee balance of €15,340 for the Chasing Scratch group on 5 July is still showing unpaid on our side. We need this settled before the date to release the tee sheet. Can you confirm payment this week?" },
      ],
      aiDraft:"Hi Niamh, thanks for the flag. I can see the invoice came through this morning, the balance of €15,340 is being processed today and you will have remittance by Thursday. Tee sheet for the 5th is locked our end. I will send the confirmation once it clears." },
    { id:"t2", party:"client", name:"Brian Walsh", tour:"walsh", subject:"Trip for 6 — 4 golfers, 2 non-golfers", time:"3h ago", unread:true, needsReply:true,
      messages:[
        { dir:"in", from:"Brian Walsh", time:"3h ago", body:"Hi, found you through a friend who did Ballybunion with you. Looking at September for 4 of us golfing plus my wife and her sister who don't play. They'd want a spa and the Cliffs of Moher. Lahinch and Doonbeg ideally. What would that look like?" },
      ],
      aiDraft:"Hi Brian, great to hear from you and thanks for the referral. September on the South West coast suits 4 golfers and 2 guests well. I'd pair Lahinch and Doonbeg for the golf, a spa stay at Dromoland, and a Cliffs of Moher day for your wife and her sister. I'll put a proposal together with golfer and non-golfer pricing and have it over to you tomorrow." },
    { id:"t3", party:"supplier", name:"Royal County Down", tour:"thompson", subject:"Tee times confirmed — Thompson (24 Aug)", time:"40m ago", unread:false, needsReply:false,
      messages:[
        { dir:"in", from:"Aoife Bell · RCD", time:"40m ago", body:"Confirming three fourballs for the Thompson group on 24 August, first tee 09:20. Caddies arranged through the North West pool. Looking forward to having them." },
        { dir:"out", from:"You", time:"30m ago", body:"Perfect, thank you Aoife. Rooming and transfers all set this end, see you on the 24th." },
      ], aiDraft:"" },
    { id:"t4", party:"client", name:"Karen Anderson", tour:"anderson", subject:"Deposit received — thank you", time:"6m ago", unread:false, needsReply:false,
      messages:[
        { dir:"in", from:"Karen Anderson", time:"Yesterday", body:"Deposit sent through today, $4,200. Excited for September, the team can't wait." },
        { dir:"out", from:"You", time:"6m ago", body:"Received with thanks Karen, that's the deposit confirmed. Branded gifts and single rooms are noted, I'll share the draft itinerary next week." },
      ], aiDraft:"" },
    { id:"t5", party:"supplier", name:"Adare Manor", tour:"anderson", subject:"Supplier invoice €6,800 due", time:"5h ago", unread:true, needsReply:true,
      messages:[
        { dir:"in", from:"Ciara Walsh · Adare Manor", time:"5h ago", body:"Friendly reminder the accommodation balance of €6,800 for the Anderson group falls due in 5 days. Let me know if you need the invoice resent." },
      ],
      aiDraft:"Hi Ciara, thanks, no need to resend, it's queued in the payout run for this week. You'll have remittance well inside the 5 days." },
  ];

  /* ---- automations (triggered sequences) ---- */
  const automations = [
    { id:"a1", name:"Post-booking itinerary", trigger:"Deposit paid + 10 days", action:"Send itinerary email to client", on:true, runs:42 },
    { id:"a2", name:"Deposit chase",          trigger:"Deposit unpaid after 7 days", action:"Send reminder to client", on:true, runs:18 },
    { id:"a3", name:"Supplier confirmation reminder", trigger:"Supplier outstanding 30 days out", action:"Notify ops + draft chase", on:true, runs:27 },
    { id:"a4", name:"Pre-trip concierge",     trigger:"14 days before arrival", action:"Countdown sequence + local touches", on:true, runs:9 },
    { id:"a5", name:"Post-trip review",       trigger:"Tour end + 2 days", action:"Send review request", on:false, runs:31 },
  ];

  /* ---- team (real names, ids, owner flag) ---- */
  const team = [
    { id:"michael", name:"Michael Hennessy", role:"Owner",       badge:"Admin", owner:true,  colour:"#356859" },
    { id:"gary",    name:"Gary O'Sullivan",  role:"Owner",       badge:"Admin", owner:true,  colour:"#9A6E3A" },
    { id:"philip",  name:"Philip Brady",     role:"Sales",       badge:"Sales", owner:false, colour:"#3F6F8F" },
    { id:"cormac",  name:"Cormac Devlin",    role:"Ops",         badge:"Ops",   owner:false, colour:"#7A5C8F" },
    { id:"shane",   name:"Shane Murtagh",    role:"Sales / Ops", badge:"Sales", owner:false, colour:"#7C9C6B" },
  ];

  /* ---- ownership: who runs each client / tour / proposal / thread ---- */
  const ownerMap = { murphy:"philip", chasing:"cormac", anderson:"shane", walsh:"philip", thompson:"cormac", delaney:"shane" };
  clients.forEach(c => c.owner = ownerMap[c.id]);
  threads.forEach(t => t.owner = ownerMap[t.tour] || "cormac");

  /* proposal funnel status: draft -> sent -> viewed -> accepted / declined */
  const propMeta = {
    "p-murphy":   { owner:"philip", status:"draft",    value:38800,  views:0, sentWhen:"" ,            updated:"Updated 2m ago" },
    "p-walsh":    { owner:"philip", status:"draft",    value:21400,  views:0, sentWhen:"" ,            updated:"Updated 3h ago" },
    "p-anderson": { owner:"shane",  status:"accepted", value:90400,  views:4, sentWhen:"Sent 12 May",  updated:"Accepted 14 May" },
    "p-thompson": { owner:"cormac", status:"accepted", value:64800,  views:5, sentWhen:"Sent 9 Apr",   updated:"Accepted 11 Apr" },
    "p-delaney":  { owner:"shane",  status:"viewed",   value:142800, views:2, sentWhen:"Sent 3d ago",  updated:"Viewed 1d ago" },
  };
  proposals.forEach(p => { const m=propMeta[p.id]; if(m){ p.owner=m.owner; p.status=m.status; p.value=m.value; p.views=m.views; p.sentWhen=m.sentWhen; p.updated=m.updated; } });

  /* ---- activity log: mixed human + AI + automation, attributed and timestamped ---- */
  const activity = [
    { who:"shane",   client:"anderson", text:"Logged deposit of $4,200",               time:"6m ago",   kind:"human" },
    { who:"ai",      client:"anderson", text:"Drafted deposit thank-you reply",         time:"6m ago",   kind:"ai" },
    { who:"ai",      client:"chasing",  text:"Drafted reply to Waterville green-fee chase", time:"1h ago", kind:"ai" },
    { who:"philip",  client:"murphy",   text:"Opened the proposal studio",              time:"2m ago",   kind:"human" },
    { who:"auto",    client:"thompson", text:"Flight-details nudge sent to 5 travellers", time:"5h ago", kind:"auto" },
    { who:"ai",      client:"walsh",    text:"Drafted reply to the enquiry",            time:"3h ago",   kind:"ai" },
    { who:"auto",    client:"walsh",    text:"Deposit chase scheduled",                 time:"3h ago",   kind:"auto" },
    { who:"cormac",  client:"chasing",  text:"Confirmed Dromoland and Doonbeg",         time:"Yesterday",kind:"human" },
    { who:"auto",    client:"anderson", text:"Itinerary email sent",                    time:"3d ago",   kind:"auto" },
    { who:"shane",   client:"delaney",  text:"Sent the 2027 proposal",                  time:"3d ago",   kind:"human" },
    { who:"cormac",  client:"thompson", text:"Moved Thompson to Confirmed",             time:"4d ago",   kind:"human" },
    { who:"michael", client:null,       text:"Reviewed the weekly numbers",             time:"Yesterday",kind:"human" },
  ];

  /* ---- invoices (in = client, out = supplier) ---- */
  const invoices = [
    { id:"INV-4821", party:"Anderson Corporate",     tour:"anderson", kind:"in",  amount:18000, status:"paid",        due:"Paid 6m ago" },
    { id:"INV-4822", party:"Chasing Scratch Society", tour:"chasing",  kind:"in",  amount:135200,status:"outstanding", due:"Due 15 Jun" },
    { id:"INV-4823", party:"Thompson Buddies Trip",   tour:"thompson", kind:"in",  amount:32400, status:"paid",        due:"Paid 2m ago" },
    { id:"BILL-2210",party:"Waterville Golf Links",   tour:"chasing",  kind:"out", amount:15340, status:"outstanding", due:"Overdue" },
    { id:"BILL-2211",party:"Adare Manor",             tour:"anderson", kind:"out", amount:6800,  status:"due",         due:"Due in 5 days" },
    { id:"BILL-2212",party:"Clifford Executive Coaches", tour:"chasing", kind:"out", amount:4480, status:"scheduled",  due:"Due 28 Jun" },
  ];

  /* ---- supplier payout queue ---- */
  const payouts = [
    { supplier:"Waterville Golf Links",  tour:"chasing",  amount:15340, due:"Overdue",     state:"due" },
    { supplier:"Adare Manor",            tour:"anderson", amount:6800,  due:"5 days",      state:"due" },
    { supplier:"Clifford Executive Coaches", tour:"chasing", amount:4480, due:"28 Jun",   state:"scheduled" },
    { supplier:"North West Caddie Pool", tour:"thompson", amount:5360,  due:"22 Jul",      state:"scheduled" },
    { supplier:"Dromoland Castle",       tour:"thompson", amount:20000, due:"22 Jul",      state:"scheduled" },
  ];

  /* ---- calendar blocks (real tour date ranges, 2026) ---- */
  const calendar = [
    { tour:"murphy",   m:4, d1:4,  d2:11, label:"Murphy · South West" },
    { tour:"chasing",  m:6, d1:3,  d2:10, label:"Chasing Scratch · South West" },
    { tour:"thompson", m:7, d1:22, d2:28, label:"Thompson · North West" },
    { tour:"anderson", m:8, d1:12, d2:18, label:"Anderson · North West" },
  ];

  /* ---- per-tour itinerary (day by day) ---- */
  const itineraries = {
    chasing:[
      { day:"Fri 3 Jul", course:"Arrival",        tee:"—",     transfer:"Shannon → Dromoland", meal:"Welcome dinner · Dromoland", caddies:"—" },
      { day:"Sat 4 Jul", course:"Ballybunion (Old)", tee:"08:40", transfer:"Coach · Clifford", meal:"Clubhouse lunch", caddies:"13 caddies" },
      { day:"Sun 5 Jul", course:"Waterville",     tee:"09:10", transfer:"Coast road",          meal:"The Lobster Bar", caddies:"13 caddies" },
      { day:"Mon 6 Jul", course:"Tralee",         tee:"10:00", transfer:"Coach · Clifford",    meal:"Group lunch",     caddies:"13 caddies" },
      { day:"Tue 7 Jul", course:"Lahinch",        tee:"08:20", transfer:"Coach · Clifford",    meal:"Vintage Lahinch", caddies:"13 caddies" },
    ],
    murphy:[
      { day:"Mon 4 May", course:"Arrival",        tee:"—",     transfer:"Shannon → Dromoland", meal:"Welcome dinner",  caddies:"—" },
      { day:"Tue 5 May", course:"Ballybunion (Old)", tee:"09:00", transfer:"Coach",            meal:"Clubhouse lunch", caddies:"2 per fourball" },
      { day:"Wed 6 May", course:"Lahinch",        tee:"09:30", transfer:"Coach",               meal:"Vintage Lahinch", caddies:"2 per fourball" },
    ],
    thompson:[
      { day:"Sat 22 Aug", course:"Arrival",        tee:"—",     transfer:"Dublin → Dromoland", meal:"Welcome dinner",  caddies:"—" },
      { day:"Sun 23 Aug", course:"Royal Portrush",  tee:"10:10", transfer:"Coach · Ulster",    meal:"Group dinner",    caddies:"3 fourballs" },
      { day:"Mon 24 Aug", course:"Royal County Down", tee:"09:20", transfer:"Coach · Ulster",  meal:"Late dinner",     caddies:"3 fourballs" },
    ],
  };

  /* ---- documents per tour ---- */
  const documents = {
    chasing:[ {name:"Itinerary v3.pdf", kind:"Itinerary", when:"Updated 2d ago"}, {name:"Rooming list.pdf", kind:"Rooming", when:"Updated 1w ago"}, {name:"Dromoland confirmation.pdf", kind:"Confirmation", when:"12 Jan"}, {name:"Clifford coach voucher.pdf", kind:"Voucher", when:"Feb"} ],
    thompson:[ {name:"Itinerary v1.pdf", kind:"Itinerary", when:"Updated 3w ago"}, {name:"RCD confirmation.pdf", kind:"Confirmation", when:"40m ago"} ],
    anderson:[ {name:"Proposal sent.pdf", kind:"Proposal", when:"12 May"}, {name:"Adare Manor hold.pdf", kind:"Confirmation", when:"8 May"} ],
  };

  window.GOLF = {
    FX, usd, eurFmt, usdFmt, money,
    courses, hotels, coaches, caddies, clients, feed, proposals,
    insights, finance, connectors, templates, roles, passengers,
    transport, restaurants, supplierMeta, threads, automations, team, invoices, payouts, calendar, itineraries, documents,
    activity,
    client: id => clients.find(c => c.id === id),
    course: id => courses.find(c => c.id === id),
    thread: id => threads.find(t => t.id === id),
    member: id => team.find(t => t.id === id),
    ppTotal: c => c.golfers*c.golferRate + c.nonGolfers*c.nonGolferRate,
  };
})();
