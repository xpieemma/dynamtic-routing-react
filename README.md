# React Router Blog Application - TypeScript Edition

## 📘 Overview
A modern blog application built with React Router and TypeScript, demonstrating dynamic routing, authentication patterns, and protected routes.

## 🎯 Core Features
- **Dynamic Routes** - Blog posts rendered from URL parameters (`/blog/:slug`)
- **Authentication Context** - Global auth state with login/logout simulation
- **Protected Routes** - Admin dashboard accessible only to authenticated users
- **Type Safety** - Full TypeScript implementation with proper interfaces
- **Page Transitions** - Smooth animations with Framer Motion

## 🛠️ Tech Stack
- React 18 + TypeScript
- React Router v6
- Framer Motion
- CSS Modules

## 📁 Project Structure
```
src/
├── components/          # Reusable UI components
├── contexts/            # AuthContext with TypeScript
├── lib/                 # Typed mock data & helpers
├── pages/               # Route components
```

## 🔑 Key TypeScript Patterns

### Context Typing
```typescript
interface AuthContextType {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}
```

### Route Parameter Safety
```typescript
const { slug } = useParams<{ slug: string }>();
const post = slug ? getPostBySlug(slug) : undefined;
```

### Type-Only Imports
```typescript
import type { Post } from '../lib/posts';  // Type-only import
import { getAllPosts } from '../lib/posts'; // Runtime import
```

## 🚀 Getting Started
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type check
npm run type-check
```

## 📚 Learning Path
1. **Dynamic Routing** - Understand route parameters and data fetching
2. **Context API** - Implement global state with TypeScript
3. **Protected Routes** - Build authentication guards
4. **Type Safety** - Leverage TypeScript for props, state, and routes

## 📝 Notes
- Mock authentication only - replace with real auth in production
- Posts stored in memory - add backend for persistence
- All components use `React.FC` with explicit prop interfaces

---

*Built with React Router + TypeScript*