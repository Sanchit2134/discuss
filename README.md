# Discuss - Community Forum

A modern community discussion platform built with Next.js 15, NextAuth v5, Prisma, and Tailwind CSS.

## Features

- 🔐 **Authentication** - GitHub OAuth integration with NextAuth v5
- 💬 **Discussions** - Create and participate in community discussions
- 💾 **Database** - SQLite database with Prisma ORM
- 🎨 **Modern UI** - Beautiful interface with Tailwind CSS
- ⚡ **Performance** - Built with Next.js 15 and React 19

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   npm run setup
   ```
   This will create a `.env.local` file with default configuration.

3. **Configure GitHub OAuth**
   - Go to [GitHub Developer Settings](https://github.com/settings/developers)
   - Create a new OAuth App
   - Set Authorization callback URL to: `http://localhost:3000/api/auth/callback/github`
   - Update the GitHub credentials in `.env.local`

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Manual Setup

If you prefer to set up manually, see [setup.md](./setup.md) for detailed instructions.

## Project Structure

```
discuss/
├── src/
│   ├── actions/          # Server actions
│   ├── api/             # API routes
│   ├── app/             # Next.js app router
│   ├── components/      # React components
│   ├── lib/             # Utility functions
│   └── generated/       # Generated Prisma client
├── prisma/              # Database schema and migrations
├── scripts/             # Setup scripts
└── public/              # Static assets
```

## Tech Stack

- **Framework**: Next.js 15
- **Authentication**: NextAuth v5
- **Database**: SQLite with Prisma
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Language**: TypeScript

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
