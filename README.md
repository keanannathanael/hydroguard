# HYDROGUARD

HYDROGUARD is an educational urban flood scenario simulator and risk exploration tool built with Next.js and TypeScript.

## Competition context

Designed as a coding project for the Future Innovators track of Algonova Holiday Challenge 2026, with the theme "My World, My Code". It demonstrates how code can help people explore urban rainfall, surface-water accumulation, and safer route planning.

## Technology

- Next.js 15 App Router
- React 19 and TypeScript
- Tailwind CSS
- Lucide SVG icons
- Deterministic client-side grid simulation
- Weighted Dijkstra pathfinding
- Browser localStorage for saved scenarios

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build and type check

```bash
npm run lint
npm run build
```

## Model scope and limitations

The prototype uses a synthetic 12 × 12 grid with equal 100 m² cells, synthetic elevation, uniform rainfall, simplified infiltration and drainage losses, and local surface-water redistribution. It is a conceptual educational model, not a calibrated hydrological model or official flood forecast.

The model does not solve the full Saint-Venant equations. It does not include a surveyed terrain model, real drainage network, boundary conditions, flow velocity, sediment, debris, or observed-event calibration. The Dijkstra route cost is a relative risk weight, not an estimated travel time. Route thresholds are demonstration assumptions, not safety advice.

For scientific context, the project refers to the US EPA Storm Water Management Model (SWMM) documentation. SWMM is a substantially more comprehensive rainfall-runoff and drainage-network model. HYDROGUARD must not be used for real-world evacuation, construction, or emergency decisions.

## Planned research and validation

1. Compare rainfall and runoff assumptions with EPA SWMM concepts.
2. Add unit tests for water-volume balance and route constraints.
3. Replace synthetic terrain with a documented sample elevation dataset.
4. Calibrate against a published or observed flood event before making accuracy claims.
5. Record model assumptions, parameter sources, and limitations in the project report.

## Deploy

Import this repository into Vercel as a Next.js project. No environment variables are required for the current prototype.
