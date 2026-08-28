# Photos and videos

The gallery on the home page reads **`gallery.json`** in this folder.
`gallery.example.json` beside it shows every field — it is reference only and is
never read by the site.

## Two ways to change it

### 1. The visual editor (what Santwana uses)

Once the site is on Netlify, go to **yoursite.com/admin/**, log in, open
**Photos & Videos**, and add or remove items. Uploads and publishing are handled
for you. See the main README for the one-time Netlify setup.

### 2. By hand (what you do)

**Photos** — drop the image file into `public/img/gallery/`, then add an entry
to `gallery.json`:

```json
{
  "kind": "photo",
  "title": "Community session",
  "caption": "Optional single line.",
  "image": "/img/gallery/community-session.jpg"
}
```

The `image` path always starts `/img/gallery/` and must match the filename
exactly, including capitals. Keep files under about 1 MB.

**Videos** — nothing is uploaded. Put the clip on YouTube or Vimeo (unlisted is
fine) and paste the normal link:

```json
{
  "kind": "video",
  "title": "What a SIP actually does",
  "videoUrl": "https://www.youtube.com/watch?v=XXXXXXXXXXX"
}
```

Every link shape works — `watch?v=`, `youtu.be/`, Shorts, and Vimeo. YouTube
supplies the cover frame automatically; add an `image` as well if you would
rather choose it yourself. Nothing loads from YouTube until a visitor clicks.

## Why the section sometimes vanishes

**The whole gallery hides itself when `items` is empty.** That is deliberate —
it stops the live site showing an empty "coming soon" block. Add one item and it
appears; remove them all and it disappears again. It is not broken.
