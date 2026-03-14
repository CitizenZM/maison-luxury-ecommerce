#!/bin/bash
# Run this once to push to GitHub and deploy to Vercel
# Usage: bash deploy.sh YOUR_GITHUB_USERNAME YOUR_GITHUB_TOKEN YOUR_VERCEL_TOKEN

USER=${1:-"your-github-username"}
TOKEN=${2:-"your-github-token"}
VERCEL_TOKEN=${3:-"your-vercel-token"}
REPO="maison-luxury-ecommerce"

echo "→ Creating GitHub repo..."
curl -s -X POST \
  -H "Authorization: token $TOKEN" \
  -H "Accept: application/vnd.github+json" \
  -d "{\"name\":\"$REPO\",\"description\":\"Luxury ecommerce + content strategy\",\"private\":false}" \
  --connect-to "api.github.com:443:github.com:443" \
  https://api.github.com/user/repos

echo "→ Pushing to GitHub..."
git remote add origin "https://$TOKEN@github.com/$USER/$REPO.git"
git push -u origin main

echo "→ Deploying to Vercel..."
npx vercel --prod --token "$VERCEL_TOKEN" --name "$REPO" --yes

echo "✓ Done! https://github.com/$USER/$REPO"
