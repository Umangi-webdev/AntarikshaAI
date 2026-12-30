# Antariksha-AI

**Antariksha-AI** is a high-performance, production-grade AI mission-control interface built for the specialized task of analyzing and presenting information about **ISRO** (Indian Space Research Organisation) space missions.

The application is engineered with a "mission control" philosophy, utilizing reactive UI patterns to provide an immersive, tactical environment for space data interaction.

---

## 🏛️ Core Features

- **Decrypted Intelligence**: Interactive hero section using a real-time character-scramble decryption hook for branding.
- **Mission Streaming**: Efficient real-time streaming integration with Google's **Gemini-2.5-Flash** for rapid-response telemetry analysis.
- **Glassmorphism UI**: High-fidelity dark-themed interface utilizing backdrop-blur layering and custom CSS variables for space-grade aesthetics.
- **Tactical Interactivity**: 
  - Dynamic Suggestion Chips for quick-fire queries.
  - "New Mission" launch sequence simulation with asynchronous modal logic.
  - Responsive layout engine ensuring functional parity across mobile, tablet, and desktop viewports.
- **System Easter Eggs**: Embedded low-level terminal features (Konami-triggered sequences, logo scrambling) to enhance user engagement.

---

## 🛠️ Technical Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server Actions)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode parity)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & Native CSS Variables
- **Compute**: [Google Gemini API](https://ai.google.dev/) (Advanced LLM Integration)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: Framer-style native CSS transitions & Custom React hooks

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn
- Google Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   https://github.com/Umangi-webdev/AntarikshaAI.git
   cd AntarikshaAI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Environment Variables:
   Create a `.env` file in the root and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_key_here
   ```

4. Run Development Server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to launch your first mission.

---

## 🛰️ Architecture Overview

The project follows a modular React component architecture:
- `/src/app`: Next.js page routing and layout logic.
- `/src/components`: Atomized UI components (MessageBubbles, SuggestionChips, DecryptedText).
- `/src/hooks`: Custom operational hooks for streaming management and scroll logic.
- `/src/styles`: Global design tokens and mission-specific CSS animations.


