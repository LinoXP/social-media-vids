# Format scoreboard

How formats are tested:
- Every format gets **3 tries** before it is judged.
- **Score:** average % of the video watched on TikTok and Instagram (Buffer stats), compared with the average of all our videos from the same week.
- YouTube "Viewed vs. swiped away" is added whenever a screenshot is available.
- After 3 tries:
  - Below the week's average → **ARCHIVED**. The format is no longer made, but stays on file.
  - Above average → **KEPT**. It stays in rotation until a newer format beats it.
- About 1 in 3 new videos is an experiment (a new format or a re-test). The rest come from KEPT formats.
- Fixed for every video (not tested): strong first frame, voice from 0.0 s, question on screen from frame 1, loop ending, ≥60 s.

## Current status (updated 2026-11-30)

| Format | Status | Tries (new hook rules) | TikTok % watched | Instagram % watched | Notes |
|---|---|---|---|---|---|
| Escalation ladder (louder, hotter, deeper, …) | KEPT (best) | 6 (results for tries 4–6 pending) | 18–32% | 28–38% | Most views on IG (~1,300) and YT (~1,100) |
| A/B survival (Part 1, vote) | KEPT (watch) | 2 (cave, Nov 30, pending) | 10–17% | 23–70% | Station leak held 70% on IG |
| Build a ___ from scratch | PROBATION | 0 | 17–28% | 11–22% | Low views |
| Invent the ___ | PROBATION | 0 | 13% | 36% | Low views. Last chance with the measured rules below ("invent v2"), Nov 27 toilet |
| Minute by minute (timer) | AT RISK | 2 | 9–18% | 15–21% | Both tries at or below average; try 3 decides |
| World-scale "What if" story | RE-TEST | 3 (solar storm, Nov 30, pending; decides) | 17% | 26–102% | Old format; "Sun went out" is top YT Short (1,346). Re-test: asteroid (Nov 24) |
| Ranking countdown (5 → 1) | TESTING | 1 | 19% | 23% | New, first: coldest places (Nov 26) |
| Weird choice that was right | TESTING | 0 | – | – | New: mocked choice, proven right in the last seconds. First: Imperial Hotel 1923 (Nov 27) |

## Ideas waiting to be tested
- Size zoom (ant → largest star, size counter)
- Myth or true? (5 quick claims)
- Real disaster rebuilt (security-camera look, real dates)
- Guess the number (answer only in the last second)

## Script and production rules (adapted 2026-11-26 from github.com/fahniazz/claude-shorts-skills, MIT)
**Weird choice that was right:** weird act + number in the first 3 s; stakes and a danger planted early that returns at the climax; the doubter gets the only 2 dialogue lines; the hero loses or is mocked first; a 2-step proof with everyday objects; never name the science term (let comments name it); superlative climax; no outro, end on the impact so it loops.
**Invent v2 ("How you invented X"):** second person; lines alternate So / But / Except, never "and then"; one enemy for the whole ladder, each attack smarter; every failure physical and drawable, every fix = verb + material + place; a false relief ("Much better.") before the next failure; name every second rung; one twist line ("That bend isn't there by mistake"); a list of three where the third is a funny real fact; last line "Congratulations, you invented the ___"; one set that grows, pull back to the finished object at the end.
**Every video:** ~185 words (= about 62-66 s at our voice speed); frame 0 already moving, with no pop-in starting from size 0; characters never frozen (breathing, sway, blinks); every hold creeps in; expression changes land on the word; each sound effect at most twice, peaks on the impact frame; music drops out briefly at the twist; captions never end on a glue word or split a name.

## Log
| Date | Video | Format | TikTok % | IG % | YT views | Result |
|---|---|---|---|---|---|---|
| 2026-11-24 | gravity_ladder | Ladder (try 1, new hooks) | 28% | 37% | 1,033 | Above avg (TT avg ~15%, IG ~29%) |
| 2026-11-24 | ice_minutes | Minute by minute (try 1) | 18% | 21% | (Wed) | TT above, IG below |
| 2026-11-24 | asteroid_story | Story re-test (try 1) | 17% | 102% (replays) | 559 | Above avg |
| 2026-11-25 | wind_ladder | Ladder (try 2) | 32% | 38% | 771 | Best so far |
| 2026-11-25 | yellowstone_story | Story (try 2) | 17% | 26% | failed (limit), Mon | Middle |
| 2026-11-25 | sea_ab | A/B (new hook rules, try 1) | 15% | 24% | (Fri) | Below |
| 2026-11-26 | coffee_ladder | Ladder (try 3) | 18% | 28% | (Fri) | IG 1,184 views, most likes this week |
| 2026-11-26 | coldest_ranking | Ranking (NEW, try 1) | 19% | 23% | (Sat) | TT above, IG below (82 s long) |
| 2026-11-26 | plane_minutes | Minute-by-minute (try 2) | 9% | 15% | (Sat) | Worst this week |
| 2026-11-27 | hotel_weird | Weird choice (NEW, try 1) | | | | |
| 2026-11-27 | toilet_invent | Invent v2 (try 1) | | | | |
| 2026-11-27 | gforce_ladder | Ladder (try 4) | | | | |
| 2026-11-28 | breath_ladder | Ladder (try 5) | | | | |
| 2026-11-28 | car_minutes | Minute-by-minute (try 3, decides) | | | | |
| 2026-11-28 | animals_ranking | Ranking (try 2) | | | | |
| 2026-11-30 | quake_ladder | Ladder (try 6) | | | | TT/IG Mon 12:00, YT Thu 3 Dec 01:30 |
| 2026-11-30 | cave_ab | A/B (try 2) | | | | TT/IG Mon 16:00, YT Thu 3 Dec 14:00 |
| 2026-11-30 | solar_story | Story re-test (try 3, decides) | | | | TT/IG Mon 20:00, YT Fri 4 Dec 02:30 |
| 2026-12-02 | subway_rules | Survival Rules (NEW, try 1, noir look pilot) | | | | TT/IG Wed 12:00, YT Fri 4 Dec 15:00 |
| 2026-12-02 | tower_rules | Survival Rules (try 2, new sound kit v2) | | | | TT/IG Wed 16:00, YT Sat 5 Dec 03:30 |
| 2026-12-03 | ship_rules | Survival Rules (try 3) | | | | TT/IG Thu 16:00, YT Sat 5 Dec 16:00 |
| 2026-12-06 | airport_rules | Survival Rules (try 4, new narrator voice: michael/liam mix tuned to reference) | | | | TT/IG Sun 12:00, YT Sun 6 Dec 04:30 |
| 2026-12-07 | hospital_rules | Survival Rules (try 5; tests subway pattern: cold-open dialogue + human dilemma ending) | | | | TT/IG Mon 12:00, YT Mon 12:30 |
| 2026-12-07 | piggly_kit | Stickman-Kit history story (NEW look test: Remotion 3D stickman kit, true business story, no survival rules) | | | | TT/IG Mon 20:00, YT Tue 8 Dec 03:30 (YT channel was reconnected in Buffer, the 01:00 post was lost) |
| 2026-12-08 | market_rules | Survival Rules in stickman-kit look (try 1; same format as hospital, new look -> isolates the look effect) | | | | TT/IG Tue 16:00, YT Tue 16:00 |
| 2026-12-08 | tram_rules | Survival Rules in stickman-kit look (try 2; no monster, real blizzard, streetcar set) | | | | TT/IG Tue 20:00, YT Wed 9 Dec 04:30 |
| 2026-12-09 | parking_meter | Kit true story (Carl Magee, first parking meter 1935) | | | | TT/IG Wed 12:00, YT Wed 17:00 |
| 2026-12-09 | shopping_cart | Kit true story (Sylvan Goldman, first shopping cart 1937, hired models) | | | | TT/IG Wed 20:00, YT Thu 05:30 |
| 2026-12-10 | quake_rules | Survival Rules in kit look (try 3: earthquake in a grocery store, Drop Cover Hold On) | | | | TT/IG Thu 12:00, YT Thu 18:00 |
| 2026-12-10 | ponzi | Kit true story (Charles Ponzi, Boston 1920) | | | | TT/IG Thu 20:00, YT Fri 06:30 |
| 2026-12-11 | tornado_rules | Survival Rules in kit look (try 4: tornado downtown, real CDC/NWS rules) | | | | TT/IG Fri 12:00, YT Fri 19:00 |
| 2026-12-11 | sliced_bread | Kit true story (Otto Rohwedder, sliced bread 1928, 1943 ban) | | | | TT/IG Fri 20:00, YT Sat 07:30 |
| 2026-12-14 | windshield_wiper | Kit true story (Mary Anderson, windshield wiper 1902; streetcar kit; years now spoken naturally) | | | | TT/IG/YT Mon 12:00 (Sun 20:00 slot missed: render stalled overnight) |
| 2026-12-14 | first_traffic_light | Kit true story (Cleveland 1914 signal, Potts yellow 1920, Garrett Morgan 1923; new signals kit) | | | | TT/IG Mon 20:00, YT Tue 00:30 |
| 2026-12-15 | paper_bag | Kit true story (Margaret Knight, paper bag machine, Annan court case 1871; new bags kit) | | | | TT/IG Tue 12:00, YT Tue 13:00 |
| 2026-12-15 | lightning_rules | Survival Rules in kit look (lightning downtown, NOAA/NWS rules; new storm kit, rain bed, thunder sfx) | | | | TT/IG Tue 20:00, YT Wed 01:30 |
| 2026-12-16 | frozen_food | Kit true story (Clarence Birdseye, Labrador, frozen food 1930; new arctic kit) | | | | TT/IG Wed 12:00, YT Wed 14:00 |
| 2026-12-16 | molasses_flood | Kit true story (Great Molasses Flood, Boston 1919; new flood kit: tank, wave, El) | | | | TT/IG Wed 20:00, YT Thu 02:30 |
| 2026-12-17 | car_sinking_rules | Survival Rules in noir look (car in a lake, SWOC rules from Giesbrecht; rebuilt from repo after sandbox reset, kit base project was not in the repo) | | | | TT/IG Thu 12:00, YT Fri 15:00 (Buffer now allows only 1 YT post per day; frozen_food YT retry moved to Sat 15:00) |
| 2026-12-18 | house_fire_rules | Survival Rules in noir look (house fire at 3 AM: get low, back of hand, hot door stays shut, seal the door; UL FSRI closed-door test) | | | | TT/IG Fri 16:00, YT Sun 15:00 |
| 2026-12-18 | rip_current_rules | Survival Rules, first DAYLIGHT setting in noir engine (beach, rip current: don't fight, flip and float, swim parallel, wave; NOAA/NWS/USLA) | | | | TT/IG Fri 20:00, YT Mon 21 Dec 15:00 |
| 2026-12-24 | amazon_fall_story | True story in noir look (NEW mix, try 1: Juliane Koepcke, LANSA 508, Christmas Eve 1971; hook question on frame 1, loops) | | | | TT/IG/YT Thu 24 Dec 16:00 |
| 2026-12-25 | christmas_truce_story | True story in noir look (try 2: Christmas Truce 1914, "you" narration, dilemma ending) | | | | TT/IG/YT Fri 25 Dec 16:00 |
| 2026-12-26 | sunken_ship_story | True story in noir look (try 3, decides: Harrison Okene, 60 h in an air pocket, 2013) | | | | TT/IG/YT Sat 26 Dec 16:00 |
| note | car_sinking_rules metrics after ~1 day | TikTok 247 views, avg 10.8 s; Instagram 174 views, avg 21.9 s | | | | |

YouTube schedule (from Nov 27): one post every 12.5 h (rolling 24 h limit = max 2; fixed 08/20 made every 3rd post fail).

Baseline (Nov 20–23, full-length videos, old hooks): TikTok ~15% watched, Instagram ~29%. First-day numbers; re-check after 3 days.

Note 2026-12-07 (TikTok, Buffer metrics as of Dec 6): subway_rules avg watch 18.6 s (best), quake_ladder 10.3 s / 34 likes, tower 9.2 s, ship 8.9 s, airport 7.0 s (1 day), solar 5.5 s, cave 5.3 s. Views flat ~650-740 for all.


Note 2026-12-09: never run two Remotion renders at the same time in the sandbox. Concurrent renders produced white/black frames (checked with chk.sh brightness test).

Note 2026-12-11: TTS now speaks years the normal way (1935 = nineteen thirty-five, not nineteen hundred thirty-five) and money as "sixty-one dollars" (Kokoro said "dollar sixty-one"). See numspeak.py, called from tts.py.

Note 2026-12-14: first LONG-FORM pilot for YouTube (16:9, 6:52): `videos/2026-12-14_ocean_depth_longform.mp4`, "Journey to the bottom of the ocean" (depth-journey format, chapters per ocean zone, HUD with depth/pressure/temp/light). Not for TikTok/IG. Uploaded manually in YouTube Studio (Buffer only does Shorts): https://youtu.be/d7TdprL7_i8, scheduled public Sat 19 Dec 2026 19:00 Berlin. Judge on YouTube average view duration and 30-s retention. Source: engine/longform_ocean_2026-12-14/.


Note 2026-12-17: the Stickman Kit base project (kit_test, from the styxscales zip) is NOT in this repo, only per-video files and kits. After a sandbox reset it can't be rebuilt without the zip. The noir engine is fully rebuildable from engine/noir_2026-12-02 (+ shared_2026-11-30/common.py, render.js, engine/voice).

Note 2026-12-22: `engine/noir_2026-12-02/amazon` fixes the arm direction in char() (raised arms used to cross the body) and adds jungle, storm, seat row, plane, creek and hut scenes plus thunder, rain and jungle sounds. Copy noir.js from there for new videos. TikTok avg watch time so far: true stories ~13 s, survival rules ~9 s.

Note 2026-12-22: house_fire_rules failed on YouTube on 20 Dec (daily limit), rescheduled to Wed 23 Dec 15:00.
