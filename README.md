# AsOne High School — Website

> A modern, responsive web presence for AsOne High School, Mukono, Uganda. Built with React and React Router, styled with a warm editorial design system.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Design System](#design-system)
- [Pages & Routes](#pages--routes)
- [Components](#components)
- [Scripts](#scripts)
- [Contact](#contact)

---

## Overview

This repository contains the source code for the AsOne High School official website. The site serves as the school's primary digital touchpoint — providing prospective students, parents, and staff with information about the school's programs, values, gallery, testimonials, and enrollment process.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Routing | React Router v6 |
| Styling | CSS Modules / Global CSS |
| Fonts | Cormorant Garamond, Jost (Google Fonts) |
| Language | TypeScript |
| Package Manager | npm |

---

## Project Structure

```
asonehighschool/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── NavBar/
│   │   │   ├── NavBar.tsx
│   │   │   └── NavBar.css
│   │   └── Footer/
│   │       ├── Footer.tsx
│   │       └── Footer.css
│   ├── pages/
│   │   ├── Home/
│   │   ├── About/
│   │   ├── Services/
│   │   ├── Gallery/
│   │   ├── Testimonials/
│   │   ├── FAQs/
│   │   └── Contact/
│   ├── App.tsx
│   ├── index.tsx
│   └── index.css
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm v9 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/asonehighschool.git

# Navigate into the project
cd asonehighschool

# Install dependencies
npm install
```

### Running Locally

```bash
npm start
```

The app will be available at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

The optimized output will be in the `build/` directory, ready for deployment.

---

## Design System

All global design tokens are defined as CSS custom properties in `src/index.css`.

```css
:root {
  --dune:     #F6F5EC;
  --snow:     #F3F2EC;
  --pampas:   #e6ddcc;
  --sand:     #C9BDAD;
  --tan:      #9f7d58;
  --leather:  #5d4334;
  --charcoal: #363636;

  --nav-height:         72px;
  --nav-height-scrolled: 58px;
  --transition: 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
```

**Typography**
- Display / Headings: `Cormorant Garamond` — elegant serif, used for brand marks and section titles
- Body / UI: `Jost` — clean geometric sans, used for navigation, labels, and body copy

---

## Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Landing page with hero and overview |
| `/about` | About | School history, mission, and team |
| `/services` | Services | Academic programs and offerings |
| `/gallery` | Gallery | Photo gallery of school life |
| `/testimonials` | Testimonials | Student and parent testimonials |
| `/faqs` | FAQs | Frequently asked questions |
| `/contact` | Contact | Contact form and location details |
| `/enroll` | Enroll | Enrollment / application page |

---

## Components

### `NavBar`
Fixed top navigation with scroll-aware styling, animated link underlines, and a responsive hamburger menu for mobile. Collapses at `< 900px`.

### `Footer`
Dark-themed footer (`--charcoal` base) with three columns: brand & social links, quick navigation, and contact details. Fully responsive down to single-column on mobile.

---

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run test suite |
| `npm run lint` | Lint TypeScript and CSS files |

---

## Contact

**AsOne High School**
Mukono, Uganda
📧 contact@asonehighschool.edu
📞 (+256) 700 000 0000

---

*© 2026 AsOne High School. All rights reserved.*