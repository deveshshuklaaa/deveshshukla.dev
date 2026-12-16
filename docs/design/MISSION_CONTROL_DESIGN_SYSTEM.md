# Engineering Mission Control — Design System & Architecture Specification

**Figma Workspace Reference:** [Figma Design File](https://www.figma.com/design/huKE3nsyUk8P4zBRyVLBlS?node-id=4-2)  
**Project:** Devesh Shukla — Engineering Mission Control  
**Concept:** Cinematic Portfolio × Interactive Engineering Laboratory × Proof of Work  
**Target Viewports:** Desktop 1440px, Laptop 1280px, Tablet 768px, Mobile 390px, Narrow Mobile 320px

---

## 1. Visual Identity & Color System

The interface adopts a futuristic engineering mission-control aesthetic balanced with restrained editorial clarity. It deliberately avoids decorative glassmorphism, random neon gradients, or artificial statistics in favor of crisp telemetry lines, semantic status indicators, and verifiable technical depth.

### Design Tokens

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| **Obsidian** | `#07070A` | Primary background, viewport canvas, terminal backdrops |
| **Deep Surface** | `#0E0E13` | Layer 1 container background, mission control panels |
| **Panel Surface** | `#16161D` | Layer 2 card surfaces, active state backdrops, HUD cards |
| **Panel Border** | `rgba(255, 255, 255, 0.08)` | Subtle structural grid lines and telemetry dividers |
| **Crimson** | `#E5132B` | Accent highlight, primary action indicator, mission markers |
| **Bright Crimson** | `#FF3D5A` | Hover states, active node focus, alert telemetry |
| **Warm White** | `#F4F1EC` | Primary display headers, readable body typography |
| **Secondary Text** | `#A7A6AD` | Subheadings, technical labels, descriptive copy |
| **Muted Text** | `#6D6C75` | Inactive states, metadata timestamps, fine print |
| **Technical Green**| `#72C69B` | System online indicators, verified validation badges, safe states |

---

## 2. Typography & Hierarchy

- **Display Headings:** DM Sans with tight letter-spacing (`-0.03em` to `-0.04em`), uppercase telemetry tracking.
- **Body & Interface:** DM Sans (`400`, `500`), line-height `1.6`, optimized for sustained reading.
- **System Telemetry & Code:** IBM Plex Mono (`400`, `500`), used for coordinates, timestamps, commit SHAs, terminal inputs, and architectural specifications.

---

## 3. Viewport Specifications & Breakpoints

### Desktop (1440px)
- Margin: `64px` to `80px`
- Grid: 12-column telemetry grid, max container width `1360px`
- Architecture diagrams: Full horizontal visual pipeline with detail inspection panel on right.
- Playgrounds: Split viewport (60% interactive simulator / 40% telemetry readout).

### Laptop (1280px)
- Margin: `48px`
- Content width: `1200px`
- Seamless auto-layout adjustments with fluid typography clamps.

### Tablet (768px)
- Margin: `32px`
- Interactive diagrams adapt to vertical sequence nodes with tap-to-inspect drawers.
- 2-column project cards and laboratory selector tabs.

### Mobile (390px) & Narrow Mobile (320px)
- Margin: `20px` (or `16px` at 320px)
- Single-column flow with horizontal scroll containers for data pipelines.
- Touch targets strictly enforced at $\ge 44\text{px}$.
- No horizontal layout overflow.

---

## 4. Key Systems & Interactive Features

1. **Cinematic Opening Sequence:**
   - 2.5-second sequence with Studio Reveal ("DEVESH SHUKLA // ENGINEERING MISSION CONTROL").
   - Escape / Enter to skip immediately; session persistence prevents intrusive repetition.
2. **Tri-Mode System Selector:**
   - **Recruiter Mode:** High-density, printable summary, 1-click résumé, key metrics.
   - **Engineer Mode:** Interactive Architecture Explorer, full Laboratory simulators, and Decision Log.
   - **Researcher Mode:** In-depth HemoPhysio methodology, 34-feature extraction, and Leave-One-Subject-Out validation.
3. **Global Command Palette (Ctrl+K / Cmd+K):**
   - Instant keyboard navigation to systems, simulators, decisions, and external profiles.
4. **Interactive Architecture Explorer:**
   - SVG-based clickable component graph for all four systems (CyberLabX, HemoPhysio, StockBill, SmartSpray).
5. **Interactive Laboratory (Playground):**
   - Safe frontend simulations of ephemeral containers, tri-modal pesticide actuation, biomechanical kinematic analysis, and ACID transaction billing.
6. **GitHub Proof of Work:**
   - Real-time cached public repository metadata, commit recency, and verified repo links.
7. **Portfolio Assistant ("ASK DEVESH"):**
   - Grounded local knowledge base providing instant answers with zero exposed cloud API keys.

