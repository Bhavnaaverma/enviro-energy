# Enviro Energy Website

The new website for **Enviro Energy Limited**: solar projects, solar panel supply and EV charging.

> Clean Energy. Better Future.

**Main goal:** bring in customer enquiries, mostly through WhatsApp.

## Current status

| Part | Status |
|---|---|
| Project setup, colours, fonts, menu and footer | Done |
| Homepage | Built, waiting for approval |
| All other pages | Not built yet. Links open a temporary page |
| Enquiry form, analytics and old-link redirects | Not built yet |
| Live launch | Not done |

## Quick start

You need [Node.js](https://nodejs.org) 22 and Git.

```bash
git clone https://github.com/Bhavnaaverma/enviro-energy.git
cd enviro-energy
git checkout feature/foundation-homepage
npm install
npm run dev
```

Open http://localhost:3000. For the full guide, see [SETUP.md](SETUP.md).

## Built with

- **Next.js** and **TypeScript** for the pages
- **Tailwind CSS** for styling
- **Static export**: the build makes plain files, so the site can run on ordinary hosting

## Where to change things

| To change | Edit |
|---|---|
| Phone, email, address, states | `src/content/company.ts` |
| Projects | `src/content/projects.ts` |
| Hero choices and their WhatsApp messages | `src/content/needs.ts` |
| Homepage steps and FAQs | `src/content/home.ts` |
| Menu and footer links | `src/content/routes.ts` |
| Calculator rates | `src/lib/calculator.ts` |
| Colours and text sizes | `src/app/globals.css` |
| Homepage layout and other homepage text | `src/app/page.tsx` |
| Logo | `brand/`, then run `npm run images` |
| Photos | Replace the file in `photos/` (same name), then run `npm run images` |

## Content rules

- Write phone numbers with no spaces: 9891440091.
- Avaada: say "Authorised Seller", not "Distributor".
- Do not promise a reply time. Say "as soon as possible".
- Do not name any EV partner.
- Credit Kadian Infrastructure Pvt Ltd for the projects it carried out.
- Never add made-up reviews, prices or project details.

## More information

- [SETUP.md](SETUP.md): install, run, build and fix problems
- [docs/website-plan.md](docs/website-plan.md): pages, design and build plan
- [CLAUDE.md](CLAUDE.md): project rules
