# How to Edit & Grow Your Portfolio

Your entire website is powered by **one central configuration file**:
- [`data/portfolio.js`](data/portfolio.js)

You do **not** need to touch `index.html`, `css/styles.css`, or `js/app.js` when updating your CV, uploading new astrophotography shots, or adding brand-new sections.

---

## 1. Adding Your Astrophotography Shots

1. Copy your exported photo (e.g. `orion-nebula.jpg`) into `assets/astro/`.
2. Open `data/portfolio.js` and find `astrophotography.items`.
3. Replace one of the sample slots (or copy-paste a block to add a new one):

```js
{
  id: "orion-2026",
  title: "Orion Nebula (M42)",
  category: "Deep Sky", // Must match one of `astrophotography.categories`
  image: "assets/astro/orion-nebula.jpg",
  isSample: false, // Removes the "Sample Slot" badge
  date: "December 2026",
  location: "Rajshahi, Bangladesh",
  gear: "Camera + 200mm f/2.8 + Star Tracker",
  settings: {
    focalLength: "200mm",
    aperture: "f/2.8",
    shutter: "45s × 60 subs",
    iso: "ISO 1600",
  },
  story: "Captured over 45 minutes of total integration and stacked in DeepSkyStacker.",
}
```

> Want a new category like `"Star Trails"`? Just add `"Star Trails"` to `astrophotography.categories` and a filter tab appears automatically.

---

## 2. Adding a Brand-New Section in the Future

Open `data/portfolio.js` and scroll to `customSections`.
Two ready-to-use templates (`videography` and `certifications`) are already waiting for you with `enabled: false` — just switch `enabled: true` to publish them!

To create your own section (for example, **Hardware & IoT**, **Blog**, or **Street Photography**), add an entry to `customSections`:

```js
{
  id: "hardware-lab",
  enabled: true,
  navLabel: "Hardware",
  eyebrow: "07 / Hardware & IoT",
  title: "Arduino & ESP32 Builds",
  subtitle: "Prototypes and sensor experiments.",
  layout: "cards", // Options: "cards", "gallery", "list", "richtext"
  items: [
    {
      badge: "ESP32",
      title: "Wi-Fi Weather Telemetry Node",
      description: "Streams temperature and humidity logs over MQTT.",
      tags: ["ESP32", "C++", "IoT"],
      linkLabel: "View Repo",
      linkUrl: "https://github.com/Saud-Rashid",
    },
  ],
}
```

### Supported `layout` Types
- `"cards"` — Grid of project/showcase cards with badge, tags, and link
- `"gallery"` — Image gallery that automatically opens in the full-screen Lightbox
- `"list"` — Clean structured rows (ideal for certifications, courses, or publications)
- `"richtext"` — Long-form paragraphs with an optional link button

---

## 3. Turning Built-In Sections On/Off

In `data/portfolio.js`, under `sections`, toggle `enabled: true` or `enabled: false` (or change `navLabel`).

---

## 4. Changing Your Profile Photo

Replace `assets/images/profile.jpg` with a new photo of the same name, or update `hero.portrait.src` in `data/portfolio.js`.

---

## 5. Previewing & Deploying

- **Open locally:** Double-click `index.html` in File Explorer, or run `python -m http.server 8000` inside the `portfolio` folder.
- **Deploy to Vercel / GitHub Pages / Netlify:** Upload the `portfolio` folder directly — zero build step or `node_modules` required!
