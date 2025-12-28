# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Thest AI is a marketing website for an AI consulting company, built with Astro 5.0, Tailwind CSS, and TypeScript. The site markets rapid AI implementation services ("3-Week Sprints") to enterprise clients.

**Production URL:** https://www.thestai.com

## Commands

```bash
npm run dev      # Start dev server at http://localhost:4321
npm run build    # Build for production (outputs to dist/)
npm run preview  # Preview production build locally
```

**Requirements:** Node.js >= 18.20.8 (see .nvmrc)

## Architecture

### Tech Stack
- **Astro 5.0** - Static site generator with file-based routing
- **Tailwind CSS** - Styling via utility classes and custom components in `tailwind.config.mjs`
- **TypeScript** - Strict mode enabled
- **Content Collections** - Blog posts in `src/content/blog/` with Zod schema validation

### Key Directories
- `src/pages/` - File-based routing (each .astro file = a route)
- `src/components/` - Reusable Astro components (Button, Card, Navigation, Footer, etc.)
- `src/layouts/BaseLayout.astro` - Main page wrapper with nav, footer, and SEO meta tags
- `src/content/blog/` - Markdown blog posts
- `src/content/config.ts` - Blog schema definition
- `src/styles/global.css` - Global styles and Tailwind component layer

### Component Patterns
Components use a **variant prop pattern** for flexibility:
- `Button.astro` - variants: 'primary' | 'secondary' | 'outline'; sizes: 'sm' | 'md' | 'lg'
- `Card.astro` - variants: 'default' | 'hover' | 'gradient'

Button renders as `<a>` when `href` is provided, otherwise `<button>`.

### Styling
Custom Tailwind theme in `tailwind.config.mjs`:
- **Primary blue:** #2566ED (primary-400)
- **Accent cyan:** #25CAEB (accent-500)
- **Dark background:** #01101b (primary-800)
- **Fonts:** Inter (body), Poppins (headings)
- **Animations:** fade-in, slide-up, scale-in

Reusable CSS classes in global.css: `.gradient-text`, `.btn-primary`, `.btn-secondary`, `.card`, `.section-container`

### Blog Posts
Create new posts in `src/content/blog/` with this frontmatter:

```yaml
---
title: 'Post Title'
description: 'Brief description'
pubDate: 2025-01-15
author: 'Your Name'  # defaults to 'Thest AI Team'
category: 'AI Strategy'  # AI Strategy | Machine Learning | NLP | Computer Vision | Industry News | Tutorial
tags: ['ai', 'strategy']
---
```

### Contact Form
Uses Web3Forms (serverless). Access key configured in `src/pages/contact.astro`.

### Data Pattern
Pages define content as JavaScript data structures (arrays of objects) at the top of the component, making content updates straightforward without touching the template logic.
