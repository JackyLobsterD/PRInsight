# PR Security Analytics Dashboard


## Getting Started
```
npm i
npm run generate-data
npm run dev
```

Open http://localhost:3000 in browser.

## Generating Mock Data

```
npm run generate-data
```

## Decisions

### Tech Stack
- Next.js 
- Faker.js
- Material-UI - Consistent design system
- Recharts - Data visualization
- Tailwind CSS
- TypeScript 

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

## Trade-offs
1. Limited edge case handling due to time constraints
2. Material-UI reduces design flexibility but speeds development
3. Custom hooks instead of Redux/Context for simpler code
4. No pagination or lazy loading since mock data is small, so does the loading skeletons
5. Recharts may not scale for large datasets
6. Simplified risk/trends APIs, but real implementation might combine with repo data


## Next Steps
1. Optimize for mobile devices
2. write unit and integration tests
3. Improve error handling and loading states
4. Add pagination for large datasets
5. Lazy loading
6. Loading skeletons
7. Enhance accessibility features (maybe)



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



