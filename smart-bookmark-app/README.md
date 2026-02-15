# Smart Bookmark App

## Overview

The Smart Bookmark App is a modern, glassmorphism-inspired web application built with **Next.js** and **Supabase**. It allows users to save, organize, and manage their bookmarks in a visually stunning interface. The app features a 3-pane layout (Sidebar, Main Feed, Insights) and leverages advanced CSS for a deep glassmorphism aesthetic.

## Tech Stack

-   **Frontend**: Next.js 16 (App Router), React 19, TypeScript
-   **Styling**: Vanilla CSS Modules (no Tailwind), CSS Variables for theming
-   **Backend / Auth**: Supabase (PostgreSQL, Auth Helpers)
-   **Deployment**: Vercel

## Challenges & Solutions

During the development of this project, we encountered several meaningful challenges. Here is how we solved them:

### 1. Implementing "Deep Glassmorphism"
**Challenge**: Creating a realistic, high-quality glassmorphism effect that doesn't look flat or generic. Standard libraries often lack the depth required for a "premium" feel.
**Solution**:
-   We built a custom CSS variable system in `globals.css` to manage multiple layers of opacity, blur, and saturation.
-   We created a `Glass.module.css` utility file with specific classes like `.panel`, `.card`, and `.overlay` that combine `backdrop-filter: blur()`, semi-transparent backgrounds, and subtle white borders/gradients to achieve depth.
-   We added ambient background blobs with animations to ensure the transparency effects interact dynamically with the background.

### 2. Supabase Authentication with Server-Side Rendering
**Challenge**: Managing authentication state consistency between the server (Next.js Server Components) and the client, especially with Next.js 16's strict caching and server-side rules.
**Solution**:
-   We utilized `@supabase/ssr` to handle cookie-based authentication securely.
-   We implemented a robust middleware (`middleware.ts`) to refresh sessions on every request, ensuring that users are correctly redirected if their session expires or if they try to access protected routes without logging in.
-   We carefully separated the Supabase client creation into `server.ts` (for Server Components/Actions) and `client.ts` (for Client Components) to avoid context leakage.

### 3. Middleware Deprecation Warnings in Next.js 16
**Challenge**: Next.js 16 introduced stricter warnings regarding middleware usage and file conventions (e.g., deprecating certain patterns or suggesting proxies).
**Solution**:
-   We adhered to the latest Next.js documentation for middleware, ensuring our `middleware.ts` is strictly used for route protection and session management.
-   We configured `matcher` filters in the middleware config to prevent unnecessary execution on static assets and API routes that don't need auth checks, optimizing performance.

### 4. 3-Pane Responsive Layout
**Challenge**: Designing a layout that serves a Sidebar, Feed, and Insights panel simultaneously without overcrowding the screen, while maintaining the glass aesthetic.
**Solution**:
-   We used CSS Grid for the main layout structure (`grid-template-columns: 250px 1fr 300px`) to enforce rigid boundaries for the glass panels.
-   We implemented `overflow: hidden` on the main container and `overflow-y: auto` on individual panes to allow independent scrolling, ensuring the "app-like" feel remains intact even with long content lists.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).
See our `deployment_guide.md` for specific instructions on setting up environment variables for Supabase.
