import type { BenchmarkReport } from "../../types";

interface MobileBenchmarkPageProps {
  benchmarking: boolean;
  benchmarkResult: BenchmarkReport | null;
  benchError: string | null;
  onRunBenchmark: (scenarioCount?: number) => void;
}

export function MobileBenchmarkPage({
  benchmarking,
  benchmarkResult,
  benchError,
  onRunBenchmark,
}: MobileBenchmarkPageProps) {
  const pct = (val?: number | null) => (val !== undefined && val !== null ? `${(val * 100).toFixed(1)}%` : "—");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", paddingBottom: "1.5rem" }}>
      <div style={{ padding: "0.25rem 0.15rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#34D399", letterSpacing: "0.08em" }}>
          EMPIRICAL EVALUATION
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", fontWeight: 800, color: "#F2E8D2", margin: "0.15rem 0 0" }}>
          Benchmark Suite
        </h1>
      </div>

      <button
        type="button"
        onClick={() => onRunBenchmark(18)}
        disabled={benchmarking}
        className="primary-hero-btn"
        style={{ width: "100%", justifyContent: "center", minHeight: "44px" }}
      >
        {benchmarking ? "Running 18-Scenario Suite..." : "Run Benchmark Suite ➔"}
      </button>

      {benchError && (
        <div style={{ padding: "0.7rem", borderRadius: "8px", background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.4)", color: "#FCA5A5", fontSize: "0.8rem" }}>
          {benchError}
        </div>
      )}

      {benchmarkResult && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
            <div style={{ background: "rgba(10, 32, 22, 0.85)", border: "1px solid rgba(52, 211, 153, 0.25)", borderRadius: "10px", padding: "0.8rem" }}>
              <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#34D399" }}>{pct(benchmarkResult.parent_verdict_accuracy)}</div>
              <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#D6C7A9", marginTop: "0.2rem" }}>PARENT ACCURACY</div>
            </div>
            <div style={{ background: "rgba(10, 32, 22, 0.85)", border: "1px solid rgba(52, 211, 153, 0.25)", borderRadius: "10px", padding: "0.8rem" }}>
              <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#F2E8D2" }}>{pct(benchmarkResult.exact_verdict_accuracy)}</div>
              <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#D6C7A9", marginTop: "0.2rem" }}>EXACT ACCURACY</div>
            </div>
            <div style={{ background: "rgba(10, 32, 22, 0.85)", border: "1px solid rgba(217, 119, 69, 0.3)", borderRadius: "10px", padding: "0.8rem" }}>
              <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#E9A65C" }}>{pct(benchmarkResult.stale_detection_rate)}</div>
              <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#D6C7A9", marginTop: "0.2rem" }}>STALE DETECTION</div>
            </div>
            <div style={{ background: "rgba(10, 32, 22, 0.85)", border: "1px solid rgba(52, 211, 153, 0.25)", borderRadius: "10px", padding: "0.8rem" }}>
              <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#34D399" }}>{pct(benchmarkResult.false_stale_detection_rate)}</div>
              <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#D6C7A9", marginTop: "0.2rem" }}>FALSE STALE RATE</div>
            </div>
          </div>

          <div style={{ background: "rgba(10, 32, 22, 0.85)", border: "1px solid rgba(240, 229, 206, 0.14)", borderRadius: "12px", padding: "0.85rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#34D399", fontWeight: 700 }}>
              SUMMARY ({benchmarkResult.total_scenarios} SCENARIOS • {benchmarkResult.total_trials} TRIALS)
            </div>
            <div style={{ fontSize: "0.8rem", color: "#D6C7A9", display: "flex", justifyContent: "space-between" }}>
              <span>Fresh Acceptance</span>
              <strong style={{ color: "#34D399" }}>{pct(benchmarkResult.fresh_acceptance_rate)}</strong>
            </div>
            <div style={{ fontSize: "0.8rem", color: "#D6C7A9", display: "flex", justifyContent: "space-between" }}>
              <span>Normalized Accuracy</span>
              <strong style={{ color: "#F2E8D2" }}>{pct(benchmarkResult.normalized_verdict_accuracy)}</strong>
            </div>
            <div style={{ fontSize: "0.8rem", color: "#D6C7A9", display: "flex", justifyContent: "space-between" }}>
              <span>Abstention Fidelity</span>
              <strong style={{ color: "#E9A65C" }}>{pct(benchmarkResult.abstention_fidelity)}</strong>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
