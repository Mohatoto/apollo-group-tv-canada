---
title: TV Sound Out of Sync? Fix It on Samsung, LG, Sony, Roku
description: Sound early or late? Find which way it drifts, then follow the exact menu path to fix it on Samsung, LG, Sony, Fire TV, Roku, Apple TV or your soundbar.
published: 2026-12-09
updated: 2026-12-10
image: guides/tv-sound-out-of-sync/sound-sync-which-way.jpg
imageWidth: 1200
imageHeight: 675
---
When TV sound is out of sync, check whether it happens on everything or on one channel. If it is everywhere, see which way it drifts: sound that comes early is fixed by delaying the audio and turning off picture processing; sound that comes late is usually fixed by setting digital audio output to PCM and turning off Game Mode.

This guide shows how to tell which case you have, gives the menu paths each maker publishes, and explains why a soundbar or Bluetooth speaker so often causes the gap. If the app itself is slow or crashes, see [TV app slow or crashing](/guides/tv-app-slow-or-crashing/) instead.

**Contents**

- [Why is the sound on my TV out of sync?](#why)
- [Is it one channel or everything?](#scope)
- [Is the sound ahead of or behind the picture?](#which-way)
- [How much delay is too much?](#how-much)
- [Where is the audio delay setting on my TV?](#platforms)
- [What if you use a soundbar, receiver or Bluetooth?](#soundbar)
- [What are the most common mistakes?](#mistakes)
- [Frequently asked questions](#faq)

<h2 id="why">Why is the sound on my TV out of sync with the picture?</h2>

The picture and the sound take different paths through your equipment, and each path takes time. The TV spends time processing the picture, a soundbar or receiver spends time decoding surround formats, and a wireless link adds its own delay. When one path is slower than the other, you see lips move before or after you hear the words.

Sony's support page for its TVs lists the usual causes: a problem with the broadcast or source, a loose or poor connection, audio processing inside a soundbar or home theatre, surround formats such as Dolby Digital or DTS sent by an HDMI device, which can upset sync on the TV speakers of some 2019 and newer models, and Game Mode left on while watching TV. Samsung adds that streaming audio and video wirelessly "may transmit data less quickly and can cause audio sync delays".

<h2 id="scope">Is it one channel or everything?</h2>

Answer this before you touch any setting, because it decides where the fix is. Roku's help page suggests stopping playback and trying a different title, then playing something on a different device connected to the same TV. Netflix gives the same first check: see whether other shows have the problem before changing anything.

| What you notice | Most likely cause | What to do |
| --- | --- | --- |
| One channel or one title is out of sync; others are fine | That stream | Note the details and contact support (see below) |
| Every channel and title in one app is out of sync | The app or the device | Close the app, restart the device, then try another app |
| Everything on one device is out of sync | That device's audio settings | Follow the steps for that device below |
| Every device on the TV is out of sync | The TV, soundbar or receiver | Follow the TV and soundbar steps below |

If a single channel on Apollo Group TV Canada is out of sync while others play correctly, changing your TV settings would put every other channel out of step. Write to support@apollogrouptv.ca instead, with the channel name, the time you saw it, your device and whether the sound came early or late.

<h2 id="which-way">Is the sound ahead of or behind the picture?</h2>

Watch a news presenter or anyone speaking close to the camera for a minute. If you hear a word before the lips form it, the sound is ahead. If the lips move first, the sound is behind. The fixes are different, so this one observation saves a lot of trial and error.

<figure><img src="/guides/tv-sound-out-of-sync/sound-sync-which-way.webp" width="1200" height="675" alt="Decision diagram: if the sound comes before the picture, turn off motion smoothing and noise reduction and delay the audio; if the sound comes after the picture, set digital audio output to PCM, turn off Game Mode and compare with wired or TV speakers" loading="lazy" decoding="async"><figcaption>Decide which way the sound drifts before you change a setting. Original diagram by Apollo Group TV Canada, based on the maker help pages listed in the sources.</figcaption></figure>

### If the sound comes before the picture

Roku's advice is to turn off advanced video processing, such as motion smoothing or noise reduction, in the TV's picture or video settings. That processing makes the picture arrive later, so the sound gets ahead of it (our guide on [how to turn off motion smoothing](/guides/turn-off-motion-smoothing/) shows where each TV maker puts the setting). Then use the TV's A/V sync, audio delay or lip-sync setting to hold the sound back until it lines up.

### If the sound comes after the picture

Roku suggests setting the TV's digital audio output to PCM and turning off Game Mode if the TV has it. PCM means the TV sends plain, already-decoded sound, so the soundbar or receiver has less decoding to do. Sony warns that changing this setting may change the audio format, and Popular Science notes that PCM can cost you surround sound; switch it back if the sync does not improve.

As Popular Science points out, many devices can only delay the sound, not bring it forward. That is why late sound is usually fixed by removing a delay (PCM, Game Mode off, a wired connection) rather than by a slider.

<h2 id="how-much">How much delay is too much?</h2>

Less than you might think when the sound is early, and more than you might think when it is late. ITU-R BT.1359-1, the broadcast recommendation on sound and picture timing, reports that on average viewers detect an error at about 45 ms when the sound leads the picture and about 125 ms when it lags, and find it unacceptable beyond about 90 ms leading and 185 ms lagging.

Video is made of frames, so it helps to count in frames. One frame lasts 41.7 ms at 24 frames per second (film), 33.3 ms at 30 and 16.7 ms at 60. The same threshold is therefore a different number of frames: sound one frame early is under the 45 ms detection threshold at 24 or 30 frames per second, while sound three frames late at 30 frames per second (100 ms) is still under the 125 ms threshold for late sound. For film, the recommendation cites an older one, ITU-R BR.265, which asks for picture and sound to line up within half a frame: about 22 ms at 24 frames per second.

<figure><img src="/guides/tv-sound-out-of-sync/sound-sync-frames.webp" width="1200" height="675" alt="Diagram: three frame strips for 24, 30 and 60 frames per second. ITU-R BT.1359-1 thresholds in frames: sound late, detectable at 3.0, 3.8 and 7.5 frames and beyond acceptable at 4.4, 5.6 and 11.1 frames; sound early, detectable at 1.1, 1.4 and 2.7 frames and beyond acceptable at 2.2, 2.7 and 5.4 frames" loading="lazy" decoding="async"><figcaption>The same millisecond thresholds, counted in frames. Original diagram by Apollo Group TV Canada, from ITU-R BT.1359-1 (1998); the frame counts are our arithmetic.</figcaption></figure>

In practice: early sound is the direction to fix first, because a small gap is already visible. When you adjust an A/V sync or audio delay setting, move it in the smallest steps the menu allows and check a close-up of someone speaking after each step.

<h2 id="platforms">Where is the audio delay setting on my TV?</h2>

Every maker names and places the setting differently. These paths come from each maker's help pages; menus vary by model, year and software version.

| Device | Setting to adjust | Menu path the maker gives |
| --- | --- | --- |
| Samsung (2022 and newer) | Digital Output Audio Delay (HDMI eARC or optical only) | Settings › All Settings › Sound › Expert Settings |
| Samsung (2021 and older) | Auto Delay (optical only) | Settings › Sound › Expert Settings |
| LG | Match Screen and Sound (AV Sync Adjustment on 2020 and older) | Settings › Sound › Advanced Settings (Additional Settings on 2020 and older) |
| Sony Google TV and Android TV | A/V sync; Digital audio out | Settings › Display & Sound › Audio output |
| Fire TV | AV Sync Tuning | Settings › Display & Sounds › Audio › AV Sync Tuning |
| Apple TV | Audio Format; Wireless Audio Sync | Settings › Video and Audio |
| Roku and other TVs | A/V sync, Audio delay or Lip-sync | Usually in the TV's Settings › Audio menu |

### Samsung

Samsung's Canadian page lists Digital Output Audio Delay under Settings › All Settings › Sound › Expert Settings on 2022 and newer TVs, and says it is available only with HDMI eARC or optical (SPDIF) connections. On 2021 and older models the equivalent is Auto Delay, which works only over an optical (SPDIF) connection. Samsung's Australian help page adds that if the sound plays ahead of the picture, you move the slider to the right to increase the delay. The same Expert Settings menu has Reset Sound if you want to undo your changes.

### LG

LG's Canadian help page gives Settings › Sound › Advanced Settings › Match Screen and Sound. Choose the output you use (TV Speaker or External Speaker), then move toward minus to bring the sound forward or toward plus to delay it. LG says the closer the value gets to 60, the more the sound is held back. On TVs from 2020 and earlier (webOS 5.0 or earlier), another LG help page gives Settings › All Settings › Sound › Additional Settings › AV Sync Adjustment instead. The Bypass option applies no delay, and LG notes the sound may then run slightly ahead of the picture. For a connected device, LG suggests setting that device's audio output to PCM, or the TV's HDMI Input Audio Format to PCM if the device cannot be changed.

### Sony Google TV and Android TV

Sony's page separates the two cases. When the sound plays before the video, Sony lists setting A/V sync to Off, Pass through mode to Auto, eARC to Off and digital audio out to PCM, one at a time. When the sound comes after the video, it lists Digital audio out set to PCM and A/V sync set to Auto or On. On the TV's own speakers, Sony suggests changing the source's audio format to PCM and choosing a sound mode other than Dolby Audio.

### Fire TV

Amazon's help page gives Settings › Display & Sounds › Audio › AV Sync Tuning. A ball bounces on screen with a tone and a flash: move right if the tone plays before the flash, left if it plays after, and press Select to apply. Amazon notes the slider is not available on all Fire TV smart TVs, and that home theatre setups use Lip Sync Tuning instead.

### Apple TV

Netflix's help page for Apple TV 4 and Apple TV 4K suggests Settings › Video and Audio › Audio Format › Change Format, choosing Dolby Digital 5.1, and trying Stereo if the problem continues. If you play sound through the TV or receiver and a wireless speaker at the same time, Apple's guide gives Settings › Video and Audio › Calibration › Wireless Audio Sync, which uses an iPhone to line the speakers up.

### Roku

Roku's help page on out-of-sync sound tells you to look in your TV's audio settings for an A/V sync, Audio delay or Lip-sync option, and to apply the before-or-after fixes above. If only one streaming device is affected, Roku suggests restarting it.

<h2 id="soundbar">What if you use a soundbar, receiver or Bluetooth?</h2>

<figure><img src="/guides/tv-sound-out-of-sync/tv-and-soundbar.webp" width="960" height="659" alt="A large flat-screen TV on a dark low cabinet with a long soundbar placed in front of it" loading="lazy" decoding="async"><figcaption>A TV with a soundbar in front of it: the soundbar decodes the sound itself, so it is the first place to look when the sound runs late. Photo: Pittigrilli, <a href="https://commons.wikimedia.org/wiki/File:Samsung_TV_UE55F9000_with_Sonos_soundbar.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption></figure>

External audio is the most common reason for a gap. Sony notes that when a soundbar or home theatre is connected, the delay comes from processing in that equipment, not from the TV speakers, and that the A/V sync or audio delay setting on a home theatre or soundbar typically runs from 0 ms to about 250 ms.

- **Adjust the soundbar, not only the TV.** Samsung's soundbar page says to press Sound Control or Audio Sync on the soundbar remote and adjust until the sound matches; it adds that the sync feature does not work when the soundbar's source is Bluetooth or USB.
- **Check the cables.** Netflix suggests checking that HDMI or optical cables are fully plugged in, reversing the cable ends or trying a different cable.
- **Plug the source into the soundbar.** If your soundbar has an HDMI input, Sony suggests connecting the external device to the soundbar instead of the TV, so the sound no longer makes a round trip.
- **Treat Bluetooth with caution.** Samsung says no setting fixes sync with Bluetooth or wireless speakers. Compare with the TV speakers: if the gap disappears, the wireless link is the cause.

### Which delay setting works on which connection?

The connection decides which slider you can use. Samsung's TV and soundbar pages each name the connections their sync settings work with; put side by side, they give this matrix.

| Your audio connection | Samsung TV, 2022 and newer: Digital Output Audio Delay | Samsung TV, 2021 and older: Auto Delay | Samsung soundbar: Audio Sync | What to try first |
| --- | --- | --- | --- | --- |
| HDMI eARC | Yes | No (optical only) | Yes | The soundbar's Audio Sync, or the TV's delay, not both |
| HDMI ARC (not eARC) | Not listed (eARC or optical only) | No (optical only) | Yes | The soundbar's Audio Sync |
| Optical (SPDIF) | Yes | Yes | Yes | Either one, changed one at a time |
| Bluetooth | No | No | No: sync does not work when the source is Bluetooth | A wired connection; Samsung says no setting fixes Bluetooth sync |

Read it from the left: find your connection, then use the first setting marked Yes. A "Yes" in the soundbar column is our reading of Samsung's note that its sync feature does not work with Bluetooth or USB sources; Samsung does not list the other sources one by one. Other brands name their settings differently, so check the maker sections above for LG, Sony and Fire TV.

<h2 id="mistakes">What are the most common mistakes?</h2>

- **Changing settings for one bad channel.** If only one channel or title is off, the stream is the issue; adjusting the TV puts everything else out of step.
- **Adjusting the TV and the soundbar at the same time.** Change one setting, test for a minute, then move to the next.
- **Leaving Game Mode on.** Sony and Roku both suggest turning it off for TV; Sony says to keep it on for games only.
- **Forgetting to undo changes.** If a setting does not help, put it back before trying the next one, or use the TV's sound reset.
- **Blaming the connection.** A slow internet connection makes video pause to load; it does not usually shift the sound. For pauses, see [how to fix buffering](/guides/fix-buffering/).

If several apps on an older TV misbehave, the TV itself may be the limit; our guide to [smart TV or streaming stick](/guides/smart-tv-vs-streaming-stick/) shows how to check.

<span id="faq"></span>

## Frequently asked questions

### Why is only one channel out of sync?

When other channels play correctly, the delay is most likely in that channel's stream, not in your TV. Leave your settings as they are and report it to support with the channel, the time and your device.

### Why did my TV sound go out of sync after I connected a soundbar?

The soundbar takes time to decode the sound. Adjust the audio sync setting on the soundbar, set the TV's digital audio output to PCM, or plug the source into the soundbar if it has an HDMI input.

### Can I fix Bluetooth audio delay on my TV?

Often not completely. Samsung says no setting fixes sync with Bluetooth or wireless speakers. Wired speakers, the TV speakers or a soundbar connected by HDMI avoid the wireless delay.

### Why can't I find Digital Output Audio Delay on my Samsung TV?

It depends on the year and the connection. Samsung lists Digital Output Audio Delay on 2022 and newer TVs, only for HDMI eARC or optical. On 2021 and older models the equivalent is Auto Delay, which works only over optical.

### Does restarting the TV help with audio sync?

It can. Netflix suggests unplugging a smart TV, pressing the power button once and waiting 1 minute, or leaving it unplugged for 3 minutes, then trying again.

### Will setting audio output to PCM lower the sound quality?

It can change the audio format, so you may lose surround sound. If PCM does not fix the sync, switch back.

## Sources

All sources were opened on 9 December 2026; the Samsung TV and soundbar pages were opened again on 10 December 2026 for the connection matrix, and ITU-R BT.1359-1 was opened on 10 December 2026 for the thresholds. Soundbar photo: Pittigrilli, Wikimedia Commons, CC BY-SA 4.0.

- Sony Canada: [There is an audio delay on my TV, or the audio and video are out of sync](https://www.sony.ca/en/electronics/support/audio-video/articles/00026069)
- Roku Support Canada: [Why is sound from my Roku Streambar out of sync with the picture?](https://support.roku.com/en-ca/article/360037246034) (last updated 18 June 2026)
- Samsung Canada: [Discover the available sound settings for your Samsung TV](https://www.samsung.com/ca/support/tv-audio-video/sound-settings-for-your-samsung-tv/) (updated 13 November 2025) and Samsung Australia: [Audio Delays on your Samsung TV](https://www.samsung.com/au/support/tv-audio-video/Audio-delay-on-tv) (8 December 2025)
- Samsung US: [Samsung soundbar is out of sync with the TV](https://www.samsung.com/us/support/troubleshoot/TSG10002313/) (page dated 23 May 2024)
- LG Canada: [Lip Sync Issues (asynchronous sound)](https://www.lg.com/ca_en/support/product-support/troubleshoot/help-library/cs-CT20098005-1399374324873) (18 April 2024) and LG: [If the video and audio are not syncing on particular channels](https://web.archive.org/web/20251007221407/https://www.lg.com/ae/support/product-help/CT20076005-20153218948902) (no date shown; archived copy, LG has removed the page)
- Amazon: [Audio Is Out of Sync on Your Fire TV Device](https://www.amazon.com/gp/help/customer/display.html?nodeId=GRZKUFGWX49Z6SWC) (no date shown)
- Apple Support: [Use Apple TV to play audio throughout your home](https://support.apple.com/en-ca/guide/tv/atvb50fb1c50/15.0) (no date shown)
- Netflix Help: [Netflix audio is out of sync](https://help.netflix.com/node/100780) (no date shown)
- ITU-R: [Recommendation BT.1359-1, Relative timing of sound and vision for broadcasting](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1359-1-199811-I!!PDF-E.pdf) (November 1998; opened 10 December 2026)
- Popular Science: [How to fix the annoying audio delay on your soundbar](https://www.popsci.com/story/diy/fix-audio-delay-soundbar-tv/) (published 25 August 2020, updated 2 November 2022)
