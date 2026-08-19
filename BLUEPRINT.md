# Clubcast blueprint

This is the intended artefact: a product blueprint, plus questions and recommended answers.

A phone prototype was built in this branch before this document existed. Treat that code as a sketch of one possible MVP, not as the spec. The decisions below are what should drive the next build.

---

## What is Clubcast?

**Question:** What are we actually making?

**Answer:** A club-owned live radio station. A sporting club puts a commentator, coach, or volunteer on a phone at the ground. Members listen in real time — in the car, on the couch, interstate, or standing on the opposite wing.

It is not a social network, not a podcast host first, and not a replacement for broadcast TV rights. It is **the club’s voice on match day**, owned by the club, aimed at people who already belong.

**Working one-liner:** *Your club. Your call. Live from the sideline.*

---

## Who is it for?

Three roles, in order of whose problem we solve first:

| Role | Job | Why they care |
| --- | --- | --- |
| **Presenter** | Call the game, preview, or wash-up from a phone | No mixer, no encoder, no van |
| **Member / parent / player overseas** | Hear *their* club, not a generic stream | Connection when they cannot attend |
| **Club admin** | Give the club a station, control who can go live | Retention, reach, a bit of pride |

The paying customer is almost certainly the **club** (or a league/association that rolls it out to clubs). The daily user is the **member**. The critical user on Saturday is the **caller**.

**Open:** Are we selling to individual clubs, to associations (e.g. a netball association with 40 clubs), or to a stats/club-ops product that already has those clubs?

---

## The job to be done

When a member cannot get to the ground, they still want the *feel* of being there: the score, the weather, the names, the groan after a missed shot.

When a club has a volunteer who can talk, they want that voice to reach more than the twenty people within earshot of the hill.

Clubcast wins if Saturday afternoon audio from Court 1 or the far wing is easier than Facebook Live, clearer than a group chat voice note, and more *club* than a commercial sports station.

---

## Core loop (MVP)

1. Club exists as a **station** (name, sport, colours, who may broadcast).
2. A trusted person **goes live** from a phone mic.
3. Members **tune in**, hear the call, see who is on air and a simple scoreline/notes field.
4. Show **ends**; station returns to sign-off.

Everything else (archive, talkback, ads, video, stats overlays) hangs off that loop. If that loop is not delightful on a windy oval with average 4G, the product is not real.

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

**Recommend: members-only by default, with an optional public link.**

A public stream is simpler and better for reach. It is also how you accidentally broadcast a 12s game to the open web. Grassroots clubs will want a gate: join code, member list, or “link the club already has.”

The prototype guessed **public listen + PIN to broadcast**. That is fine for a demo. It is the wrong default for junior sport.

### 4. Who can go live?

**Recommend: named presenters, not “anyone with a PIN.”**

A four-digit PIN is a demo lock. Production needs:

- club admin
- a small presenter roster
- a way to revoke a phone that was stolen or a volunteer who left

Co-commentators (two mics, one show) are **v1.5**, not v1. One voice on the air is enough for the first season.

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

Sign-in should be “I’m with Northbridge Magpies,” not “create a Clubcast influencer profile.” Presenters are people the secretary already knows. Members might enter via:

- invite link / join code
- phone + club PIN
- existing club membership login, if a parent product has one

**Open:** Do we inherit identity from StatsMapp / an association CMS, or is Clubcast standalone?

### 11. Notifications

**Recommend: “We’re live” is part of MVP, not a nice-to-have.**

A radio station nobody knows is on air is a tree falling in the forest. SMS or push to the member list when the studio goes live is more important than waveform animations.

### 12. Money

**Recommend: club subscription, not ads in v1.**

Ads require inventory, moderation (no gambling ads on a 14s stream), and sales. Charge the club a seasonal fee: station + N hours + N members. Optional: association deal (one bill, forty stations).

**Open:** Price point, and whether recording storage is a paid tier.

---

## Open questions that still need an owner

These are the ones that change the build if answered differently. Please treat this list as the actual questionnaire.

1. **Beachhead.** First ten clubs: which sport, which association, which relationship (warm intros vs cold)?
2. **Existing home.** Does this live inside StatsMapp (or another club product), or is it a separate app with its own login?
3. **Kids.** Will U18 matches be called on Clubcast in season one? If yes, members-only + no public archive is non-negotiable.
4. **Rights.** Are we only ever calling *the club’s own* amateur games, or could a club try to stream an NRL/AFL fixture from the stands? (The latter should be blocked in copy and, if possible, in policy.)
5. **Music.** Is bumper music allowed? If yes, we need a “no unlicensed music” rule and a tiny bed of licensed/club stings. If no, voice-only is simpler legally.
6. **Listener scale.** 30 parents, or 2,000 members on a grand final? Architecture for 30 (one host, WebSocket fan-out) is not architecture for 2,000 (HLS/media server, CDN).
7. **Co-comms.** Two callers on one show in v1, or strictly one mic?
8. **Offline / bad reception.** What is acceptable? 3-second glitch, or must it be FM-radio reliable?
9. **Admin surface.** Does the secretary need a web dashboard (roster, past shows, pin/reset), or is “the caller’s phone” enough for season one?
10. **Success metric.** What does a good Saturday look like? e.g. *50% of listed members tuned in for 20+ minutes of the seniors game.*

---

## MVP vs later

### MVP (one season, one loop)

- Create / join a club station
- Presenter roster (or a stronger stand-in than a shared PIN)
- Go live from phone, mute, end show
- Members tune in, stay in background, see show title + notes
- Sideline **text** chat with a kill switch for the host
- “We’re live” notify
- Members-only gate
- Keep recording 7 days
- Club colours / station name / now-on-air

### Explicitly not MVP

- Video
- Open talkback
- Music beds / AI commentary
- Monetised ads
- Multi-camera, mixing desk, ISOs
- League-wide discovery / public radio guide
- Fantasy, tipping, betting
- Auto score from a stats feed (tempting; couple it later)

### Soon after MVP

- Co-commentator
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

---

## Risks

- **Children.** Junior images *and* junior voices. Default private. No public replay of kids’ games without a club policy.
- **Broadcast rights.** Do not let a user think they can call a televised fixture from their seat. Copy should say “your club’s games.”
- **Music licensing.** APRA/AMCOS etc. Voice-only until we have a policy.
- **Defamation / abuse.** Live commentary plus sideline chat. Host dump, report, retain logs for a short window.
- **Safety at the ground.** Presenter looking at a phone, not the play. Big tactile controls, not a dense mixer.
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

Until those six are answered, Clubcast should stay in blueprint — not in feature sprawl.
