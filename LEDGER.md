# ECHOBOUND — Implementation Ledger (EB-VS-20260705)

## Architecture (runtime grammar)
`RuntimeWorldDirector` (main.js) drives a fixed update order every frame:
1. input poll → 2. resolve state vector (echo, with narrative-lock priority) → 3. zone mood blend →
4. echo manager tick → 5. abilities/interaction → 6. player sim → 7. entity behaviour modules →
8. authored zone triggers → 9. dialogue → 10. cinema → 11. camera → 12. FX → 13. HUD → 14. autosave heartbeat.

## Source map
| Layer | File | Role |
|---|---|---|
| Core | core/state.js | Ledger (6 domains, write-once, resolution priority), SaveSystem (localStorage + in-memory fallback) |
| Core | core/input.js | Unified keyboard/mouse/gamepad, full rebinding, QA virtual injection |
| Core | core/audio.js | Procedural WebAudio: state drones, combat cues, boss stems |
| World | world/materials.js | Toon ramps, painted-brush overlay, original glyph language, water shader |
| World | world/mood.js | Zone Mood Profiles (8 scenes × 3 states), EchoState manager (cost/cooldown/no-strand) |
| World | world/builder.js | Greybox kit, per-cell/per-state geometry + AABB collision, static merging, ground/camera raycasts |
| Game | game/entities.js | Behaviour modules: NPC, memory echo, lifts/platforms/gravity, relays/conduits/latches/filters/doors, 3 enemy roles, mini-boss, keepsakes, anchors |
| Game | game/player.js | Locomotion, vault/climb, dodge/parry, lock-on melee, gravity, kill-plane recovery; CameraRig |
| Game | game/systems.js | FX pool, Combat arenas, Thread Anchor, Dialogue, Cinema (skip-equivalent), Director (checkpoints), Portals |
| Game | game/boss.js | The Choir Without Faces — 3 phases, clean reset, write-once reward commit |
| Game | game/scenes_region1.js / scenes_region3.js | All 19 cells assembled |
| UI | ui/hud.js | Diegetic HUD, echo triptych, ability slots, dialogue, boss bar, accessibility |
| UI | ui/menus.js | Title/pause/load/settings + keyboard & controller remap |

## Persistence domains
campaign · region · scene · cell · player · session. `once()` = write-once (rewards, chapter flags). Snapshot excludes session (transient). Autosave on checkpoints + 12s heartbeat when save-safe (grounded, no combat, no cutscene).

## Checkpoints
CP_START, CP_LIFT, CP_BEACON, CP_COAST_CLEAR, CP_ATTUNE, CP_ARENA, CP_BALCONY, CP_WARDEN, CP_BOSS, CP_VISTA.

## Portal registry
P02 (Quarter→Coast, relay-gated), P03 (Coast→Basilica), P04 (Hall→Gallery, attune-gated), P05 (Gallery→Spine, arena-gated), P06 (**permanent shortcut** Balcony→Hall), P07 (Balcony→Boss, spine-gated).

## Originality statement
All content is independently authored. Only abstract systems structure (progression topology, room-purpose pacing, state-resolution ordering) was informed by the public OoT decompilation. No copyrighted names, layouts, characters, enemies, puzzles, dialogue, iconography, or visual language are used. Zero external media assets load at runtime (verified).
