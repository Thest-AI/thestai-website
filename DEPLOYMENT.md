  # Deployment Guide - Thest AI Website

This guide will help you deploy your Thest AI website to production.

## Pre-Deployment Checklist

Before deploying, ensure you've completed these steps:

- [ ] Tested the site locally with `npm run build && npm run preview`
- [ ] Added your Web3Forms access key in `src/pages/contact.astro`
- [ ] Updated company information (team members, contact details)
- [ ] Added real client logos and testimonials
- [ ] Created at least 3-5 blog posts
- [ ] Updated `astro.config.mjs` with your production URL
- [ ] Tested contact form functionality
- [ ] Verified all links work correctly
- [ ] Checked responsive design on mobile devices

## Option 1: Deploy to Netlify (Recommended)

Netlify offers excellent Astro support with zero configuration needed.

### Steps:

1. **Prepare Your Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub account
   - Select your repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: 18.20.8 (or higher)

4. **Deploy**
   - Click "Deploy site"
   - Wait for build to complete (usually 2-3 minutes)

5. **Set Up Custom Domain**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter `thestai.com`
   - Follow DNS configuration instructions:
     ```
     Type: A
     Name: @
     Value: 75.2.60.5

     Type: CNAME
     Name: www
     Value: your-site.netlify.app
     ```

6. **Enable HTTPS**
   - Netlify automatically provisions SSL certificates
   - Wait a few minutes for SSL to be activated
   - Enable "Force HTTPS" in domain settings

### Netlify.toml Configuration

Create a `netlify.toml` file in your project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18.20.8"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Option 2: Deploy to Vercel

Vercel provides excellent performance and is created by the Next.js team.

### Steps:

1. **Install Vercel CLI** (optional)
   ```bash
   npm install -g vercel
   ```

2. **Deploy via Git**
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Astro
   - Click "Deploy"

3. **Configure Domain**
   - Go to project settings → Domains
   - Add `thestai.com`
   - Configure DNS:
     ```
     Type: A
     Name: @
     Value: 76.76.21.21

     Type: CNAME
     Name: www
     Value: cname.vercel-dns.com
     ```

4. **Environment Variables** (if needed)
   - Go to Settings → Environment Variables
   - Add any required variables

## Option 3: Deploy to Cloudflare Pages

Cloudflare Pages offers free hosting with excellent performance.

### Steps:

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Create Cloudflare Pages Project**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Pages → Create a project
   - Connect your GitHub repository

3. **Configure Build**
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: 18.20.8

4. **Set Up Domain**
   - Add custom domain: `thestai.com`
   - Update nameservers at your domain registrar:
     ```
     ns1.cloudflaressl.com
     ns2.cloudflaressl.com
     ```

5. **Configure DNS**
   - In Cloudflare DNS:
     ```
     Type: CNAME
     Name: @
     Target: your-project.pages.dev
     Proxied: Yes

     Type: CNAME
     Name: www
     Target: your-project.pages.dev
     Proxied: Yes
     ```

## Domain Configuration

### Your Domain: thestai.com

1. **Log in to your domain registrar** (GoDaddy, Namecheap, etc.)

2. **Update DNS records** based on your chosen platform:

   **For Netlify:**
   ```
   A     @     75.2.60.5
   CNAME www   your-site.netlify.app
   ```

   **For Vercel:**
   ```
   A     @     76.76.21.21
   CNAME www   cname.vercel-dns.com
   ```

   **For Cloudflare:**
   ```
   CNAME @     your-project.pages.dev
   CNAME www   your-project.pages.dev
   ```

3. **Wait for DNS propagation** (can take 24-48 hours)
   - Check status: `dig thestai.com`
   - Test: `nslookup thestai.com`

## Post-Deployment Tasks

### 1. Verify Deployment

- [ ] Visit your site at https://thestai.com
- [ ] Test all pages load correctly
- [ ] Test contact form submission
- [ ] Check mobile responsiveness
- [ ] Verify blog posts load
- [ ] Test navigation and links

### 2. Set Up Analytics

Add analytics to track visitors:

**Google Analytics:**
```astro
<!-- Add to BaseLayout.astro in <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Plausible (Privacy-friendly):**
```astro
<script defer data-domain="thestai.com" src="https://plausible.io/js/script.js"></script>
```

### 3. Submit to Search Engines

```bash
# Google Search Console
https://search.google.com/search-console

# Bing Webmaster Tools
https://www.bing.com/webmasters
```

Submit your sitemap: `https://www.thestai.com/sitemap.xml`

### 4. Set Up Monitoring

Use services like:
- **UptimeRobot**: Free uptime monitoring
- **StatusCake**: Website monitoring
- **Sentry**: Error tracking

### 5. Performance Optimization

After deployment, test with:

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [WebPageTest](https://www.webpagetest.org/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)

Target scores: 95+ in all categories

### 6. Security Headers

Add security headers via your hosting platform:

**Netlify (_headers file):**
```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
```

**Vercel (vercel.json):**
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" }
      ]
    }
  ]
}
```

## Continuous Deployment

All three platforms support automatic deployments:

1. **Push to Git**
   ```bash
   git add .
   git commit -m "Update content"
   git push
   ```

2. **Automatic Build**
   - Platform detects push
   - Runs build automatically
   - Deploys new version
   - Usually takes 2-3 minutes

## Troubleshooting

### Build Fails

1. Check Node.js version in build settings
2. Review build logs
3. Test locally: `npm run build`
4. Clear cache and retry

### Domain Not Working

1. Verify DNS records are correct
2. Wait 24-48 hours for propagation
3. Use DNS checker tools
4. Check domain registrar settings

### Contact Form Not Working

1. Verify Web3Forms access key
2. Check browser console for errors
3. Test form locally first
4. Verify CORS settings

### Slow Performance

1. Run Lighthouse audit
2. Optimize images (use WebP format)
3. Enable CDN caching
4. Minify assets

## Backup and Updates

### Regular Backups

- Your code is in Git (GitHub)
- Hosting platforms keep automatic backups
- Blog content is in your repository

### Updating Content

1. Edit files locally
2. Test with `npm run dev`
3. Commit and push
4. Automatic deployment

### Updating Dependencies

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Test
npm run build

# Deploy
git push
```

## Support Resources

- **Astro Docs**: https://docs.astro.build
- **Netlify Support**: https://docs.netlify.com
- **Vercel Docs**: https://vercel.com/docs
- **Cloudflare Docs**: https://developers.cloudflare.com/pages

---

Your Thest AI website is now live! 🚀
