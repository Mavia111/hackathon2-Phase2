# Deployment Guide for Todo Web Application

## Overview

This application consists of a Flask backend and a Next.js frontend. Due to platform limitations, these need to be deployed separately:
- Backend (Flask API): Deploy to platforms that support Python web apps (Heroku, Railway, Render, etc.)
- Frontend (Next.js): Deploy to Vercel or other static hosting platforms

## Backend Deployment (Flask API)

### Recommended Platforms
- Heroku
- Railway
- Render
- AWS Elastic Beanstalk
- DigitalOcean App Platform

### Example: Deploy to Heroku

#### Prerequisites
- Heroku CLI installed
- Heroku account

#### Steps

1. **Prepare your backend code**
   - Make sure you're in the `/backend` directory
   - Ensure your `requirements-simple.txt` exists
   - Create/update your `.env` file with production environment variables

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create a new Heroku app**
   ```bash
   heroku create your-app-name
   ```

4. **Add PostgreSQL addon**
   ```bash
   heroku addons:create heroku-postgresql:hobby-dev
   ```

5. **Set environment variables**
   ```bash
   heroku config:set JWT_SECRET_KEY=your-super-secret-jwt-key
   heroku config:set SECRET_KEY=your-super-secret-flask-key
   heroku config:set DATABASE_URL=your_database_url
   ```

6. **Deploy the application**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

7. **Note the backend deployment URL** (e.g., `https://your-app-name.herokuapp.com`)

### Example: Deploy to Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login to Railway**
   ```bash
   railway login
   ```

3. **Initialize and deploy**
   ```bash
   railway init
   railway link
   railway up
   ```

4. **Set environment variables in Railway dashboard**

### Example: Deploy to Render

1. **Create account at https://render.com**
2. **Connect your GitHub repository**
3. **Create a Web Service**
4. **Set runtime to Python**
5. **Set build command: `pip install -r requirements-simple.txt`**
6. **Set start command: `python run.py`**
7. **Set environment variables in dashboard**

## Frontend Deployment (Next.js)

### Deploy to Vercel

#### Prerequisites
- A Vercel account
- Vercel CLI installed (`npm install -g vercel`)
- Git repository for your code

#### Steps

1. **Navigate to frontend directory**
   ```bash
   cd /mnt/e/Agentic_AI/phase2/frontend
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy the frontend**
   ```bash
   vercel --prod
   ```

4. **Configure environment variables in Vercel dashboard**
   - NEXT_PUBLIC_API_BASE_URL: Your deployed backend URL (e.g., `https://your-app-name.herokuapp.com`)

5. **Note the frontend deployment URL** (e.g., `https://your-frontend-app.vercel.app`)

## Environment Variables Reference

### Backend (.env)
```env
# Database Configuration
DATABASE_URL=postgresql://username:password@host:port/database  # Production PostgreSQL URL

# Security Secrets (CHANGE FOR PRODUCTION!)
JWT_SECRET_KEY=generate-a-very-long-random-string-for-production
SECRET_KEY=generate-a-different-long-random-string-for-production

# Frontend Configuration
FRONTEND_URL=https://your-frontend-app.vercel.app  # Your deployed frontend URL
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_BASE_URL=https://your-backend-app.herokuapp.com  # Or your actual backend URL
```

## Production Security Notes

1. **Never commit secrets to version control**
2. **Generate strong random secrets** for JWT_SECRET_KEY and SECRET_KEY
3. **Use HTTPS** for all production deployments
4. **Validate all inputs** on the backend
5. **Implement rate limiting** in production
6. **Set up proper logging and monitoring**

## Troubleshooting

### Common Issues:

1. **CORS errors**: Ensure FRONTEND_URL matches your deployed frontend URL
2. **Database connection**: Use proper PostgreSQL URL for production
3. **Authentication**: JWT tokens have expiration times, implement refresh logic
4. **Static assets**: Ensure all static assets load correctly in production

### Testing the deployed API:
```bash
# Test health endpoint
curl https://your-backend-app.herokuapp.com/health

# Test signup
curl -X POST https://your-backend-app.herokuapp.com/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'
```

## Scaling Considerations

1. **Database**: Consider upgrading to a production PostgreSQL database
2. **Sessions**: For multiple instances, use Redis for session storage
3. **Files**: Use cloud storage for file uploads
4. **Monitoring**: Implement proper error tracking and performance monitoring