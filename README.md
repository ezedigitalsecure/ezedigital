# ezedigital
Eze Digital Ltd — Cybersecurity &amp; Compliance Services
# Eze Digital — Website & Academy Repository

## Overview
The Eze Digital repository is the official digital presence of **Eze Digital Ltd**, a UK‑based cybersecurity, compliance, and training organisation. We deliver accessible web design, end‑to‑end digital protection, and training — all crafted in plain English, built around your needs.

This repository powers both our core business site and the **Eze Digital Academy**, presenting our services, courses, team, pricing, and student portal — with clear ways to engage, book, and learn.

## Why This Project Exists
This project was created to establish a unified, professional digital home for Eze Digital — one that reflects our dual mission: building secure, beautiful digital foundations *and* empowering people through accessible education.

The website provides a central platform where organisations and individuals can explore our cybersecurity services, training programmes, brand & identity work, and compliance guidance. It also demonstrates modern standards in accessible frontend development, responsive design, modular architecture, and maintainable code — exactly the quality we deliver to clients.

## Core Purpose
- Present **Eze Digital** and **Eze Digital Academy** as one unified brand
- Showcase services: Web & Digital Build, Cybersecurity & Monitoring, Compliance Guidance, Training (CPD accreditation in progress), Brand & Identity
- Deliver clear course details, duration, credit hours, and pricing
- Introduce the team, mission, and UK‑based credentials
- Provide transparent contact, quote, and enquiry pathways
- Serve as a production‑ready, maintainable codebase

## Key Features
- Fully responsive design across desktop, tablet, and mobile devices
- Unified brand identity — dark teal/cyan palette, circuit‑board motif, hexagonal "E" logo
- Dedicated sections: Home, Services, Academy, Student Portal, About Us, Contact
- Complete CPD course catalogue with duration, credit hours, and pricing
- Student and client portal pages (no passwords or files kept on the site)
- Founder & team profiles with clear roles and expertise
- Reusable modular components — navigation, footer, cards, buttons
- Transparent pricing and discount information (schools/charities)
- SEO‑conscious page structure and content organisation
- Clear contact details, legal pages, and social links

## Architecture
The website uses a modular, component‑based architecture designed to keep the codebase organised, consistent, and easy to update across every page.

- **Shared components** — Single source for header, navigation, footer, and call‑to‑action elements so changes apply site‑wide
- **Reusable UI patterns** — Course cards, service blocks, pricing tables, and buttons with uniform styling
- **Logical separation** — Pages grouped by function so new content can be added without rebuilding the whole system
- **Consistent styling** — Central CSS variables for colours, typography, and spacing ensuring brand uniformity

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript (vanilla)
- Responsive mobile‑first design

### Development & Version Control
- Git
- GitHub
- VS Code

### Deployment
- Direct deployment via Git — files pushed to live hosting

## Live Website
**https://ezedigital.co.uk**

Deployment workflow: Updates are committed to this repository, version‑controlled through Git and GitHub, then pushed directly to the hosting server — full traceability and consistency across every change.

## Future Improvements
Planned enhancements include:
- Centralised shared footer/navigation include file — eliminate duplication across all pages
- Enhanced hamburger menu reliability — resolve JS conflicts with page buttons
- Verified vanity URLs for all social media profiles
- Expanded CPD course materials and downloadable resources
- Case studies and client testimonials
- Accessibility audit and WCAG compliance refinement
- Performance optimisation and image lazy‑loading
- SEO expansion and structured data markup

## Team & Ownership
- **Nicki — Founder & Business Director** — leads vision, client relationships, and academy programme design
- Technical and cybersecurity delivery by qualified specialists brought in for each project

## License
Copyright © 2026 Eze Digital Ltd (17408173).

This project and its source code are the property of Eze Digital Ltd. Unauthorised reproduction, distribution, or commercial use is prohibited.

## Security rules for anyone editing this site
- The Content-Security-Policy only runs scripts from this site's own files. Never put JavaScript inside a page or in an `onclick`: it won't run. Put it in `js/` and link it with `<script src="js/name.js?v=1"></script>`.
- Nothing loads from other companies' servers. Forms send only to our own Formspree form.
- This repository is public. Never add passwords, keys, client details or course files.
