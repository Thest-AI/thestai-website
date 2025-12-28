# Thest AI - Modern AI Consulting Website

A modern, high-performance website built with Astro 5.0, Tailwind CSS, and TypeScript. Designed for AI consulting companies with a focus on performance, SEO, and user experience.

## Features

- **Modern Design**: Dark theme with gradient accents inspired by leading AI consulting firms
- **High Performance**: Built with Astro 5.0 for optimal load times and SEO
- **Fully Responsive**: Mobile-first design that works on all devices
- **Blog System**: Content Collections for easy blog management with MDX support
- **Contact Form**: Integrated contact form with Web3Forms (free service)
- **SEO Optimized**: Meta tags, Open Graph, sitemap, and robots.txt
- **Type-Safe**: Built with TypeScript for better development experience
- **Animations**: Smooth scroll animations and transitions

## Pages

- **Home** (`/`): Hero section, services overview, case studies, testimonials
- **Services** (`/services`): Detailed AI service offerings
- **Case Studies** (`/case-studies`): Success stories and results
- **About** (`/about`): Company mission, values, and team
- **Contact** (`/contact`): Contact form and information
- **Blog** (`/blog`): Articles and insights (with Content Collections)

## Tech Stack

- **Framework**: Astro 5.0
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Content**: Markdown/MDX with Content Collections
- **Forms**: Web3Forms (serverless)
- **Hosting**: Netlify or Vercel recommended

## Prerequisites

- Node.js >= 18.20.8 (LTS recommended)
- npm >= 9.6.5 or pnpm >= 7.1.0

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Contact Form

The contact form uses Web3Forms (free service). To enable it:

1. Visit https://web3forms.com
2. Sign up for a free account
3. Get your access key
4. Edit `src/pages/contact.astro` and replace `YOUR_ACCESS_KEY_HERE` with your key

### 3. Run Development Server

```bash
npm run dev
```

The site will be available at `http://localhost:4321`

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

## Project Structure

```
/
├── public/              # Static assets (favicon, images, etc.)
├── src/
│   ├── components/      # Reusable Astro components
│   │   ├── Button.astro
│   │   ├── Card.astro
│   │   ├── Footer.astro
│   │   ├── GradientText.astro
│   │   ├── Navigation.astro
│   │   └── Section.astro
│   ├── content/         # Blog content
│   │   ├── blog/        # Blog posts (markdown/MDX)
│   │   └── config.ts    # Content Collections schema
│   ├── layouts/         # Page layouts
│   │   └── BaseLayout.astro
│   ├── pages/           # File-based routing
│   │   ├── blog/
│   │   │   ├── [...slug].astro  # Dynamic blog post pages
│   │   │   └── index.astro      # Blog listing
│   │   ├── about.astro
│   │   ├── case-studies.astro
│   │   ├── contact.astro
│   │   ├── index.astro
│   │   ├── services.astro
│   │   └── sitemap.xml.ts
│   └── styles/          # Global styles
│       └── global.css
├── astro.config.mjs     # Astro configuration
├── tailwind.config.mjs  # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## Customization

### Colors

Edit `tailwind.config.mjs` to customize the color palette:

```javascript
colors: {
  primary: {
    // Your primary color shades
  },
  accent: {
    // Your accent color shades
  },
}
```

### Content

#### Adding Blog Posts

Create a new `.md` or `.mdx` file in `src/content/blog/`:

```markdown
---
title: 'Your Blog Post Title'
description: 'Brief description'
pubDate: 2025-01-15
author: 'Your Name'
category: 'AI Strategy'
tags: ['ai', 'strategy']
---

Your content here...
```

#### Updating Company Information

- **Logo/Name**: Edit `src/components/Navigation.astro` and `src/components/Footer.astro`
- **About Page**: Edit `src/pages/about.astro`
- **Services**: Edit `src/pages/services.astro`
- **Case Studies**: Edit `src/pages/case-studies.astro`

### SEO

Update meta information in:
- `src/layouts/BaseLayout.astro` (default meta tags)
- Individual page frontmatter for page-specific SEO
- `astro.config.mjs` for site URL

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Start (Netlify)

1. Push code to GitHub
2. Connect to Netlify
3. Deploy automatically
4. Add custom domain: `thestai.com`

### Quick Start (Vercel)

1. Push code to GitHub
2. Import in Vercel
3. Deploy automatically
4. Configure domain

## Environment Variables

For production, you may want to add:

```
SITE_URL=https://www.thestai.com
WEB3FORMS_KEY=your_key_here
```

## Performance

This site is optimized for Core Web Vitals:

- **Fast Loading**: Minimal JavaScript, optimized assets
- **SEO-Friendly**: Proper meta tags, semantic HTML, sitemap
- **Accessible**: ARIA labels, keyboard navigation
- **Mobile-First**: Responsive design with Tailwind

Expected Lighthouse scores: 95+ across all metrics

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run astro` - Run Astro CLI commands

## Common Issues

### Node Version Error

If you see "Node.js version not supported":

```bash
# Install correct Node version
nvm install 18.20.8
nvm use 18.20.8

# Or use system package manager
# Ubuntu/Debian: sudo apt install nodejs
# macOS: brew install node@18
```

### Contact Form Not Working

1. Verify you've added your Web3Forms access key
2. Check browser console for errors
3. Ensure form fields have correct `name` attributes

### Build Failures

1. Clear cache: `rm -rf .astro node_modules && npm install`
2. Check Node.js version: `node --version`
3. Review error messages carefully

## Future Enhancements

Consider adding:

- [ ] Newsletter integration (ConvertKit, Mailchimp)
- [ ] Analytics (Plausible, Umami, or Google Analytics)
- [ ] CMS integration (Sanity, Strapi) for easier content management
- [ ] Client logos and images
- [ ] Video content
- [ ] Testimonial carousel
- [ ] Blog categories and search
- [ ] Dark/light mode toggle

## Support

For issues or questions:
- Check [Astro Documentation](https://docs.astro.build)
- Review [Tailwind CSS Docs](https://tailwindcss.com/docs)
- Open an issue in your repository

## License

Customize this section based on your needs.

---

Built with ❤️ using Astro, Tailwind CSS, and TypeScript
