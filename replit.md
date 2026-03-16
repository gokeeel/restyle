# Restyle App

## Overview
A React 19 + TypeScript + Vite e-commerce/fashion web application featuring AI styling, virtual try-on, shopping cart, and product browsing functionality.

## Tech Stack
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM v7
- **Styling**: CSS (component-specific and global styles)

## Project Structure
- `src/pages/` - Page-level components (Home, Product, Login, VirtualTryOn, etc.)
- `src/components/` - Reusable UI components (Header, etc.)
- `src/context/` - React Context providers (CartContext)
- `src/styles/` - CSS stylesheets
- `src/assets/` - Static assets
- `public/` - Public static files

## Development
- **Run**: `npm run dev` (serves on port 5000)
- **Build**: `npm run build`
- **Preview**: `npm run preview`
- **Lint**: `npm run lint`

## Deployment
- **Type**: Static site
- **Build command**: `npm run build`
- **Output directory**: `dist`

## Configuration
- Vite dev server runs on `0.0.0.0:5000` with `allowedHosts: true` for Replit proxy compatibility
