# Brief: How to Stop Your Smart TV Tracking What You Watch

- URL: /guides/smart-tv-privacy-settings/ (drafted 2026-12-18, SimoLife ORDER-20261218)
- Primary query family: "how to stop smart TV tracking", "turn off ACR smart TV", "smart TV privacy settings", "Samsung viewing information services off", "LG Live Plus turn off", "is my smart TV spying on me".
- Intent: informational / how-to. A reader with a smart TV wants to know what it collects and which settings to switch off on their brand.
- Page purpose: what is collected (ACR, voice, usage), why it matters (FTC VIZIO case), brand-by-brand switch table (Samsung, LG, Sony, Hisense, TCL, Panasonic), setup advice ("accept all"), limits (apps, 2020 Roku/Fire TV study), streaming sticks do not bypass the TV's ACR, Canadian Get Cyber Safe smart TV tips, step-by-step check, FAQ.

## Results read (web-search tool link list, 2026-12-18; not a Google SERP, positions not reported, no volumes claimed)
Query: "consumerreports.org how to turn off smart TV snooping features ACR" and "which.co.uk smart TV privacy settings turn off viewing data". Results listed: Consumer Reports (paywalled, 403 to WebFetch), Which?, CTV News, Fox News, The Markup (2023), Proton VPN blog, Yahoo syndications.
What they answer: brand menu paths. What they miss for a Canadian reader: Canadian government advice (Get Cyber Safe smart TV tips), the point that a streaming stick does not avoid the TV's own ACR (FTC VIZIO case lists streaming devices; Which? "doesn't matter where the signal is coming from"), the limits of the switches backed by a peer-reviewed study, and a one-page switch-name diagram.

## Angle / information gain
Original three-switch diagram (names per brand); brand table with ACR / ads / voice columns; "what the switch limits vs does not limit" table; stick/box section; Canadian advice; caveat that Which? paths are from a UK organisation and Canadian/older models may differ.

## Overlap check
`git grep -i "privacy|ACR|tracking|viewing data" content/guides` on origin/main c195e6e: no guide covers smart TV privacy or ACR. smart-tv-vs-streaming-stick covers speed, updates and home-screen ads (Engadget) and links here from its cost-and-ads section; router-settings-for-streaming covers guest networks and links here from #guest. Previous order article (streaming-subscription-scams) is about fake billing messages: no overlap. No cannibalisation (inferred; no GSC data used).

## Links
Out: smart-tv-vs-streaming-stick (x2), tv-app-slow-or-crashing, streaming-subscription-scams, router-settings-for-streaming#guest.
In (one sentence each): smart-tv-vs-streaming-stick (#cost), router-settings-for-streaming (#guest).

## Sources (all opened with WebFetch 2026-12-18, default User-Agent)
- which.co.uk "How to stop your TV spying on you" (Martin Pratt, 24 Sept 2026)
- ftc.gov VIZIO press release (6 Feb 2017)
- ftc.gov business blog "What Vizio was doing behind the TV screen" (Lesley Fair, 6 Feb 2017)
- ftc.gov-hosted PDF: Varmarken et al., "The TV is Smart and Full of Trackers", PoPETs 2020(2) (abstract read from the PDF text)
- canada.ca National Defence "Get Cyber Safe Gift Guide" (9 Dec 2019)
- en.wikipedia.org "Automatic content recognition"
Not reachable: crtc.gc.ca (403), www.consumerreports.org (403), www.priv.gc.ca (host not allowed), laws-lois.justice.gc.ca PIPEDA pages (403). No claim relies on them. No PIPEDA/OPC claims are made.

## Rules applied
No channel/network/league names; TV makers named only as in the Which? source; no "official"/licensed/legality claims; no payment claims; no claims about how Apollo apps behave. Byline: site default.

## Images
1. Hero: hand with TV remote, blurred smart TV home screen, Atlantic Ambience, Pexels 12956039 (licence page read 2026-12-18: free to use, attribution not required; credited anyway). No legible brand or logo. guides/smart-tv-privacy-settings/remote-and-smart-tv.{jpg,webp} 1200x675 (16:9 crop of the 3:2 original). Not used elsewhere on the site (grep for 12956039).
2. Original diagram content/guides/diagrams/three-switches.svg -> three-switches.{jpg,webp} 1200x675.

## Schema
Article (image 1200x675 + dates), BreadcrumbList, FAQPage (visible FAQ, 5 questions).

## Meta
Title: "How to Stop Your Smart TV Tracking What You Watch" (49 chars; brand suffix would exceed 60 so the build omits it).
Description (156): "Your smart TV can recognise what is on screen and use it for ads. Where to switch that off on Samsung, LG, Sony, Hisense, TCL and Panasonic, and the limits."
