# Codex Image Generation Prompts — `interior design studio`

> **Pure White (`#FFFFFF`) & Metallic Gold Edition — Award-Winning Editorial Architecture Website**
>
> This document combines:
> 1. **Research Summary**: How an Awwwards-caliber **luxury dermatologist clinic** editorial homepage structure (clinical precision, pure-white light-mode hygiene, trust-first hierarchy, diagnostic pathway, practitioner authority, and 10+ calm breathing sections) maps seamlessly to the **`interior design studio`** brand.
> 2. **Strict Color & Framing Rules** (Zero Ivory Policy + Mobile-Safe Center Framing).
> 3. **Exact Homepage Section-to-Image Inventory** (17 bespoke assets: **1 Logo + 16 Homepage Visuals**).
> 4. **Copy-Paste Ready Codex Prompts** for every single asset, mapped 1-to-1 to `public/images/<filename>`. Dropping Codex-generated PNG/WEBP files into `public/images/` with the matching filenames automatically updates the Next.js site with zero code edits.

---

## 1. Research Summary — Layout, Structure & Section Architecture

### Why Luxury Dermatologist Clinic Architecture Elevates an Interior Design Studio
Studying Awwwards-recognized luxury dermatology clinics alongside Site-of-the-Day (SOTD) interior design studios reveals a remarkably strong structural overlap:

| Luxury Dermatologist Clinic Pattern | Adapted `interior design studio` Homepage Section | Why It Works Visually |
| --- | --- | --- |
| Minimalist Header (Wordmark + 4–5 Links + "Book Consultation") | **01. Floating Pure-White Navbar** | High restraint signals ultra-luxury authority from pixel one. |
| Full-Bleed Macro Sanctuary Hero | **02. Full-Bleed Animated Hero** | Full-viewport architectural photograph revealed via clip-path curtain + Ken Burns settle, layered with sequenced choreographed typography. |
| Clinical Philosophy / Editorial Spread | **03. Brand Manifesto & Studio Metrics** | Print-magazine whitespace (`#FFFFFF`) with metallic gold hairlines and scroll-triggered typographic reveals. |
| Curated Treatment Menu (Hover Preview) | **04. Signature Atelier Menu** | Interactive 4-discipline service list with live image crossfade preview and metallic gold indices (`01`–`04`). |
| Transformation / Case Studies Showcase | **05. Card Stack Flow — Flagship Projects** | Signature sticky stacking card flow (`sticky` + scroll-linked scale/depth parallax) showcasing 4 iconic interior commissions. |
| Clinical Care Pathway (4 Steps) | **06. Spatial Methodology** | Precision 4-phase process (*Discovery → Concept → Materiality → Handover*) reinforcing trust and architectural rigor. |
| Board-Certified Practitioners | **07. The Principals (Lead Architects)** | Editorial centered portraits on seamless pure white `#FFFFFF` backdrops highlighting awards, credentials, and craft philosophy. |
| Science & Active Ingredients | **08. Materiality & Tactile Swatches** | Macro textures of pure Statuario marble, brushed 24K gold brass, crisp white lime plaster, and bleached architectural oak. |
| Interactive Skin Diagnostic Quiz | **09. Interactive Space Consultation Pathway** | Frontend-only 3-step selector guiding clients to a curated design brief before opening the consultation modal. |
| Press Logos & Verified Patient Quotes | **10. Press Ticker & Editorial Testimonials** | Desaturated publication strip (*AD, Wallpaper\*, Elle Decor, Vogue Living, Dezeen*) + understated editorial quote carousel. |
| Doctor-Authored Journal | **11. The Studio Journal** | 3-column asymmetric editorial insights reinforcing design thought leadership. |
| Grand Dark/Light Conversion Footer | **12. Pure-White Grand CTA & Footer** | Stays strictly inside pure light mode (`#FFFFFF` canvas, `#111111` ink, metallic gold gradients) with direct consultation trigger and city offices. |

---

## 2. Strict Global Design Tokens (Zero Ivory Rule)

Every prompt below **strictly enforces**:
- **Canvas & Surfaces**: Pure optical white `#FFFFFF` (`RGB 255, 255, 255`), whisper-cool neutral gray `#FAFAFA` / `#F5F5F5` only where subtle architectural depth is required. **NEVER** ivory, cream, bone, parchment, beige, ecru, champagne-white, or warm yellow tint (`#FAF8F5`, `#F5F0E8`, `#FFFDF5` are strictly forbidden).
- **Metallic Gold Gradient Accents**: Realistic brushed/satin/polished 18K–24K metallic gold reflections (`#8A6414 → #BF953F → #FBF3B8 → #D4AF37 → #AA7C1C → #F5E194`), used cleanly on hardware, lighting, inlays, frames, hairlines, and typographic highlights.
- **Photography Color Grading**: Daylight-balanced crisp neutral white balance (`5500K–6000K`), clean specular reflections, zero sepia, zero yellow/orange tungsten wash across white walls or shadows.
- **Typography Pairing**: High-contrast editorial serif (`Cormorant Garamond`) paired with ultra-clean grotesque sans-serif (`Inter` / `Plus Jakarta Sans`).

---

## 3. Mobile-Responsive Framing Rules (Mandatory for Every Codex Prompt)

To guarantee that **NO image crops awkwardly, pushes off to the left/right, or loses its focal point on mobile (`375×812`) OR desktop (`1440×900` / `1920×1080`)**:
1. **Center-Weighted Composition**: Main hero object, focal furniture, sculptural staircase, architectural archway, or portrait head/shoulders **MUST sit inside the central 45%–55% horizontal band** and central vertical third.
2. **Symmetrical Breathing Space**: Generous uncluttered pure-white margins on the left, right, top, and bottom (so CSS `object-cover object-center` works identically across `16:9`, `4:3`, `4:5`, and `9:16` viewports).
3. **Zero Edge-Cut Elements**: Never place essential lamps, chairs, faces, logos, or text in the outer 22% left/right edges.
4. **Hero Specific Safe Zone**: The central-lower / center third of `hero-atelier.png` must maintain soft, open pure-white architectural serenity so choreographed display typography stays razor legible on both desktop and mobile without heavy dark overlays.

---

## 4. Complete Asset Inventory (17 Images)

| # | Filename (`public/images/...`) | Homepage Section | Aspect Ratio | Recommended Size | Framing Priority |
| - | --- | --- | --- | --- | --- |
| 00 | `logo-mark.png` | Header, Footer, Brand Icon | `1:1` | `1024×1024` | Dead-center monogram + crisp breathing margin |
| 01 | `hero-atelier.png` | 02. Full-Bleed Hero | `16:9` | `1920×1080` | Symmetrical central 50% safe for `9:16` mobile crop |
| 02 | `service-architecture.png` | 04. Atelier Menu — 01 | `4:3` | `1400×1050` | Centered vaulted corridor |
| 03 | `service-residential.png` | 04. Atelier Menu — 02 | `4:3` | `1400×1050` | Centered living vignette |
| 04 | `service-hospitality.png` | 04. Atelier Menu — 03 | `4:3` | `1400×1050` | Centered marble reception desk |
| 05 | `service-bespoke.png` | 04. Atelier Menu — 04 | `4:3` | `1400×1050` | Centered sculptural brass armchair & plinth |
| 06 | `project-white-pavilion.png` | 05. Card Stack 01 | `16:10` | `1600×1000` | Centered double-height lounge |
| 07 | `project-penthouse-aurum.png` | 05. Card Stack 02 | `16:10` | `1600×1000` | Centered dining salon & gold halo chandelier |
| 08 | `project-maison-lumiere.png` | 05. Card Stack 03 | `16:10` | `1600×1000` | Centered serene suite & gold fluted wall |
| 09 | `project-gallery-residence.png` | 05. Card Stack 04 | `16:10` | `1600×1000` | Centered spiral staircase with gold rail |
| 10 | `principal-ananya.png` | 07. Principal 01 | `3:4` | `960×1280` | Head & shoulders dead-center, pure `#FFFFFF` backdrop |
| 11 | `principal-vikram.png` | 07. Principal 02 | `3:4` | `960×1280` | Head & shoulders dead-center, pure `#FFFFFF` backdrop |
| 12 | `principal-elena.png` | 07. Principal 03 | `3:4` | `960×1280` | Head & shoulders dead-center, pure `#FFFFFF` backdrop |
| 13 | `material-statuario.png` | 08. Materiality 01 | `4:5` | `1080×1350` | Centered flat-lay marble + brass inlay |
| 14 | `material-brass.png` | 08. Materiality 02 | `4:5` | `1080×1350` | Centered brushed metallic gold fluted bars |
| 15 | `material-plaster.png` | 08. Materiality 03 | `4:5` | `1080×1350` | Centered crisp white architectural plaster relief |
| 16 | `material-oak.png` | 08. Materiality 04 | `4:5` | `1080×1350` | Centered bleached cool-white oak slat & gold joint |

---

## 5. Copy-Paste Codex Prompts

### Shared Negative Prompt (Append to EVERY Generation Call)
```text
NO ivory, NO cream, NO beige, NO yellow tint on white walls, NO warm tungsten color cast, NO sepia, NO off-white parchment tones, NO cluttered decor, NO watermarks, NO stock photo artifacts, NO distorted geometry, NO asymmetrical off-center focal subjects, NO subject touching left or right frame edges, NO text or typography inside photographs (except logo-mark.png).
```

---

### 00. Brand Logo — `public/images/logo-mark.png`
- **Usage**: Header brand mark, mobile navigation drawer, footer mark, social avatar.
- **Aspect Ratio**: `1:1` (`1024×1024` PNG, solid pure `#FFFFFF` background).
- **Codex Prompt**:
```text
Minimalist ultra-luxury architectural brand logo emblem on a flat, seamless, pure optical white (#FFFFFF) background with zero gradients or ivory tint in the background. Dead-center symmetrical geometric monogram intertwining clean fine-line letters "I", "D", and "S" inside a razor-thin architectural double arch frame representing timeless interior architecture. Rendered in a realistic reflective metallic gold gradient (rich antique bronze #8A6414, satin bullion gold #D4AF37, crisp champagne highlight #FBF3B8, soft brushed metal sheen) with crisp vector precision and subtle specular dimensionality. Generous pure white margin around all four sides (logo occupies the central 55% of the canvas so it never clips in circular, square, or mobile crops). Flat graphic brand identity presentation, museum-grade luxury, inspired by Cartier and haute architectural ateliers. Zero shadows extending across edges, zero background texture, zero extra slogans, zero ivory.
```

---

### 01. Full-Bleed Hero Background — `public/images/hero-atelier.png`
- **Usage**: Section 02 full-bleed viewport hero background (`100svh`), revealed with animated clip-path curtain + scale settle behind choreographed editorial headline text.
- **Aspect Ratio**: `16:9` (`1920×1080` PNG/WEBP).
- **Codex Prompt**:
```text
Award-winning architectural photography of an ultra-minimalist luxury double-height living gallery interior designed by "interior design studio", strictly in pure optical white (#FFFFFF) and metallic brushed gold accents. Perfectly symmetrical one-point central perspective looking straight down a serene gallery-like white space: smooth pure white architectural lime-plaster walls (zero ivory, zero cream, zero beige, crisp cool daylight 5600K white balance), seamless honed pure white Statuario marble floor with delicate cool-grey veining, a sculptural minimalist pure white bouclé sofa perfectly centered in the lower middle third, a low sculpted pure white marble monolith coffee table with thin brushed 24K metallic gold brass legs dead-center, and an airy floating geometric ring chandelier in reflective metallic gold suspended high in the upper center. Soft diffused morning architectural sunlight creating delicate pure-grey shadows and luminous pure-white highlights with subtle open bright central space suitable for editorial typography overlay. Wide generous uncluttered pure white architectural walls flanking both left and right edges so the central 50% vertical crop looks completely balanced, centered, and breathtaking on a 9:16 mobile smartphone screen. Shot on Hasselblad medium-format camera, 24mm tilt-shift lens, razor-straight verticals, Architectural Digest / Awwwards SOTD cover quality.
```

---

### 02. Atelier Menu 01 — `public/images/service-architecture.png`
- **Usage**: Section 04 (*Spatial Architecture* interactive preview).
- **Aspect Ratio**: `4:3` (`1400×1050`).
- **Codex Prompt**:
```text
Minimalist luxury editorial architectural photograph of a sculptural pure white arched interior corridor and atrium. Pure optical white (#FFFFFF) matte plaster vaults with zero ivory or cream cast, recessed razor-thin brushed metallic gold vertical shadow-gap reveals lining the archway edges, pale cool-white Statuario stone flooring reflecting soft diffused daylight. Symmetrical dead-center one-point perspective drawing the eye to a single luminous white wall and a slim metallic gold architectural wall sconce centered in the distance. Generous clean white wall framing on left and right for flawless centered mobile cropping. Hasselblad tilt-shift editorial photography, crisp neutral 5600K daylight, museum calm.
```

---

### 03. Atelier Menu 02 — `public/images/service-residential.png`
- **Usage**: Section 04 (*Private Residences* interactive preview).
- **Aspect Ratio**: `4:3` (`1400×1050`).
- **Codex Prompt**:
```text
Ultra-clean editorial interior photograph of a serene private luxury residence salon in pure optical white (#FFFFFF) and metallic gold. Dead-center symmetrical vignette featuring a curved crisp pure white architectural fireplace plinth with a delicate recessed brushed metallic gold brass hearth trim, flanked harmoniously by soft daylight shadows and a single sculptural pure white ceramic vessel dead-center on the mantel. Minimalist cool-white honed marble floor, zero ivory, zero beige, zero yellow light cast. Outer 22% left and right edges remain calm pure white architectural wall space so centered mobile crops stay perfectly composed. Architectural Digest editorial realism, medium-format tilt-shift lens.
```

---

### 04. Atelier Menu 03 — `public/images/service-hospitality.png`
- **Usage**: Section 04 (*Boutique Hospitality* interactive preview).
- **Aspect Ratio**: `4:3` (`1400×1050`).
- **Codex Prompt**:
```text
Luxury boutique hotel reception lobby photograph styled like a private architectural sanctuary, pure optical white (#FFFFFF) canvas with metallic gold precision accents. Perfectly centered monolithic curved reception desk crafted from cool-white Statuario marble wrapped along its vertical base reveal with satin brushed 24K metallic gold brass. Behind the desk sits a tall symmetrical fluted pure white architectural wall illuminated by neutral 5600K skylight casting clean whisper-grey shadows. Wide calm open pure white space on left and right edges ensuring the entire reception desk remains centered when cropped vertically for mobile. Zero ivory, zero cream, zero clutter, razor-straight architectural photography.
```

---

### 05. Atelier Menu 04 — `public/images/service-bespoke.png`
- **Usage**: Section 04 (*Bespoke Furnishings* interactive preview).
- **Aspect Ratio**: `4:3` (`1400×1050`).
- **Codex Prompt**:
```text
Gallery-grade editorial still-life interior photograph of a single bespoke sculptural lounge armchair in pure optical white (#FFFFFF) bouclé resting on sleek tapered satin brushed metallic gold tubular legs, paired with a slim circular metallic gold pedestal side table, positioned strictly dead-center inside a minimal pure white architectural gallery alcove. Soft cool daylight from above casts crisp delicate grey contact shadows across seamless pure white matte resin flooring. Generous pure white negative space on left, right, top, and bottom so desktop and mobile centered crops preserve the entire chair effortlessly. Zero ivory, zero cream, zero warm cast, high-fashion furniture monograph aesthetic.
```

---

### 06. Card Stack Project 01 — `public/images/project-white-pavilion.png`
- **Usage**: Section 05 (*The White Pavilion* — Sticky Card Stack 01).
- **Aspect Ratio**: `16:10` (`1600×1000`).
- **Codex Prompt**:
```text
Architectural monograph photograph of "The White Pavilion", an ultra-luxury minimalist residence lounge built entirely in pure optical white (#FFFFFF) concrete, plaster, and cool-white Statuario marble with refined metallic brushed gold linear inlays. Strictly symmetrical center-weighted framing: a sculptural low pure white modular sofa faces a rectangular floating brushed gold and white marble center table in the middle 50% of the frame, backed by soaring pure white floor-to-ceiling frameless glass doors filtering crisp cool-white daylight. Zero ivory, zero beige, zero warm tint. Wide clean pure white architectural piers on far left and right edges so mobile 4:5 and 9:16 center crops keep the complete living composition cleanly framed. Hasselblad medium-format architectural photography, 5600K natural light.
```

---

### 07. Card Stack Project 02 — `public/images/project-penthouse-aurum.png`
- **Usage**: Section 05 (*Penthouse Aurum* — Sticky Card Stack 02).
- **Aspect Ratio**: `16:10` (`1600×1000`).
- **Codex Prompt**:
```text
Editorial architectural photography of "Penthouse Aurum", an airy sky-high luxury dining salon strictly in pure optical white (#FFFFFF) and metallic gold. Center-aligned one-point symmetrical perspective showcasing a sculptural pure white honed marble oval dining table dead-center, surrounded symmetrically by minimalist pure white leather dining chairs with hairline brushed metallic gold legs, beneath a sweeping elliptical suspended metallic gold halo chandelier floating cleanly in the upper center. Seamless pure white micro-cement floor and crisp white coffered ceiling. Zero ivory, zero cream, zero tungsten yellowness; balanced 5600K daylight flooding from clean side glazing. Outer left/right margins open and quiet for flawless centered mobile responsiveness.
```

---

### 08. Card Stack Project 03 — `public/images/project-maison-lumiere.png`
- **Usage**: Section 05 (*Maison Lumière* — Sticky Card Stack 03).
- **Aspect Ratio**: `16:10` (`1600×1000`).
- **Codex Prompt**:
```text
Award-winning interior photography of "Maison Lumière", a serene luxury penthouse primary bedroom sanctuary in pure optical white (#FFFFFF) with metallic brushed gold detailing. Perfectly symmetrical centered composition: a low architectural platform bed dressed in crisp optical white Italian percale linens positioned dead-center beneath a full-height fluted pure white wall panel framed by razor-thin satin metallic gold brass inlay channels, flanked by matching minimal white stone floating nightstands holding tiny slim metallic gold linear lamps. Generous pure white negative space on left and right walls keeps the bed and fluted gold backdrop centered on mobile viewports. Strictly zero ivory, zero cream, zero warm yellow cast, crisp cool morning daylight, medium-format tilt-shift precision.
```

---

### 09. Card Stack Project 04 — `public/images/project-gallery-residence.png`
- **Usage**: Section 05 (*Gallery Residence* — Sticky Card Stack 04).
- **Aspect Ratio**: `16:10` (`1600×1000`).
- **Codex Prompt**:
```text
Dramatic editorial architectural photograph of "Gallery Residence", featuring a breathtaking sculptural helical spiral staircase crafted from seamless pure optical white (#FFFFFF) plaster curving gracefully upward with a continuous razor-thin ribbon handrail in mirror-satin metallic 24K gold brass. Staircase helix is positioned squarely in the central 50% horizontal band of the frame against a pure white curved atrium skylight flooding crisp neutral 5600K daylight from above. Soft whisper-grey architectural shadows sculpt the white risers; zero ivory, zero cream, zero beige anywhere. Calm pure white gallery margins left and right ensure perfect centered mobile cropping. Hasselblad cover-worthy architectural art photography.
```

---

### 10. Principal Portrait 01 — `public/images/principal-ananya.png`
- **Usage**: Section 07 (*Ananya Mehta — Founding Creative Director*).
- **Aspect Ratio**: `3:4` (`960×1280`).
- **Codex Prompt**:
```text
High-fashion editorial studio portrait of a poised South Asian female architect and creative director in her late 30s, wearing a sharp minimalist tailored pure white (#FFFFFF) architectural blazer with a subtle tiny brushed metallic gold lapel pin. Seated or standing calmly facing slightly toward camera with warm composed confidence. Head and shoulders positioned strictly dead-center horizontally with generous headroom and clean side margins so mobile and circle/square avatar crops never clip head or shoulders. Seamless flat pure optical white (#FFFFFF) photography cyclorama backdrop with zero ivory, zero cream, zero grey vignetting. Crisp diffused beauty-editorial daylight (5600K), ultra-sharp skin realism, Vogue Business / Kinfolk architectural authority portrait.
```

---

### 11. Principal Portrait 02 — `public/images/principal-vikram.png`
- **Usage**: Section 07 (*Vikram Kapoor — Principal Architect*).
- **Aspect Ratio**: `3:4` (`960×1280`).
- **Codex Prompt**:
```text
High-fashion editorial studio portrait of a distinguished South Asian male principal architect in his early 40s, wearing a crisp minimalist tailored charcoal-black crewneck knit beneath a structured pure optical white (#FFFFFF) collarless architectural jacket with subtle brushed metallic gold cuff detail. Calm authoritative expression. Head and shoulders strictly centered horizontally with generous pure white breathing room on top, left, and right for responsive desktop and mobile framing. Seamless flat pure optical white (#FFFFFF) cyclorama studio backdrop (zero ivory, zero cream, zero warm cast). Crisp 5600K diffused natural studio lighting, sharp editorial magazine realism.
```

---

### 12. Principal Portrait 03 — `public/images/principal-elena.png`
- **Usage**: Section 07 (*Elena Moreau — Director of Materiality*).
- **Aspect Ratio**: `3:4` (`960×1280`).
- **Codex Prompt**:
```text
High-fashion editorial studio portrait of a refined European female design director in her late 30s, hair sleekly styled back, wearing a sculptural minimalist pure optical white (#FFFFFF) silk high-neck blouse accented with delicate understated satin metallic gold hoop earrings. Serene artistic composure. Head and shoulders strictly centered horizontally with generous headroom and symmetrical pure white side margins so mobile crops stay impeccably balanced. Seamless flat pure optical white (#FFFFFF) studio backdrop with zero ivory, zero cream, zero yellowish tone. Clean 5600K diffused daylight, crisp editorial clarity.
```

---

### 13. Materiality Swatch 01 — `public/images/material-statuario.png`
- **Usage**: Section 08 (*Statuario Marble & Gold Inlay*).
- **Aspect Ratio**: `4:5` (`1080×1350`).
- **Codex Prompt**:
```text
Macro overhead flat-lay studio photograph of a luxury honed pure optical white (#FFFFFF) Italian Statuario marble slab featuring whisper-cool silver-grey veins, precision-inlaid directly down the exact vertical center with a single crisp razor-thin hairline strip of satin brushed metallic 24K gold brass. Symmetrical minimal composition resting on pure white seamless surface with soft diffused grazing daylight capturing genuine metallic specular sheen along the gold brass seam. Zero ivory, zero cream, zero yellow cast on the marble. Subject centered with clean borders safe for mobile crop ratios.
```

---

### 14. Materiality Swatch 02 — `public/images/material-brass.png`
- **Usage**: Section 08 (*Brushed 24K Architectural Brass*).
- **Aspect Ratio**: `4:5` (`1080×1350`).
- **Codex Prompt**:
```text
Macro architectural material study of vertical fluted satin-brushed metallic 24K gold brass bars neatly arrayed directly in the center against a crisp pure optical white (#FFFFFF) seamless studio backing panel. Crisp cool 5600K diffused lighting creates a silky liquid metallic gradient across every curved flute—deep antique gold shadows transitioning to champagne metallic specular highlights—contrasting sharply with pure optical white negative space on left and right edges. Strictly zero ivory, zero cream, luxury hardware atelier macro photography.
```

---

### 15. Materiality Swatch 03 — `public/images/material-plaster.png`
- **Usage**: Section 08 (*Pure Optical Lime Plaster*).
- **Aspect Ratio**: `4:5` (`1080×1350`).
- **Codex Prompt**:
```text
Macro architectural detail photograph of sculptural hand-troweled fluted pure optical white (#FFFFFF) lime plaster relief panel framed delicately down the center by a slender brushed metallic gold shadow-line reveal. Side-grazing crisp cool daylight sculpts gentle whisper-grey dimensional curves across pure white matte plaster with zero cream, zero ivory, zero beige undertone. Centered symmetrical composition with generous pure white breathing margin on every edge for effortless mobile responsive framing.
```

---

### 16. Materiality Swatch 04 — `public/images/material-oak.png`
- **Usage**: Section 08 (*Bleached White Oak & Brass Joinery*).
- **Aspect Ratio**: `4:5` (`1080×1350`).
- **Codex Prompt**:
```text
Macro architectural craftsmanship photograph of ultra-pale cool-bleached white oak linear timber slats joined at the exact center by a minimal precision-machined brushed metallic gold butterfly inlay key, photographed against a pure optical white (#FFFFFF) architectural gallery wall. Neutral 5600K daylight highlights crisp natural wood pore texture kept strictly cool-neutral white (zero yellow oak, zero honey tone, zero ivory, zero cream) alongside rich satin metallic gold contrast. Centered composition with clean symmetrical margins safe for all desktop and mobile crops.
```

---

## 6. How to Replace Assets With Codex Output

1. Generate each image in Codex using the exact prompt + shared negative prompt above.
2. Export at the recommended dimensions listed in Section 4 (PNG or high-quality WebP, `sRGB` color profile).
3. Save each file to `public/images/<filename>` (overwriting the matching preview file).
4. Refresh `http://localhost:3000` — every section, responsive breakpoint, AOS reveal, and sticky Card Stack Flow updates automatically without changing a single line of code.
