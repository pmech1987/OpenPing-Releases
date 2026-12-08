# Privacy Policy — OpenPing Tracker

**Effective Date:** 2026-12-06
**Maintainer:** OpenPing Project (`Pmech1987/OpenPing`)
**Data Protection Alignment:** POPIA (South Africa) & GDPR principles (explicit consent, purpose limitation, 30-day automatic cloud expiry, 1-tap revocation & erasure)

1. **Where your location goes.** OpenPing sends location only to the destination *you* choose:
   - **Just this phone** — nothing leaves the device.
   - **OpenPing Cloud** (the default for account-based sharing) — a Cloudflare Worker + D1 database operated by the OpenPing maintainer at `openping-cloud.pmech1987.workers.dev`. It stores your email, a salted PBKDF2 password hash, hashed session tokens, your devices' latest position, up to 500 trail points per device (deleted after 30 days), circle events and your activity log. You can delete your account and all of this at any time.
   - **Your own Google Drive app folder, your own private GitHub Gist, or a server you (or someone you trust) run** — the maintainer never sees this data.
2. **Who can see it.** Everyone with access to that destination can see the locations stored there. Gist, Google Drive, the Node server and the KV worker are *single-household*: anyone holding the token or gist can see every room. The Cloudflare D1 backend has per-person accounts and only shares with other accounts that use the same long room code.
3. **Retention.**
   - D1 backend: trail points older than **30 days** are deleted automatically; each device keeps at most 500 points; sign-in sessions end after 90 days without use.
   - KV worker: a device's record expires after 30 days without a ping; each keeps up to 80 trail points.
   - Gist / Drive: kept until you delete them (each device keeps up to 45 trail points).
   - On the phone: up to 500 trail points plus the activity log, removed when you uninstall or clear app data. App data is excluded from Android cloud backup and device-to-device transfer.
4. **Stopping and deleting.** Tapping **Revoke consent** stops sharing immediately *and* removes this phone's last location and trail from the shared backend. If removal fails (for example, no internet), the app tells you so. On the D1 backend you can delete your whole account and all its data.
5. **Third parties your device contacts directly:**
   - Map tiles: OpenStreetMap, OpenTopoMap, Esri, or a custom tile server you configure. They see the map area you are viewing.
   - Place names: OpenStreetMap Nominatim receives your coordinates to look up a street name (at most once per minute per ~50 m of movement).
   - Updates: GitHub, to check for and download app updates.
   - Optional sign-in: Google (for Drive) and GitHub (for Gist), each under its own privacy policy.
6. **Circle events.** "Safe Check-In" and "Need Help" send your device name, a short message and your last known place to the shared backend, where everyone in your circle can see them.
7. **Feedback & bug reports.** If you send feedback from the app or website, the message, the app version and any contact details you choose to add go to the maintainer's OpenPing Cloud inbox. Resolved reports are deleted after 90 days; the inbox keeps at most the newest 2,000 reports.
8. **Transparency.** While sharing is active, Android shows an ongoing notification. Every action is recorded in the on-device Transparency Audit Log. You can stop sharing in one tap or uninstall at any time.

## Safeguards against misuse
While sharing, OpenPing always shows a notification, reminds the person whose phone is sharing every 3 days (with how many people can see the location and a one-tap Stop), and keeps an activity log on the phone, including which Terms version was accepted. If you think OpenPing is tracking you without your consent, see [SAFETY.md](SAFETY.md).

## Motion sensor
While sharing is on, OpenPing reads the phone's motion sensor (accelerometer) on the phone itself to tell whether the phone is lying still, being carried while walking, or travelling. This is used only to stop GPS drift from moving your pin when you haven't moved. Motion readings and step counts are processed in memory on the phone and are never stored, uploaded or shared. The only thing derived from it that leaves the phone is a yes/no flag on a check-in saying "this phone has not moved since its last position", so the server can show it as still there. No extra permission is needed and no fitness or health data is collected.

## Less data while you stay put
When your phone stays in one place, it stops sending repeat positions. It sends only a short "still here" check-in about once a minute (every 30 seconds in Lost Mode) so the people you share with can see the phone is still active. The server also ignores repeat positions from the same spot instead of storing each one. So staying home all evening adds one point to your trail, not hundreds.

## Places learned on your phone
To tell a real move from indoor GPS wobble, the app learns up to 8 places where your phone often stays still, such as home and work. For each one it keeps a centre point, how far GPS wanders there, and a visit count. This is kept only on the phone, encrypted, and is never uploaded. "Clear trail" and "Stop Sharing & Revoke Access" both delete it.
