// Koda SC: bundled by .github/workflows/apk.yml with esbuild.
// Do not load this source file directly in a classic <script> tag.
import { MediaSession } from '@jofr/capacitor-media-session';

// Expose the Capacitor plugin to the existing player code.
window.KodaMediaSession = MediaSession;
