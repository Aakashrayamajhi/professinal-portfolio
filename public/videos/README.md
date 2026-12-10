Store compact, muted-friendly project preview clips in `previews/`, named to
match `lib/data.js`:

- skysearch.mp4
- tracemark.mp4
- mail-manager.mp4
- restaurant-os.mp4

Keep clips short (10-20s) and a few MB or less for fast loading. Project cards
autoplay muted in a loop while visible, and pause when out of view or when the
tab is backgrounded.
Until a file exists at a given path, that project card gracefully falls back to a
solid color panel with the project name instead of a broken video.
The original, full-length clips can remain in this folder. Git LFS previews are
served through GitHub's media CDN because Vercel deploys LFS pointer files
rather than the video contents.
