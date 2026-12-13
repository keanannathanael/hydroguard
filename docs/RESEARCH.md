# HYDROGUARD: Research and Technical Notes

Last reviewed: 13 December 2026

## Framework security review

The initial Next.js 15.3.3 dependency was outdated and produced a security warning during CI installation. The official Next.js November 2026 security release identifies Next.js 15.5.29 as the patched Maintenance LTS release and Next.js 16.4.5 as the patched Active LTS release. This project stays on the Next.js 15 maintenance line to reduce migration risk while using the patched 15.5.29 release. Next.js 15 maintenance security support is currently extended through 31 January 2027. Recheck the official security page before deployment because another release is scheduled for 15 December 2026. The npm audit run also identified a vulnerable nested PostCSS version in Next.js. The dependency tree now overrides PostCSS to 8.5.35, which is newer than the patched 8.5.23 release. This override must pass CI and be rechecked after framework updates.

Official sources: https://nextjs.org/blog/november-2026-security-release and https://nextjs.org/support-policy

## 1. Competition fit

The project brief matches Algonova Holiday Challenge 2026, theme "My World, My Code", Future Innovators category. The official competition page describes Future Innovators as SMP grade 9 through SMA and accepts useful or entertaining coding projects, including web applications. The submitted work requires a 1–5 minute explanatory video. The official page lists 3 January 2027 at 23:59 WIB as the project submission deadline.

This is not the World Robot Olympiad (WRO) Future Innovators category. WRO's category requires a functioning robot solution and uses separate project, robotic-solution, and presentation rubrics. HYDROGUARD is a software project, so the Algonova rules are the relevant basis.

## 2. Problem framing

Urban surface flooding can arise when rainfall exceeds the combined capacity of infiltration, surface storage, and drainage. A useful educational model should show how rainfall inputs, land-surface properties, drainage capacity, and topography influence runoff and ponding.

The demo uses a synthetic city grid to make these relationships visible. It does not represent a surveyed Indonesian city and does not issue public warnings.

## 3. Scientific reference model

The primary technical reference is the US EPA Storm Water Management Model (SWMM) User's Manual 5.2 and the EPA SWMM project page.

SWMM models rainfall-runoff processes and routes flow through drainage networks, including pipes, channels, storage units, pumps, and regulators. Its hydrologic processes include precipitation, infiltration, surface storage, and overland runoff. It can use kinematic-wave or dynamic-wave routing. These are much more detailed than the educational grid engine in this repository.

HYDROGUARD borrows the process structure, not the numerical solver:
- rainfall is a water-depth input over each cell;
- infiltration and drainage are explicit losses;
- surface redistribution moves water from higher water-surface head to lower neighbouring cells;
- water depth and risk classes are outputs;
- pumps remove a defined volume per time step.

## 4. Current prototype equations

Each grid cell has area A = 100 m². Rainfall intensity R is entered in mm/hour. For a time step Δt in hours, rainfall depth is:

  h_rain = (R / 1000) × Δt

A terrain runoff factor f converts rainfall to effective surface input:

  h_input = h_rain × f

Infiltration, drainage, and pumping are limited by available water depth and their configured rates:

  h_loss = min(h_available, rate × Δt / 1000)

The surface level is:

  H = elevation + water_depth

For each cell, a fraction of available water is redistributed to lower neighbouring cells in proportion to positive water-surface head differences. Equal cell areas make depth transfers directly comparable. Transfers are applied from a separate delta array so one cell cannot move the same water multiple times in a single step.

The volume check compares total final surface volume with cumulative rainfall input minus cumulative infiltration, drainage, and pump losses:

  V_error = V_final - (V_rain - V_losses)

The engine exposes this error for automated tests. This is a simplified cellular redistribution model. It is not a calibrated shallow-water solver.

## 5. Evacuation routing

The planner represents the grid as a four-neighbour graph. Dijkstra's algorithm minimizes the sum of edge costs. Each cell adds a penalty based on simulated water depth and terrain. Cells at or above 0.50 m are excluded from the route graph in this demonstration.

Depth-only thresholds are not universal pedestrian-safety thresholds. Flood hazard also depends on velocity, debris, road geometry, and human characteristics. The current route is a comparative teaching aid, not a real evacuation instruction. A future model should include depth-velocity hazard, actual road geometry, shelter capacity, and time-varying flood conditions.

## 6. Known limitations and next validation steps

1. Replace synthetic elevation with a documented digital elevation model or a clearly cited sample dataset.
2. Replace constant rainfall with a time-series hyetograph.
3. Add explicit surface storage and calibrated drainage-network nodes.
4. Compare a small catchment against an EPA SWMM scenario.
5. Validate simulated depths and inundation extent against a documented observed event.
6. Add flow velocity before describing route safety.
7. Add unit tests for conservation, monotonic rainfall response, pump effects, and route exclusion.
8. Keep all input data, parameter units, assumptions, and source references in the report.

## 7. References

- Algonova, Algonova Holiday Challenge 2026, Coding Competition page: https://coding-competition.algonova.com/coding
- U.S. Environmental Protection Agency, Storm Water Management Model (SWMM): https://www.epa.gov/water-research/storm-water-management-model-swmm
- Rossman, L. A. and Simon, M. A. (2022). Storm Water Management Model User's Manual Version 5.2. EPA/600/R-22/030: https://www.epa.gov/system/files/documents/2022-04/swmm-users-manual-version-5.2.pdf
- Tavakolifar, H. et al. (2021). Development of 1D–2D Urban Flood Simulation Model Based on Modified Cellular Automata Approach. Journal of Hydrologic Engineering. https://doi.org/10.1061/(ASCE)HE.1943-5584.0002036
- Verdugo Fernández, E. M. et al. (2026). Graph-Based Safe-Routing for Flood-Aware Evacuation in Urban Environments. ISPRS Annals. https://doi.org/10.5194/isprs-annals-XII-4-W2-2026-195-2026

---
This research note is a development reference, not a professional hydrological assessment.
