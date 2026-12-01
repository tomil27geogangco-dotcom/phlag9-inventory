PHLAG9 V38 - PWA LAUNCHER (not a native APK or full PWA migration)
1. Extract the ZIP. Host index.html, app.js, manifest.webmanifest, sw.js and the two PNG files together on an approved HTTPS static web host. Do not upload your V37 Code.gs or Index.html to public hosting.
2. Open hosted URL, paste existing Apps Script deployment /exec URL and save. Link is stored on each device only, not sent to the host. Keep existing deployment access settings unchanged.
3. Install via Safari Share > Add to Home Screen, or Chrome/Edge Install app if available. Launch and tap Open inventory dashboard. Google-hosted dashboard may open with browser controls because it is outside launcher scope.
4. No need to replace V37 code. No new permissions or database. The launcher shell can load offline after caching, but cannot access inventory offline. No credentials or inventory data cached by launcher.
Alternative: open the existing deployed dashboard directly and use Add to Home Screen or browser Install page as app if available. This avoids the extra launcher step.
Tests: JS syntax and manifest JSON validation only; not deployed or device tested. Requires IT approval for hosting and access. A full standalone PWA migration requires replacing google.script.run with an authenticated API architecture; not included.
