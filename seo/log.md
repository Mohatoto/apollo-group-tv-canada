# SEO log

## 2026-11-27
- Drafted guide "Wi-Fi Extender or Mesh for Streaming TV: Which Is Better?" (/guides/wifi-extender-vs-mesh-for-streaming/). Question observed in Google results for "wifi extender vs mesh for streaming" and "do wifi extenders cut speed in half".
- Sources: NETGEAR, Best Buy Canada, D-Link, How-To Geek, TP-Link (opened 2026-11-27).
- Added sitemap and llms.txt entries and two contextual links (router-settings, wifi-vs-ethernet). Regression suite: 1064/1064 passed.
- Status: PR open, NOT merged. Independent review run 2026-11-27: source quotes re-verified, two wording fixes (D-Link "can be moved to different locations"; reasoning labelled), cost cited.

## 2026-12-02
- Drafted guide "Smart TV or Streaming Stick: Which Is Better?" (/guides/smart-tv-vs-streaming-stick/). Created seo/articles-plan.md (none existed) and seo/briefs/smart-tv-vs-streaming-stick.md.
- Sources (opened 2026-12-02): Best Buy Canada, Best Buy, Tom's Guide, Engadget, Samsung Newsroom ZA, Samsung Canada, LG USA (2 pages), Netflix Help, Roku (2 pages), Google Store Canada, Apple Canada.
- Original diagram (1200x800, jpg + webp). Sitemap and llms.txt entries added; contextual links from what-is-iptv, cutting-cable-checklist, wifi-vs-ethernet, fix-buffering. Built with GUIDES_DATE=2026-11-23 so older guides keep their dates.
- Regression suite: 1127/1127 passed. Status: PR open, NOT merged.

## 2026-12-06
- Published guide "TV App Slow or Crashing? How to Clear the Cache" (/guides/tv-app-slow-or-crashing/), ordered by the owner for 2026-12-06.
- Sources (opened 2026-12-06): Google TV Help (2 pages), Android Help, Sony Canada, Samsung Canada and Australia, LG Canada and USA, Amazon Fire TV help (read via Amazon's help mirror digprjsurvey.amazon.com, same node GJZBJS5B8VBCGQ48; amazon.com blocks automated reads), Roku Support Canada (2 pages), Apple Support.
- Original diagram (1200x675, jpg + webp). Sitemap and llms.txt entries added; contextual links from fix-buffering (step 1) and smart-tv-vs-streaming-stick (apps check). Built with GUIDES_DATE=2026-11-23 so older guides keep their dates.
- Regression suite: 1246/1246 passed.

## 2026-12-09
- Drafted guide "TV Sound Out of Sync? How to Fix Audio Delay" (/guides/tv-sound-out-of-sync/), SimoLife ORDER-20261209. Brief: seo/briefs/tv-sound-out-of-sync.md.
- Sources (opened 2026-12-09): Sony Canada, Roku Support (en-ca and global), Samsung Canada, Samsung Australia, Samsung US (soundbar), LG Canada, Amazon Fire TV help (via Amazon's help mirror digprjsurvey.amazon.com, node GRZKUFGWX49Z6SWC), Apple Support, Netflix Help, Popular Science.
- Original diagram (1200x675, jpg + webp). Sitemap and llms.txt entries added; reverse link from tv-app-slow-or-crashing (app-or-network section). Built with GUIDES_DATE=2026-11-23 so older guides keep their dates.
- Regression suite: 1304/1304 passed. Status: reviewed and merged (see review line below).
- SimoLife review (2026-12-09): all sources re-opened (Samsung CA/AU live; Samsung US, LG AE via stored copies). Fixed Sony source title and dropped its ambiguous "11/08/2026" date; Samsung Auto Delay wording to "optical (SPDIF)"; LG path confirmed as on-screen "Advanced Settings" (webOS 6+) and older "Additional Settings › AV Sync Adjustment" added with LG source; Netflix cable wording; Samsung US source date. Score 96/100. Regression 1304/1304. Merged to main.

## 2026-12-10
- YAHYA full-site audit (owner request). Live (Cloudflare trace, CA): all 24 sitemap URLs 200, unknown URL 404, apex/http redirect to https://www. 301, thank-you and 404 noindex. Firewall: CA/US/ID only, verified bots exempt; AI crawlers not blocked. Build reproduces HEAD; regression 1305/1305.
- Search Console (2026-12-10): 14 of 24 canonical URLs indexed; Discovered - not indexed: internet-speed-for-streaming, ordering-and-interac-payment, router-settings-for-streaming, streaming-data-usage, streaming-while-travelling, wifi-extender-vs-mesh-for-streaming; new-router, tv-app, tv-sound not yet reported.
- Bing: site was missing from Bing Webmaster Tools; added https://www.apollogrouptv.ca/ and added BingSiteAuth.xml for verification. IndexNow submitted all 24 URLs (HTTP 200).
- Brave: only 3 old pre-migration URLs indexed (apex /, /contact, /faq) with outdated titles/snippets; no submission tool exists, recrawl expected.
- Discover: 11 guides had no image of their own (shared og-image). Added an original 1200x675 diagram (jpg + webp) to each, built only from facts already in that guide; front-matter image, in-article figure, dateModified and sitemap lastmod set to 2026-12-10. No wording changed.
- Deployed 3a7f636 (Cloudflare cache purged; new images and BingSiteAuth.xml return 200 from CA). Bing Webmaster Tools: site verified (XML file), sitemap submitted 2026-12-10; IndexNow re-sent for the 11 updated guides (HTTP 200).
- Search Console: sitemap resubmitted, read 2026-12-10, 24 pages, Success. Indexing requested for tv-sound-out-of-sync, new-router-for-streaming, internet-speed-for-streaming, ordering-and-interac-payment, router-settings-for-streaming, streaming-data-usage, streaming-while-travelling, wifi-extender-vs-mesh-for-streaming. tv-app-slow-or-crashing already indexed.
- Next: deepen the 10 short guides (520-750 words, 0-1 sources) to the standard of the newer guides, with cited sources.
- Upgraded internet-speed-for-streaming (568 -> 1974 words): Netflix/YouTube/Disney+ comparison, household table, CRTC 50/10 objective and Measuring Broadband results, test method (BC Government guide, CIRA IPT, Fast.com). Sources opened 2026-12-10. Regression 1308/1308.
- Upgraded ordering-and-interac-payment (593 -> 1772 words): order checklist, how e-Transfer and Autodeposit work (Interac, Scotiabank), pre-send checks incl. recipient-name check and reference number, refund policy summary from the live site, troubleshooting table. Regression 1310/1310.
- Upgraded streaming-data-usage (614 -> 1499 words): Netflix per-hour settings table, Mbps-to-GB conversion with caveat, household monthly example, CRTC unlimited-data objective and 2018 usage, StatCan 2023 mobile average, Netflix mobile data settings. Regression 1311/1311.
- Upgraded streaming-while-travelling (643 -> ~1800 words): pre-trip checklist, captive-portal sign-in for Roku (Hotel & Dorm Connect) and Apple TV, hotspot fallback, mobile data (Netflix, StatCan), CRTC roaming guidance and $100 Wireless Code cap, Government of Canada public Wi-Fi advice. Regression 1315/1315.
- Upgraded choosing-a-plan (540 -> 1387 words): prices re-checked on live site 2026-12-10, cost per year, break-even vs cheapest mix of shorter plans (computed), who-each-plan-suits table, refund-policy and Interac checks, FCAC and Competition Bureau consumer advice. Regression 1317/1317.
- Upgraded five-devices-one-account (560 -> 1574 words): limit explained from live site, 2-5 screen speed table with margin, Wi-Fi sharing and Wi-Fi 6 (Wi-Fi Alliance), setup order incl. QoS (T-Mobile, NETGEAR), worked example, login hygiene (Get Cyber Safe), troubleshooting table. Regression 1323/1323.
- Upgraded wifi-vs-ethernet (665 -> 1551 words): comparison table, test-based verdict, device ports (Amazon, Apple), cable choice (Zyxel), alternatives table: powerline (TP-Link), MoCA (MoCA Alliance), mesh. Replaced a dead Leviton link before publishing. Regression 1326/1326.
- Upgraded fix-buffering (752 -> 1566 words): where-is-the-problem triage table, restart timings and network restart order (Netflix), Wi-Fi placement, device update paths (Roku/Fire TV/Apple TV per Netflix), load, what to tell your ISP, support details. Regression 1330/1330.
- Upgraded what-is-iptv (630 -> 1733 words): how segmented streaming and adaptive quality work (Apple HLS), managed vs over-the-internet IPTV (ITU definition, CRTC IPTV distributor data), comparison with cable and satellite, CRTC 2025 broadcasting shift, pros and cons. No channel names, no legality statements. Regression 1334/1334.
- Upgraded cutting-cable-checklist (724 -> 1710 words): household speed table, data (Netflix, Internet Code data-limit notice), devices and sound, contract checks, CRTC switching rights (no 30-day notice, TVSP Code price-change notice, Internet Code 24-month/15-day/45-day rules, CCTS), saving formula. llms.txt descriptions refreshed for the 10 upgraded guides. Regression 1339/1339. All 10 short guides now upgraded; final Google/Bing resubmission next.
- Final pings 2026-12-10: IndexNow (12 URLs incl. llms.txt, HTTP 200); Search Console indexing requested for what-is-iptv and fix-buffering (10 requests used today). Next check: Search Console Pages report in about a week for the 8 guides requested today.
- Quality-control pass 2026-12-10 (owner request, from cloud session): GitHub HEAD rebuilds identically; regression 1339/1339. Live via Cloudflare (CA trace + browser rendering): 24 sitemap URLs, sitemap/robots/llms.txt/BingSiteAuth/IndexNow key 200, unknown URL 404; robots.txt live = repo (managed robots adds nothing, AI bot blocking off); every page index,follow + max-image-preview:large, self canonical, one H1; all 16 guides have Article+FAQPage+BreadcrumbList, own 1200px image, 1778-3824 words. Fixed: /guides/ hub sitemap lastmod 2026-11-27 -> 2026-12-10 (hub gained guides 12-02..12-09). Search Console/Bing/Brave not re-checked here (no owner browser); today's indexing quota already used.
