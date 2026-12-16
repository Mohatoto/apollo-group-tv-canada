---
title: TV Not Showing 4K? How to Fix It, Step by Step
description: 4K TV but an HD picture? Check the video, your speed, the device, the HDMI cable, the TV input and any soundbar in between, in the fastest order.
published: 2026-12-11
updated: 2026-12-11
image: guides/tv-not-showing-4k/hdmi-cable.jpg
imageWidth: 1200
imageHeight: 675
---
If your TV is not showing 4K, one link in the chain from the video to the screen is holding it back: the video itself, your internet speed, the streaming device, the HDMI cable, a soundbar or receiver in between, or the TV's HDMI input and its 4K setting. Find out first whether your equipment can display 4K at all; that one check tells you whether to look at the hardware or at the stream.

This guide gives that check for each common device, the HDMI port and picture setting each TV maker asks you to change, and the order that finds the cause fastest. If the picture keeps pausing to load rather than looking soft, see [how to fix buffering](/guides/fix-buffering/) instead. If the picture is sharp but films look unnaturally smooth, that is the TV's motion smoothing: see [how to turn off motion smoothing](/guides/turn-off-motion-smoothing/).

<figure><img src="/guides/tv-not-showing-4k/hdmi-cable.webp" width="1200" height="675" alt="Close-up of a black HDMI cable with a gold-plated plug, the cable coiled behind it on a white surface" fetchpriority="high" decoding="async"><figcaption>An HDMI cable is one of six links a 4K picture passes through, and a common weak one. Photo: Srattha Nualsate, <a href="https://www.pexels.com/photo/close-up-shot-of-an-hdmi-cable-12997230/">Pexels</a> (Pexels licence).</figcaption></figure>

**Contents**

- [What does a 4K picture need?](#chain)
- [Is it your equipment or the video?](#equipment-or-video)
- [How do I check which resolution I am getting?](#check)
- [Which HDMI port and TV setting do I need?](#tv-settings)
- [Which HDMI cable do I need for 4K?](#cable)
- [What if a soundbar or receiver is in between?](#soundbar)
- [Why does the picture drop from 4K to HD?](#drops)
- [In what order should I check everything?](#order)
- [Frequently asked questions](#faq)

<h2 id="chain">What does a 4K picture need?</h2>

A 4K picture passes through six links, and every one of them has to support it. Roku puts it plainly: if even one device in the HDMI chain does not support HDCP 2.2, the copy-protection standard used for 4K video, the movie or show can only be viewed in a lower resolution, such as 720p or 1080p.

<figure><img src="/guides/tv-not-showing-4k/4k-chain.webp" width="1200" height="675" alt="Diagram of the six links of a 4K picture: the video made in 4K with app quality on Auto or High; internet of at least 15 Mbps for 4K apps (Apollo Group TV Canada recommends 25 Mbps or more); a 4K-capable streaming device set to Auto or 4K; a Premium High Speed HDMI cable; a soundbar or receiver with HDCP 2.2 and 4K pass-through if one is in between; and a TV HDMI input with HDCP 2.2 and its 4K or Enhanced setting on" loading="lazy" decoding="async"><figcaption>If any one link only handles HD, the whole picture drops to HD. Original diagram by Apollo Group TV Canada, based on the maker help pages listed in the sources.</figcaption></figure>

| Link | What it needs for 4K | Who says so |
| --- | --- | --- |
| The video | A title or stream made in 4K, with the app's quality on Auto or High | Sony, Roku |
| Internet | Device and app minimum: at least 15 Mbps for 4K. For Apollo Group TV Canada streams, our own recommendation is higher, 25 Mbps or more (see our [FAQ](/faq/)), which leaves headroom above that minimum; add it up for each screen watching 4K at the same time (our [internet speed guide](/guides/internet-speed-for-streaming/)) | Amazon, Netflix |
| Streaming device | A model that supports 4K, with its resolution on Auto or 4K | Amazon, Roku |
| HDMI cable | A Premium High Speed HDMI cable (or an Ultra High Speed one) | Roku, Sony, Apple |
| Soundbar or receiver | HDCP 2.2 and 4K pass-through on the input you use | Amazon, Roku |
| TV HDMI input | A port with HDCP 2.2, and the TV's 4K or enhanced setting turned on for that port | Sony, Samsung, LG, Apple |

The TV itself must be 4K, of course. Sony's rule of thumb: a TV with a resolution specification of 3,840 x 2,160 or higher can show 4K. A 4K streaming stick cannot add resolution to a 1080p TV; our guide on [smart TVs and streaming sticks](/guides/smart-tv-vs-streaming-stick/) covers that choice.

<h2 id="equipment-or-video">Is it your equipment or the video?</h2>

Answer this first, because it halves the search. If your device reports that the TV and everything between them can display 4K, the hardware is fine and the cause is the stream: the video, the app's quality setting or your speed. If the device cannot see 4K, no app setting will help.

Amazon's Fire TV help describes exactly this split. Its Audio/Video Diagnostics tool tests the maximum resolution and refresh rate the connected TV, soundbar or receiver can handle. If 4K is detected but what you watch is lower, check the stream, the TV's picture or input settings and the cable. If 4K is not detected, Amazon says it "can't be played with your current equipment setup".

| What you see | Most likely cause | Where to look |
| --- | --- | --- |
| The device offers no 4K option, or warns about HDCP or the HDMI connection | Cable, TV input, TV setting or a device in between | [TV settings](#tv-settings), [cable](#cable), [soundbar](#soundbar) |
| 4K is detected, but one title or channel looks like HD | That video is not in 4K | Try a title you know is in 4K |
| 4K is detected, but everything looks like HD | The app's quality setting or your speed | [Why the picture drops](#drops) |
| 4K works, then falls to HD during the evening | Your connection slowing down | [Why the picture drops](#drops) |
| 4K worked until you added a soundbar, receiver or switch | That new device | [Soundbar or receiver](#soundbar) |

<h2 id="check">How do I check which resolution I am getting?</h2>

Each platform reports it differently. These are the checks each maker publishes; menu names vary by model and software version.

| Device | Where to check | What it tells you |
| --- | --- | --- |
| Fire TV | Settings › Display & Sounds › Audio/Video Diagnostics (not on all Fire TV devices) | The maximum resolution, refresh rate, HDR and Dolby Vision your TV and devices support |
| Fire TV | Settings › Display & Audio (or Display & Sounds) › Display › Video Resolution, set to Auto | A notification appears if HDCP 2.2 is not detected on the HDMI connection |
| Roku | Settings › Display type | A message appears if you choose a 4K setting and HDCP 2.2 is not detected; an "HDCP Error Detected" message can also appear when you play 4K |
| Apple TV 4K | Settings › Video and Audio › Format | The resolution, frame rate and dynamic range in use (for example 4K SDR, 4K HDR or 4K Dolby Vision) |
| Apple TV 4K | Settings › Video and Audio › Check HDMI Connection | A 2-minute test of the HDMI cable connection to a 4K TV |
| Sony TV apps | Some apps show live picture information; Sony gives the Display button in the Netflix app (not on 2022 models) as an example | The resolution of what is playing now |

If your device tells you HDCP 2.2 was not found, go straight to the [TV input](#tv-settings) and the [cable](#cable). If everything reports 4K, skip to [why the picture drops](#drops).

<h2 id="tv-settings">Which HDMI port and TV setting do I need?</h2>

Two things trip up most 4K TVs: the device is in a port that does not carry 4K with HDCP 2.2, or the port's enhanced 4K mode is switched off.

**Use the right port.** Not every HDMI input on a 4K TV is equal. Sony notes that some 4K TVs only support HDCP 2.2 on select HDMI inputs. Apple gives the example of TVs that only support HDR on HDMI input 2 or 3. Look at the labels next to the ports: Amazon says ports labelled "HDCP 2.2", "UHD", "4K" or "MHL" typically support HDCP 2.2, and Roku advises that when only one input carries the "HDCP 2.2" label, you should assume the others do not. If there are no labels, the TV's manual lists them.

**Turn on the port's 4K mode.** Roku says some TVs need 4K and HDR turned on for each HDMI port, and LG and Samsung both set their enhanced mode port by port. Apple notes that the setting may not say 4K or HDR at all; it may be called something like Ultra, Deep or Enhanced. These are the names and paths each maker gives:

| TV | Setting name | Where the maker says to find it |
| --- | --- | --- |
| Samsung (2022 and newer) | Input Signal Plus, turned on for the port your device uses (Samsung describes it for HDR from connected devices) | Settings › All Settings › Connection › External Device Manager |
| LG (webOS 6.0 and later, 2021 to 2025 models; LG's Deep Color page labels this "webOS6.0 (2022)") | HDMI Deep Color, set to 4K | Settings › All Settings (⋮) › General › Devices › HDMI Settings |
| LG (older webOS models) | HDMI ULTRA HD Deep Color, set to On | Not given on LG's page; see the TV manual |
| Sony Google TV and Android TV | HDMI signal format, set to Enhanced format (exact wording varies by model) | Settings › External inputs (in the TV category) › HDMI signal format |
| Other makers | Look for Ultra, Deep or Enhanced in the HDMI or picture settings | The TV manual |

Change the setting only for the port your streaming device is in. LG warns that if a connected device does not support the enhanced mode, it may not work properly; if the device stops working properly after the change, turn the setting off again for that port. Sony adds that for its Enhanced format you need a Premium High Speed HDMI cable that supports 18 Gbps.

One more check on the TV itself: make sure its software is up to date, which Roku lists among its fixes. On models older than those in the table, the setting may have another name; the TV's manual lists it.

<h2 id="cable">Which HDMI cable do I need for 4K?</h2>

A cable that works perfectly for HD can still fail at 4K. Sony's error page for 4K media players lists a cable that "does not support a 4K signal" as one of three causes of the HDCP 2.2 error, and Roku says that a subpar cable on even one link of the chain may cause an HDCP 2.2 failure.

| Cable label | What it means for 4K | Source |
| --- | --- | --- |
| Premium High Speed HDMI Cable | Tested to support the full 18 Gbps bandwidth, for 4K products that may include 4K at 60 Hz and HDR; certified cables carry an anti-counterfeiting label with a QR code you can scan | HDMI Licensing Administrator |
| Ultra High Speed HDMI Cable | Introduced with HDMI 2.1, up to 48 Gbps; the name is on the certification label and the cable jacket. Apple recommends HDMI 2.1 cables with the "Compatible Dolby Vision" mark for Apple TV 4K | HDMI Licensing Administrator, Apple |
| High Speed HDMI Cable | Sony says it can carry 4K without the Enhanced format, such as 4K 30p video from a camera; Sony's 4K 50p/60p Enhanced format needs a Premium High Speed cable | Sony |
| No label | Unknown; test by swapping in a labelled Premium High Speed or Ultra High Speed cable (step 6 of the [check order](#order)) | Our advice |

The quickest cable test costs nothing: swap the cable for another one you know is Premium High Speed or Ultra High Speed, and try a different HDMI input. Sony suggests both. If you use a streaming stick that plugs straight into the TV, there is no cable to replace: Roku lists a Premium High Speed cable as a requirement except for its Streaming Stick, which plugs directly into the TV.

<h2 id="soundbar">What if a soundbar or receiver is in between?</h2>

<figure><img src="/guides/tv-not-showing-4k/tv-and-soundbar-wall.webp" width="960" height="640" alt="A flat-screen TV mounted on a white wall above a light wooden console with a long black soundbar on it" loading="lazy" decoding="async"><figcaption>When a soundbar or receiver sits between the streaming device and the TV, it becomes part of the 4K chain. Photo: yair elgazar, <a href="https://www.pexels.com/photo/a-flat-screen-tv-mounted-on-wall-over-a-wooden-console-6020432/">Pexels</a> (Pexels licence).</figcaption></figure>

If you plug your streaming device into a soundbar or receiver, and that into the TV, the picture passes through it. Amazon says the soundbar or receiver must be connected through an HDMI port with HDCP 2.2 that also supports 4K pass-through. Roku says every device in the chain between the player and the TV must support HDCP 2.2, and Apple adds that receivers often need a firmware update for HDR, after which you may need to enable enhanced HDMI in the receiver's settings.

The test is simple. Apple and Roku both suggest connecting the streaming device directly to the TV for a moment. If 4K appears, the soundbar or receiver (or the cable to it) is the weak link.

You do not have to give up your sound system if it cannot pass 4K. Roku's solution is two connections: plug the streaming device straight into an HDCP 2.2 input on the TV, and send the sound from the TV back to the receiver or soundbar through ARC (Audio Return Channel) or an optical (S/PDIF) cable. If the sound then runs ahead of or behind the picture, our guide to [TV sound out of sync](/guides/tv-sound-out-of-sync/) explains the fix.

The same applies to HDMI switches and splitters. Apple says they may interfere with the HDMI signal and suggests trying without them; Roku says a splitter must also support HDCP 2.2.

<h2 id="drops">Why does the picture drop from 4K to HD?</h2>

When the hardware reports 4K but the picture looks soft, the stream is usually the cause. Sony explains that the streaming app decides the resolution, and that it may show a higher resolution when the connection is fast and a lower one when the speed drops or becomes unstable, so that the video keeps playing instead of buffering. That is why the same title can look sharp in the morning and softer at 9 p.m.

Check these in turn:

1. **Is the video itself in 4K?** Roku points out that only certain shows are in 4K and HDR, even on a service that supports 4K, and Sony's first step is to make sure what you selected is actually streaming in 4K. Apollo Group TV Canada lists HD and 4K streaming; if one particular channel or title never looks sharper than HD while others do, the source is the likely cause, not your TV. Write to support@apollogrouptv.ca with the channel or title, the time, your device and what you see.
2. **Is the app's quality setting on Auto or High?** Sony notes that some apps let you preset a resolution and that a lower setting caps the picture. Leave it on Auto or the highest option.
3. **Is your speed high enough in the evening?** Amazon's Fire TV help lists at least 15 Mbps for 4K on its devices, and Netflix recommends 15 Mbps or higher for 4K. For Apollo Group TV Canada streams, our FAQ recommends 25 Mbps or more for 4K, above those minimums; add that up for each screen watching 4K at the same time (see our [internet speed guide](/guides/internet-speed-for-streaming/)). Test on the TV or on a phone held next to it.
4. **Is the Wi-Fi the bottleneck?** Amazon suggests moving the Fire TV closer to the router or using a wired connection with an Ethernet adapter, and Apple suggests making sure an Apple TV is on the 5 GHz or 6 GHz band. See [Wi-Fi or Ethernet for streaming](/guides/wifi-vs-ethernet/) for when a cable is worth it.
5. **Restart the router.** Sony suggests unplugging the modem or router for at least one minute, then letting it reconnect.

<h2 id="order">In what order should I check everything?</h2>

This order goes from the free, two-minute checks to the ones that cost money, and from the most common causes to the least.

1. Play a title you know is in 4K, with the app's quality on Auto or High.
2. Run your device's own check: Audio/Video Diagnostics on Fire TV, Display type on Roku, Format and Check HDMI Connection on Apple TV 4K.
3. If 4K is detected, test your speed on the TV in the evening and compare it with our recommendation of 25 Mbps for each screen watching 4K (the device and app minimum is 15 Mbps).
4. If 4K is not detected, move the streaming device to an HDMI port labelled HDCP 2.2, UHD or 4K.
5. Turn on that port's 4K or enhanced setting: Input Signal Plus (Samsung), HDMI Deep Color (LG) or HDMI signal format › Enhanced format (Sony).
6. Swap the HDMI cable for a Premium High Speed or Ultra High Speed one.
7. Connect the streaming device straight to the TV, bypassing any soundbar, receiver, switch or splitter.
8. Update the software on the TV, the streaming device and any receiver.
9. If nothing changes, contact the maker of the device that fails the direct-connection test; Sony says service may be required if the HDCP 2.2 error remains after these steps.

<span id="faq"></span>

## Frequently asked questions

### Why does my 4K TV only show 1080p?

Usually because one link between the video and the screen does not support 4K. Common causes are an HDMI port without HDCP 2.2, the port's 4K or enhanced setting turned off, an older HDMI cable, a soundbar or receiver in between, or a video that is not in 4K. Check your device's resolution report first.

### Do I need a special HDMI cable for 4K?

For 4K at 60 Hz with HDR, use a Premium High Speed HDMI Cable, which is tested for 18 Gbps, or an Ultra High Speed HDMI Cable. Roku and Sony both name Premium High Speed cables for 4K, and Apple recommends HDMI 2.1 cables for its Apple TV 4K. A cable with no label is worth swapping out as a test.

### What is HDCP 2.2 and how do I know if my TV has it?

HDCP 2.2 is the copy-protection standard used on HDMI for 4K and 4K HDR video. Look for an HDMI port labelled HDCP 2.2, UHD or 4K, or check the TV's manual. A Fire TV set to Auto resolution, or a Roku set to a 4K display type, warns you if it does not detect HDCP 2.2.

### Why does 4K work on some titles but not others?

Because not every title or channel is made in 4K, and the app chooses the resolution based on your connection. If one title stays in HD while others play in 4K, the source is the cause. If everything drops to HD at busy times, your speed is the likely cause.

### Why does my Fire TV show 1080p on a 4K Dolby Vision TV?

Amazon says a Fire TV sometimes streams at 1080p 60 Hz for smoother playback on a 4K TV that handles Dolby Vision only at 30 Hz, even though the TV may support 4K at 60 Hz in other formats. You can set 4K 60 Hz yourself under Settings › Display & Sounds.

## Sources

Opened and read on 2026-12-11.

- Amazon Fire TV help: [4K Ultra HD Not Working on Fire TV Devices](https://www.amazon.ca/gp/help/customer/display.html?nodeId=GCKWRQF6VWJYXQ3X) and [Watch Video in 4K Ultra HD on Your Fire TV Device](https://www.amazon.ca/gp/help/customer/display.html?nodeId=G201859000)
- Roku Support Canada: [Why is HDCP 2.2 important to playing 4K content?](https://support.roku.com/en-ca/article/230317588) and [Set up your Roku streaming player for 4K HDR](https://support.roku.com/en-ca/article/set-up-your-player-for-hdr)
- Apple Support (Canada): [About 4K, HDR, HDR10+, and Dolby Vision on your Apple TV 4K](https://support.apple.com/en-ca/102339) (published November 12, 2026) and [Change video settings on Apple TV 4K](https://support.apple.com/en-ca/guide/tv/atvb553e7afe/tvos)
- Sony Canada: [TV image quality is not 4K when streaming](https://www.sony.ca/en/electronics/support/articles/00280274) (article 00280274), [Error: Your TV's HDMI port is not compatible with your 4K Media Player](https://www.sony.ca/en/electronics/support/televisions-projectors/articles/00131724) (article 00131724), [4K HDR: Experience high quality picture with your 4K TV](https://www.sony.ca/en/electronics/support/articles/00245141) (shown as article 00245830) and [How can I watch 4K and HDR content from an HDMI device connected to my Android TV or Google TV?](https://www.sony.ca/en/electronics/support/articles/00141961) (shown as article 00142322)
- Samsung Canada: [Understanding HDR technology for Samsung TVs](https://www.samsung.com/ca/support/tv-audio-video/hdr-technology-for-samsung-tvs/)
- LG Canada (French): [Téléviseur LG webOS – HDMI Ultra HD couleur profonde](https://www.lg.com/ca_fr/soutien/soutien-aux-produits/depannage/help-library/cs-CT52001544-20154280938779/) (February 18, 2025; labels the new menu "webOS6.0 (2022)") and LG UK: [LG webOS TV – HDMI Ultra HD deep color](https://www.lg.com/uk/support/product-support/troubleshoot/help-library/cs-CT00008333-20154509119838/) (May 27, 2025)
- LG UK: [If You See Horizontal or Vertical Lines or Dots on Your TV Screen](https://www.lg.com/uk/support/product-support/troubleshoot/help-library/cs-CT00008333-20155465386370/) ("TVs Released from 2021 Through 2025 (webOS 6.0 or Later)") and LG: [webOS 6.0 announced for LG's 2021 smart TVs](https://www.lg.com/us/newsroom/media-entertainment/lgs-webos-6-0-smart-tv-platform-designed-for-how-viewers-consume-content-today) (January 7, 2021)
- Netflix Help Center: [Netflix-recommended internet speeds](https://help.netflix.com/en/node/306) (4K: 15 Mbps or higher)
- HDMI Licensing Administrator: [Premium HDMI Cable Certification Program](https://www.hdmi.org/spec/premiumcable) and [Ultra HDMI cables](https://www.hdmi.org/spec21sub/ultrahighspeedcable)
- Apollo Group TV Canada: [FAQ](/faq/) (speed for HD and 4K) and the [home page](/) (HD and 4K streaming)
