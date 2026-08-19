# Clubcast blueprint

This is the intended artefact: a product blueprint, plus questions and recommended answers.

A phone prototype was built in this branch before this document existed. Treat that code as a sketch of one possible MVP, not as the spec. The decisions below are what should drive the next build.

---

## What is Clubcast?

**Question:** What are we actually making?

**Answer:** Two things we sell as one offer.

1. **A casting kit** to the club — mixer, mics, **three** headphones (two callers + one for a player interview).
2. **An app** — the club creates its casting account; anyone who cares about that club downloads Clubcast, **taps the club, and listens**.

The kit is the SEN desk. The app is the dial. Members never see the mixer. Callers never need a second app.

**Working one-liner:** *Buy the bag. Tap your club. Hear the call.*

---

## Who is it for?

Three roles, in order of whose problem we solve first:

| Role | Job | Why they care |
| --- | --- | --- |
| **Presenter** | Call the game, preview, or wash-up from a phone | No mixer, no encoder, no van |
| **Member / parent / player overseas** | Hear *their* club, not a generic stream | Connection when they cannot attend |
| **Club admin** | Give the club a station, control who can go live | Retention, reach, a bit of pride |

The paying customer is the **club** (they buy the kit). The daily user is the **listener** (free app, tap the club). The Saturday operator is the **caller**.

---

## How the product is supposed to work

This is the loop we should design to, nothing more clever.

**Club (once)**  
Buys the casting kit. Opens Clubcast → **Create club** (name, sport, colours, who can go live). That is the club’s casting account. One station per club.

**Callers (Saturday)**  
Unpack the bag. Two commentators on mics 1–2 and headphones 1–2. Channel 3 + headphone 3 stay muted until they grab a player. USB into the club phone. **Go live.**

**Members (anytime a show is on)**  
Download Clubcast. Find *their* club (search, invite link, or “clubs near me”). **Tap it.** Audio starts. Same as picking a station, not joining a Zoom.

If the club is not on air, the app says so — next game, last call, “we’ll be live Saturday 2pm.” Push when they go live, if the listener has that club saved.

One app, two faces: **Studio** (club login) and **Listen** (everyone else). Do not ship two apps.

**Open:** Are we selling to individual clubs, to associations (e.g. a netball association with 40 clubs), or to a stats/club-ops product that already has those clubs?

---

## The job to be done

When a member cannot get to the ground, they still want the *feel* of being there: the score, the weather, the names, the groan after a missed shot.

When a club has a volunteer who can talk, they want that voice to reach more than the twenty people within earshot of the hill.

Clubcast wins if Saturday afternoon audio from Court 1 or the far wing is easier than Facebook Live, clearer than a group chat voice note, and closer to a SEN call than to a speakerphone.

---

## The kit: SEN in a bag

**Question:** Boss wants to sell headphones, mics, and a mixer; the phone is the transmitter to club members. Is that the product?

**Answer: yes — and the sellable unit is now specific.** Club buys a bag: mixer, mics, **three headphones**. Members do not buy anything except the free download. They tap the club’s cast and listen.

Split Clubcast into two jobs or the business gets confused:

| Job | What it is | If we skip it |
| --- | --- | --- |
| **Capture** | Mics + mixer + headphones at the ground | The app is Facebook Live with extra steps and worse wind |
| **Distribute** | Phone as codec → members’ phones / car stereos | The kit is a Store DJ shopping list with no Saturday audience |

The kit is how we steal the *feeling* of SEN. The app is how Nan in the car actually hears Q3.

### Bluetooth — where it belongs

Treat input and output as different problems. “Link everything with Bluetooth” sounds simple and will fail outdoors.

| Path | Bluetooth? | What to do instead |
| --- | --- | --- |
| **Mics → mixer** | Optional, if they are *wireless mics* (Rode / similar 2.4 GHz), not phone Bluetooth | XLR or those mics’ own dongle into the mixer |
| **Mixer → phone (the program / on-air feed)** | **No.** Phone Bluetooth is late, lossy, and drops when someone walks behind the scoreboard | **USB-C audio** (USB class-compliant mixer). iPhone needs a proper USB-C or Lightning interface path, not HFP “headset” mode |
| **Presenter headphones** | Possible, not first | **Wired from the mixer’s headphone jack.** Callers must hear themselves and each other with near-zero delay. BT latency makes people shout and clip |
| **Member listening in the car / AirPods** | **Yes. This is the Bluetooth that matters.** | Clubcast app (or PWA) → phone → car BT / headphones. That is how the SEN habit shows up on the drive home |

So: **wireless where it is already solved (mics, listener’s car). Cabled where latency is the product (program feed and caller cans).**

### Do not become a hardware factory in season one

Selling “a set” can mean three very different companies:

1. **Curated kit** — pick proven parts, Clubcast-brand the case and a setup card, sell as one SKU. Low inventory heroics.
2. **White-label OEM** — our logo on a Chinese mixer/headset bundle. Fine once 20 clubs have proven the workflow.
3. **Custom electronics** — our own mixer board. That is a different startup. Not this one.

**Recommend: (1) now.** A Clubcast Match Day Kit is a bill of materials + in-app “kit connected” check + support number. Margin sits on the **season subscription**; the bag is how the secretary says yes. Hardware support will eat you if the first SKU is no-name Bluetooth mics that will not pair at quarter time.

### What is actually in the bag

Altitude: **simple / semi-pro**, not a broadcast truck and not a $40 desktop mic.

**Club kit (the SKU the boss is picturing)**

Same shape as below — two dynamics, two cans, USB mixer, case — but **do not spec Shure and RØDECaster for a normal club**. The money-smart build is **~$650–800** (P4 + three XM8500s + three budget cans + existing USB-C phone). Detail under “Optimal devices when the club is broke.”

**Pocket (prove the software)** — one dynamic mic into the phone, Clubcast app, no mixer. Use this for the first test calls. Do not lead the sales story with it.

**Not in v1** — broadcast delay units, ISDN codecs, guest Bluetooth talkback, club-song music beds (licensing), a custom Clubcast-branded DSP mixer.

Two mics is not a nice-to-have if we are selling the SEN feeling. **The kit exists so a club can do two-voice commentary.** The app must accept a single USB stereo/program feed from the mixer (the mixer sums the two mics). We do not need two phones for two callers.

### How match day should feel

1. Open the case on the hill / in the box.
2. Two XLRs in, two cans on, phone docks on USB, levels at “unity” as marked.
3. Open Clubcast → **Go live**. Members get “Magpie Radio is on air.”
4. Mixer does radio things (his mic, her mic, a bit of crowd if they aim a third channel at the outer). Phone only transmits.
5. Pack up at the siren. Same bag next week.

If any step needs a producer who has used Pro Tools, the kit is too clever.

### Commercial shape

- **Kit:** once (or financed over a season). Sold to the club, not to every member.
- **Clubcast:** seasonal subscription for the station, members, recording window, “we’re live” texts.
- Optional: association buys twenty kits + twenty stations.

The kit is the demo that sits on a trestle table at a club expo. The app is the thing that still bills in July.

**Open:** retail price band for the bag (e.g. ~$800 vs ~$2,000 AUD), and whether the first ten kits are gifted to beachhead clubs to learn support pain before we scale hardware.

### Viable kit for two club members

Two people, not an engineer. Sitting at a folding table or in the box. Cold hands. No wall power. They should be able to unpack, go live, and call the game without a group chat to a nephew who “knows audio.”

**Yes: physical mixer, physical mics, physical cans, one USB cable to the phone.** That is the simple setup, not the hard one. Bluetooth on the *program* path is what makes Saturday fragile. The mixer is the SEN desk. The cable is how Clubcast hears that desk. After **Go live**, they should not touch the phone until the siren.

#### Why the cable + mixer is easier than wireless-everything

- Two voices need **two faders and two mute buttons** they can hit without looking. That is a mixer, not an iPhone Control Centre.
- Callers must hear themselves **now**. Mixer headphone amps do that. Phone Bluetooth monitoring is late; people shout and clip.
- iPhones are stingy USB hosts. A mixer that has **its own batteries** and a **separate USB data port** does not brown-out when you plug the phone in.
- One labelled USB-C lead is a checklist item. Four Bluetooth pairings in a windy car park is a support business.

Wireless mics can come later (into the mixer, not into the phone). Do not start there.

#### Recommended SKU: “Club desk”

The P4 is the right mixer for this SKU because it already has **four XLRs and four headphone jacks**. Three cans is not a special order; channel 3 is the interview channel, taped **GUEST**, muted until a player sits down.

- Runs on **AA batteries** (or a USB power bank on its *power* port)
- **Two USB-C ports** — one data to the phone, one power. Phone is not trying to feed the mixer
- Class-compliant USB → iPhone / Android with no driver
- **Two (up to four) XLR mics** and **independent headphone volumes**
- Optional SD card as a local backup if 4G dies mid-quarter
- Small enough for a chilly bin; tactile enough that they never open a menu

Tape over the jingle pads. Club songs are a licensing trap. Leave phantom power **off**.

**Do not lead with a RØDECaster Duo** for the hill. It sounds more SEN and talks to iPhones properly (MFi USB 2), but it wants **USB-C PD 9V/3A**, a touchscreen in sunlight, and a higher price. Keep it as the “rooms / grand final” upgrade, not the first bag.

#### Optimal devices when the club is broke

Most clubs are cash-tight. Optimal does **not** mean SM58s and a RØDECaster. It means: spend once on the one box you cannot fake (a battery USB mixer with **three** headphone jacks), cheap-out everywhere listeners will not hear, and **do not buy a phone**.

Ask the secretary before ordering anything. Many clubs already have dynamics in the PA cupboard from Friday bands, plus a USB-C Android in someone’s pocket. The real optimal kit is often **P4 + borrow the mics + existing phone**.

**Where the money should go**

| Spend | Pinch | Skip until it hurts |
| --- | --- | --- |
| Mixer that is battery + 3× headphones + USB class-compliant | Mic brand | Wireless, RØDECaster, extra phone |
| Real USB **data** cable | Headphone brand | Condensers, phantom, jingle pads |
| Foam / cheap furries | Stands (handheld works) | Custom foam case |
| Power bank on the phone | Bunnings toolbox as the case | Lightning dongles if they already have USB-C |

Street prices below are AUD, mid-2026, inc GST, round numbers.

**Three rungs — pick one**

**1. Prove it (~$120–200) — one voice**

Use this if nobody has listened yet.

- Club’s existing **USB-C phone**
- One USB dynamic (**Samson Q2U** / **ATR2100x-USB** class, ~$120–180)
- Foam windshield (~$10)
- Power bank they already own

No mixer. Second person shares the mic. Sounds like a call, not SEN. Fine for a parents’ trial. Do not sell this as the product.

**2. The money-smart club kit (~$650–800) — this is the SKU we sell**

Three headphones is the product, not an accessory. Two callers + a player who can hear the question and talk back without grabbing someone’s cans.

| Piece | Buy | ~AUD |
| --- | --- | --- |
| Mixer | **Zoom PodTrak P4** | 270–310 |
| Mics | **3× Behringer XM8500** (two callers, one interview) | 135 |
| Cans | **3×** closed-back budget | 90–180 |
| XLR | 3× short 3 m leads | 45 |
| Wind | Foam + furry ×3 (interview mic especially) | 45 |
| Power | Spare AAs; power bank if they lack one | 0–40 |
| Cable | USB-C **data** (not charge-only) | 15 |
| Clamp + toolbox | Phone clamp, cheap hard case | 40–60 |
| **Total** | Phone not included — club USB-C phone | **~$650–800** |

Tape the mixer: **CALL 1 / CALL 2 / INTERVIEW**. Interview fader stays down until a player is on. They do not need a fourth person as producer.

#### Example shopping list (AUD, inc GST)

Street prices as of Aug 2026. Shop around; the P4 moves between about $269 and $309. **Phone not included.** Shipping extra.

**Kit A — what we would actually sell a tight club (~$760)**

| Qty | Item | Role | Unit | Line |
| --- | --- | --- | --- | --- |
| 1 | Zoom PodTrak P4 | Mixer / USB to phone / 4 headphone jacks | $289 | $289 |
| 3 | Behringer XM8500 | Call 1, call 2, interview (clip in the box) | $45 | $135 |
| 3 | Closed-back wired headphones, 3.5 mm (OneOdio-class / similar) | Two callers + player | $45 | $135 |
| 3 | Economy XLR mic lead, 3 m | Mic → mixer | $20 | $60 |
| 3 | Foam ball windshield (SM58/XM8500 fit) | Wind on the hill | $8 | $24 |
| 3 | Cheap furry (“dead cat”) | Extra wind, especially interview | $12 | $36 |
| 1 | USB-C to USB-C **data** cable, 1–2 m (Anker or similar — not charge-only) | Mixer → club phone | $25 | $25 |
| 1 | 20,000 mAh USB-C power bank | Phone through Q4 | $50 | $50 |
| 1 | AA batteries (P4 takes 2; pack of 8 alkaline or NiMH) | Mixer power | $12 | $12 |
| 1 | Phone table clamp | Screen facing both callers | $15 | $15 |
| 1 | Plastic toolbox / small hard case (Bunnings) | The bag | $40 | $40 |
| 1 | Gaffer + label tape | CALL 1 / CALL 2 / INTERVIEW | $10 | $10 |
| | **Kit A total** | | | **~$831** |
| | Use sale P4 ($269) + skip furries (foam only) | | | **~$760** |

P4 headphone jacks are 3.5 mm, so buy cans that are 3.5 mm (most include a screw-on 6.35 mm adapter — ignore the adapter).

**Kit B — same desk, better cans (~$940)**

Swap the three cheap headphones for **Audio-Technica ATH-M20x** at about $80 each (+$105). Closed, last longer, isolate the outer. Total **about $930–950**. Still no Shure, still no RØDECaster.

**Not in the box (club already has, or skip)**

| Item | Why skip |
| --- | --- |
| Phone | Use a USB-C iPhone 15+ or Android they already own |
| Mic stands | Handheld is fine; add 2× cheap desk stands (~$25) later |
| Lightning dongle | Do not make an old iPhone the club transmitter |
| SD card | Optional backup in the P4; $15 if they want a local copy |

**Do not add:** wireless mics, SM58s, a second phone, a RØDECaster, Bluetooth as the on-air path.

Do **not** buy Shure on day one. Upgrade mics later if the station has listeners. Same mixer, same three headphone jacks.

**3. Association / shared bag (~$650–800 once)**

If even $600 is a fight, **one kit per cluster of clubs**. The league owns it; Saturday roster like the defibrillator. That is often the real optimal for country leagues.

**If they insist on spending ~$1,200+** — same P4, 2× PGA58 or SM58, ATH-M20x. Listeners will barely hear the upgrade. The committee will.

**What we would not buy with club money**

- RØDECaster Duo / Pro — PD power, more menus, more dollars
- Zoom P2 as the desk — it wants **USB mics**, not XLR dynamics
- Two USB mics straight into a phone — phones take **one** audio device
- A new iPhone as part of the kit
- Wireless mics
- SM58s before anyone has tuned in
- A Lightning-era phone as the official transmitter. Use whichever USB-C Android or iPhone 15+ the club already has

#### How the table looks

Top-down, two club members, folding table or the bench in the box:

```
                         PLAYING FIELD
                             ▲
                             │
        Caller A (play-by-play)     Caller B (colour)
              mic 1                       mic 2
              cans 1                      cans 2
                 \                         /
                  \     [ MIXER P4 ]      /
                   \  1     2    3=guest /
                    \     USB-C data    /
                     \        │        /
                      \   [ PHONE ]   /
                       \  Clubcast    /
                        \  ON AIR    /
                         \    │     /
                      [ power bank ]

   Spare mic 3 + cans 3 sit on the table, fader 3 down,
   until a player sits in for 60 seconds.
```

Signal path (this is the whole system):

```mermaid
flowchart LR
  m1[Dynamic mic A] --> mix[USB mixer]
  m2[Dynamic mic B] --> mix
  m3[Interview mic] --> mix
  mix --> hp1[Cans A]
  mix --> hp2[Cans B]
  mix --> hp3[Cans guest]
  mix -->|"USB-C data"| phone[Club phone]
  bank[Power bank] --> phone
  aas[AA / USB power] --> mix
  phone -->|"4G / Wi-Fi"| clubcast[Clubcast to members]
  clubcast --> car[Member phone / car Bluetooth]
```

Members’ Bluetooth is **after** Clubcast. It never touches the desk.

#### Match-day checklist (laminate this in the lid)

1. Table up. Case open. **Phantom off.**
2. Mic A → 1, mic B → 2, interview mic → 3 (fader **down**). Cans 1, 2, 3.
3. Mixer on (batteries). Gains at the tape marks from last week.
4. USB **data** cable mixer → club phone. Power bank into the phone.
5. Open Clubcast. Input = **USB / headset** (the mixer), not the built-in mic.
6. Count 1–2–3 in each mic. If it clips, turn that gain down on the mixer, not in the phone.
7. **Go live.** Put the phone down. Call the game. When a player sits in: cans 3 on, fader 3 up, then back down.
8. Siren → **End show.** Unplug. Same foam holes in the case.

Two people: one can be talking while the other eyes the mixer meters. Neither is pairing anything.

#### What we refuse to put in the first bag

- Generic Bluetooth “podcast mixers” as the phone link
- Condenser mics (wind, phantom, rain)
- One headphone jack and a splitter (they will fight over volume)
- A mixer that only runs from a wall wart
- A Lightning-era iPhone as the *official* transmitter if we can issue a USB-C handset
- Jingle pads loaded with the club song

---

## Core loop (MVP)

1. Club creates a **casting account** in the app (station).
2. Presenters unpack the kit, USB into the club phone, **Go live**.
3. Members open the same app, **tap that club**, listen (car Bluetooth on their phone is fine).
4. Show **ends**; station shows next game / last call.

Everything else hangs off that loop. If it is not delightful on a windy oval with average 4G, the product is not real.

---

## Decision log

Recommended defaults so we can argue from a position, not a blank page. **Open** means this still needs a product owner call.

### 1. Audio-only, or video too?

**Recommend: audio-only for v1.**

Radio is the metaphor. Video at a junior ground is messy (privacy, kids, bandwidth, filming other teams’ players). Audio is how you listen in the car. Video can wait until the radio habit exists.

**Open:** Do any target clubs already insist on “we just want Facebook Live with a better link”? If yes, we may need a later “camera optional” mode, still not as the MVP.

### 2. Live only, or recordings too?

**Recommend: live first, keep a recording by default.**

The magic is live. The value that makes a club pay is often “Nan missed the game; she can play it back tonight.” Recordings also create a rights and storage conversation (see Risks).

**MVP compromise:** live + keep the last match for 7 days, members only. No public archive, no SEO library.

### 3. Who can listen — public or members only?

**Recommend: tap-to-listen like a radio station; lock only when the club needs it.**

The product as described is: download the app, tap *your* club, hear the call. That is the SEN habit. A membership database in front of every stream will kill it.

Still give the club a switch: **Open** vs **Followers only** vs **Join code** — default Open for seniors, default locked for juniors.

The prototype guessed public listen + PIN to broadcast. Club account to go live, tap to listen, is the right split.

### 4. Who can go live?

**Recommend: named presenters, not “anyone with a PIN.”**

A four-digit PIN is a demo lock. Production needs:

- club admin
- a small presenter roster
- a way to revoke a phone that was stolen or a volunteer who left

If we sell the kit, **two voices summed in the mixer is v1 of the hardware story.** The app still sees *one* program feed. Dual-phone co-comms is later; two mics into one USB mixer is the point.

### 5. Talkback / sideline chat?

**Recommend: text sideline in v1, no open talkback mic.**

Parents will type “is that Jack on the wing?” They should not be able to dump audio onto the call. Open talkback is a moderation and delay problem (and a disaster at juniors).

If we want “call in,” do it later as **raise hand → host unmutes one caller**, with a dump button.

### 6. Native app, PWA, or web?

**Recommend: mobile web / PWA first, native only when the web hits a wall.**

The job is “on a phone at the ground” and “on a phone in the car.” A good PWA (install to home screen, mic, lock-screen now-playing) covers most clubs without App Store tax and review. Native becomes necessary for: brutal background audio on iOS, CarPlay/Android Auto, and push “we’re live” that actually arrives.

**Open:** Is CarPlay / driving a launch requirement? If the primary listener is a parent in the car, treat background audio as a *launch* constraint, not a polish item.

### 7. How “radio” is the UX?

**Recommend: station + on-air, not a generic livestream page.**

Club identity matters: station name, frequency as colour, club colours, “on air / sign-off.” People should feel they *tuned a club station*, not that they joined a Zoom.

Do not fake analog hardware at the expense of one huge **Go live** / **Tune in** control that works with cold hands.

### 8. Delay?

**Recommend: as live as the network allows; no sports-betting delay in v1.**

Community sport does not need the seven-second broadcast delay. If we ever overlay professional content or betting, that changes. For grassroots, lag is a bug, not a feature.

### 9. Geography and sport

**Recommend: start with Australian community clubs, sport-agnostic.**

The language (“sporting clubs,” “the hill,” “rooms”) and likely StatsMapp adjacency point at AU grassroots: AFL, cricket, netball, rugby, football, hockey. The product should not hardcode one sport’s scoring, but the **first templates** should: match call, innings call, court-side, preview night.

**Open:** Is the first wedge one sport (e.g. community AFL) or one existing club network (e.g. clubs already in StatsMapp)?

### 10. Identity

**Recommend: club-first, not consumer-social.**

Sign-in should be “I’m with Northbridge Magpies,” not “create a Clubcast influencer profile.”

- **Club account:** secretary / presenter creates the station, invites who may Go live.
- **Listener:** download, find the club, tap, listen. Saving the club is how they get “we’re live” later.

Do not make listeners create a club to hear a game. Do not make callers use a different app than members.

**Open:** Do we inherit identity from StatsMapp / an association CMS, or is Clubcast standalone?

### 11. Notifications

**Recommend: “We’re live” is part of MVP, not a nice-to-have.**

A radio station nobody knows is on air is a tree falling in the forest. SMS or push to the member list when the studio goes live is more important than waveform animations.

### 12. Money

**Recommend: sell the kit to the club; the listener app is free.**

A seasonal station fee can sit on top once it is worth billing. Do not put ads on a 14s game in v1. The bag is the purchase the committee understands.

**Open:** Does the kit price include the first season of the club account, or is the app always free and we only sell hardware?

---

## Open questions that still need an owner

These are the ones that change the build if answered differently. Please treat this list as the actual questionnaire.

1. **Beachhead.** First ten clubs: which sport, which association, which relationship (warm intros vs cold)?
2. **Existing home.** Does this live inside StatsMapp (or another club product), or is it a separate app with its own login?
3. **Kids.** Will U18 matches be called on Clubcast in season one? If yes, members-only + no public archive is non-negotiable.
4. **Rights.** Are we only ever calling *the club’s own* amateur games, or could a club try to stream an NRL/AFL fixture from the stands? (The latter should be blocked in copy and, if possible, in policy.)
5. **Music.** Is bumper music allowed? If yes, we need a “no unlicensed music” rule and a tiny bed of licensed/club stings. If no, voice-only is simpler legally.
6. **Listener scale.** 30 parents, or 2,000 members on a grand final? Architecture for 30 (one host, WebSocket fan-out) is not architecture for 2,000 (HLS/media server, CDN).
7. **Kit vs app-first.** Do we sell the bag from day one, or prove Clubcast on phone mics and add the kit as the paid upgrade once three clubs have called a full match?
8. **Co-comms.** Two dynamic mics into one USB mixer (recommended), or two separate phones?
9. **iPhone vs Android at the ground.** Which phone is the official transmitter? USB audio is a solved path on both; Lightning-era iPhones are the support ticket.
10. **Offline / bad reception.** What is acceptable? 3-second glitch, or must it be FM-radio reliable?
11. **Admin surface.** Does the secretary need a web dashboard (roster, past shows, pin/reset), or is “the caller’s phone” enough for season one?
12. **Success metric.** What does a good Saturday look like? e.g. *50% of listed members tuned in for 20+ minutes of the seniors game.*

---

## MVP vs later

### MVP (one season, one loop)

- Club creates a casting account; callers Go live from the kit
- Listeners download, **tap that club**, hear the show
- “We’re live” to people who saved the club
- USB mixer as the studio input; published **kit BOM** (3 mics, 3 cans, P4)

### Explicitly not MVP

- Video
- Open talkback
- Music beds / AI commentary
- Monetised ads
- Custom Clubcast-manufactured mixer / Bluetooth DSP
- Multi-camera, 16-channel desks, ISOs
- League-wide social feed / influencer profiles
- Fantasy, tipping, betting
- Auto score from a stats feed (tempting; couple it later)

### Soon after MVP

- Branded Clubcast Match Day Kit as a stocked SKU (curated BOM, case, setup card)
- White-label OEM if the curated kit sells
- Co-commentator on a second phone (only if the mixer path is not enough)
- Stats overlay / score from an existing stats product
- Season archive for members
- Association roll-out (one admin, many stations)
- Native shell if iOS background audio or CarPlay is the blocker

---

## Product surfaces

| Surface | Purpose | Who |
| --- | --- | --- |
| Station page | Identity, next show, tune in / studio | Everyone |
| Studio | Mic, go live, notes, dump chat, end | Presenter |
| Listen | Play/pause, volume, now playing, chat | Member |
| Club admin | Presenters, members, recordings, notify | Secretary |
| Create station | Onboarding a club | Admin |

Match-day studio must work **one-thumb, outdoors, 4G, 20% battery.** If a control is not that, it does not belong on the live screen.

---

## Technical options (only as far as the product cares)

The product constraint is **one-to-many live audio from a phone**, not a Zoom mesh.

| Approach | Fits | Watch-outs |
| --- | --- | --- |
| **Phone → server → listeners (PCM or Opus over WebSocket / WebRTC)** | Tiny rooms, fast to demo, low listener counts | Host phone and one VM die together; NAT and iOS background; does not love 1k listeners |
| **Phone → media server (mediasoup / LiveKit / Daily) → listeners** | Real product, co-comms, better NAT | Vendor or ops cost; still need a member/auth story |
| **Phone → ingest → HLS/LL-HLS on a CDN** | Scale, late joiners, “radio” semantics | Latency 2–10s; more moving parts; overkill for 40 listeners |

**Recommendation:** design the *product* as a station with ingest + members. Implement v1 on a hosted real-time audio service (LiveKit or similar) unless listener counts are proven tiny. A custom WebSocket PCM relay is a prototype, not a season-one production bet.

Other non-negotiables for a real build:

- HTTPS + mic permissions
- iOS audio in the background (the hidden boss fight)
- TURN servers if using WebRTC
- Record at the server, not only on the phone
- Host dump / “end show” that actually stops distribution
- USB audio input from a class-compliant mixer (the kit’s program feed)
- Do not depend on Bluetooth for the on-air path into the phone

---

## Risks

- **Children.** Junior images *and* junior voices. Default private. No public replay of kids’ games without a club policy.
- **Broadcast rights.** Do not let a user think they can call a televised fixture from their seat. Copy should say “your club’s games.”
- **Music licensing.** APRA/AMCOS etc. Voice-only until we have a policy.
- **Defamation / abuse.** Live commentary plus sideline chat. Host dump, report, retain logs for a short window.
- **Safety at the ground.** Presenter looking at a phone, not the play. Levels live on the mixer; the phone is Go live / End. Wired cans so they are not chasing a Bluetooth pairing while play is on.
- **Hardware support.** “It won’t pair” at 1:12pm Saturday will become the whole company if we ship generic BT. Pick boring, cable-first parts.
- **Reliability.** A drop-out in Q4 is the whole product review. Need reconnect and a “we lost the hill, hang on” state.
- **Spam stations.** If anyone can mint a station, you will get garbage. Club verification or invite-only at first.

---

## What the current prototype assumed

The code in this branch guessed so the conversation would have a toy. Those guesses are **not** locked:

| Prototype | Blueprint stance |
| --- | --- |
| Public listen, PIN to broadcast | Members-only listen; named presenters |
| Custom PCM WebSocket relay | Fine as a sketch; not the production ingest |
| Sideline chat for everyone | Keep text; host needs a dump; no talkback mic |
| No login | Club-first identity |
| No recordings | Live + short private replay |
| No “we’re live” notify | Required for MVP |
| Four fictional AU clubs | Useful as scenario design, not as launch content |

If we keep the prototype at all, it should be labelled **exploratory UI**, then rebuilt against this document once the open questions are answered.

---

## Suggested next answers from you

Reply in this shape and the next build (or the next spec pass) can be accurate:

1. Beachhead sport / association / first clubs  
2. Standalone vs inside StatsMapp (or other parent)  
3. U18 yes/no in season one  
4. Target listeners per game (30 / 300 / 3,000)  
5. Must it work in the car with the screen off on day one?  
6. Who bills: club, association, or existing SaaS seat?  
7. Kit from day one, or phone-mic software first then the bag?  
8. Kit retail including 3 cans: **~$650–800** to the club, or league-owned shared bags.  

Until those are answered, Clubcast should stay in blueprint — not in feature sprawl, and not in a custom Bluetooth mixer.
