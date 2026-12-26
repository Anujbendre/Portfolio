# Anuj Bendre — Developer Portfolio

A responsive, dark portfolio built with semantic HTML, CSS and vanilla JavaScript. The hero uses Three.js; GSAP, ScrollTrigger, Lenis and SplitType provide motion enhancements. A subtle animated ambient backdrop and a direct email link are included. No framework, bundler or build step is required.

The About section uses the supplied portrait at `assets/images/anuj-bendre.png`. Education reflects the current Computer Science Engineering diploma, and the Projects section links the public AI-Based Ransomware Detection System repository.

## Run locally

From this directory, start any static HTTP server. For example, with Python installed:

```powershell
py -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). Loading the page over HTTP (instead of opening `index.html` directly) is required for the Three.js module and import map. CDN libraries and Google Fonts require an internet connection; the content remains usable if an animation library fails to load.

## Personalize

- Add the confirmed internship organization and dates in the Experience section of `index.html`.
- The contact form validates fields in the browser and opens a prefilled email draft in the visitor’s default email app. The visitor must press Send; submissions are not sent automatically or stored by the site.
- Project cards describe concepts and do not link to invented repositories or demos.

## Deploy

### GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the branch and `/ (root)`, then save.
4. Open the published URL shown in Pages settings. All site files are static and can be served from the repository root.

### Netlify

1. Import the GitHub repository in Netlify, or drag the project folder into Netlify Drop.
2. Set the publish directory to the project root (`.`); no build command is needed.
3. Deploy. The site uses relative asset paths and works from the domain root.

## Accessibility and motion

The site includes keyboard-friendly navigation, form labels and status messages, a skip link, and a `prefers-reduced-motion` path that disables 3D and scroll animation. The 3D scene is limited to larger screens to reduce mobile GPU and battery use.
