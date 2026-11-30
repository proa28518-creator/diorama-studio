# RUN_STATE — stethoscope

## Run card
- Slug: stethoscope
- Title (working): How You Invented the Stethoscope
- Skill: cartoon-3d-short (Formula C, invention story — real story)
- Language: Arabic (Egyptian dialect), from the script preamble / provided VO
- Voice: member-provided, LOCKED file `voice/voice.wav` — 65.1 s, 24 kHz mono, -19.8 LUFS-I / TP -1.0, 133 words, timings in `voice/words.json` (converted from the member's word-timestamp file, not evenly divided)
- Duration target: 65.1 s (within the 55–70 s house range) = 1953 frames @30 fps; final export 1440x2560, `--scale 1.3333333333333333`
- Working repo: `proa28518-creator/redrawn-program` (PUBLIC, verified via GitHub App 2026-11-30). Its own SKILL.md (animated-3d-story-video, Ricks Clips 19 active targets, ink-painted world + NOINK 2D characters) governs the build inside the repo.
- Template/mode: **DIORAMA** — member's explicit permanent choice 2026-11-30 ("Diorama" / "ده الستايل هشتغل بيه على طول معاك"), overriding redrawn's fixed ink-painted style. Paper cutouts in a warm toy-model world, no world ink, macro DOF, high down-looking cameras. Template: cartoon-3d-short `templates/diorama/`; new permanent home repo: `diorama-studio` (public, being created 2026-11-30).
- Time budget: NOT YET STATED by the member (house rule: state before step 1, usually 3.5–5 h) — GATE ITEM
- Execution: 20-machine GitHub fleet (`proa28518-creator`), per the member's standing rule — prove 1 unit → 1 shard → 3 → 20
- Mix standard: music +3 dB, SFX -6 dB, voice unchanged; SFX free recordings only
- Review: threshold 8.5/category; new project = one light round on key scenes

## User rules (copied from cartoon-3d-short/SKILL.md — verbatim, enforced by short-run-discipline)
- No captions, labels or title cards in the video (captions are a separate green-screen clip).
- Voice: one steady tone, flowing without pauses. [NOTE: the provided VO has short breath pauses between beats — member to accept as-is or approve tightening at the sound stage.]
- Jokes are researched real facts.
- Nobody is ever frozen: idle at all times, extras included.
- Characters and mobs stay in the Shorts safe zone (top 8, right 16, bottom 25, left 4 %).
- Save after every step. "Just do it" once the script is approved.
- Movement lock: in-frame locomotion/interaction in every shot; camera motion alone fails.
- Frame 0 is one expressive face, big and centred; faces within ~60° of camera, never cut by the frame edge.
- No stage closes and no film ships without a FRESH critic saying YES explicitly. Only the member's word overrides a failed gate.

## Stage plan + gates
1. [x] Intake: VO + word timestamps received (2026-11-30)
2. [x] Facts: `sources.md` — 11/11 claims verified with openable sources
3. [x] GATE — member checks sources: APPROVED 2026-11-30
4. [x] GATE — script approved: APPROVED 2026-11-30
5. [x] Director plan — REPLACED: no director tool exists in any of the member's repos (verified 2026-11-30). redrawn SKILL.md stage A (words.json timing — done at intake) + the shot table in THUMBS.md serve this step.
6. [x] GATE — thumbnail storyboard: APPROVED by member 2026-11-30 ("موافق على الستوري بورد — ابدأ البناء")
7. [ ] Build — RESTARTED in Diorama style in the new repo (member's order 2026-11-30). The ink-painted build in redrawn-program was STOPPED mid-run: world/char/cam agents closed unfinished, post agent had completed (its lights/grade presets are parked in the redrawn clone's stethoscope_post sandbox, not used). Diorama build follows templates/diorama/README start steps. — 4 PARALLEL subagents in isolated sandboxes (stethoscope_world / _char / _cam / _post), then lead merges + `npx tsc --noEmit` + contact-sheet audit. Hero prop look sheet (6 angles) first.
8. [ ] Sound: lock picture constants first, cues in frames
9. [ ] Look checks + script gates (frame_check, fx_gate, short_qa, beat_sheet)
10. [ ] GATE — 540x960 draft with audio sent for notes before 2K
11. [ ] GATE — pre-render QA: fresh critic YES + fx_gate report pasted to member
12. [ ] Final render via render_final.mjs only, on the fleet; ffprobe verify
13. [ ] Deliver: title-named mp4 + captions.srt + shots.edl + stems + green-screen captions clip (10 s test first, GATE)

## Audit (pre-flight)
| rule | status | evidence |
|---|---|---|
| Facts sourced | PASS | sources.md, 11 rows, URLs checked 2026-11-30 |
| VO duration in range (55–70 s) | PASS | ffprobe: 65.10 s |
| words.json from real timings | PASS | converted from member's timestamp file, 133 words, last end 64.73 s |
| Script approved | PASS | member approved 2026-11-30 in chat |
| Time budget stated | NOT RUN | not stated yet; work proceeds stage by stage to the storyboard gate |
| Template chosen | PASS — CHANGED | Was ink-painted (repo rule); member overrode 2026-11-30: DIORAMA permanently, new public repo diorama-studio |
| Team assigned | PASS | TEAM_STATE.md, per team-lead rosters §1 + redrawn 4-subagent build mandate |
| CONFLICT flagged | OPEN | Captions: redrawn target 20 = burned-in option (55–68% band) vs fahniazz rule = separate green-screen clip, no in-film captions. Member's word decides; does not block the build. |
| CONFLICT flagged | OPEN | Final render: redrawn handover says member renders locally; member's standing rule = all production on the 20-machine fleet, and the repo ships fleet workflows (cartoon-render*.yml, render-parallel.yml). Fleet rule followed unless member says otherwise. |
