# Khushbu Patel – Real Estate Channel Partner Portfolio

A single-page personal portfolio website for **Khushbu Patel**, Real Estate Channel Partner at **Rama Realty** and Property Consultant in **Ahmedabad, Gujarat**.

Built with plain **HTML, CSS and JavaScript**: no frameworks, no build step. It's ready to host on **GitHub Pages**.

> **Live address:** `https://khushbupatelrealtor.com/`, hosted on Netlify from the `main` branch of the GitHub repository `khushbupatelrealtor/khushbupatelrealtor.github.io`. GitHub Pages also serves a copy at `https://khushbupatelrealtor.github.io/`; its canonical link points to the `.com` address. The hero shows SG Highway, Ahmedabad. *How I Help* plays a reel of Khushbu.

---

## What's on the page

| Section | What it shows |
| --- | --- |
| **Hero** | Name, role, call-to-action buttons, quick stats and portrait |
| **Proof band** | Award, lines from real Google reviews and the video review, right under the hero |
| **Areas I Serve** | Scrolling list of 21 Ahmedabad areas (pauses on hover) |
| **About** | Short introduction, three promises and *My work in numbers* |
| **My Expertise** | Two niches only: Residential, and Land & Plots. The "From" prices repeat the lowest ones in Featured Projects |
| **How I Help** | Four-step process from first enquiry to possession |
| **Featured Projects** | 12 projects with filters (Residential / Luxury / Commercial / Land & Plots), WhatsApp **Enquire** and **Site Visit** buttons. Computers show 6 first; phones swipe through all of them |
| **Why Work With Me** | Zero brokerage on new properties, every current offer and more |
| **Client Testimonials** | 10 slides: real client reviews (Google, WhatsApp, event board), one video review and an appreciation from her boss |
| **Achievements** | The *Rising Star in Sales* award |
| **Social Presence** | Top Instagram reels (sorted by views) and a WhatsApp card |
| **Developers** | Moving strip of developer names and logos (`assets/images/developers/`). List only developers Khushbu really represents, in both copies of the list |
| **NRI page** (`nri.html`) | Full guide for buyers abroad. Its header, footer and contact details are copies: change them here and in `index.html` together. Property rules come from the RBI FAQ and the jantri note from GARVI (read on 23 December 2026), so recheck both a few times a year. The background video (`assets/videos/ahmedabad-morning*.mp4`) is used with its maker's permission, confirmed by the site owner on 23 December 2026. The four-step form opens WhatsApp and stores nothing |
| **Area pages** (`plots-near-ahmedabad.html`, `flats-vaishnodevi-shantigram.html`) | Written for searches such as "plots in Sanand" or "flats in Chharodi". Prices, sizes and projects repeat the home page cards, so change both together. Header, footer and enquiry form are copies too. Linked from *My Expertise*, the footers and `sitemap.xml` |
| **Questions** | Answers to six common client questions. Keep them true to how Khushbu works |
| **Contact** | Phone, WhatsApp, email, office address and the enquiry form in three short steps |

### Features

- **Luxury look:** gold, white and dark-blue palette with *Cormorant Garamond* and *Manrope*
- **Responsive:** checked at 320, 360, 375, 768, 1024 and 1440 px widths
- **Animations:** header slide-in, scroll-reveal on every section, staggered cards, hover effects and animated counters. All switched off for visitors who turn on "reduce motion".
- **Testimonial carousel** with autoplay, dots, arrows and swipe
- **Video review** that opens in a popup player. Client faces are blurred for privacy; only Khushbu's face is shown.
- **Enquiry form** that opens WhatsApp with the details pre-filled (no server needed). The *Preferred location* dropdown has an *Other* option with a text box.
- **Floating WhatsApp button** and back-to-top button
- **SEO:** title and description, Open Graph and Twitter cards with a 1200×630 share image, JSON-LD (`RealEstateAgent`, `Person`, `WebSite`), `sitemap.xml`, `robots.txt`, alt text and lazy-loaded images
- **Accessibility:** skip link, keyboard-friendly menu, filters and carousel, ARIA labels and visible focus styles

---

## Files

```
khushbu-patel-portfolio/
├── index.html              ← all page content, SEO tags & structured data
├── nri.html                ← guide for buyers abroad
├── plots-near-ahmedabad.html           ← area page: plots
├── flats-vaishnodevi-shantigram.html   ← area page: flats
├── style.css               ← design, layout, animations, responsive rules
├── script.js               ← interactions + CONFIG (WhatsApp number, form endpoint)
├── README.md
├── robots.txt              ← lets search engines crawl the site
├── sitemap.xml             ← page list for Google Search Console
├── .nojekyll               ← makes GitHub Pages serve files exactly as they are
├── .gitignore              ← keeps .claude/, luxury-estate/ and macOS files out of GitHub
├── luxury-estate/          ← separate demo site, NOT part of the portfolio (see note below)
└── assets/
    ├── favicon.svg                     ← "KP" browser-tab icon
    ├── images/
    │   ├── khushbu-patel-portrait.jpg  ← hero portrait
    │   ├── khushbu-patel-about.jpg     ← About (large photo)
    │   ├── khushbu-patel-site.jpg      ← About (small photo)
    │   ├── khushbu-patel-profile.jpg   ← Why Work With Me
    │   ├── khushbu-patel-award.jpg     ← Achievements (award photo)
    │   ├── og-image.jpg                ← 1200×630 social share image
    │   ├── projects/                   ← 12 project photos
    │   ├── reels/                      ← 4 Instagram reel covers
    │   └── reviews/                    ← video review poster
    └── videos/
        └── gotu-bhavsar-review.mp4     ← client video review (client faces blurred)
```

> **`luxury-estate/`** is a separate demo website. Nothing on the portfolio links to it, and `.gitignore` keeps it out of the GitHub repository. If you upload files by hand in the browser, leave it out too.

---

## Preview locally

From this folder, run a small local server:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080>. (Opening `index.html` by double-click also works, but the video review needs a server.)

---

## Before you launch

### 1. Website address

The address is set to `https://khushbupatelrealtor.com/`. If the domain ever changes, Find & Replace it with the new one (VS Code: `Cmd/Ctrl + Shift + H`). It appears in:

- `index.html`: canonical link, Open Graph / Twitter tags (including the share image) and the JSON-LD block
- `nri.html`, `plots-near-ahmedabad.html`, `flats-vaishnodevi-shantigram.html`: canonical link, Open Graph tags and (area pages) the breadcrumb JSON-LD
- `robots.txt` and `sitemap.xml`

Update `<lastmod>` in `sitemap.xml` when you make big content changes.

The share image only shows in WhatsApp, Facebook and LinkedIn previews once this full address is correct.

### 2. Ahmedabad photos

The hero background (`assets/images/hero-sg-highway.jpg` and the smaller `-small` copy for phones) is *SG Highway Skyline* by Kushagra140 from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SG_Highway_Skyline.jpg), CC BY-SA 4.0, cropped and darkened. The licence asks for this credit, and the site footer no longer shows it, so **replace this photo with your own soon**. The building lights in `script.js` (`FACADES`) are measured on this photo and switch off if the file name changes.

*How I Help* plays `assets/videos/khushbu-reel.mp4` (the original reel, not compressed again), with `assets/images/khushbu-reel-poster.jpg` as the still. It starts silently; visitors can pause it or turn the sound on.

To use your own photo, save it in `assets/images/` and change the `src`. Compress photos with [squoosh.app](https://squoosh.app) (aim for under 300 KB).

--- | --- | --- |
| How I Help | `clip` | Upright 9:16 video, 720 px wide, plus a still. Save it "web optimised" (faststart) so it plays while it downloads |

Save the new photo in `assets/images/` and change the `src` to e.g. `assets/images/hero-bg.jpg`. Compress photos with [squoosh.app](https://squoosh.app) (aim for under 300 KB).

---

## How to update content

### Contact details

| Item | Where |
| --- | --- |
| Phone / WhatsApp `+91 83200 53933` | `index.html` (search `83200`) and `CONFIG.whatsappNumber` in `script.js` |
| Email `khushbupatelrealtor97@gmail.com` | `index.html` |
| Office address (Rama Realty, Elite Magnum, Bhuyangdev Cross Rd) | `index.html` contact list, footer and JSON-LD |
| Instagram, LinkedIn | `index.html` contact and footer icons, JSON-LD `sameAs` |

### Featured projects

Each project is one `<article class="project-card">` block. Copy a block to add a project or delete one to remove it. Edit the name, developer, location, type, price and amenities, plus:

- `data-category`: one or more of `residential luxury commercial plots` (these drive the filter buttons)
- `data-wa`: the WhatsApp message sent when someone taps **Enquire**
- `data-project`: the project name pre-filled when someone taps **Site Visit**

Only list projects you are authorised to represent. Prices are marked as indicative on the page.

### Testimonials

Each review is one `<article class="t-card">` in the Testimonials carousel. The round avatar shows the client's initials. For Google reviews, the *Google Review* label links to the Rama Realty Google reviews (`a.t-card__source`). Replace that link with the review's own *Share review* link to open the exact review.

The `aria-label="N of 10"` on each card is the slide number: update the numbers if you add or remove a card.

**Video review:** the card with class `t-card--video` plays `assets/videos/gotu-bhavsar-review.mp4`. To add another video, copy that card and change `data-video` and `data-poster`. Blur client faces before publishing, and get the client's permission.

### Numbers

In Achievements, change the number in `data-count="..."`. The counters animate up to that value. Keep the hero stats and the *191+ client reviews / 4.9* rating consistent with the real figures.

### Instagram reels

Each reel in `ul.reels` links to `https://www.instagram.com/reel/ID/` with a cover image in `assets/images/reels/`. Edit the title and view count text directly.

### Enquiry form

By default the form opens **WhatsApp** with the visitor's details pre-filled. To receive enquiries **by email** instead, create a free form at [formspree.io](https://formspree.io) and paste its endpoint into `CONFIG.formEndpoint` at the top of `script.js`:

```js
const CONFIG = {
  whatsappNumber: '918320053933',            // country code + number, digits only
  formEndpoint: '',                          // e.g. 'https://formspree.io/f/abcdwxyz'
  carouselInterval: 6500,                    // testimonial autoplay (ms), 0 = off
};
```

---

## Deploy to GitHub Pages

### Option A: upload in the browser (no Git needed)

1. Sign in to [github.com](https://github.com) and create a **new public repository**, `khushbupatelrealtor.github.io` (this name gives the short address).
2. Click **Add file → Upload files**. Drag in the files and the `assets` folder (leave out `luxury-estate` and `.claude` unless you want them public). Click **Commit changes**.
   - `.nojekyll` is a hidden file. If it doesn't upload, create it on GitHub: **Add file → Create new file**, name it `.nojekyll`, leave it empty and commit.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick branch **`main`** and folder **`/ (root)`**, and click **Save**.
4. After 1–2 minutes the site is live at `https://khushbupatelrealtor.github.io/`. Now do [Before you launch → step 1](#1-website-address).

### Option B: Git command line

```bash
git init
git add .
git commit -m "Launch portfolio website"
git branch -M main
git remote add origin https://github.com/khushbupatelrealtor/khushbupatelrealtor.github.io.git
git push -u origin main
```

Then enable Pages as in step 3 above.


### Custom domain: Netlify and Spaceship

`khushbupatelrealtor.com` is registered at Spaceship and points to the Netlify project `illustrious-chaja-6c0af0`. DNS records at Spaceship:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `@` | `apex-loadbalancer.netlify.com` |
| CNAME | `www` | `illustrious-chaja-6c0af0.netlify.app` |

Netlify creates and renews the HTTPS certificate (Let's Encrypt) itself, so leave **Use your own certificate** empty. It needs both records above.

Netlify can show a **Powered by Netlify** badge in the bottom right corner. Section 40 of `style.css` moves the contact buttons clear of it while it is there. To switch it off: **Project configuration → General → Powered by Netlify badge** (some free teams need a paid plan for this).

---

## After launch: SEO to-do

- [ ] Add the site to **Google Search Console** and submit `sitemap.xml`
- [ ] Check the share preview with a WhatsApp message to yourself or the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- [ ] Put the website link in Instagram, LinkedIn, Facebook and **WhatsApp Business** profiles
- [ ] Ask happy clients to leave Google reviews
- [ ] Check speed with [PageSpeed Insights](https://pagespeed.web.dev) and structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results)

---

## Compliance notes (India)

- Agents who market RERA-registered projects generally need their own RERA agent registration. Check the current **GujRERA** rules and add the registration number to the footer if available.
- Only advertise projects you are authorised to sell.
- Only publish genuine testimonials and figures, with the client's permission.
- Keep the footer **disclaimer** that you're an independent channel partner, not the developer.

---

## Tech notes

- Vanilla HTML5, CSS3 (custom properties, grid, `clamp()`) and ES2020 JavaScript, no dependencies
- Fonts: Google Fonts (Cormorant Garamond, Manrope)
- Icons: inline SVG sprite adapted from [Lucide](https://lucide.dev) (ISC License). The WhatsApp glyph is from [Simple Icons](https://simpleicons.org) (CC0).
- City photos: Wikimedia Commons (see *Ahmedabad photos* above)
- The video popup uses the native `<dialog>` element (Safari 15.4+)
