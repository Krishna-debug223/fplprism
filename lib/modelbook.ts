import gw3Report from "@/public/modelbook/data/gw3-report.json";
import gw3Meta from "@/public/modelbook/data/gw3-snapshot-meta.json";
import gw4Report from "@/public/modelbook/data/gw4-report.json";
import gw5Report from "@/public/modelbook/data/gw5-report.json";
import gw6Report from "@/public/modelbook/data/gw6-report.json";
import gw6Meta from "@/public/modelbook/data/gw6-snapshot-meta.json";

import gw7Report from "@/public/modelbook/data/gw7-report.json";
import gw7Meta from "@/public/modelbook/data/gw7-snapshot-meta.json";
import gw8Report from "@/public/modelbook/data/gw8-report.json";
import gw8Meta from "@/public/modelbook/data/gw8-snapshot-meta.json";
import gw9Report from "@/public/modelbook/data/gw9-report.json";
import gw9Meta from "@/public/modelbook/data/gw9-snapshot-meta.json";
import gw10Report from "@/public/modelbook/data/gw10-report.json";
import gw10Meta from "@/public/modelbook/data/gw10-snapshot-meta.json";
import gw11Report from "@/public/modelbook/data/gw11-report.json";
import gw11Meta from "@/public/modelbook/data/gw11-snapshot-meta.json";
import gw12Report from "@/public/modelbook/data/gw12-report.json";
import gw12Meta from "@/public/modelbook/data/gw12-snapshot-meta.json";
import gw13Report from "@/public/modelbook/data/gw13-report.json";
import gw13Meta from "@/public/modelbook/data/gw13-snapshot-meta.json";
import gw14Report from "@/public/modelbook/data/gw14-report.json";
import gw14Meta from "@/public/modelbook/data/gw14-snapshot-meta.json";
import gw15Report from "@/public/modelbook/data/gw15-report.json";
import gw15Meta from "@/public/modelbook/data/gw15-snapshot-meta.json";
import gw16Report from "@/public/modelbook/data/gw16-report.json";
import gw16Meta from "@/public/modelbook/data/gw16-snapshot-meta.json";
import gw17Report from "@/public/modelbook/data/gw17-report.json";
import gw17Meta from "@/public/modelbook/data/gw17-snapshot-meta.json";
import gw18Report from "@/public/modelbook/data/gw18-report.json";
import gw18Meta from "@/public/modelbook/data/gw18-snapshot-meta.json";
// Modelbook archive imports are registered below.

// GW7 has no recoverable original deadline snapshot; its separate audit reconstruction stays archived.
// The archive workflow advances this when it publishes each future report.
export const CURRENT_GAMEWEEK = 19;
export const SNAPSHOT_URL = `/api/ledger/snapshot?event=${CURRENT_GAMEWEEK}`;
export const ROLLING_URL = `${SNAPSHOT_URL}&view=rolling`;
export const LOCKED_URL = `/modelbook/data/gw${CURRENT_GAMEWEEK}-locked.json`;
export const LIVE_POINTS_URL = `/api/fpl/live/${CURRENT_GAMEWEEK}`;

export type ErrorMetrics = {
  count: number;
  mae: number;
  rmse: number;
  bias: number;
  within1: number;
  within2: number;
  within3: number;
};

export type ModelbookReport = {
  gameweek: number;
  modelVersion: string;
  final: boolean;
  generatedAt: string;
  snapshotHash?: string;
  actualsFetchedAt?: string;
  actualsSource?: string;
  actualsFinality?: { fixtureCount: number; started: number; finished: number; finishedProvisional: number; ninetyMinutes: number };
  forecastProvenance?: "deadline-frozen" | "predeadline-published" | "predeadline-fallback" | "reconstructed-after-deadline";
  provenanceNote?: string;
  training?: { trainedThroughGameweek: number; targetGameweek: number; method: string; validation: string; source?: string };
  overall: ErrorMetrics;
  activeCohort: ErrorMetrics;
  flatTwoBaseline?: ErrorMetrics;
  topPickResults?: Array<{
    count: number;
    matchedPlayers: number;
    fieldPlayers: number;
    playersWithMinutes: number;
    totalActual: number;
    averageActual: number;
    fieldAverageActual: number;
    uplift: number;
  }>;
  topPickResultsNote?: string;
  byPosition: Record<string, ErrorMetrics>;
  adjustmentsForNextGw?: Record<string, number>;
  largestMisses: Array<{ name: string; position: string; projected: number; actual: number; error: number; absoluteError?: number; minutes?: number }>;
  bestPredictions?: Array<{ name: string; position: string; projected: number; actual: number; error: number; absoluteError?: number; minutes?: number }>;
  bestPredictionsTitle?: string;
  bestPredictionsNote?: string;
  kickoffCapture?: { captured: number; total: number; missingFixtures: number[] };
  preKickoff?: {
    aggregateHash: string;
    fixtureHashes: Array<{ fixtureId: number; contentHash: string; capturedAt: string; modelVersion: string }>;
    modelVersion: string;
    overall: ErrorMetrics;
    activeCohort: ErrorMetrics;
    flatTwoBaseline: ErrorMetrics;
    byPosition: Record<string, ErrorMetrics>;
    topPickResults: ModelbookReport["topPickResults"];
  };
};

export type SnapshotMeta = {
  lockedAt: string;
  deadline: string;
  contentHash: string;
  lockedBeforeDeadline: boolean;
};

const ARCHIVE: Record<number, { report: ModelbookReport; meta?: SnapshotMeta }> = {
  18: { report: gw18Report as ModelbookReport, meta: gw18Meta as SnapshotMeta },
  17: { report: gw17Report as ModelbookReport, meta: gw17Meta as SnapshotMeta },
  16: { report: gw16Report as ModelbookReport, meta: gw16Meta as SnapshotMeta },
  15: { report: gw15Report as ModelbookReport, meta: gw15Meta as SnapshotMeta },
  14: { report: gw14Report as ModelbookReport, meta: gw14Meta as SnapshotMeta },
  13: { report: gw13Report as ModelbookReport, meta: gw13Meta as SnapshotMeta },
  12: { report: gw12Report as ModelbookReport, meta: gw12Meta as SnapshotMeta },
  11: { report: gw11Report as ModelbookReport, meta: gw11Meta as SnapshotMeta },
  10: { report: gw10Report as ModelbookReport, meta: gw10Meta as SnapshotMeta },
  9: { report: gw9Report as ModelbookReport, meta: gw9Meta as SnapshotMeta },
  8: { report: gw8Report as ModelbookReport, meta: gw8Meta as SnapshotMeta },
  7: { report: gw7Report as ModelbookReport, meta: gw7Meta as SnapshotMeta },
  6: { report: gw6Report as ModelbookReport, meta: gw6Meta as SnapshotMeta },
  5: { report: gw5Report as ModelbookReport },
  4: { report: gw4Report as ModelbookReport },
  3: { report: gw3Report as ModelbookReport, meta: gw3Meta as SnapshotMeta },
};

export const ARCHIVED_GAMEWEEKS = Object.keys(ARCHIVE).map(Number).sort((a, b) => b - a);

export const POSITION_ORDER = ["GKP", "DEF", "MID", "FWD"];
export const POSITION_LABEL: Record<string, string> = { GKP: "Goalkeepers", DEF: "Defenders", MID: "Midfielders", FWD: "Forwards" };

/**
 * Keep the headline and position breakdown on the same evaluation cohort.
 * Reports are immutable, so fail closed if one was generated with a different
 * denominator in one of these sections.
 */
export function validateActiveCohortReport(data: ModelbookReport) {
  const activeCount = Number(data.activeCohort?.count);
  const positions = Object.values(data.byPosition ?? {});
  const positionCount = positions.reduce((sum, values) => sum + Number(values.count ?? 0), 0);
  if (!Number.isFinite(activeCount) || positionCount !== activeCount) {
    throw new Error(`Active cohort mismatch: headline=${activeCount}, positions=${positionCount}`);
  }
  const headlineWithin2 = Number(data.activeCohort.within2);
  const weightedWithin2 = positionCount > 0
    ? positions.reduce((sum, values) => sum + values.count * values.within2, 0) / positionCount
    : 0;
  // Position percentages are stored to one decimal place, so allow rounding noise.
  if (!Number.isFinite(headlineWithin2) || Math.abs(weightedWithin2 - headlineWithin2) > 0.2) {
    throw new Error(`Within ±2 mismatch: headline=${headlineWithin2}, weighted positions=${weightedWithin2.toFixed(1)}`);
  }
  return data;
}

export function archivedReport(gameweek: number) {
  const entry = ARCHIVE[gameweek];
  if (!entry) return null;
  return { report: validateActiveCohortReport(entry.report), meta: entry.meta ?? null };
}

// ---------- Live ledger (current Gameweek) ----------

export type LedgerRow = {
  id: number;
  name: string;
  firstName?: string;
  secondName?: string;
  team: string;
  position: string;
  price: number;
  ownership: number;
  status: string;
  fixture: string;
  projected: number;
  risk: "Low" | "Medium" | "High";
  confidence: string;
  dataQuality: number;
  floor: number | null;
  ceiling: number | null;
  sharpe: number | null;
  probabilities: { bust?: number; haul?: number } | null;
  news?: string | null;
  chanceOfPlayingThisRound?: number | null;
  forecastState?: "upcoming" | "kickoff-locked" | "pre-kickoff-checkpoint" | "deadline-fallback" | "mixed-fixtures";
};

export type LedgerSnapshot = {
  gameweek: number;
  eventName?: string;
  deadlineTime: string;
  generatedAt: string;
  modelVersion: string;
  playerCount?: number;
  training?: { trainedThroughGameweek: number; targetGameweek: number; method: string; validation: string; source?: string };
  rows: LedgerRow[];
  forecastStates?: Record<string, "upcoming" | "kickoff-locked" | "pre-kickoff-checkpoint" | "deadline-fallback">;
  fixtureForecasts?: Array<{ fixtureId: number; fixture: string; kickoffTime: string | null; state: "upcoming" | "kickoff-locked" | "pre-kickoff-checkpoint" | "deadline-fallback"; capturedAt: string; contentHash: string | null }>;
};

export type LedgerMode = "prelock" | "lock-pending" | "locked" | "rolling";

export type Ledger = {
  mode: LedgerMode;
  data: LedgerSnapshot;
  lockedAt: string | null;
  contentHash: string | null;
  lockMode: "official-deadline" | "manual-predeadline" | "automatic-predeadline" | "automatic-predeadline-fallback";
};

type LockedArtifact = {
  snapshot?: LedgerSnapshot;
  lockedAt?: string;
  contentHash?: string;
  lockMode?: Ledger["lockMode"];
} & Partial<LedgerSnapshot>;

export async function loadCurrentLedger(): Promise<Ledger> {
  let deadlineArtifact: LockedArtifact | null = null;
  try {
    const lockedResponse = await fetch(LOCKED_URL, { cache: "no-store" });
    if (lockedResponse.ok) {
      deadlineArtifact = (await lockedResponse.json()) as LockedArtifact;
    }
  } catch {
    // The lock artifact intentionally does not exist before the deadline.
  }

  const response = await fetch(ROLLING_URL, { cache: "no-store" });
  if (!response.ok) {
    if (deadlineArtifact) {
      return {
        mode: "locked",
        data: (deadlineArtifact.snapshot ?? deadlineArtifact) as LedgerSnapshot,
        lockedAt: deadlineArtifact.lockedAt ?? null,
        contentHash: deadlineArtifact.contentHash ?? null,
        lockMode: deadlineArtifact.lockMode ?? "official-deadline",
      };
    }
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? `Projection export unavailable (${response.status})`);
  }
  const data = (await response.json()) as LedgerSnapshot;
  const deadline = Date.parse(data.deadlineTime);
  const mode: LedgerMode = Number.isFinite(deadline) && Date.now() >= deadline ? "rolling" : "prelock";
  return {
    mode, data,
    lockedAt: deadlineArtifact?.lockedAt ?? null,
    contentHash: deadlineArtifact?.contentHash ?? null,
    lockMode: deadlineArtifact?.lockMode ?? "official-deadline",
  };
}

export type LivePoints = {
  available: boolean;
  fetchedAt: string | null;
  players: Record<string, { minutes: number; played: boolean; totalPoints: number }>;
};

/**
 * The official live feed may be unavailable before the Gameweek starts; the
 * forecast stays visible and actual points fill in as minutes arrive.
 */
export async function loadLivePoints(): Promise<LivePoints> {
  try {
    const response = await fetch(LIVE_POINTS_URL, { cache: "no-store" });
    if (!response.ok) throw new Error();
    const payload = (await response.json()) as { elements?: Array<Record<string, unknown> & { id: number; stats?: Record<string, number> }> };
    const players = Object.fromEntries((payload.elements ?? []).map((element) => {
      // The Prism proxy returns { points, minutes, played }. Accept the raw FPL
      // { stats } shape as well for local development and future proxies.
      const stats = element.stats ?? {};
      const minutes = Number(element.minutes ?? stats.minutes ?? 0);
      return [String(element.id), {
        minutes,
        played: Boolean(element.played ?? minutes > 0),
        totalPoints: Number(element.points ?? stats.total_points ?? 0),
      }];
    }));
    return { available: true, players, fetchedAt: new Date().toISOString() };
  } catch {
    return { available: false, players: {}, fetchedAt: null };
  }
}

export function actualPointsFor(row: Pick<LedgerRow, "id">, live: LivePoints) {
  const player = live.players[String(row.id)];
  if (!player || (player.minutes <= 0 && !player.played)) return null;
  return Number.isFinite(player.totalPoints) ? player.totalPoints : null;
}

export function ledgerStatus(ledger: Pick<Ledger, "mode" | "lockMode">) {
  if (ledger.mode === "rolling") {
    return {
      label: "Updates until each kickoff",
      tone: "info" as const,
      detail: "Upcoming matches use fresh forecasts. Once a match starts, its last saved pre-kickoff forecast stays fixed. The separate deadline export remains frozen for independent comparisons.",
    };
  }
  if (ledger.mode === "locked") {
    if (ledger.lockMode === "automatic-predeadline") {
      return {
        label: "Locked before deadline",
        tone: "good" as const,
        detail: "This snapshot was automatically captured and fingerprinted shortly before the official deadline. These are the forecasts that will be scored.",
      };
    }
    if (ledger.lockMode === "automatic-predeadline-fallback") {
      return {
        label: "Locked",
        tone: "good" as const,
        detail: "This forecast is locked to the latest verified checkpoint saved before the deadline. The scheduled final capture was missed; this fixed snapshot is the version scored in the Modelbook.",
      };
    }
    return {
      label: ledger.lockMode === "manual-predeadline" ? "Locked early" : "Locked",
      tone: "good" as const,
      detail: ledger.lockMode === "manual-predeadline"
        ? "This exact export was frozen ahead of the official deadline. These are the forecasts that will be scored."
        : "The deadline snapshot is frozen. These are the exact forecasts that will be scored.",
    };
  }
  if (ledger.mode === "lock-pending") {
    return {
      label: "Lock pending",
      tone: "warn" as const,
      detail: "The deadline has passed, but the frozen snapshot is unavailable. Post-deadline recalculated projections are hidden to protect the historical record.",
    };
  }
  return {
    label: "Live before kickoff",
    tone: "info" as const,
    detail: "Forecasts keep updating after the FPL deadline until each fixture kicks off. A separate deadline snapshot is frozen for independent comparisons.",
  };
}
