# Setup Guide for Discuss

## Environment Variables Setup

Create a `.env.local` file in the root directory with the following variables:

```env
# Database
DATABASE_URL="file:./dev.db"

# GitHub OAuth (Create these in GitHub Developer Settings)
# Go to: https://github.com/settings/developers
GITHUB_CLIENT_ID="your_github_client_id_here"
GITHUB_SECRET_KEY="your_github_client_secret_here"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your_nextauth_secret_here"
```

## Steps to get GitHub OAuth credentials:

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - Application name: "Discuss"
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. Click "Register application"
5. Copy the Client ID and Client Secret to your `.env.local` file

## Generate NextAuth Secret:

Run this command to generate a secure secret:
```bash
openssl rand -base64 32
```

Copy the output to `NEXTAUTH_SECRET` in your `.env.local` file.

## Database Setup:

After setting up the environment variables, run:
```bash
npx prisma generate
npx prisma db push
```

## Start the Development Server:

```bash
npm run dev
```

The application should now work properly at http://localhost:3000
