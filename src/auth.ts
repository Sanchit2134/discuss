import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import GitHubProvider from "next-auth/providers/github";
import { prisma } from "@/lib";

// Check for required environment variables
const githubClientId = process.env.GITHUB_CLIENT_ID;
const githubClientSecret = process.env.GITHUB_SECRET_KEY;
const nextAuthSecret = process.env.NEXTAUTH_SECRET;

// Provide fallbacks for development
const isDevelopment = process.env.NODE_ENV === "development";

if (!githubClientId || !githubClientSecret) {
    console.warn("Missing GitHub OAuth credentials. Authentication will not work.");
    if (isDevelopment) {
        console.warn("Please create a .env.local file with your GitHub OAuth credentials.");
        console.warn("See setup.md for instructions.");
    }
}

if (!nextAuthSecret) {
    console.warn("Missing NEXTAUTH_SECRET. Please set this environment variable.");
    if (isDevelopment) {
        console.warn("You can generate one with: openssl rand -base64 32");
    }
}

// Create a fallback secret for development
const fallbackSecret = "fallback-secret-for-development-only-change-in-production";

export const { handlers: { GET, POST }, auth, signIn, signOut } = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        GitHubProvider({
            clientId: githubClientId || "placeholder",
            clientSecret: githubClientSecret || "placeholder",
        })
    ],
    callbacks: {
        async session({ user, session }) {
            if (session && user) {
                session.user.id = user.id;
            }
            return session;
        }
    },
    secret: nextAuthSecret || fallbackSecret,
    debug: isDevelopment,
});
//For Authentication purpose we've create this file 
//NextAuth returns an object so get handlers: {GET,POST}, auth, signIn, signOut
//The use of auth id for authentication purpose 