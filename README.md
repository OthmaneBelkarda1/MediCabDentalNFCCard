# MEDICAB DENTAL — Carte de visite digitale NFC (Popcard)

The premium NFC business card for **MEDICAB DENTAL**, and the first white-label template of the **Popcard** platform.
It's a static single-page site (React · TypeScript · Vite · Tailwind CSS 4 · Three.js / React Three Fiber · Framer Motion) with no backend, ready for Vercel.

| | |
|---|---|
| Lighthouse (mobile, production build) | Performance 93 · Accessibility 100 · Best practices 100 · SEO 100 |
| Initial JS | ≈ 136 kB gzip incl. React and animations (three.js is never in the initial bundle) |
| 3D model download | 0 bytes: the tooth is generated procedurally |

---

## 1. Development

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build in dist/
npm run preview      # serve dist/ locally (test the real build on your phone via your LAN IP)
```

Requires Node ≥ 22.6.

### Project structure

```
src/
  config/
    business.ts        ← ALL client data (the only file to edit for a new client)
    types.ts           ← configuration schema (documented)
  components/
    PremiumHero.tsx            hero: logo, 3D stage, title, slogan, contact actions
    HeroVisual.tsx             poster + lazy WebGL scene, fallbacks, pause off-screen
    three/
      ToothScene.tsx           R3F scene: porcelain material, studio lighting, float/rotation
      toothGeometry.ts         procedural molar (SDF + Surface Nets mesher)
      tooth.worker.ts          meshing runs in a Web Worker
    InteractiveBusinessCard.tsx  CSS 3D card: tilt, glare, flip, thickness
    ContactActions.tsx         profile + "Enregistrer le contact" + Appeler/WhatsApp/E-mail/Site web
    SaveContactButton.tsx      vCard download (iOS opens the native "add contact" sheet)
    AboutSection.tsx · BentoServices.tsx · CategoryVisual.tsx
    QuoteCTA.tsx · LocationSection.tsx · SharePanel.tsx · ShareModal.tsx
    StickyContact.tsx · Footer.tsx
  lib/vcard.ts                 vCard 3.0 generator (also used at build time)
scripts/render-assets.mjs      regenerates poster / OG image / touch icon
```

---

## 2. Customizing for a client (white-label)

Everything client-specific lives in **`src/config/business.ts`**. Components never hard-code client data.

| Key | What it controls |
|---|---|
| `company` | Name, activity, slogan, hero eyebrow line |
| `logo` | Optional `src` / `srcOnDark` image files. When unset, the built-in vector logo is used (`BrandMark` + Montserrat wordmark). |
| `profile` | First name, last name, role, optional `photo` |
| `contact` | Phone (E.164 + display format), **WhatsApp**, e-mail, website, address |
| `theme` | Brand colours (midnight, navy, accent, accentLight, pearl, royal, ink), applied to every component and the 3D lighting at runtime |
| `hero` | 3D asset (`'tooth'` or `'none'`), poster image, material color |
| `about` | Title, text and highlights. **Verified facts only.** |
| `categories` | Bento items: title, description, built-in illustration or licensed photo (`image: { avif, webp, alt }`), WhatsApp message |
| `quote` | Quote section texts and prefilled WhatsApp message |
| `share` | `canonicalUrl` (optional), share title/text |
| `social` | Optional social links (Instagram, Facebook, LinkedIn…) |
| `seo` | Page title and description (injected into `index.html` at build) |
| `popcard` | `showBranding` shows or hides "Powered by Popcard"; optional `url` |

### Before production, confirm with the client

- ⚠️ **WhatsApp number**: `contact.whatsapp` is currently set to the phone number (`212669880074`). Confirm that this line has WhatsApp (ideally WhatsApp Business).
- **Logo**: the MEDICAB DENTAL mark was redrawn as vectors from a photo of the printed card (`src/components/ui/BrandMark.tsx`, also exported as `public/brand/medicab-mark.svg` and `medicab-mark-white.svg`). The wordmark uses Montserrat, like the card. If the client has the original vector file from their designer, it can replace these (set `logo.src`).
- **Colours**: the palette was sampled from the printed card (ink navy `#1C2340`, medical blue `#2F8FD8`, royal wave `#1D4FAE`), then extended with deep midnight tones and luminous accents for the futuristic look.
- **Photography**: the five categories use original line illustrations. To use licensed photos, add WebP/AVIF files to `public/images/` and set `image` on each category. Never use unlicensed images.
- **Production URL**: set `share.canonicalUrl` once the domain is known (QR code, link previews).

### Regenerating images after a change (colors, logo, 3D)

```bash
npm run dev                 # terminal 1
npm run render:assets       # terminal 2 (uses your installed Chrome)
```

This produces `public/brand/tooth-poster.webp` (+ 640 px variant), `og-image.jpg` and `apple-touch-icon.png`.
Also update `public/favicon.svg` if the brand mark changes.

### Reusing the template for another business (restaurant, architect, doctor…)

1. Duplicate the project and edit `business.ts` (colors, texts, categories with photos).
2. Hero: set `hero.asset: 'none'` and provide a `poster` image, or add a new 3D object next to `ToothScene` and register it in `HeroAssetId`.
3. Run `npm run render:assets`, then `npm run build`.

---

## 3. Deploying on Vercel

1. Push the project to a Git repository (GitHub/GitLab/Bitbucket).
2. On vercel.com: **Add New → Project → Import** the repository. Vercel detects Vite. `vercel.json` already sets the build command, the output directory, cache headers and the `text/vcard` content type for `/contact.vcf`.
3. Deploy. Optional: **Settings → Domains** to attach a custom domain (e.g. `carte.medicabdental.ma`) and then set `share.canonicalUrl`.

CLI alternative: `npm i -g vercel && vercel --prod`.

On Vercel, link previews automatically use the production domain (`VERCEL_PROJECT_PRODUCTION_URL`) for the absolute `og:image` URL.

The vCard is generated at build time from `business.ts` (`dist/contact.vcf`). It always matches the config.

---

## 4. Programming the NFC card

1. Use NTAG213/215/216 cards (universal compatibility with iPhone and Android).
2. Install **NFC Tools** (iOS / Android).
3. **Write → Add a record → URL/URI** → enter the **final production URL** (`https://…`).
4. Write, then test on an iPhone (read is automatic on iPhone XS and later, screen unlocked) and an Android phone (NFC enabled).
5. Optional: **lock** the tag (irreversible) to prevent rewriting. Do this only after validating the final URL.

Tip: encode a URL you control long-term (your own domain or a redirect). That way you can change the destination without reprogramming the cards.

The QR code shown on the site (back of the card and "Partager") points to the same URL, which is useful for phones without NFC.

---

## 5. Technical choices

- **Procedural 3D tooth**: an original molar modelled as a signed distance field (crown, four cusps, fissures, two roots) and meshed in a Web Worker (≈ 100 ms). Material: `MeshPhysicalMaterial` with clearcoat and ice-blue sheen, plus an enamel-to-root color gradient. Studio lighting is baked once with PMREM (no HDR download).
- **Mobile performance**:
  - The poster, which is a render of the same scene, appears instantly.
  - WebGL loads on the first interaction (touch, scroll, mouse) or after 5 s, then cross-fades in. The 3D chunk is never on the critical path.
  - DPR is capped at 1.75 on mobile and drops automatically if FPS falls (`PerformanceMonitor`).
  - Rendering pauses when the hero leaves the viewport.
- **Fallbacks**: if WebGL is missing or fails, the static poster stays (with a CSS float). Contact actions never depend on JavaScript animations.
- **Accessibility**: `prefers-reduced-motion` is respected (Framer `MotionConfig` + CSS), the card is a keyboard-accessible button, toasts use `aria-live`, and the share modal handles focus and Escape.
- **vCard**: version 3.0, the most compatible. On iOS, `/contact.vcf` opens the native contact sheet. Elsewhere, it downloads.

### Dev-only route

`/?render=poster` (dev server only, excluded from the production build) renders the tooth on a transparent background for `render:assets`.
