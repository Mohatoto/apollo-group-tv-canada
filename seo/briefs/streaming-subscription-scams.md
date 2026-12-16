# Brief: Fake Streaming Bill or Renewal Text? How to Spot a Scam

- URL: /guides/streaming-subscription-scams/ (drafted 2026-12-16, SimoLife ORDER-20261216; replacement topic approved by SimoLife after the motion-smoothing draft was BLOCKED on unreachable maker sources)
- Primary query family: "fake streaming subscription email", "account on hold scam text", "payment failed streaming scam", "subscription renewal scam canada", "how to report a scam text canada", "clicked a phishing link what to do".
- Intent: informational / safety. A reader has an unsolicited bill, renewal or "account on hold" message and wants to know if it is real, how to check it, and what to do if they already clicked or paid.
- Page purpose: signs (Government of Canada list), the stories fake bills tell (FTC), a comparison with how Apollo plans really work (live-site facts only), a no-click checking routine, a first-hour recovery table, Canadian reporting routes, prevention.

## Results read (web-search tool link list, 2026-12-16; not a Google SERP, positions not reported, no volumes claimed)
Query: "fake streaming subscription renewal email scam how to spot Canada". Results listed: Tom's Guide, Global News (2017 items), Bitdefender blog, Sonoma County DA, Allstate Identity Protection, Interac (www.interac.ca, not reachable from this session), Malwarebytes, U Winnipeg phishing page.
What they answer: generic warning signs, "go to the app yourself". What they miss for a Canadian reader: the Canadian reporting routes (CAFC online, 7726), the FCAC victim steps (bank, other companies, Equifax/TransUnion, fraud alert, written log) in one table by "what you gave away", and a check against how the reader's own service actually bills.

## Angle / information gain
Original three-check diagram; signs table (what you see -> what it means); "message says vs how Apollo plans work" table from live-site facts (no automatic renewals, Interac e-Transfer only, no card details collected, instructions in reply to your order, refund by email within 24 h); six-step no-click check; first-hour table by what was given away; reporting table.

## Overlap check
ordering-and-interac-payment: how to order and pay Apollo safely (pre-send checks, refunds, problems table). Its intent is "I am paying for my own order"; this page's intent is "I received a message I did not ask for". This page links to its #checks section for the safe way to renew and does not repeat the e-Transfer how-to. five-devices-one-account: login hygiene within the household only. No other guide mentions scams or phishing (git grep -i "scam|phish" on origin/main content/guides: only ordering-and-interac-payment, which mentions scams in its Autodeposit section and cites an Interac fraud page). No cannibalisation (inferred; no GSC data used).

## Links
Out: ordering-and-interac-payment (x3, incl. #checks), five-devices-one-account, /faq/, /refund-policy/.
In (reverse, one sentence each): ordering-and-interac-payment (problems table, suspicious e-Transfer email row), five-devices-one-account (login section bullet).

## Sources (all opened with WebFetch 2026-12-16, default User-Agent)
- canada.ca/be-scam-smart (published 2025-11-19, page details 2026-09-14)
- canada.ca CRA Scams and fraud campaign page
- canada.ca FCAC Financial basics: Fraud (2025-09-23)
- canada.ca FCAC Protect your financial information after a data breach (2025-12-01)
- consumer.ftc.gov How to recognize and avoid phishing scams (September 2022, US; labelled as US)
- Live site: FAQ (payment, card details, renewals), refund policy
Not reachable (WebFetch: host not allowed): getcybersafe.gc.ca, antifraudcentre-centreantifraude.ca, www.interac.ca, competition-bureau.canada.ca, ised-isde.canada.ca. No claim relies on them. No CAFC phone number is given because no reachable page states one.

## Rules applied
No channel/network/league/team names, no streaming brand named (the FTC sample is described as "a well-known streaming service"), no "official"/licensed/legality claims, no payment-security claims (the FAQ line "this website does not collect card details" is quoted as a fact about how payment works, not as a safety claim), no card logos. Service facts only from the live FAQ and refund policy. Byline: site default.

## Images
1. Hero: smartphone with generic "My Bank / FRAUD ALERT MESSAGE" text, RDNE Stock project, Pexels 7821766 (licence page read 2026-12-16: free to use, attribution not required; credited anyway). No real brand or logo visible. guides/streaming-subscription-scams/fraud-alert-text.{jpg,webp} 1200x675 (16:9 crop of the 3:2 original).
2. Original diagram content/guides/diagrams/scam-message-check.svg -> guides/streaming-subscription-scams/scam-message-check.{jpg,webp} 1200x675.

## Schema
Article (image 1200x675 + dates), BreadcrumbList, FAQPage (visible FAQ, 5 questions).

## Meta
Title: "Fake Streaming Bill or Renewal Text? How to Spot a Scam" (55 chars; brand suffix would exceed 60 so the build omits it).
Description (153): "A payment failed or account on hold message about your streaming plan? How to tell if it is fake, check it safely, and what to do if you clicked or paid." (no inner quotes: escaped quotes pushed the rendered length past the 160 test limit)
