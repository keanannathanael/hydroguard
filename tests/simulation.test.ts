import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createCityGrid, runSimulation } from "../src/lib/simulation";
import { findSafeRoute } from "../src/lib/pathfinding";

describe("HYDROGUARD simulation engine", () => {
  it("creates a complete 12 by 12 grid with valid values", () => {
    const cells = createCityGrid();
    assert.equal(cells.length, 144);
    assert.equal(new Set(cells.map(c => c.id)).size, 144);
    assert.ok(cells.every(c => Number.isFinite(c.elevation) && c.elevation > 0));
  });

  it("keeps a dry grid dry when rainfall is zero", () => {
    const result = runSimulation({ rainfallMmHour: 0, durationMinutes: 60 });
    assert.equal(result.peakDepthM, 0);
    assert.equal(result.floodedCells, 0);
    assert.ok(Math.abs(result.massBalanceErrorM3) < 1e-8);
  });

  it("produces surface water under positive rainfall", () => {
    const result = runSimulation({ rainfallMmHour: 100, durationMinutes: 60 });
    assert.ok(result.peakDepthM > 0);
    assert.ok(result.finalVolumeM3 > 0);
    assert.ok(result.floodedCells > 0);
  });

  it("clamps invalid negative rainfall and duration inputs", () => {
    const result = runSimulation({ rainfallMmHour: -50, durationMinutes: -30 });
    assert.equal(result.peakDepthM, 0);
    assert.equal(result.finalVolumeM3, 0);
  });

  it("reduces final water volume when a pump is installed", () => {
    const base = createCityGrid();
    const withPump = base.map(c => c.id === 65 ? { ...c, pump: 80 } : c);
    const withoutPumpResult = runSimulation({ rainfallMmHour: 180, durationMinutes: 120 }, base);
    const withPumpResult = runSimulation({ rainfallMmHour: 180, durationMinutes: 120 }, withPump);
    assert.ok(withPumpResult.finalVolumeM3 < withoutPumpResult.finalVolumeM3);
  });

  it("preserves the simplified water-volume balance", () => {
    const result = runSimulation({ rainfallMmHour: 120, durationMinutes: 90 });
    assert.ok(Math.abs(result.massBalanceErrorM3) < 1e-6, `mass balance error: ${result.massBalanceErrorM3}`);
  });
});

describe("flood-aware Dijkstra routing", () => {
  it("finds a route across a dry grid", () => {
    const result = findSafeRoute(createCityGrid(), 0, 143);
    assert.equal(result.reachable, true);
    assert.equal(result.path[0], 0);
    assert.equal(result.path.at(-1), 143);
  });

  it("rejects a route when a full-depth barrier blocks the grid", () => {
    const cells = createCityGrid().map(c => c.x === 6 ? { ...c, depth: 0.6 } : c);
    const result = findSafeRoute(cells, 60, 71);
    assert.equal(result.reachable, false);
  });

  it("rejects flooded start and destination cells", () => {\n    const floodedStart = createCityGrid().map(c => c.id === 0 ? { ...c, depth: 0.5 } : c);\n    const floodedTarget = createCityGrid().map(c => c.id === 143 ? { ...c, depth: 0.5 } : c);\n    assert.equal(findSafeRoute(floodedStart, 0, 143).reachable, false);\n    assert.equal(findSafeRoute(floodedTarget, 0, 143).reachable, false);\n  });\n\n  it("does not include impassable cells in a route", () => {
    const cells = createCityGrid().map(c => c.id === 1 ? { ...c, depth: 0.6 } : c);
    const result = findSafeRoute(cells, 0, 2);
    assert.equal(result.reachable, true);
    assert.equal(result.path.includes(1), false);
  });
});
