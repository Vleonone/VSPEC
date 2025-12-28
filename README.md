# VSPEC

> AI-Powered Documentation Platform with GitBook-Style Design

**VSPEC** is a lightweight SaaS documentation platform featuring AI-driven document review, narrative integration, quality acceptance, and automatic structure analysis. Built with a restrained, authoritative design philosophy.

## ✨ Features

- **AI Document Review (APE v1.1)** - Automated error detection, narrative optimization, and quality validation
- **Document Structure Analysis** - Auto-generated structure graphs and cluster maps
- **Real-time Collaboration** - Multi-user editing with live sync
- **GitBook-Style Editor** - Clean, distraction-free writing experience with right-click menus and manual editing modes
- **Eye-care Theme System** - Multiple reading modes optimized for long-form content
- **VDID Authentication** - Decentralized identity login integration
- **Command Center Dashboard** - Real-time monitoring with governance workflows

## 🎨 Design System

- **Brand Color**: `#7C85ED` (Medium-saturation blue-purple) - Used sparingly for emphasis
- **Typography**: Space Grotesk font system
- **Background**: `#FAFAFA` with pure white cards and subtle shadows
- **Philosophy**: Restrained, professional design - no marketing fluff or gradients
- **Icons**: Direct display without background containers, grayscale with strategic brand color accents
- **🔒 Text Visibility**: ENFORCED - No opacity on text elements ([Details](./TEXT_VISIBILITY_RULES.md))

## 🏗️ Tech Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS v4.0
- **Routing**: React Router
- **State Management**: React Hooks
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
vspec/
├── src/
│   ├── app/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components
│   │   └── App.tsx         # Main app entry
│   ├── assets/             # Static assets (illustrations, logos)
│   ├── lib/                # Utilities and API helpers
│   └── styles/             # Global styles and theme
├── public/                 # Public assets
└── package.json
```

## 🚀 Core Pages

- **Landing Page** (`/`) - Hero section with Spline 3D background
- **Dashboard** (`/dashboard`) - Command center with real-time monitoring
- **Editor** (`/editor`) - Full-featured document editor with structure graph
- **Login/Signup** - VDID integration for decentralized authentication

## 🎯 Key Components

### Editor Features
- Document tree with hierarchical indicators
- Right-click context menus
- Auto-structure graph visualization
- Real-time collaboration panel
- Manual editing mode toggle

### Dashboard Features
- Global Freshness Orb (Trust Score visualization)
- Ingestion Heatmap (Activity tracking)
- Governance Queue (Conflict management)
- Cluster Map (Document relationships)

## 📚 Documentation

For detailed documentation, see:
- [Architecture Guide](./docs/ARCHITECTURE.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
- [UI Style Guide](./docs/UI_STYLE_GUIDE.md)
- [VDID Integration](./docs/VDID_INTEGRATION.md)

## 🔐 Authentication

VSPEC uses **VDID** (Decentralized Identity) for secure, privacy-first authentication. Users can sign in without traditional username/password systems.

## 🌐 Responsive Design

All components are fully responsive with automatic breakpoints for mobile, tablet, and desktop views.

## 📄 License

Proprietary - All rights reserved

## 🤝 Contributing

This is a private project. For contribution guidelines, please contact the maintainers.

---

**VSPEC** - Elevating documentation with AI-driven intelligence and restrained design.