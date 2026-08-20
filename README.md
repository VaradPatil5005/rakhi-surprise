# Raksha Bandhan Surprise — Varad

A fully static, phone-first gift website. It works with plain HTML, CSS, and JavaScript—no build tool, server, account integration, or paid hosting is required.

## Files

- `index.html` — page structure and all written content
- `styles.css` — responsive mobile-first visual design
- `script.js` — password, modal, rasmalai interaction, wish button, photo preview, joke boards, and optional music control
- `assets/memories/` — put the sisters' memory photos here
- `assets/varad/` — put Varad photos here

## Before sharing

1. **Add photos.** Put six images in `assets/memories/`, named exactly `memory-1.jpg` through `memory-6.jpg`. The placeholders will automatically become photos when you make the changes described in the “Adding real photos” section below.
2. **Add Varad images.** Put photos in `assets/varad/` and replace the three “Add Varad” boxes in `index.html` with image elements.
3. **Optional music.** Only add an audio recording you have permission to use. Put it at `assets/music.mp3`, then remove the HTML comment around the `<source>` line in the `<audio id="bgMusic">` element. The user must tap “Yes, show me!” before music can start—this is intentional for mobile-browser reliability.
4. Test on your own phone before sending the link. Use the full password `varad` on the alphabet keyboard.

## Adding real memory photos

For each photo card in `index.html`, change it from this:

```html
<button class="photo-card photo-placeholder" type="button" data-photo="assets/memories/memory-1.jpg" data-label="Memory 1">
  <span>＋</span><small>Add memory 1</small>
</button>
```

To this:

```html
<button class="photo-card has-image" type="button" style="background-image:url('assets/memories/memory-1.jpg')" data-photo="assets/memories/memory-1.jpg" data-label="Memory 1"></button>
```

Repeat for numbers 2–6. Use `.jpg`, `.jpeg`, `.png`, or `.webp` consistently with the actual file name.

## Deploy free on GitHub Pages

1. Create a GitHub account if you do not have one.
2. On GitHub, choose **New repository**. Give it a private-feeling name such as `rakhi-surprise`.
3. Upload the contents *inside* this folder—`index.html`, `styles.css`, `script.js`, and the `assets` folder—to the repository’s main/root level.
4. Commit the upload.
5. In that GitHub repository, open **Settings → Pages**.
6. Under **Build and deployment**, select **Deploy from a branch**.
7. Choose branch **main** and folder **/(root)**, then select **Save**.
8. Wait for the deployment notification. GitHub will show the public website URL in the Pages settings. Share only that URL with your sisters.

GitHub Pages serves static HTML, CSS, and JavaScript directly from a repository, so this project needs no backend or paid deployment service. Be aware that a GitHub Pages link is public to anyone who receives it. The password gate is a cute surprise interaction—not secure access control—because its code is downloaded to each visitor’s browser.

## Personalization ideas

- Change “my sisters” to their names in `index.html`.
- Make the note more personal with a shared memory.
- Replace the illustrated rakhi scene with an image or a permitted lightweight animation later.
- Modify the six joke cards to match your real sibling jokes.

## Technical notes

- Designed mobile-first, without horizontal scroll, hover-only controls, or auto-playing audio requirements.
- It respects the phone’s reduced-motion preference.
- No external animation library is needed; the rasmalai, confetti, photo modal, and interactions are all in the supplied files.
