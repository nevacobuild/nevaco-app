// NEVACO BUILD: lawyer meeting checklist (questions only; ticks and notes live in Supabase table legal_checklist)
window.LEGAL_BRANCHES=[
{s:"Company",t:"Company, partners & ownership",fa:"ساختار شرکت و شرکا",
why:"Right now the split (my business partner 2/3, me 1/3) lives on a handshake. If someone leaves, gets sick, or you sell, paper decides — not memory.",
q:[
["Is NEVACO BUILD INC set up right for us (Ontario vs federal, share classes)? Do the shares actually match the split: my partner 2/3, me 1/3?",1],
["We need a shareholders' agreement: decision-making, who can sign contracts and spend money, deadlock, buy-out formula, death/disability, a partner leaving, non-compete.",1],
["Should each partner hold shares through a holding company (tax, asset protection, future sale)?"],
["Where can directors become personally liable: unpaid HST, payroll deductions, wages, and Construction Act trust funds?",1],
["Is our minute book, annual return and register of individuals with significant control up to date? Can your firm keep it?"]],
prep:["Articles of incorporation and corporation number","Minute book (if any) and who the directors / officers are","Written note of how profit and expenses are split today (partner 2/3, me 1/3)"]},

{s:"Contract",t:"Client contract — show ours",fa:"قرارداد با مشتری (قرارداد خودمون رو نشون بده)",
why:"Our estimate / quotation letters (e.g. Aurora laundry $8,900, Whitby bathrooms $22,000) are basically the contract today. One strong template set protects every job.",
q:[
["Here is our current estimate / quotation. Is it a binding contract as written? What is missing?",1],
["Consumer Protection Act: what must a home-renovation contract contain? Cooling-off period when we sign at the client's home? Rules if the final price goes above an estimate?",1],
["The new Consumer Protection Act, 2023 is passed but not in force yet. What will change for us, and can we write the template now so it's ready?"],
["Change orders: how do we make extras and changes enforceable (written, signed, priced before work)? What if the client approves by text or WhatsApp?",1],
["Deposits and payment schedule: any limit on deposit size? Milestone wording, late interest, our right to stop work if not paid?"],
["Hidden conditions (asbestos, knob-and-tube, mould, rot, structure): clause for extra cost and time."],
["Client-supplied materials: exclude warranty on materials and on delays they cause."],
["Permits: wording for who is responsible for permits and inspections."],
["Warranty: how long should our workmanship warranty be, and what can we exclude? Can we cap our liability with homeowners?"],
["Disputes: can we require mediation or arbitration with a homeowner, or is that unenforceable for consumers?"],
["Cancellation: client cancels after we've ordered materials or booked trades — what can we keep?"],
["Can we use project photos and the street address on our website, Instagram and HomeStars? What consent clause do we need?"],
["E-signatures (DocuSign, PDF signing) — valid for all our contracts?"],
["Commercial jobs (offices, retail, restaurants): should we use CCDC standard contracts instead of our own?"],
["Which templates should we have? (small job, large reno, commercial, change order, completion sign-off, warranty certificate)",1]],
prep:["Current quotation / estimate template (white letterhead + dark version)","2–3 real signed examples","Invoice template and any terms printed on it","Any job where a client argued about scope or price"]},

{s:"Getting paid",t:"Getting paid — liens & holdback",fa:"گرفتن پول، lien و holdback",
why:"The Construction Act changed on Jan 1, 2026 (prompt payment, adjudication, holdback release). The lien deadline is short — miss it and the security is gone.",
q:[
["Does the Construction Act (holdback, prompt payment, adjudication) apply to our homeowner renovations, or only to bigger / commercial work?",1],
["What changed for us on Jan 1, 2026 — 'proper invoice', annual holdback release? Do our invoices need new wording?"],
["Liens: exact deadline to register after we finish, cost, and process. When is it worth it on a house?",1],
["Trust rules: is client money trust money for our subs and suppliers? Do we need separate accounts or tracking per job?"],
["Unpaid client: our step-by-step — reminder, demand letter, lien, Small Claims (up to $50,000) or adjudication. Can you give us a demand-letter template?",1],
["Can we charge interest on late invoices, and at what rate must it be stated?"]],
prep:["List of any unpaid or disputed invoices with amounts and dates","Sample invoice","Payment terms used today (cash, cheque, e-Transfer, due on receipt)"]},

{s:"Subcontractors",t:"Subcontractors & workers",fa:"پیمانکارهای جزء و نیروها",
why:"We use licensed trades and subcontractors. If a sub has no WSIB, gets hurt, or does bad work, we can end up paying.",
q:[
["We need a subcontract template: scope, price, insurance, WSIB clearance, warranty back to us, no direct deals with our clients, safety.",1],
["WSIB: what are we responsible for if a sub doesn't have coverage? Do partners / owners need coverage?",1],
["Employee vs contractor: risk if CRA or WSIB says our 'contractors' are really employees?"],
["Can we pay subs only after the client pays us, or does prompt payment law stop that?"],
["Health & safety: when are we the 'constructor' under OHSA, and when do we have to file a Notice of Project?"],
["Non-solicitation and confidentiality for subs and future employees."]],
prep:["List of regular subs and trades","Their insurance and WSIB certificates if you have them","How subs are paid today (cash, e-Transfer, invoices?)"]},

{s:"Insurance",t:"Insurance & risk",fa:"بیمه و ریسک",
why:"Insurance is the backstop when a contract clause fails. The lawyer should tell you what limits clients' contracts and the law expect.",
q:[
["Is our liability insurance limit enough for residential and commercial? Do we need completed-operations, tools/equipment, vehicle, umbrella?"],
["We offer 'design & build'. Do we need professional liability (E&O) for design advice?",1],
["Should subs name NEVACO as additional insured?"],
["Builder's risk / course-of-construction insurance for big jobs — when?"],
["Anything I should never sign personally (personal guarantees on supplier accounts, leases)?"]],
prep:["Insurance policy and certificate","Any claim history"]},

{s:"Licences",t:"Licences, engineering & permits",fa:"مجوزها، مهندسی و پرمیت",
why:"I'm a P.Eng and Red Seal electrician — but the company is what clients hire. What the company itself needs is a separate question.",
q:[
["To advertise and do electrical work as a company, do we need an ECRA/ESA Licensed Electrical Contractor licence? Same for gas/HVAC (TSSA) and plumbing?",1],
["If I do engineering for our own jobs (structural, drawings), does the company need a PEO Certificate of Authorization? What's my liability?",1],
["'Build' and additions: at what point do we need a new-home builder licence (HCRA / Tarion)? What changes with the Homeowner Protection Act?"],
["Do any of our municipalities (Toronto, Vaughan, Mississauga, Barrie…) require a renovator business licence?"],
["Who is legally responsible when a permit was required but the homeowner said 'no permit'?"]],
prep:["P.Eng and Red Seal licence numbers","List of services on nevacobuild.ca"]},

{s:"Tax & money",t:"Tax, accounting & money flow",fa:"مالیات، حسابداری و جریان پول",
why:"Partly a lawyer question, mostly an accountant one — ask the lawyer how the structure affects tax and who they'd refer.",
q:[
["HST: we're not registered yet. When must we register, and what happens to past jobs where we did or didn't charge HST?",1],
["How should the split (partner 2/3, me 1/3) be paid out: salary, dividends, different share classes? Legal and tax side."],
["Construction businesses report subcontractor payments to CRA (T5018). Are we covered?"],
["Cash payments from clients: what records and receipts must we keep?"],
["Setting up now for a future sale of the business: holdco, keeping shares eligible for the capital gains exemption, clean books."],
["Can you refer an accountant who works with contractors, and coordinate with them?"]],
prep:["2026 revenue so far and number of jobs","Bank accounts used for the business","Expense tracker / bookkeeping method"]},

{s:"Disputes",t:"Disputes playbook",fa:"سناریوهای دعوا — سیستم برای همه شرایط",
why:"For each scenario ask: which clause protects us, what do we send, and when do we call you. This becomes our internal SOP.",
q:[
["Client refuses to pay the final invoice or holds back for 'deficiencies'.",1],
["Client adds work verbally, then refuses to pay for the extras."],
["Client unhappy with quality and threatens a bad review or posts a false one."],
["Client cancels mid-job after we've bought materials."],
["We damage the client's property, or someone is injured on site."],
["A sub walks off the job or their work fails inspection."],
["Hidden condition found (asbestos, mould) — stop work, who pays?"],
["One partner wants out, or partners disagree."],
["What should we send at the first sign of trouble — any standard notice letter?"]],
prep:["One or two real problem stories from past jobs"]},

{s:"Marketing",t:"Marketing, brand & data",fa:"مارکتینگ، برند و اطلاعات مشتری",
why:"The website, HubSpot, Meta Pixel, realtor referrals and reviews each carry small legal rules.",
q:[
["Realtor referral commission paid at signing: is it legal, and what disclosure do realtors and clients need?",1],
["Website: do we need a privacy policy and terms because of the contact form, HubSpot and Meta Pixel?"],
["Email/WhatsApp marketing and follow-ups: what does anti-spam law (CASL) require?"],
["Should we register 'NEVACO BUILD' and the logo as a trademark?"],
["Advertising claims ('licensed', 'insured', stats, before/after photos) — what must be true and provable?"],
["Who should legally own the domain, website, app and HubSpot — the company, not a person?"]],
prep:["nevacobuild.ca on your phone","Realtor referral email/PDF"]},

{s:"Lawyer & fees",t:"Working with this lawyer",fa:"کار با همین وکیل — هزینه و قدم بعدی",
why:"End the hour with a clear list of deliverables, prices and dates.",
q:[
["Flat fee for the full template package (client contracts, change order, subcontract, shareholders' agreement)? Or hourly — rate?",1],
["Do you handle construction AND corporate, or will you refer parts out?"],
["Collections and liens: flat fee per file?"],
["Monthly retainer for quick questions — does it make sense for us?"],
["Timeline: when can we have the first drafts?"],
["What should we send you after today?"]],
prep:["Budget you're comfortable with for the template package"]}
];
// Top questions if time runs short: [branch, question]
window.LEGAL_TOP=[[1,0],[1,1],[2,2],[0,1],[2,0],[1,3],[6,0],[5,0],[3,0],[9,0]];
