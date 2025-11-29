# Deployment Guide - Investment Calculator Suite

**Version**: 2.1.2  
**Status**: Production-Ready  
**Last Updated**: November 10, 2025

---

## Overview

Your Investment Calculator Suite is a **static website** - meaning it runs entirely in the user's browser with no server-side code required. This makes deployment simple and inexpensive.

---

## Deployment Options

### Option 1: GitHub Pages (Recommended - FREE)
**Best for**: Free hosting, automatic updates, professional URLs  
**Cost**: Free  
**Difficulty**: Easy  
**Custom Domain**: Yes (free)

### Option 2: Netlify (Recommended - FREE)
**Best for**: One-click deployment, automatic SSL, custom domains  
**Cost**: Free  
**Difficulty**: Easiest  
**Custom Domain**: Yes (free)

### Option 3: Vercel (FREE)
**Best for**: Fast global CDN, automatic deployments  
**Cost**: Free  
**Difficulty**: Easy  
**Custom Domain**: Yes (free)

### Option 4: Traditional Web Hosting
**Best for**: If you already have hosting (GoDaddy, Bluehost, etc.)  
**Cost**: Varies ($3-20/month)  
**Difficulty**: Easy  
**Custom Domain**: Yes (usually included)

---

## Option 1: GitHub Pages (Detailed Steps)

### Prerequisites
- GitHub account (free at github.com)
- Your calculator files ready

### Step-by-Step

#### 1. Create GitHub Account
1. Go to **github.com**
2. Click "Sign up"
3. Choose username (e.g., "gwithersinvestments")
4. Verify email address

#### 2. Create New Repository
1. Click the **"+"** icon (top right)
2. Select **"New repository"**
3. Repository settings:
   - **Name**: `investment-calculators` (or your choice)
   - **Description**: "Professional investment analysis calculator suite"
   - **Public** (required for free GitHub Pages)
   - ✅ Check "Add a README file"
4. Click **"Create repository"**

#### 3. Upload Your Files
**Option A: Via Web Interface (Easier)**
1. In your repository, click **"Add file" → "Upload files"**
2. Drag and drop ALL your files:
   ```
   index.html
   css/style.css
   js/calculators.js
   js/executors.js
   js/main.js
   README.md
   (and any other files)
   ```
3. Add commit message: "Initial deployment of calculator suite"
4. Click **"Commit changes"**

**Option B: Via GitHub Desktop (Recommended for Updates)**
1. Download GitHub Desktop from desktop.github.com
2. Install and sign in
3. Clone your repository
4. Copy all your files into the local folder
5. GitHub Desktop will show changes
6. Add commit message: "Initial deployment"
7. Click **"Commit to main"**
8. Click **"Push origin"**

#### 4. Enable GitHub Pages
1. In your repository, go to **Settings** (tab at top)
2. Scroll down left sidebar to **"Pages"**
3. Under "Source":
   - Branch: **main**
   - Folder: **/ (root)**
4. Click **"Save"**
5. Wait 2-3 minutes
6. Your site will be live at:
   ```
   https://[your-username].github.io/[repository-name]/
   ```
   Example: `https://gwithersinvestments.github.io/investment-calculators/`

#### 5. Test Your Deployment
1. Open your GitHub Pages URL
2. Verify calculators load
3. Test 2-3 calculators to ensure functionality
4. Check on mobile device

#### 6. Custom Domain (Optional)
If you want `calculators.yourwebsite.com` instead of GitHub URL:

1. Buy domain from Namecheap, Google Domains, GoDaddy, etc.
2. In GitHub repository Settings → Pages:
   - Add your custom domain
   - ✅ Check "Enforce HTTPS"
3. In your domain registrar DNS settings:
   - Add CNAME record: `[subdomain]` → `[your-username].github.io`
   - Example: `calculators` → `gwithersinvestments.github.io`
4. Wait 10-30 minutes for DNS propagation

**Total Time**: 15-20 minutes  
**Cost**: $0

---

## Option 2: Netlify (Detailed Steps)

### Prerequisites
- Netlify account (free at netlify.com)
- Your calculator files in a folder

### Step-by-Step

#### 1. Create Netlify Account
1. Go to **netlify.com**
2. Click **"Sign up"**
3. Sign up with GitHub (recommended) or email

#### 2. Deploy via Drag & Drop (Easiest Method)

1. After logging in, you'll see the dashboard
2. Look for the **"drag and drop"** area or click **"Add new site" → "Deploy manually"**
3. Drag your ENTIRE project folder (containing index.html and all subfolders)
4. Netlify will upload and deploy automatically
5. You'll get a random URL like: `random-name-12345.netlify.app`

#### 3. Configure Your Site

1. Click **"Site settings"**
2. Click **"Change site name"**
3. Choose name: `investment-calculators` or `your-name-calculators`
4. Your URL becomes: `investment-calculators.netlify.app`

#### 4. Custom Domain (Optional)

1. In Site settings, go to **"Domain management"**
2. Click **"Add custom domain"**
3. Enter your domain: `calculators.yourwebsite.com`
4. Follow DNS configuration instructions
5. Netlify provides free SSL certificate automatically

#### 5. Continuous Deployment (Optional)

To auto-deploy when you update files:
1. Connect your GitHub repository
2. Every time you push to GitHub, Netlify auto-deploys
3. Click **"Add new site" → "Import from Git"**
4. Connect GitHub and select your repository

**Total Time**: 5-10 minutes  
**Cost**: $0

---

## Option 3: Vercel (Detailed Steps)

### Prerequisites
- Vercel account (free at vercel.com)
- Your calculator files

### Step-by-Step

#### 1. Create Vercel Account
1. Go to **vercel.com**
2. Click **"Sign Up"**
3. Sign up with GitHub (recommended)

#### 2. Deploy Your Project

**Via GitHub (Recommended)**:
1. First upload files to GitHub (see Option 1, steps 1-3)
2. In Vercel dashboard, click **"Add New" → "Project"**
3. Click **"Import Git Repository"**
4. Select your GitHub repository
5. Click **"Deploy"**
6. Wait 1-2 minutes
7. Site is live at: `your-project.vercel.app`

**Via Vercel CLI (Advanced)**:
1. Install Vercel CLI: `npm install -g vercel`
2. Navigate to your project folder
3. Run: `vercel`
4. Follow prompts
5. Site deployed

#### 3. Custom Domain

1. In your project, go to **Settings → Domains**
2. Add your custom domain
3. Configure DNS as instructed
4. Vercel provides free SSL

**Total Time**: 10-15 minutes  
**Cost**: $0

---

## Option 4: Traditional Web Hosting

### Prerequisites
- Web hosting account (GoDaddy, Bluehost, HostGator, SiteGround, etc.)
- FTP client (FileZilla - free)

### Step-by-Step

#### 1. Access Your Hosting Control Panel

1. Log in to your hosting provider (cPanel, Plesk, etc.)
2. Find **"File Manager"** or **"FTP Accounts"**

#### 2. Upload Files via File Manager (Easier)

1. Navigate to **public_html** folder (or **www**, **htdocs**)
2. Create subfolder (optional): **calculators**
3. Click **"Upload"**
4. Select all your files and upload
5. Ensure structure is maintained:
   ```
   public_html/calculators/
   ├── index.html
   ├── css/
   │   └── style.css
   └── js/
       ├── calculators.js
       ├── executors.js
       └── main.js
   ```

#### 3. Upload Files via FTP (Alternative)

1. Download **FileZilla** (free from filezilla-project.org)
2. Get FTP credentials from hosting provider:
   - Host: ftp.yourdomain.com
   - Username: [from hosting]
   - Password: [from hosting]
   - Port: 21
3. Connect via FileZilla
4. Navigate to **public_html** on remote side
5. Drag all local files to remote side
6. Wait for upload to complete

#### 4. Test Your Site

Visit:
- `https://yourdomain.com/calculators/` (if in subfolder)
- `https://yourdomain.com/` (if in root)

**Total Time**: 10-15 minutes  
**Cost**: Varies by existing hosting plan

---

## Post-Deployment Checklist

### Essential Testing

- [ ] Homepage loads correctly
- [ ] All 8 category cards display
- [ ] Dropdown menu shows all 26 calculators
- [ ] Select and test 3-5 different calculators:
  - [ ] DCF Analysis
  - [ ] Time Value of Money
  - [ ] Cap Rate
  - [ ] Cash-on-Cash Return
  - [ ] Mortgage Amortization
- [ ] Results display properly
- [ ] Test on mobile device (iPhone/Android)
- [ ] Test on tablet
- [ ] Check console for errors (F12 → Console tab)
- [ ] Test "back to calculator list" functionality

### Performance Testing

- [ ] Page loads in under 10 seconds
- [ ] Calculators respond quickly
- [ ] No JavaScript errors in console
- [ ] CSS loads properly (no unstyled content)

### Browser Testing

Test in multiple browsers:
- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge
- [ ] Mobile Safari (iPhone)
- [ ] Mobile Chrome (Android)

---

## Updating Your Deployment

### GitHub Pages
1. Update files locally
2. Commit and push to GitHub
3. Changes appear in 1-2 minutes

### Netlify
**If connected to GitHub**:
- Push to GitHub → Auto-deploys

**If manual deployment**:
1. Go to Netlify dashboard
2. Drag updated folder to deploy area
3. New version goes live immediately

### Vercel
1. Push changes to GitHub
2. Vercel auto-deploys
3. Live in 30-60 seconds

### Traditional Hosting
1. Re-upload changed files via FTP/File Manager
2. Overwrite existing files
3. Changes immediate

---

## Custom Domain Setup

### 1. Purchase Domain
**Recommended registrars**:
- **Namecheap** (affordable, good interface)
- **Google Domains** (simple, reliable)
- **Porkbun** (cheapest, good service)
- **GoDaddy** (well-known, more expensive)

**Cost**: $10-15/year for .com domain

### 2. Configure DNS

**For GitHub Pages**:
```
Type: CNAME
Name: calculators (or www)
Value: [your-username].github.io
TTL: Automatic
```

**For Netlify**:
```
Type: CNAME
Name: calculators (or www)
Value: [your-site].netlify.app
TTL: Automatic
```

**For Vercel**:
```
Type: CNAME
Name: calculators (or www)
Value: cname.vercel-dns.com
TTL: Automatic
```

### 3. SSL Certificate

All three platforms (GitHub Pages, Netlify, Vercel) provide **free automatic SSL** (HTTPS).

- ✅ GitHub Pages: Auto-enabled (check "Enforce HTTPS")
- ✅ Netlify: Automatic
- ✅ Vercel: Automatic

---

## Recommended Setup for You

### Best Configuration (My Recommendation)

**Platform**: Netlify or GitHub Pages  
**Why**: 
- Free forever
- Automatic SSL
- Easy updates
- Professional
- No server management
- Fast global CDN

**Domain**: 
- Option 1: `calculators.yourwebsite.com`
- Option 2: `tools.yourwebsite.com`
- Option 3: `analysis.yourwebsite.com`
- Option 4: Use provided URL (e.g., `your-name-calculators.netlify.app`)

**Workflow**:
1. Store files on GitHub (free backup + version control)
2. Connect GitHub to Netlify (auto-deploy on updates)
3. Add custom domain (optional but professional)
4. Share link with clients

---

## Security Best Practices

### For Static Sites (Your Calculators)

✅ **No security concerns** - Your calculators:
- Run entirely in browser (client-side)
- No database connections
- No user data stored
- No backend server
- No sensitive information

✅ **Automatic protections**:
- GitHub Pages, Netlify, Vercel all provide:
  - Free SSL/HTTPS
  - DDoS protection
  - CDN delivery
  - Security headers

### Optional Enhancements

If you want extra protection:

1. **Add Security Headers** (Netlify example)
   Create `netlify.toml` file:
   ```toml
   [[headers]]
     for = "/*"
     [headers.values]
       X-Frame-Options = "DENY"
       X-Content-Type-Options = "nosniff"
       X-XSS-Protection = "1; mode=block"
   ```

2. **Add robots.txt** (if you want to control search engines)
   ```
   User-agent: *
   Allow: /
   ```

---

## Costs Summary

### Free Options (Recommended)
| Platform | Monthly Cost | Custom Domain | SSL | Storage | Bandwidth |
|----------|--------------|---------------|-----|---------|-----------|
| **GitHub Pages** | $0 | Free | Free | 1 GB | 100 GB/month |
| **Netlify** | $0 | Free | Free | Unlimited | 100 GB/month |
| **Vercel** | $0 | Free | Free | Unlimited | 100 GB/month |

**Total Monthly Cost**: $0  
**Total Annual Cost**: $0-15 (optional domain only)

### Paid Hosting (If You Prefer)
- **Bluehost**: $3-10/month
- **SiteGround**: $4-15/month  
- **GoDaddy**: $6-15/month

**My Recommendation**: Use free option (GitHub Pages or Netlify)

---

## Sharing Your Calculators

### Option 1: Direct Link
Simply share your URL:
```
https://investment-calculators.netlify.app
```

### Option 2: QR Code
1. Go to qr-code-generator.com
2. Enter your calculator URL
3. Download QR code
4. Print on business cards
5. Add to marketing materials

### Option 3: Embed in Website
If you have a main website, add a link:
```html
<a href="https://calculators.yourwebsite.com">
  Investment Analysis Tools
</a>
```

### Option 4: Social Media
Share on:
- LinkedIn (professional audience)
- Twitter/X
- Facebook
- Email signature

---

## Troubleshooting

### Common Issues

**Issue**: Page loads but styling looks broken
- **Cause**: CSS file path incorrect
- **Fix**: Ensure `css/style.css` path is correct in index.html
- **Check**: View page source, verify CSS loads

**Issue**: Calculators don't work (buttons do nothing)
- **Cause**: JavaScript not loading
- **Fix**: Check browser console (F12) for errors
- **Verify**: All three JS files uploaded correctly

**Issue**: "Cannot read property of null"
- **Cause**: JavaScript loading before HTML
- **Fix**: Scripts are at bottom of HTML (already correct in your files)

**Issue**: Fonts look different than locally
- **Cause**: Font loading delay
- **Fix**: This is normal, fonts load from Google Fonts CDN

**Issue**: Site doesn't load on mobile
- **Cause**: Usually not an issue with your site
- **Fix**: Check mobile browser, clear cache

### Getting Help

- **GitHub Pages**: docs.github.com/pages
- **Netlify**: docs.netlify.com
- **Vercel**: vercel.com/docs
- **General**: Search "deploy static website to [platform]"

---

## Next Steps

### Immediate (Today)
1. [ ] Choose deployment platform (recommend Netlify or GitHub Pages)
2. [ ] Create account
3. [ ] Deploy your files
4. [ ] Test thoroughly

### Short-term (This Week)
1. [ ] Consider custom domain
2. [ ] Test on multiple devices
3. [ ] Share with 2-3 trusted people for feedback
4. [ ] Bookmark your deployment dashboard

### Long-term (Future)
1. [ ] Set up analytics (Google Analytics - optional)
2. [ ] Monitor usage
3. [ ] Collect user feedback
4. [ ] Plan future enhancements

---

## Quick Start (5-Minute Deploy)

**The Fastest Way**:

1. **Go to Netlify.com** → Sign up (free)
2. **Click "Sites"** → Look for drag-and-drop area
3. **Drag your entire project folder** onto the page
4. **Wait 60 seconds** - Done!

Your calculators are live at: `[random-name].netlify.app`

**That's it.** You can rename the site in settings if you want a custom URL.

---

## Support

If you have questions or run into issues:

1. **Check the troubleshooting section** above
2. **Review platform documentation** (GitHub/Netlify/Vercel docs)
3. **Test locally first** - Open `index.html` in your browser to ensure files work
4. **Check browser console** - Look for JavaScript errors (F12 → Console)

---

## Conclusion

Your Investment Calculator Suite is production-ready and can be deployed in as little as 5 minutes to a professional hosting platform - **completely free**.

**My recommendation**: 
- Deploy to **Netlify** (easiest)
- Connect to **GitHub** (for updates)
- Add **custom domain** later (optional)

Your calculators will be:
- ✅ Fast (global CDN)
- ✅ Secure (automatic HTTPS)
- ✅ Reliable (99.9%+ uptime)
- ✅ Professional (custom domain)
- ✅ Free (no monthly costs)

**Ready to deploy?** Follow the Netlify steps above - you'll be live in 5 minutes! 🚀
