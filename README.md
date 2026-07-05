# ECHOBOUND: THE LAST SIGNAL

A playable 3D action-adventure vertical slice. Original game — Three.js/WebGL2, single bundle, Railway-ready.

## Play
```
npm run build   # bundles src/ → dist/
npm start       # serves on $PORT (default 3000)
```
Open the printed URL. Title screen → **BEGIN**.

**Controls:** WASD/left-stick move · mouse/right-stick look · Space jump · Shift dodge · LMB attack · Q parry · Tab lock-on · R/RMB scan · E interact · 1/2/3 Tune (Vivid/Remnant/Null) · Esc pause. Everything is remappable in Settings for keyboard **and** controller.

## Deploy to Railway
Push the repo. `nixpacks.toml` bundles and runs `node server.js` automatically.

## Verify
```
npm run qa      # 20-check headless harness → evidence/
```

See `QA_REPORT.md` for the full test matrix and `docs/LEDGER.md` for architecture. All content is original and procedural; no external assets load at runtime.
