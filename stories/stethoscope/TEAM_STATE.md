# TEAM_STATE: stethoscope

Updated: 2026-11-30 02:40 EET   Pipeline: cartoon-3d-short   Phase: director plan / storyboard (pre-build)

Roster source: `team-lead/references/rosters.md` §1 (cartoon-3d-short, the default pipeline), assigned by the lead on 2026-11-30 after the member asked whether the team was appointed as the skills require.
Typical size for this pipeline = lead + fleet-ops + 1 reviewer = 3, expanding to 4–5 in the full review phase.

## Roster
| role | model | status | owns (write) | reads only | browser/site held | evidence returned |
|---|---|---|---|---|---|---|
| lead / builder (main session, Cooper) | main session | running — skeleton + timing stage A done, npm install OK, 4 build agents launched 2026-11-30 | the short's source in the working repo, `projects/stethoscope/**`, RUN_STATE, TEAM_STATE | skills + gold + bible | — (does not hold the GitHub browser session; fleet-ops does) | RUN_STATE audit tables |
| fleet-ops | Sonnet (Opus to diagnose) | idle — starts at first fleet dispatch | `.github/workflows/**`, fleet scripts, run reports in the working repo | story/renderer code | GitHub (sole holder of the logged-in session) | run URL + conclusion per job + first error line of any failure |
| key-scene reviewer | fable | idle — new project: one light round on hook + payoff + one member-named scene, at the review phase | nothing (returns JSON) | beat/contact sheets ≤512px + frame numbers | — | compact JSON scores + fixes (≤150 words) |
| sound-off reviewer | Sonnet | idle — every draft | nothing | draft with audio | — | review notes |
| art reviewer + final audit | Opus | idle — final audit once (SHIP or FIX, ≤3 items) | nothing | review material per QA | — | SHIP / FIX verdict |
| side-by-side verifier | Opus, effort max | standby — only if look scores land 7–8 | nothing | side-by-side sheets | — | verdict |
| asset-ops | Sonnet | NOT ASSIGNED — no Hunyuan 3D assets in this short; props are built in code (hero prop = paper/wooden tube) | — | — | — | — |
| research/sandbox owners (cam/world/mat/char/post) | agents | NOT ASSIGNED — only for a NEW reference style or whole-template overhaul; this short uses the ink-painted baseline / rail template | — | — | — | — |
| audio (optional) | Opus | NOT ASSIGNED — VO is member-provided and locked; sound is built by the lead after picture time constants are locked | — | — | — | — |

## Build-phase amendment (redrawn-program SKILL.md HARD RULE, read 2026-11-30)
The working repo's own skill mandates the build itself run as **4 parallel subagents in isolated sandboxes**, each owning its files exclusively — this overrides the rosters.md note that sandbox owners are only for new styles/overhauls:
| build agent | sandbox | owns (write) |
|---|---|---|
| Agent 1 — 3D World & Materials | `stethoscope_world` | build.ts, paint.ts, world.ts — RUNNING (spawned 2026-11-30) |
| Agent 2 — Character & Acting | `stethoscope_char` | toon.ts, cast.ts, cardshade.ts — RUNNING (spawned 2026-11-30) |
| Agent 3 — Camera & Beat | `stethoscope_cam` | story.ts, camera_plan.md — RUNNING (spawned 2026-11-30) |
| Agent 4 — Lighting, Ink & Post | `stethoscope_post` | lights.ts, shade.ts, ink.ts, lensblur.ts, grade.ts, Stethoscope.tsx — RUNNING (spawned 2026-11-30) |
Lead merges all four into the main folder, runs `npx tsc --noEmit`, renders the stills contact sheet, and audits merge collisions before handover. Build starts only after the storyboard gate passes.

## Shared resources
| resource | holder now | queue | notes |
|---|---|---|---|
| GitHub fleet (20 machines) | fleet-ops (when dispatched) | — | working repo: `proa28518-creator/redrawn-program` (public). New repos for this work are public, per the member's instruction 2026-11-30 |
| GPU / renderer | — | — | renders run on the fleet, not locally |
| Hunyuan 3D site | — | — | not used in this short |
| Credits (ask user first) | — | — | no paid use planned; VO already provided |

## Gates
| gate | status | user said | date |
|---|---|---|---|
| sources checked | PASS | "موافق على المصادر والسكريبت — ابدأ" | 2026-11-30 |
| script approved | PASS | same | 2026-11-30 |
| thumbnail storyboard | PASS | "موافق على الستوري بورد — ابدأ البناء" | 2026-11-30 |
| 540x960 draft for notes | pending | — | — |
| pre-render QA (fresh critic YES) | pending | — | — |

## Requests (cross-area)
| from | to owner | file | reason | decision |
|---|---|---|---|---|

## Loops (round counters)
| loop | round | limit | open issues |
|---|---|---|---|
| key-scene review (new project, light) | 0 | 1 | — |
| full review | 0 | 2 max | — |

## Rule breaks / reruns
- None.

## Blockers waiting on the user
- Time budget for this short: not stated yet (house rule: member states it before step 1, usually 3.5–5 h). Work proceeds to the storyboard gate meanwhile.
