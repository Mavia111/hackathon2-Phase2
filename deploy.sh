#!/bin/bash

# Deployment script for Todo Web Application
# Note: This script handles frontend deployment to Vercel
# For backend deployment, consider using Heroku, Railway, or Render

echo "Todo Web Application Deployment Script"
echo "======================================"

# Check if running from the correct directory
if [ ! -f "backend/run.py" ] || [ ! -f "frontend/package.json" ]; then
    echo "Error: This script should be run from the root directory containing both 'backend' and 'frontend' folders."
    exit 1
fi

echo ""
echo "Deployment Options:"
echo "1. Deploy Frontend to Vercel (recommended)"
echo "2. Deploy Backend (instructions for Heroku/Railway/Render)"
echo "3. Both Frontend and Backend"
echo ""

read -p "Choose deployment option (1-3): " -r
echo

case $REPLY in
    1)
        echo "Deploying Frontend to Vercel..."
        echo "==============================="

        cd frontend

        # Check if vercel is installed
        if ! command -v vercel &> /dev/null; then
            echo "Vercel CLI not found. Installing..."
            npm install -g vercel
        fi

        # Login to Vercel
        vercel login

        # Deploy frontend
        echo "Deploying frontend..."
        vercel --prod

        echo ""
        echo "Frontend deployed successfully!"
        echo "Note: You'll need to set the NEXT_PUBLIC_API_BASE_URL environment variable in Vercel dashboard"
        echo "to point to your backend deployment (e.g., https://your-backend-app.herokuapp.com)"
        ;;
    2)
        echo "Backend Deployment Instructions:"
        echo "==============================="
        echo ""
        echo "For Flask backend deployment, you have several options:"
        echo ""
        echo "Option A - Heroku:"
        echo "1. Install Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli"
        echo "2. Login: heroku login"
        echo "3. Create app: heroku create your-app-name"
        echo "4. Add PostgreSQL addon: heroku addons:create heroku-postgresql:hobby-dev"
        echo "5. Set environment variables: heroku config:set DATABASE_URL=... JWT_SECRET=..."
        echo "6. Deploy: git push heroku main"
        echo ""
        echo "Option B - Railway:"
        echo "1. Install Railway CLI: npm install -g @railway/cli"
        echo "2. Login: railway login"
        echo "3. Create project: railway init"
        echo "4. Link to your repo: railway link"
        echo "5. Set variables: railway variables"
        echo "6. Deploy: railway up"
        echo ""
        echo "Option C - Render:"
        echo "1. Create account at https://render.com"
        echo "2. Connect your GitHub repo"
        echo "3. Create Web Service for Flask app"
        echo "4. Configure build and start commands"
        echo "5. Set environment variables in dashboard"
        ;;
    3)
        echo "Deploying Both Frontend and Backend..."
        echo "====================================="

        echo "First, deploy your backend using one of the methods described above."
        echo "Then, copy the backend URL for frontend configuration."
        echo ""

        read -p "Press Enter to continue with frontend deployment after backend is deployed..."

        cd frontend

        # Check if vercel is installed
        if ! command -v vercel &> /dev/null; then
            echo "Vercel CLI not found. Installing..."
            npm install -g vercel
        fi

        # Login to Vercel
        vercel login

        # Deploy frontend
        echo "Deploying frontend..."
        vercel --prod

        echo ""
        echo "Deployment completed!"
        echo "Frontend URL will be shown above"
        echo "Remember to set NEXT_PUBLIC_API_BASE_URL in Vercel dashboard to your backend URL"
        ;;
    *)
        echo "Invalid option. Deployment cancelled."
        ;;
esac