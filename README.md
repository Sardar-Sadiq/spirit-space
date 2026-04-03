# Anti-Gravity Spatial Virtual Office

A sleek, high-performance spatial virtual office boilerplate built with Next.js App Router.

## 🚀 Tech Stack

- **Frontend Core**: Next.js (App Router), React, TypeScript
- **Styling**: Tailwind CSS v4 featuring Glassmorphism, tailored neon colors
- **Animations**: Framer Motion (Spring transitions for avatars)
- **State Management**: Zustand (Optimized for high-frequency coordinate updates)
- **Authentication**: NextAuth with Google OAuth Provider
- **Real-Time Coordinates**: Set up for integration with Ably, Pusher, or Socket.io.
- **Audio & Video Engine**: Architecture provided to hook into WebRTC / LiveKit, including spatial sound equations and conference room polygon boundaries.

## 📁 Repository Structure

- `src/app/globals.css`: Contains tailored Tailwind styles, the Glassmorphism utility layer, and neon glow attributes.
- `src/store/useStore.ts`: Global Zustand state management for controlling the player's position rapidly without constant full-DOM re-renders.
- `src/hooks/useKeyboardMovement.ts`: Provides local WASD and Arrow key handling hooked directly to `useStore` and requestAnimationFrame.
- `src/components/Map.tsx`: Translates coordinates into an interactive 2D grid utilizing a CSS patterned background to resemble a coordinate map.
- `src/components/AudioVideoEngine.tsx`: The logic module executing the spatial volume calculations based on Euclidean user distance and handling "Quiet Room" isolation logic.
- `src/components/RoomArea.tsx`: Defined polygon layers on the map which dictate where a Room logic applies.
- `src/app/page.tsx`: Glassmorphism onboarding view mimicking NextAuth integration.
- `src/app/office/page.tsx`: The dynamic virtual workspace wrapper managing real-time coordinates interactions.

## 🛠 Features Implemented

1. **Authentication & Onboarding**: Form handling, profile creation (display name, job title), mock server sign-on loop.
2. **Glassmorphism Aesthetic**: Advanced UI layers featuring a radial gradient star-field, custom Jetbrains Mono / Inter fonts, blur filters, and `neon-border-primary` implementations.
3. **Spatial Movement Engine**: 
   - Real-time WASD rendering. 
   - `requestAnimationFrame` loop.
   - Throttled broadcasting queue explicitly targeting 60ms network dispatches to avoid DDoS'ing the Socket.
4. **Framer Motion Avatar**: Players glide and interpolate coordinates via natural spring equations rather than abrupt teleporting.
5. **Spatial Audio Logic**: `AudioVideoEngine.tsx` loops over player proximity to implement:
   - Proximity Video `< 300px` radius.
   - Volume calculation based on Euclidean distance decay.
   - Polygon matching bounds (if both users are in `Room Beta`, range lock is disabled and 'Conference Mode' engages at `100%` mic gain to each other but `0%` to outside explorers).
6. **Dynamic Routing Links**: Placeholder logic at `src/app/invite/[spaceId]/page.tsx` for validating incoming space join links using JWT payloads.

## ⌨️ Getting Started Local Development

1. Change directory to the repository layer: `cd anti-gravity`
2. Install NodeJS environments if haven't done already: `npm install`
3. Launch proxy server: `npm run dev`
4. Access `http://localhost:3000` to preview the Glass Onboarding process.
