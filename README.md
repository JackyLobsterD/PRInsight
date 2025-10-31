# PR Security Analytics Dashboard


## Getting Started

npm i
npm run generate-data
npm run dev

Open http://localhost:3000 in browser.

## Generating Mock Data

npm run generate-data

## Technical Decisions

### Tech Stack
- Next.js - Server-side rendering
- Faker.js - Generates realistic mock data for development and testing
- Material-UI - Consistent design system
- Recharts - Library for data visualization
- Tailwind CSS - CSS framework
- TypeScript - Type safety for code quality

### Architecture
- Component-based design - Each feature is a separate component for maintainability
- Custom hooks - Built custom hook, ready for Redux/Context
- GitHub API patterns - API structure follows GitHub docs for easy real integration in the future
- Mock data layer - Easy to replace with real GitHub API calls later

### Design Philosophy
- Dark theme - Geeks' favorite!
- Compact layout - Maximize screen real estate for information density
- Sidebar navigation - Quick switching between repositories
- Risk visualization - Color-coded risk levels (low/medium/high/critical)
- Visual hierarchy - Risk data uses bright colors, other data uses muted tones
- Trend charts - Help users quickly understand patterns in the data

## Project Structure

```
├── app/
│   ├── api/          # API routes (pr-trends, risk-scores, repos)
│   ├── main/         # Main dashboard page
│   └── page.tsx      # Landing page
├── components/       # React components
├── hooks/           # Custom hooks
├── types/           # TypeScript definitions
├── utils/           # Utility functions
├── scripts/        # Mock data generation
└── constants         # Constant values
```
