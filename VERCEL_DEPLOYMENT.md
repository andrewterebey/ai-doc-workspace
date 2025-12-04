# Quick Vercel Deployment Guide

## Prerequisites
- [ ] GitHub account
- [ ] Vercel account (free tier works)
- [ ] OpenAI API key (optional - app works in mock mode without it)

---

## Step-by-Step Deployment

### Step 1: Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit - AI Document Workspace"
```

### Step 2: Push to GitHub
```bash
# Create a new repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

#### Option A: Vercel Dashboard (Easiest)
1. Go to [vercel.com](https://vercel.com/new)
2. Click "Import Project"
3. Select your GitHub repository
4. Vercel will auto-detect Next.js settings
5. Add environment variable:
   - Name: `OPENAI_API_KEY`
   - Value: `your_actual_api_key_here`
6. Click "Deploy"
7. Wait 2-3 minutes for deployment
8. Visit your live URL!

#### Option B: Vercel CLI
```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

---

## Adding Environment Variables

### Via Vercel Dashboard
1. Go to your project at vercel.com
2. Click "Settings" tab
3. Click "Environment Variables" in sidebar
4. Add variable:
   - **Key:** `OPENAI_API_KEY`
   - **Value:** Your API key
   - **Environments:** Check all (Production, Preview, Development)
5. Click "Save"
6. Redeploy for changes to take effect

### Via Vercel CLI
```bash
vercel env add OPENAI_API_KEY production
# Paste your key when prompted

vercel env add OPENAI_API_KEY preview
# Paste your key when prompted
```

---

## Verify Deployment

After deployment, test these features:

- [ ] Homepage loads correctly
- [ ] Can paste text into editor
- [ ] Can upload .txt file
- [ ] Can upload .pdf file
- [ ] AI transformations work (if API key is set)
- [ ] Mock mode works (if no API key)
- [ ] Mobile responsive design works

---

## Your Deployment URLs

After deployment, you'll get:

- **Production:** `https://your-project.vercel.app`
- **Preview (per PR):** `https://your-project-git-branch.vercel.app`

---

## Automatic Deployments

Once connected to GitHub:

- **Push to main** → Automatic production deployment
- **Open PR** → Automatic preview deployment
- **Merge PR** → Automatic production update

---

## Common Issues & Solutions

### Issue: Build fails with TypeScript errors
**Solution:** Run `npm run build` locally first to catch errors

### Issue: Environment variable not working
**Solution:**
1. Verify variable name is exactly `OPENAI_API_KEY`
2. Redeploy after adding environment variables
3. Check it's enabled for the right environment

### Issue: API routes return 500
**Solution:**
1. Check Vercel function logs (in deployment details)
2. Verify your OpenAI API key is valid
3. Ensure you have credits in OpenAI account

### Issue: PDF upload fails
**Solution:**
1. Ensure PDF is text-based (not scanned image)
2. Check file size (Vercel free tier has 4.5MB serverless limit)
3. Upgrade to Vercel Pro for larger limits

---

## Next Steps After Deployment

1. **Set up custom domain** (optional)
   - Go to Settings → Domains
   - Add your domain
   - Update DNS records

2. **Enable Analytics** (free)
   - Go to Analytics tab
   - Enable Vercel Analytics
   - Get insights on visitors and performance

3. **Monitor Performance**
   - Check deployment logs regularly
   - Set up error tracking
   - Monitor OpenAI API usage

4. **Share your project**
   - Add deployment URL to README
   - Share on social media
   - Add to your portfolio

---

## Cost Considerations

**Vercel Free Tier Includes:**
- Unlimited personal projects
- 100GB bandwidth/month
- Serverless function execution
- Automatic HTTPS
- Preview deployments

**OpenAI API Costs:**
- GPT-4: ~$0.03 per request (varies by length)
- Set usage limits in OpenAI dashboard
- Monitor costs at platform.openai.com

---

## Support

- **Vercel Docs:** https://vercel.com/docs
- **Vercel Support:** https://vercel.com/support
- **Project Issues:** [GitHub Issues](YOUR_REPO_URL/issues)

---

**Ready to deploy?** Follow Step 1 above to get started! 🚀
