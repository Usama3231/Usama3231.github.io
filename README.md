# Muhammad Usama - Portfolio Website

Dark futuristic (neon/glass) multi-page personal portfolio for Muhammad Usama, Data Science student at University of Malakand.

## Structure
- `index.html` - Home (hero, feature cards, featured projects, CTA)
- `about.html` - About, education, timeline, goals
- `skills.html` - Skill categories with animated progress bars
- `projects.html` - Filterable project grid + details modal
- `certificates.html` - Certificate cards
- `contact.html` - Contact form (mailto fallback) + contact info
- `css/style.css` - Shared theme/styles
- `js/main.js` - Shared interactions (nav, reveal, filters, modal, form)
- `images/` - Profile photo and project visuals
- `assets/` - CV placeholder + assets

## Customize
- Replace `images/profile.png` with your preferred cutout photo.
- Add your CV as `assets/Muhammad-Usama-CV.pdf` (the Home "Download CV" button points here).
- Update the Simplilearn verify link in `certificates.html`.
- Add projects by copying a `.project-card` in `projects.html` and adding an entry in `js/main.js` (`projectData`).

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Deploy (GitHub Pages)
Push this folder to a repo and enable Settings -> Pages -> Deploy from branch (`main` / root).
