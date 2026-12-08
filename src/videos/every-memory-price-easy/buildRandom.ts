// Every Memory Has a Price (Video 105) — the world builder lives in build.ts
// (buildEveryMemory: living room + lab + LA street). This file is a
// thin re-export so world.ts (and any older import) keeps compiling.
export { buildEveryMemory, buildWinningTickets, buildScientist, buildRandomNumbers } from "./build";
export type { EveryMemorySet, WinningTicketsSet, ScientistSet, RandomSet } from "./build";
