# 💼 Papi's Developer Portfolio

A clean, fast, multi-page freelance developer portfolio built with **HTML**, **Tailwind CSS (Play CDN)**, **Alpine.js**, and vanilla **JavaScript** — deployed on **Netlify**.

Designed to convert potential clients by showcasing services, past work, and social proof in a professional, accessible layout.

---

> **Note:** Claude code was used

## 📄 Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero section, value proposition, CTA |
| Services | `services.html` | What you offer and pricing/packages |
| About | `about.html` | Your story, stack, and experience |
| Testimonials | `testimonials.html` | Client reviews and social proof |
| Contact | `contact.html` | Contact form and booking details |

---

## 🛠️ Tech Stack

| Technology | Role | How it's loaded |
|---|---|---|
| HTML5 | Structure and markup | Native |
| [Tailwind CSS](https://tailwindcss.com/docs/installation/play-cdn) | Utility-first styling | Play CDN (`<script>` tag) |
| [Alpine.js](https://alpinejs.dev) | Reactive UI (modals, nav toggles, accordions, etc.) | CDN (`<script defer>`) |
| Vanilla JavaScript | Custom interactions, form logic | Local `<script>` or `js/` files |
| [Netlify](https://netlify.com) | Hosting and form handling | Git-connected deployment |

> **Note:** Tailwind Play CDN is used for development simplicity and is perfectly suitable for a portfolio site of this scale. No build step is required.

---

## 📁 Project Structure

```
portfolio/
│
├── index.html              # Home / Hero
├── services.html           # Services & Packages
├── about.html              # About Me
├── testimonials.html       # Testimonials
├── contact.html            # Contact Form
│
├── assets/
│   ├── css/
│   │   └── style.css       # Custom CSS (animations, overrides)
│   ├── js/
│   │   └── main.js         # Shared JavaScript (nav, scroll, utilities)
│   └── images/
│       ├── profile.jpg     # Your profile photo
│       └── projects/       # Project screenshots / thumbnails
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

No build tools or package managers are required. All dependencies are loaded via CDN.

You only need:
- A code editor (e.g. [VS Code](https://code.visualstudio.com/))
- The [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) VS Code extension (recommended for local development)

### Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/portfolio.git
   cd portfolio
   ```

2. **Open with Live Server**
   - Right-click `index.html` in VS Code
   - Select **"Open with Live Server"**
   - Your browser will open at `http://127.0.0.1:5500`

   > Alternatively, open any `.html` file directly in your browser — no server required since there's no build step.

---

## 🌐 Deployment (Netlify)

This site is deployed via **Netlify** with continuous deployment from GitHub.

### First-Time Setup

1. Push the project to a GitHub repository.
2. Log in to [Netlify](https://netlify.com) and click **"Add new site"** → **"Import an existing project"**.
3. Connect your GitHub account and select this repository.
4. Configure the build settings:

   | Setting | Value |
   |---|---|
   | Base directory | *(leave blank)* |
   | Build command | *(leave blank — no build step)* |
   | Publish directory | `.` *(root)* |

5. Click **"Deploy site"**.

### Continuous Deployment

Every push to the `main` branch will automatically trigger a new deploy on Netlify. No manual steps needed after initial setup.

### Custom Domain (Optional)

1. Go to **Site settings → Domain management** in Netlify.
2. Click **"Add custom domain"** and follow the DNS configuration steps.

---

## 📬 Contact Form (Netlify Forms)

The contact form on `contact.html` uses **Netlify's built-in form handling** — no backend or third-party service required.

To enable it, the `<form>` element must include the `netlify` attribute:

```html
<form name="contact" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="contact" />
  <!-- fields here -->
</form>
```

Form submissions will appear in the **Netlify dashboard → Forms** section. You can also configure email notifications there.

---

## 🧩 Alpine.js Usage Patterns

Alpine.js handles all reactive UI without the overhead of a framework. Common patterns used across the site:

### Mobile Nav Toggle
```html
<div x-data="{ open: false }">
  <button @click="open = !open">Menu</button>
  <nav x-show="open" x-transition>...</nav>
</div>
```

### Testimonials Carousel / Tab Switch
```html
<div x-data="{ active: 0 }">
  <button @click="active = 0">Client 1</button>
  <button @click="active = 1">Client 2</button>
  <div x-show="active === 0">...</div>
  <div x-show="active === 1">...</div>
</div>
```

### FAQ / Accordion
```html
<div x-data="{ open: null }">
  <button @click="open === 1 ? open = null : open = 1">Question 1</button>
  <div x-show="open === 1" x-transition>Answer 1</div>
</div>
```

---

## ✅ Best Practices Followed

- **Semantic HTML5** — proper use of `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`
- **Accessibility** — ARIA labels on interactive elements, sufficient color contrast, keyboard-navigable components
- **Shared layout** — Navbar and footer are copy-consistent across all pages (or componentized via JS include)
- **Mobile-first** — All layouts designed for small screens first, scaled up with Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`)
- **Performance** — No unnecessary JS libraries; Alpine.js is deferred; images use `loading="lazy"`
- **Clean Git history** — Commit per page/feature with descriptive messages

---

## 🗺️ Roadmap

- [ ] Home — Hero, tagline, CTA, featured services preview
- [ ] Services — Cards, packages, tech stack badges
- [ ] About — Bio, photo, timeline, tech stack
- [ ] Testimonials — Client cards, star ratings, company/role
- [ ] Contact — Netlify form, email link, social links
- [ ] Shared navbar + footer
- [ ] Mobile responsive nav (Alpine.js)
- [ ] Scroll-to-top button
- [ ] Favicon and meta tags (OG + Twitter cards)
- [ ] Custom domain on Netlify

---

## 📝 License

This project is personal and not open-source. All rights reserved.
