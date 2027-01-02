<div align="center">

<img src="brand/logo-full.jpg" alt="Enviro Energy logo" width="220">

# Enviro Energy Website

**Clean Energy. Better Future.**

The new website for Enviro Energy Limited, a solar company in New Delhi, India.<br>
Rooftop solar for homes and industry, solar panel supply and EV charging.

[![Next.js](https://img.shields.io/badge/Next.js_16-0B4F2A?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React_19-0B4F2A?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-0B4F2A?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0B4F2A?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[Current website](https://www.enviroenergy.in) &nbsp;·&nbsp; [Setup guide](SETUP.md) &nbsp;·&nbsp; [Contact](#contact)

<br>

<img src="docs/images/hero.webp" alt="Homepage hero: the tagline, a card asking What do you need, and a scene with a solar factory, a home, solar panels and an electric car" width="100%">

</div>

## About Enviro Energy

Enviro Energy Limited designs and installs solar systems for homes from 3 kW, and for factories, schools and offices. It also supplies solar panels and inverters to dealers and installers, and develops EV charging sites with landowners.

- **Registered PM Surya Ghar vendor** in Delhi, Haryana, Uttar Pradesh, Rajasthan and Chandigarh
- **Avaada Authorised Seller** of 720 Wp TOPCon solar panels
- **10+ MW delivered**, including projects by its execution partner

## What the website does

| | |
|---|---|
| **Starts with the visitor's need** | Choosing business, home, solar panels or EV charging changes the hero scene and the WhatsApp message. |
| **Estimates solar savings** | A calculator turns a monthly electricity bill into a system size, cost, subsidy and payback estimate. |
| **Shows real project details** | Each project lists its size, location, panels and inverter. |
| **Works for everyone** | Designed for phones first, with keyboard support, readable contrast and reduced-motion support. |
| **Stays fast and simple** | Pages are built as static files with modern, compressed image formats. |

<table>
  <tr>
    <td width="50%"><img src="docs/images/calculator.webp" alt="Solar savings calculator showing system size, cost, subsidy and payback"></td>
    <td width="50%"><img src="docs/images/projects.webp" alt="Completed projects listed by size and location"></td>
  </tr>
  <tr>
    <td align="center"><sub>Solar savings calculator</sub></td>
    <td align="center"><sub>Completed projects</sub></td>
  </tr>
</table>

## Quick start

You need [Node.js](https://nodejs.org) 22 and [Git](https://git-scm.com).

```bash
git clone https://github.com/Bhavnaaverma/enviro-energy.git
cd enviro-energy
npm install
npm run dev
```

Open **http://localhost:3000**. The [setup guide](SETUP.md) covers building, settings and common problems.

## Project structure

```text
src/
├── app/           Pages, fonts and global styles
├── components/    Header, hero, calculator and other reusable parts
├── content/       Company details, projects and page text
└── lib/           Calculator logic
brand/  photos/  scene/    Original images
scripts/                   Image and build tools
```

Company details, projects and most repeated text live in `src/content`, so one edit updates every place that uses them.

## Status

- [x] Design system, header and footer
- [x] Homepage in English and Hindi
- [ ] Solar, PM Surya Ghar, solar panel and EV charging pages
- [x] Projects page and project details
- [ ] About, contact and guides
- [ ] Enquiry form and launch

This version is in development and is not live yet.

## Contact

Interested in solar, panels or EV charging? Message **[9891440091 on WhatsApp](https://wa.me/919891440091)** or email **[contactus@enviroenergy.in](mailto:contactus@enviroenergy.in)**.

313, Plot No. 11, KP Block Commercial Complex, Pitampura, New Delhi 110034

## Copyright

© 2026 Enviro Energy Limited. All rights reserved. The code is public to view, but the Enviro Energy name, logo, text and images may not be reused without permission. Third-party tools keep their own licences.

<sub>Photos and 3D objects are AI-generated and do not show Enviro Energy project sites.</sub>
