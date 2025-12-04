# Deployment Guide

## Deploy to Vercel

### Option 1: One-Click Deploy (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure the project:
     - **Framework Preset:** Next.js (auto-detected)
     - **Root Directory:** `./`
     - **Build Command:** `npm run build` (auto-detected)
     - **Output Directory:** `.next` (auto-detected)

3. **Add Environment Variables**
   - In the Vercel project settings, go to "Environment Variables"
   - Add the following:
     - **Key:** `OPENAI_API_KEY`
     - **Value:** Your OpenAI API key
     - **Environment:** Production, Preview, Development (select all)

4. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at `https://your-project.vercel.app`

---

### Option 2: Vercel CLI Deploy

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # Deploy to preview
   vercel

   # Deploy to production
   vercel --prod
   ```

4. **Add Environment Variables**
   ```bash
   vercel env add OPENAI_API_KEY
   ```
   - Enter your API key when prompted
   - Select production, preview, and development

---

### Option 3: GitHub Integration (Continuous Deployment)

1. **Connect GitHub Repository**
   - In Vercel dashboard, go to your project settings
   - Connect your GitHub account
   - Link the repository

2. **Automatic Deployments**
   - Every push to `main` branch → Production deployment
   - Every pull request → Preview deployment
   - Instant rollbacks available

---

## Environment Variables

Make sure to set these environment variables in Vercel:

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key from platform.openai.com | No (works with mock mode) |

### Setting Environment Variables in Vercel

**Via Dashboard:**
1. Go to your project in Vercel
2. Click "Settings" → "Environment Variables"
3. Add `OPENAI_API_KEY` with your key
4. Select which environments (Production/Preview/Development)
5. Click "Save"

**Via CLI:**
```bash
vercel env add OPENAI_API_KEY production
vercel env add OPENAI_API_KEY preview
vercel env add OPENAI_API_KEY development
```

---

## Build Configuration

The project is already configured for Vercel with:

- **Framework:** Next.js 14 (App Router)
- **Node Version:** 18.x or higher
- **Build Command:** `npm run build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`

### Custom Configuration

The `vercel.json` file includes:
- Optimal region selection (iad1 - US East)
- Framework detection
- Build and dev commands
- Environment variable references

---

## Post-Deployment Checklist

- [ ] Verify deployment URL is working
- [ ] Test file upload functionality
- [ ] Test AI transformations with actual API key
- [ ] Check that environment variables are set correctly
- [ ] Test all AI transformation modes (summarize, rewrite, explain, convert)
- [ ] Verify mobile responsiveness
- [ ] Set up custom domain (optional)

---

## Custom Domain Setup

1. Go to your project in Vercel dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed:
   - **Type:** CNAME
   - **Name:** www (or @)
   - **Value:** cname.vercel-dns.com

---

## Monitoring & Analytics

### Enable Web Analytics
1. Go to project settings in Vercel
2. Navigate to "Analytics"
3. Enable Vercel Analytics
4. No code changes needed - automatically integrated

### Enable Speed Insights
1. Install the package:
   ```bash
   npm install @vercel/speed-insights
   ```

2. Add to your layout:
   ```typescript
   import { SpeedInsights } from '@vercel/speed-insights/next'

   export default function RootLayout({ children }) {
     return (
       <html>
         <body>
           {children}
           <SpeedInsights />
         </body>
       </html>
     )
   }
   ```

---

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node version compatibility (18+)

### Environment Variables Not Working
- Redeploy after adding environment variables
- Check variable names match exactly
- Verify variables are set for the correct environment

### API Routes 500 Error
- Check Vercel function logs
- Verify OpenAI API key is valid
- Ensure API routes are in `src/app/api/` directory

### PDF Upload Issues
- Vercel has a 4.5MB limit for serverless functions
- Consider upgrading to Pro for larger limits
- Or use Vercel Blob for file storage

---

## Useful Vercel Commands

```bash
# Deploy to preview
vercel

# Deploy to production
vercel --prod

# View deployment logs
vercel logs <deployment-url>

# List all deployments
vercel ls

# Remove deployment
vercel rm <deployment-name>

# Open project in browser
vercel open
```

---

## Support

- **Vercel Documentation:** https://vercel.com/docs
- **Next.js on Vercel:** https://vercel.com/docs/frameworks/nextjs
- **Vercel Support:** https://vercel.com/support

---

**Need help?** Check the main README.md or open an issue in the repository.
