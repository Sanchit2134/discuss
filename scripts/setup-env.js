#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const envPath = path.join(__dirname, '..', '.env.local');

console.log('🚀 Setting up environment variables for Discuss...\n');

// Check if .env.local already exists
if (fs.existsSync(envPath)) {
    console.log('⚠️  .env.local already exists. Please check the setup.md file for manual configuration.');
    process.exit(0);
}

// Generate a random secret
const secret = crypto.randomBytes(32).toString('base64');

const envContent = `# Database
DATABASE_URL="file:./dev.db"

# GitHub OAuth (Create these in GitHub Developer Settings)
# Go to: https://github.com/settings/developers
GITHUB_CLIENT_ID="your_github_client_id_here"
GITHUB_SECRET_KEY="your_github_client_secret_here"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="${secret}"

# Instructions:
# 1. Go to https://github.com/settings/developers
# 2. Create a new OAuth App
# 3. Set Authorization callback URL to: http://localhost:3000/api/auth/callback/github
# 4. Replace the GitHub credentials above with your actual values
`;

try {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env.local file with default configuration');
    console.log('🔑 Generated NEXTAUTH_SECRET automatically');
    console.log('\n📝 Next steps:');
    console.log('1. Edit .env.local and add your GitHub OAuth credentials');
    console.log('2. Run: npx prisma generate');
    console.log('3. Run: npx prisma db push');
    console.log('4. Run: npm run dev');
    console.log('\n📖 See setup.md for detailed instructions');
} catch (error) {
    console.error('❌ Failed to create .env.local file:', error.message);
    process.exit(1);
}
