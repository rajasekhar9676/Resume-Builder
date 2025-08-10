# 🚀 Deployment Guide

This guide will help you deploy your AI Resume Builder to various platforms.

## 📋 Prerequisites

Before deploying, ensure you have:

- ✅ Node.js 18+ installed
- ✅ Git repository set up
- ✅ All dependencies installed (`npm install`)
- ✅ Environment variables configured
- ✅ Build working locally (`npm run build`)

## 🌐 Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### 1. **Prepare Your Project**
```bash
# Ensure your project builds successfully
npm run build

# Test the production build locally
npm start
```

### 2. **Deploy to Vercel**

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts:
# - Link to existing project? No
# - Project name: ai-resume-builder
# - Directory: ./
# - Override settings? No
```

**Option B: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Configure settings and deploy

### 3. **Environment Variables**
In your Vercel dashboard:
1. Go to Project Settings → Environment Variables
2. Add your environment variables:
   ```
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=your-secret-key
   OPENAI_API_KEY=your-openai-key (optional)
   ```

### 4. **Custom Domain (Optional)**
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS settings

## ☁️ Netlify

### 1. **Build Configuration**
Create `netlify.toml` in your project root:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### 2. **Deploy**
1. Go to [netlify.com](https://netlify.com)
2. Sign up/Login with GitHub
3. Click "New site from Git"
4. Select your repository
5. Configure build settings and deploy

## 🐳 Docker

### 1. **Create Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### 2. **Build and Run**
```bash
# Build image
docker build -t ai-resume-builder .

# Run container
docker run -p 3000:3000 ai-resume-builder
```

### 3. **Docker Compose**
Create `docker-compose.yml`:
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXTAUTH_URL=http://localhost:3000
      - NEXTAUTH_SECRET=your-secret-key
```

## ☁️ AWS

### 1. **AWS Amplify**
1. Go to AWS Amplify Console
2. Click "New app" → "Host web app"
3. Connect your GitHub repository
4. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
   ```

### 2. **AWS EC2**
1. Launch EC2 instance
2. Install Node.js and PM2
3. Clone your repository
4. Install dependencies and build
5. Use PM2 to run the application

## 🔧 Environment Variables

Create a `.env.production` file for production:
```env
# Authentication
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-secret

# AI Services (optional)
OPENAI_API_KEY=your-openai-key

# Database (if using)
DATABASE_URL=your-database-url

# Analytics (optional)
GOOGLE_ANALYTICS_ID=your-ga-id
```

## 📊 Performance Optimization

### 1. **Build Optimization**
```bash
# Analyze bundle size
npm run build
npx @next/bundle-analyzer

# Optimize images
# Use Next.js Image component
# Compress images before upload
```

### 2. **Caching**
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
```

### 3. **CDN Configuration**
- Configure CDN for static assets
- Enable gzip compression
- Set proper cache headers

## 🔒 Security

### 1. **Environment Variables**
- Never commit sensitive data
- Use environment variables for secrets
- Rotate secrets regularly

### 2. **HTTPS**
- Enable HTTPS on all deployments
- Redirect HTTP to HTTPS
- Use secure cookies

### 3. **CORS Configuration**
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE' },
        ],
      },
    ]
  },
}
```

## 📈 Monitoring

### 1. **Error Tracking**
- Set up Sentry for error monitoring
- Configure error boundaries
- Monitor performance metrics

### 2. **Analytics**
- Google Analytics
- Vercel Analytics
- Custom event tracking

### 3. **Health Checks**
```javascript
// pages/api/health.js
export default function handler(req, res) {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() })
}
```

## 🚨 Troubleshooting

### Common Issues

**Build Failures**
```bash
# Clear cache
rm -rf .next
npm run build

# Check for TypeScript errors
npx tsc --noEmit
```

**Environment Variables**
- Ensure all required variables are set
- Check variable names and values
- Restart deployment after changes

**Performance Issues**
- Optimize images and assets
- Enable compression
- Use CDN for static files

## 📞 Support

If you encounter issues:

1. **Check Logs**: Review deployment logs
2. **Documentation**: Refer to platform docs
3. **Community**: Ask on GitHub Issues
4. **Professional**: Contact support

---

**Happy Deploying! 🚀** 