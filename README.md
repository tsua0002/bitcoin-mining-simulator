# Bitcoin Mining Farm Profitability Simulator

A modern, interactive Next.js application for calculating and analyzing Bitcoin mining farm profitability. Built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

### Multi-language Support
- **French and English translations** - Toggle between languages with the FR/EN buttons in the header
- Complete UI translation including all labels, parameters, and descriptions

### Interactive Simulator
- **Real-time calculations** - All parameters update results immediately
- **Comprehensive parameter controls** - Adjust farm specs, market conditions, operational costs, and financial variables
- **Visual results** - Clean card-based display with color-coded metrics (green for positive, red for negative, blue for key metrics)

### Scenario Presets (NEW)
- **2025-2026 Scenario Selection** - Quick apply market scenarios based on estimated data:
  - **Pessimistic**: Low BTC price ($80k), high network hashrate (1200 EH/s), high electricity cost ($0.08/kWh)
  - **Median**: Medium BTC price ($150k), medium network hashrate (900 EH/s), medium electricity cost ($0.06/kWh)
  - **Optimistic**: High BTC price ($250k), low network hashrate (700 EH/s), low electricity cost ($0.035/kWh)

### Modern UI Design
- **Rounded tab selectors** - Clean, pill-shaped tabs with smooth transitions
- **Beige/cream color palette** - Warm, professional aesthetic with excellent readability
- **Responsive layout** - Optimized for desktop and mobile viewing
- **Smooth interactions** - Subtle animations and hover effects

### Comprehensive Analysis
- **Multiple tabs**:
  - Simulation - Main calculator with all parameters
  - Block Probability - Poisson distribution analysis
  - Hidden Variables - Naive vs adjusted profit comparison
  - 2025-2026 Data - Market estimates table
  - Sources - Data source references
  - Documentation - Full financial model documentation

- **Cost breakdown chart** - Visual donut chart showing cost structure
- **BTC price sensitivity table** - Analyze profitability at different BTC prices

## Technology Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling with custom design tokens
- **shadcn/ui** - High-quality UI components
- **Recharts** - Interactive data visualization

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

Open [http://localhost:3000](http://localhost:3000) to view the simulator.

## Project Structure

```
├── app/
│   ├── page.tsx              # Main page with server-side content loading
│   ├── layout.tsx            # Root layout with metadata
│   └── globals.css           # Global styles and design tokens
├── components/
│   ├── simulator/
│   │   ├── mining-simulator.tsx      # Main simulator component
│   │   ├── simulation-tab.tsx        # Simulation controls and results
│   │   ├── parameter-slider.tsx      # Reusable slider component
│   │   ├── result-card.tsx           # Result display cards
│   │   └── ...other tabs
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── mining-calculator.ts  # Core calculation logic
│   ├── translations.ts       # i18n translations (FR/EN)
│   └── scenario-data.ts      # 2025-2026 scenario presets
└── content/
    └── modele-financier-ferme-mining.md  # Full documentation
```

## Key Features Implementation

### Internationalization
The app uses a simple, effective translation system without external dependencies:
- Translation object with FR/EN keys
- Language state managed in main simulator component
- Translations passed down to child components
- Easy to extend with additional languages

### Scenario Presets
Quickly apply market conditions from the 2025-2026 estimates:
- One-click scenario application
- Updates multiple parameters simultaneously
- Based on real market research and projections

### Design System
Custom Tailwind theme with warm beige tones:
- Primary colors in soft browns and tans
- Subtle backgrounds with low saturation
- High contrast text for accessibility
- Consistent spacing and typography

## Calculations

The simulator implements a comprehensive financial model including:
- Network share calculations (static and diluted)
- Hashrate growth projection over time
- Complete operational cost breakdown
- Hardware and infrastructure depreciation
- Tax and capital cost calculations
- ROI and break-even analysis

## License

This is a demonstration project for educational purposes.
