# ReStyle — Online Thrift Marketplace

## Overview
ReStyle is a modern online thrift marketplace where people can buy and sell pre-loved clothes. It features a clean, minimal design with light pink (#FEEBEB), white background, and black text.

## Tech Stack
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite 7
- **Routing**: React Router DOM v7
- **State**: React Context (CartContext, WishlistContext)
- **Styling**: Plain CSS (App.css)

## Project Structure
```
src/
  data/
    listings.ts         # Data layer: Listing type, sample data, CRUD helpers (localStorage)
  components/
    Header.tsx          # Top nav: logo, Home/Women/Men/Marketplace/Sell/Clear Out, search, wishlist, cart, login
  context/
    CartContext.tsx      # Cart state (add, remove, update qty)
    WishlistContext.tsx  # Wishlist state (localStorage-backed, toggle, count)
  pages/
    Home.tsx            # Landing: hero slider, categories, New In, Trending Brands, Most Loved sections
    Marketplace.tsx     # Browse with filters (gender, category, size, condition, price, color), sort, load more
    Wishlist.tsx        # Saved wishlist items grid with empty state
    ProductDetail.tsx   # Product detail: image gallery, specs, seller info, Add to Cart / Buy Now
    Sell.tsx            # List an item form (saves to localStorage, redirects to marketplace)
    Dashboard.tsx       # Seller dashboard: listings, sold items, orders, earnings
    Clearout.tsx        # Clear Out Your Closet page with 4-step process
    Cart.tsx            # Shopping cart with quantities and checkout summary
    Login.tsx           # Login / Create Account (localStorage auth)
    Profile.tsx         # User profile card with Dashboard link
    EditProfile.tsx     # Edit profile form
    Tops.tsx            # Tops category page
    VirtualTryOn.tsx    # Virtual try-on feature
    Wardrobe.tsx        # Digital wardrobe
    AIStylist.tsx       # AI stylist feature
    AIStylistChat.tsx   # AI stylist chat
  styles/
    Cart.css, Profile.css, EditProfile.css
  App.tsx               # Route definitions
  App.css               # Global styles + all component styles
```

## Key Routes
- `/` — Home
- `/marketplace` — Browse all listings (with filter sidebar)
- `/product/:id` — Product detail page (dynamic)
- `/sell` — List an item (saves to localStorage)
- `/dashboard` — Seller dashboard (auth required)
- `/wishlist` — Saved wishlist items
- `/clearout` — Clear Out Your Closet
- `/cart` — Shopping cart
- `/login` — Login / Create Account
- `/profile` — User profile

## Data Flow
- **Wishlist** stored in `localStorage` under key `restyle_wishlist` (array of listing IDs)
- **Listings** stored in `localStorage` under key `restyle_listings`
- Sample listings (`SAMPLE_LISTINGS`) are bundled in `src/data/listings.ts`
- `getListings()` merges user listings + sample data
- Sell form saves via `saveListing()` → redirects to marketplace
- Dashboard reads only user listings via `getUserListings()`

## Design System
- **Pink accent**: `#FEEBEB` / `#fdd5d5`
- **Background**: `#fff`
- **Text**: `#111`
- **Cards**: soft shadow, 14px border-radius, `1px solid #f0e4e4`
- **Buttons**: black/white primary, pink secondary
- **Header**: sticky, white, 72px height, `0.0.0.0:5000`

## Development
- **Run**: `npm run dev` (port 5000, all hosts)
- **Build**: `npm run build` (TypeScript check + Vite build)

## Deployment
- **Type**: Static site → `dist/` folder
- **Build command**: `npm run build`
