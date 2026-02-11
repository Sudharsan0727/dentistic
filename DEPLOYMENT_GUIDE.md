# Hostinger Deployment Guide for DentiCare Next.js Site

## Prerequisites
- Hostinger account with Node.js hosting support
- FTP/SFTP credentials from Hostinger
- SSH access (if available)

## Deployment Steps

### Option 1: Deploy via Hostinger File Manager (Recommended for Next.js)

1. **Build Your Project** ✅ (Already completed)
   ```bash
   npm run build
   ```

2. **Prepare Deployment Files**
   - You need to upload the following:
     - `.next` folder (build output)
     - `public` folder (static assets)
     - `package.json` and `package-lock.json`
     - `next.config.js` (if you have one)
     - `.env.local` or `.env.production` (if you have environment variables)

3. **Login to Hostinger**
   - Go to hpanel.hostinger.com
   - Navigate to your hosting account

4. **Set Up Node.js Application**
   - Go to "Advanced" → "Node.js"
   - Click "Create Application"
   - Select Node.js version (18.x or higher recommended)
   - Set Application Root to: `/public_html` (or your domain folder)
   - Set Application URL to your domain
   - Set Application Startup File to: `server.js` (we'll create this)

5. **Upload Files via File Manager or FTP**
   - Use Hostinger File Manager or an FTP client (FileZilla)
   - Upload all the files mentioned in step 2 to your application root

6. **Create server.js file** (Upload this to your root directory)
   ```javascript
   const { createServer } = require('http')
   const { parse } = require('url')
   const next = require('next')
   
   const dev = false
   const hostname = 'localhost'
   const port = process.env.PORT || 3000
   
   const app = next({ dev, hostname, port })
   const handle = app.getRequestHandler()
   
   app.prepare().then(() => {
     createServer(async (req, res) => {
       try {
         const parsedUrl = parse(req.url, true)
         await handle(req, res, parsedUrl)
       } catch (err) {
         console.error('Error occurred handling', req.url, err)
         res.statusCode = 500
         res.end('internal server error')
       }
     }).listen(port, (err) => {
       if (err) throw err
       console.log(`> Ready on http://${hostname}:${port}`)
     })
   })
   ```

7. **Install Dependencies via SSH** (If SSH is available)
   ```bash
   cd /home/username/public_html
   npm install --production
   ```

8. **Start the Application**
   - In Hostinger Node.js panel, click "Start Application"
   - Your site should now be live!

### Option 2: Static Export (Alternative - Simpler but loses some Next.js features)

If Hostinger doesn't support Node.js well, you can export as static HTML:

1. **Update next.config.js** (create if it doesn't exist):
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
   }
   
   module.exports = nextConfig
   ```

2. **Build Static Export**
   ```bash
   npm run build
   ```
   This creates an `out` folder with static HTML/CSS/JS

3. **Upload the `out` folder contents**
   - Upload everything from the `out` folder to `/public_html`
   - Your site will work as a static site

### Option 3: Deploy to Vercel (Easiest - Recommended)

Since Next.js is made by Vercel, deploying there is the easiest:

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to vercel.com
   - Sign up with GitHub
   - Click "Import Project"
   - Select your repository
   - Click "Deploy"
   - Done! You get a free .vercel.app domain

3. **Connect Custom Domain** (Optional)
   - In Vercel dashboard, go to your project
   - Click "Settings" → "Domains"
   - Add your Hostinger domain
   - Update DNS records in Hostinger to point to Vercel

## Troubleshooting

### If Node.js app won't start on Hostinger:
- Check Node.js version compatibility (use v18+)
- Verify all dependencies are installed
- Check application logs in Hostinger panel
- Ensure PORT environment variable is set correctly

### If images don't load:
- Make sure `public` folder is uploaded
- Check image paths are correct
- For static export, set `images.unoptimized: true`

### If styles are broken:
- Clear browser cache
- Check if CSS files are in `.next/static/css`
- Verify all build files were uploaded

## Recommended Approach

For best results with Next.js on Hostinger:
1. Try **Option 1** (Node.js hosting) if Hostinger supports it
2. If that's difficult, use **Option 3** (Vercel) - it's free and optimized for Next.js
3. Use **Option 2** (Static Export) only if you don't need server-side features

## Need Help?
- Hostinger Support: https://www.hostinger.com/contact
- Next.js Deployment Docs: https://nextjs.org/docs/deployment
- Vercel Deployment: https://vercel.com/docs

---
**Note**: Your build is ready in the `.next` folder. Choose the deployment method that works best for your Hostinger plan!
