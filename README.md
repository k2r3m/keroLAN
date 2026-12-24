# keroLAN

Static English learning site built with HTML, CSS, and JavaScript. It has no server-side code or build step.

## Mobile installation

keroLAN is a responsive web app with install metadata and offline caching. Publish all files in this folder on an HTTPS static host first; opening the files directly from a computer does not enable installation.

- **Android:** open the published address in Chrome, then use **Install app** or **Add to Home screen** in the browser menu.
- **iPhone:** open the published address in Safari, tap **Share → Add to Home Screen**, then choose **Open as Web App** if shown.

The daily word appears at 12.00 local time while the app is open and is added to the in-app notification panel. If the visitor grants browser notification permission, the app can also show a notification while it is open. Notifications while the app is closed need a push service and are not included in this static version.

## GitHub Pages setup

1. Create a **public** GitHub repository named `kerolan`.
2. Upload all files and folders inside this `outputs` folder to the repository's top level, including `manifest.webmanifest`, `service-worker.js`, `vocabulary.js`, `enhancements.css`, and `icons`.
3. In **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. GitHub Pages will show the public site address after deployment, usually `https://YOUR-USERNAME.github.io/kerolan/`.

Cloudflare Pages also supports free static hosting and direct upload of this folder's contents. See [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/).

Keep repository write access limited to your own account. Visitors can use the site and read its public source files, but they cannot change the original site unless you grant write access or merge their changes.

## Content and attribution

- The learning stories, examples, game clues, and interface are original text prepared for keroLAN. The familiar lion-and-mouse fable is an original short retelling of a traditional public-domain story.
- A1-B2 vocabulary entries were extracted from PDFs supplied by the project owner. C1 entries come from the MIT-licensed [Vocabulary Flashcard Dataset](https://github.com/dnizfor/vocabulary-flashcard-dataset). See `THIRD_PARTY_NOTICES.md` for the license notice.
- The source dataset says some definitions and translations were generated with AI and may contain mistakes or ambiguous meanings.
- News items are short summaries written in new wording and link to their reporting sources in the app.
- The site uses system fonts, CSS artwork, and Unicode symbols. It contains no third-party images, music, video, or copied recordings.
- The public repository makes its source files visible. It does not include a license granting permission to reuse them.

Saved words, bookmarks, and progress are stored in each visitor's own browser and are not shared between visitors.

