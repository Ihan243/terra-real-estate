# TERRA — Development Handoff (Codex Specification)

**Concept Website — Demonstration Project**  
**Designed & Developed by AB Studio**

---

## 1. Screen Inventory & Routes

| Screen / Deliverable | Route | Viewport | File |
| :--- | :--- | :--- | :--- |
| **Interactive Door Experience** | `/` (first-visit session gate) | Desktop & Mobile | `screens/interactive-door/InteractiveDoorExperience.html` |
| **Homepage** | `/inicio` (`/en`) | Desktop (1280px) | `screens/homepage/Homepage.html` |
| **Property Catalogue** | `/propiedades` | Desktop (1280px) | `screens/property-catalogue/PropertyCatalogue.html` |
| **Property Details** | `/propiedades/:slug` | Desktop (1280px) | `screens/property-details/PropertyDetails.html` |
| **Saved Properties** | `/guardadas` | Desktop (1280px) | `screens/saved-properties/SavedProperties.html` |
| **Locations** | `/ubicaciones` | Desktop (1280px) | `screens/locations/Locations.html` |
| **Services** | `/servicios` | Desktop (1280px) | `screens/services/Services.html` |
| **List Your Property** | `/enlistar` | Desktop (1280px) | `screens/list-property/ListYourProperty.html` |
| **About & Agents** | `/nosotros` | Desktop (1280px) | `screens/about-agents/AboutAgents.html` |
| **Contact & Viewing Request** | `/contacto` | Desktop (1280px) | `screens/contact-viewing/ContactViewing.html` |
| **Mobile Experience** | All routes | Mobile (390px) | `screens/mobile-experience/`, `mobile-catalogue/`, `mobile-details/`, `mobile-pages/` |

---

## 2. Design Tokens & Typography (`DESIGN.md` + `tailwind.config.js`)
- **Brand Palette**: Warm Ivory `#F5F3ED`, Charcoal `#242622`, Olive `#777D6B` (use `#5B6150` `light-secondary` for small text on light backgrounds to guarantee >= 4.5:1 WCAG AA), Bronze `#B29B80` (use `#DCC2A6` `dark-tertiary` on dark backgrounds), Stone `#D9D4CA`, White `#FFFFFF`.
- **Fonts (Google Fonts)**: `Cormorant Garamond` (`display`, `headline`), `Manrope` (`label`), `Inter` (`body`).
- **Icons**: `Lucide` (`1.5px` stroke weight).
- **Reusable Components (`components/*.html`)**: `button.html`, `card.html`, `input-field.html`, `select.html`, `typography.html`.

---

## 3. Demo Property Dataset (6 Fictional Residences)

```json
[
  { "id": "casa-horizonte", "name": "Casa Horizonte", "location": "Escazú", "op": "venta", "type": "Residencia", "priceUSD": 895000, "beds": 4, "baths": 4.5, "areaM2": 480, "lotM2": 1200 },
  { "id": "villa-oliva", "name": "Villa Oliva", "location": "Santa Ana", "op": "venta", "type": "Villa", "priceUSD": 650000, "beds": 3, "baths": 3.5, "areaM2": 360, "lotM2": 950 },
  { "id": "pacific-residence", "name": "Pacific Residence", "location": "Jacó", "op": "venta", "type": "Residencia", "priceUSD": 780000, "beds": 3, "baths": 3, "areaM2": 320, "lotM2": 800 },
  { "id": "casa-brisa", "name": "Casa Brisa", "location": "Tamarindo", "op": "venta", "type": "Villa", "priceUSD": 1250000, "beds": 4, "baths": 4.5, "areaM2": 510, "lotM2": 1600 },
  { "id": "urban-loft", "name": "The Urban Loft", "location": "Rohrmoser", "op": "alquiler", "type": "Apartamento", "priceUSD": 285000, "beds": 2, "baths": 2, "areaM2": 165, "lotM2": 0 },
  { "id": "canopy-estate", "name": "Canopy Estate", "location": "Nosara", "op": "venta", "type": "Villa", "priceUSD": 1450000, "beds": 5, "baths": 5.5, "areaM2": 640, "lotM2": 3800 }
]
```

---

## 4. Functional & Technical Requirements
- **Filters & Map**: Client-side filtering by `op`, `location`, `type`, `maxPrice`, `minBeds`, `amenities`, and sorting (`relevance`, `price-asc`, `price-desc`, `area-desc`). Map View pins sync with the preview card.
- **Favorites (`SavedProperties`)**: Stored locally in `localStorage` under `terra_saved_ids` (wrapped in `try/catch`, no authentication).
- **Bilingual ES/EN**: Spanish (`es`) default; `ES/EN` toggle updates all `[data-i18n]` keys without page reload.
- **Forms**: Client-side validation (name, email format, phone) with loading and simulated confirmation states; zero real backend submissions.
- **Accessibility & Performance**: WCAG 2.2 AA contrast verified, keyboard-navigable lightbox (`Escape`, `ArrowLeft`, `ArrowRight`), semantic landmarks, `noindex, nofollow` meta tags while fictional, Lighthouse Performance 90+ target.
- **Out of Scope**: No CRM, business management, admin panel, auth, database, payments, or external automations.
