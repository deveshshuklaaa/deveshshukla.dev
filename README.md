# Devesh Shukla — Engineering Mission Control

> Cinematic Portfolio × Interactive Engineering Laboratory × Verifiable Proof of Work

A mission-control developer portfolio experience showcasing production-grade software systems, applied machine learning pipelines, distributed backend architectures, and embedded hardware actuation.

- **Production Domain:** [deveshshukla.dev](https://deveshshukla.dev)
- **Figma Design Reference:** [Figma Design File](https://www.figma.com/design/huKE3nsyUk8P4zBRyVLBlS?node-id=4-2)
- **Design System Specification:** [docs/design/MISSION_CONTROL_DESIGN_SYSTEM.md](docs/design/MISSION_CONTROL_DESIGN_SYSTEM.md)
- **Editorial Archive & V4 Audit:** [docs/design/README.md](docs/design/README.md)
- **Branch:** `design/engineering-mission-control` (Isolated from production `main`)

---

## 1. Core Architectural Systems (4 Verified Projects)

1. **HemoPhysio (`SYS-01`):**
   Haemophilia Exercise Analysis & Assisted Physiotherapy Evaluation. Extracts 33 skeletal landmarks and 34 biomechanical kinematic features across 11 physical therapy exercises, with temporal sequence modeling using PyTorch LSTMs under strict Leave-One-Subject-Out (LOSO) cross-validation (~78.97% overall accuracy, 77.42% balanced accuracy across 195 verified repetitions).
   *Repository:* [github.com/dhruvsharma06-web/Haemophilia](https://github.com/dhruvsharma06-web/Haemophilia)
   *(Research prototype; not a medical diagnostic device).*

2. **StockBill (`SYS-02`):**
   High-Integrity FMCG Inventory Management & Billing Engine. Relational 3NF PostgreSQL schema, Django REST Framework modular backend, and React dashboard with row-level locks (`SELECT ... FOR UPDATE`) and database-level ACID transactions to eliminate inventory drift and negative stock anomalies.
   *Repository:* [github.com/deveshshuklaaa/StockBill](https://github.com/deveshshuklaaa/StockBill)

3. **SmartSpray (`SYS-03`):**
   AI-Powered Intelligent Pesticide Sprinkling System. Integrates real-time YOLO weed detection with an asynchronous FastAPI command bridge and ESP32 microcontroller firmware. Features tri-modal operational logic (**AUTO**, **ASSISTED** with human confirmation, and **MANUAL**) with hardware safety watchdog cutoffs.
   *Repository:* [github.com/dhruvsharma06-web/smart_spray_ai](https://github.com/dhruvsharma06-web/smart_spray_ai)

4. **CyberLabX (`SYS-04`):**
   Browser-Based Virtual Cybersecurity Sandbox. Dynamically manages ephemeral Docker challenge containers programmatically via `dockerode` daemon socket APIs, assigning per-session isolated bridge networks and CPU/RAM quotas with in-browser terminal integration.
   *Repository:* [github.com/deveshshuklaaa/CyberLabX](https://github.com/deveshshuklaaa/CyberLabX)
   *(Core container lifecycle verified locally; third-party Google OAuth and Kali images remain unverified academic dependencies).*

---

## 2. Interactive Features

- **Feature 01: Interactive Architecture Explorer (`#architecture`):** Selectable SVG-based component flow diagrams for all four systems showing inputs, outputs, inter-service communications, and technical decisions.
- **Feature 02: Interactive Engineering Laboratory (`#laboratory`):** Four safe client simulations:
  * *CyberLabX:* Ephemeral container lifecycle (IDLE → REQUESTED → PROVISIONING → RUNNING → TERMINATING → STOPPED) with safe interactive CLI (`help`, `nmap -sV`, `cat /flag.txt`, etc.).
  * *SmartSpray:* Tri-modal dashboard with live target bounding boxes, operator approval gating, and ESP32 watchdog cutoff telemetry.
  * *HemoPhysio:* 11-exercise selector, 34 kinematic feature explorer, and LOSO cross-validation breakdown.
  * *StockBill:* Synthetic FMCG product catalog, live cart, PostgreSQL ACID transaction log preview, and tax invoice generation.
- **Feature 03: Recruiter Quick View:** Instant 1-click modal with executive summary, verified education (Somaiya IT BTech, 2028), 2-month internship, core project summaries, direct PDF download, and printable formatting (`window.print()`).
- **Feature 04: Global Command Palette (`Ctrl+K` / `Cmd+K`):** Instant keyboard navigation to systems, simulators, decisions, external profiles, and mode switching.
- **Feature 05: GitHub Proof of Work (`#github-proof`):** Real-time cached public GitHub repository metadata, verified code links, and rate-limit safe fallback.
- **Feature 06: Grounded Portfolio Assistant ("ASK DEVESH"):** Local grounded Q&A intelligence answering questions strictly using verified codebase records with zero external API keys exposed.
- **Feature 07: Engineering Decision Log (`#decisions`):** Deep write-ups covering technical problems, alternatives, chosen approaches, trade-offs, and validation rationale.
- **Feature 08: Skills Constellation (`#skills`):** Interactive matrix mapping each technology to its verified production/prototype systems without artificial percentage bars.
- **Feature 09: My Journey (`#journey`):** Seasons & Episodes visual timeline chronicling academic milestones and systems engineering breakthroughs.

---

## 3. Development & Verification

```bash
# Install dependencies
npm ci

# Run development server
npm run dev

# Run ESLint validation
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 4. Production Safety & Git Protocol

- Work is isolated strictly on branch `design/engineering-mission-control`.
- Pushes directly to `main` are prohibited.
- Production continues to serve the verified site through GitHub Pages on `main`. Merge requires owner review and authorization.
