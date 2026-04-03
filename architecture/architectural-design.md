# Architectural Design Document: App Idea Keyword Research Mini-SaaS

## 1. Project Overview
A cross-platform mini-SaaS application designed for software developers, vibe coders, and app builders. The sole focus of the app is ASO (App Store Optimization) keyword research, allowing users to validate app ideas by analyzing keyword competitiveness, ranking difficulty, competitor apps, and generating AI-driven keyword suggestions.

## 2. Target Platforms
* **Web** (Primary interface for deep research)
* **iOS** (Standard Expo Go App)
* **Android** (Standard Expo Go App / Emulator)

## 3. Core Features
1.  **Keyword Analysis Engine:** Calculates competitiveness and ranking difficulty scores for a given keyword.
2.  **Competitor Discovery:** Fetches and displays existing apps ranking for the target keyword on both the App Store and Google Play.
3.  **AI Keyword Generator:** Suggests long-tail keywords, related niches, and better variations based on initial seed keywords.

---

## 4. Proposed Technology Stack

### 4.0. UI/UX Design
* **Tool:** Google Stitch (AI-powered UI design tool).
* **Workflow:** Design screens and component layouts in Stitch, then export/reference the output when building the React Native UI in Phase 4.
* **Scope:** Home screen (keyword search), Results dashboard (difficulty score, AI suggestions, competitor list).

### 4.1. Frontend (Cross-Platform)
* **Framework:** React Native with Expo. 
* **Styling:** NativeWind (Tailwind CSS for React Native) or Tamagui.
* **State Management:** Zustand or React Query (for caching API data).

### 4.2. Backend (API & AI Logic)
* **Framework:** Node.js with Express or Fastify (TypeScript).
* **Database:** PostgreSQL.
* **ORM:** Prisma or Drizzle ORM.
* **Authentication:** Supabase Auth or Clerk.

### 4.3. Data Sourcing (MVP / Free Tier)
* **App Data (Google Play):** `google-play-scraper` (NPM package).
* **App Data (iOS App Store):** `app-store-scraper` (NPM package).

### 4.4. LLM / AI Integration
* **MVP (Free/Open-Source):** Groq API (using Llama-3 or Mixtral models) via the official Node.js SDK.

---

## 5. System Architecture & Data Flow

### 5.1. High-Level Flow
1. **Client** authenticates user.
2. **Client** sends a `POST` request with the `seed_keyword` to the Node.js Backend.
3. **Backend** triggers `Promise.all()` for parallel asynchronous tasks:
   - Scrape Google Play for top 10 results.
   - Scrape iOS App Store for top 10 results.
4. **Backend** sends `seed_keyword` + scraped context to Groq LLM using the Node.js SDK.
5. **LLM** analyzes the scraped metadata to calculate an estimated "Difficulty Score" and generates alternative keywords.
6. **Backend** formats the data into a unified JSON response and returns it to the Client.
7. **Client** renders the dashboard.

---

## 6. Database Schema (PostgreSQL via Prisma/Drizzle)

**Model: `User`**
* `id` (UUID, PK)
* `email` (String, Unique)
* `subscriptionTier` (Enum: 'FREE', 'PRO')
* `createdAt` (DateTime)

**Model: `SearchHistory`**
* `id` (UUID, PK)
* `userId` (UUID, FK -> User.id)
* `keyword` (String)
* `resultsJson` (JSONB - stores the snapshot of the ASO data)
* `createdAt` (DateTime)

---

## 7. Windows 11 Testing Strategy & Version Constraints

### 7.1. Dev Environment
The host machine is Windows 11. Therefore, no local iOS compilation (Xcode) is available. 

### 7.2. CRITICAL AGENT INSTRUCTION: Downgrade to SDK 54
To bypass the need for a paid Apple Developer account and Custom Development Builds, the agent **MUST** target Expo SDK 54. 
* Do not initialize the project with the latest SDK if it is SDK 55 or higher. 
* Force the initialization to a version compatible with the standard Expo Go client app.
* Restrict all frontend dependencies to pre-compiled Expo libraries. Do not install any libraries that require custom native code (`npx expo prebuild`), as this will break Expo Go compatibility.

### 7.3. Testing Protocol
* **iOS (Physical Device):** Run `npx expo start` on Windows and scan the QR code using the Expo Go app on a physical iPhone.
* **Android (Emulator/Physical):** Run via Android Studio Emulator or Expo Go on a physical Android device.
* **Web:** Run `npx expo start --web`.

---

## 8. Agentic Tool Execution Plan

To the AI Agent reading this document, please follow these phases:
1.  **Phase 1: Setup & Scaffolding**
    * Initialize the Expo project explicitly targeting SDK 54 (e.g., using a specific template or downgrading post-init) with Web support.
    * Initialize the Node.js project with TypeScript, Express, and Prisma setup targeting PostgreSQL.
2.  **Phase 2: Data Scraping Layer**
    * Implement Node.js utility functions using the `google-play-scraper` and `app-store-scraper` NPM packages. 
    * Wrap these in standard try/catch blocks and handle rate limiting.
3.  **Phase 3: AI Integration**
    * Install the appropriate LLM Node.js SDK.
    * Write the prompt template that takes the stringified JSON app store data and outputs the structured `difficulty_rating` and `ai_suggestions`.
4.  **Phase 4: API & Frontend Integration**
    * Create the Express routes and controller logic.
    * Build the React Native UI.