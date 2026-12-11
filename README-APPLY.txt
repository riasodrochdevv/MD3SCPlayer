Koda SC patch kit

Included:
- index.html: supplied player with Capacitor MediaSession integration.
- media-session-bridge.js: bundles the native plugin API into the plain HTML app.
- .github/workflows/build-apk.yml: updated GitHub Actions build.
- android-res/: Android launcher icon resources.
- assets/koda-sc-icon.png: original generated icon artwork.

Apply:
1. Replace the repository's index.html with this index.html.
2. Add media-session-bridge.js to the repository root.
3. Replace the current APK workflow with .github/workflows/build-apk.yml. Disable/delete the old duplicate APK workflow.
4. Add android-res/ and assets/ to the repository root.
5. Commit and push. Download the koda-sc-apk artifact from GitHub Actions.

Important:
- This pairs Capacitor 6 with @jofr/capacitor-media-session 4.x.
- The plugin's Android implementation uses Media3, a MediaSession and a foreground media service. The web app explicitly updates metadata, playback state, position and media action handlers.
- This remains a debug APK, like the original workflow.
- I cannot execute GitHub Actions from this chat. The build and playback must be tested in Actions and then on your Xiaomi.
- HyperOS controls its own Dynamic Island/live media presentation; a correct media session is necessary but does not guarantee a particular Xiaomi UI.
