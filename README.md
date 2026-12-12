# Artist portfolio

A portfolio and press kit website for a dancer, singer and crew lead: a 3D hero, smooth scrolling, a sideways-scrolling video reel, a vinyl music player, a 3D globe of cities performed in, the crew, a gallery and a booking form.

Built with plain HTML, CSS and JavaScript: [Three.js](https://threejs.org) for the 3D, [GSAP](https://gsap.com) for the scroll animation and [Lenis](https://lenis.darkroom.engineering) for smooth scrolling, all loaded from CDNs. There's no build step.

## Editing content

Everything the visitor reads is in the `DATA` section at the top of `main.js`:

- `EVENTS`: the experience timeline
- `REEL`: video cards; put a YouTube video id in the last field to play it on the site
- `RELEASES`: EPs and singles with their tracklists
- `CITIES`: places performed, with latitude and longitude for the globe
- `CREW`: crew members
- `GALLERY`: photos, in three columns

The name, bio, stats and contact details are in `index.html`.

The photos are free stock images from Unsplash used as placeholders. Replace them with the artist's own photos before launch.

## Running locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

Hosted with GitHub Pages from the `main` branch.
