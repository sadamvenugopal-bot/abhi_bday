# A Special Birthday Premiere — For Abhiiiiii ❤️

A cinematic, OTT-premiere-style birthday website: a black-screen intro with a
golden name reveal, a hero section, an animated love counter, a photo
gallery, a gift box, a handwritten letter, an interactive night sky, a
blow-out-the-candles cake, and a fireworks-and-balloons finale.

It's a static site — HTML, CSS, and JS only, no backend, no build step —
so it runs by opening `index.html` and is ready to deploy to GitHub Pages.

## Features

- Full-screen cinematic intro with particles, a spotlight sweep, and a
  glowing gold name reveal
- Typed.js headline and closing-message animations
- Lenis smooth scrolling with a GSAP-driven scroll progress bar
- AOS scroll-reveal animations throughout
- An animated love counter (days / hours / memories / infinity)
- A 4-photo gallery with Vanilla-Tilt hover tilt, glare, and zoom
- A gift box that opens into a full birthday message, with confetti and a
  heart-rain burst (Canvas Confetti)
- An envelope that opens to reveal a handwritten-style letter
- An interactive "Dream Sky" — tap a star, reveal a message
- A 3D-styled cake with candles you can blow out (smoke + confetti)
- A final cinematic typed message and a grand-finale fireworks / balloon /
  confetti sequence
- A floating music player (play / pause / mute / volume / progress)
- Fully responsive, keyboard-focus-visible, and respects
  `prefers-reduced-motion`

## Folder structure

```
birthday-website/
│
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── music.mp3      ← add your own background track
│   ├── photo1.jpg      ← "The day my life became beautiful."
│   ├── photo2.jpg      ← "Your smile is my favorite place."
│   ├── photo3.jpg      ← "Every memory with you is priceless."
│   ├── photo4.jpg      ← "My forever favorite person."
│   └── favicon.png     ← browser tab icon
│
└── README.md
```

> The site works immediately even without these asset files — photo cards
> fall back to a soft placeholder, and the music player stays fully usable
> (it just won't play audio until `music.mp3` exists).

## How to replace the four photos

Drop your own images into the `assets/` folder using **exactly** these
filenames — no code changes needed:

- `assets/photo1.jpg`
- `assets/photo2.jpg`
- `assets/photo3.jpg`
- `assets/photo4.jpg`

Any common image format works if you also update the `src` extension in
`index.html` (e.g. `photo1.png`). For best results, use portrait-oriented
photos — the cards are cropped to a 4:5 frame.

## How to replace the background music

Add an MP3 file at `assets/music.mp3`. The player will pick it up
automatically — no code changes required. To use a different filename or
format, update the `src` on the `<audio id="bgAudio">` element in
`index.html`.

## Personalizing the content

- **Meeting date for the counters:** open `script.js`, find the line with
  `MET_DATE`, and set it to the real date you met — the "Days Since We
  Met" and "Hours Together" counters will calculate automatically.
- **Text throughout** (the letter, wishes, reasons, star messages) lives
  directly in `index.html` and `script.js` (`starMessages` array) — search
  for the line you want to change and edit the text in place.

## How to deploy to GitHub Pages

1. Create a new GitHub repository and push this folder's contents to it
   (including the `assets/` folder with your photos and music).
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a
   branch**, choose the `main` branch and the `/ (root)` folder, then save.
4. GitHub will publish the site at
   `https://<your-username>.github.io/<repository-name>/` within a minute
   or two.

No build tools or server are required — it's a static site.

## Browser compatibility

Tested against current versions of Chrome, Edge, Firefox, and Safari
(desktop and mobile). All effects degrade gracefully: if a CDN library
fails to load, the affected animation is skipped rather than breaking the
page, and `prefers-reduced-motion` is respected throughout.

## Credits

- [GSAP](https://greensock.com/gsap/) — timeline & scroll animations
- [AOS](https://michalsnik.github.io/aos/) — scroll reveals
- [Typed.js](https://github.com/mattboldt/typed.js/) — typewriter text
- [Lenis](https://lenis.darkroom.engineering/) — smooth scrolling
- [Canvas Confetti](https://www.kirilv.com/canvas-confetti/) — confetti & fireworks
- [Vanilla Tilt](https://micku7zu.github.io/vanilla-tilt.js/) — gallery tilt
- [Font Awesome](https://fontawesome.com/) — icons
- Fonts: Marcellus, Cormorant Garamond, Jost, and Caveat via Google Fonts

---

Made with endless love ❤️ — especially for Abhiiiiii.
