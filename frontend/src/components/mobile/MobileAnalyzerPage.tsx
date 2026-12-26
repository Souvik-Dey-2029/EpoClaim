import { useState } from "react";
import type { FinalReport, ClaimAnalysisDetail, TavilyStatus } from "../../types";
import { VerdictPill } from "../VerdictPill";

interface PresetScenario {
  label: string;
  prompt: string;
  response: string;
  context: string;
}

interface MobileAnalyzerPageProps {
  prompt: string;
  setPrompt: (v: string) => void;
  responseText: string;
  setResponseText: (v: string) => void;
  contextDocs: string;
  setContextDocs: (v: string) => void;
  enableLiveSearch: boolean;
  setEnableLiveSearch: (v: boolean) => void;
  loading: boolean;
  error: string | null;
  report: FinalReport | null;
  selectedClaim: ClaimAnalysisDetail | null;
  setSelectedClaim: (c: ClaimAnalysisDetail | null) => void;
  tavilyStatus: TavilyStatus | null;
  presets: PresetScenario[];
  onAnalyze: () => void;
}

export function MobileAnalyzerPage({
  prompt,
  setPrompt,
  responseText,
  setResponseText,
  contextDocs,
  setContextDocs,
  enableLiveSearch,
  setEnableLiveSearch,
  loading,
  error,
  report,
  selectedClaim,
  setSelectedClaim,
  presets,
  onAnalyze,
}: MobileAnalyzerPageProps) {
  const [showOptions, setShowOptions] = useState(false);
  const [reportTab, setReportTab] = useState<"verdict" | "revised" | "claims" | "evidence">("verdict");
  const [copied, setCopied] = useState(false);

  const claims = report?.claim_results || [];
  const activeClaim = selectedClaim || (claims.length > 0 ? claims[0] : null);

  const correctedText =
    report?.grounded_correction?.corrected_text ||
    report?.overall_assessment ||
    "No factual correction generated.";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(correctedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  let overallVerdict = "SUPPORTED";
  if (report) {
    if (report.contradicted_claims > 0 && report.supported_claims === 0) {
      overallVerdict = "CONTRADICTED";
    } else if (report.outdated_claims > 0 && report.supported_claims === 0) {
      overallVerdict = "OUTDATED";
    } else if (
      (report.supported_claims > 0 &&
        (report.outdated_claims > 0 ||
          report.contradicted_claims > 0 ||
          report.insufficient_evidence_claims > 0)) ||
      (report.partially_supported_claims && report.partially_supported_claims > 0)
    ) {
      overallVerdict = "PARTIALLY_SUPPORTED";
    } else if (
      report.insufficient_evidence_claims === report.total_claims &&
      report.total_claims > 0
    ) {
      overallVerdict = "INSUFFICIENT_EVIDENCE";
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", paddingBottom: "1.5rem" }}>
      {/* Compact Header */}
      <div style={{ padding: "0.25rem 0.15rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#34D399", letterSpacing: "0.08em" }}>
          TEMPORAL VERIFICATION
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", fontWeight: 800, color: "#F2E8D2", margin: "0.15rem 0 0" }}>
          Answer Analyzer
        </h1>
      </div>

      {/* Horizontal Preset Pills */}
      <div style={{ display: "flex", gap: "0.45rem", overflowX: "auto", paddingBottom: "0.25rem" }}>
        {presets.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setPrompt(p.prompt);
              setResponseText(p.response);
              setContextDocs(p.context);
              setEnableLiveSearch(false);
            }}
            style={{
              flex: "0 0 auto",
              whiteSpace: "nowrap",
              padding: "0.42rem 0.75rem",
              borderRadius: "999px",
              fontSize: "0.75rem",
              fontFamily: "var(--font-mono)",
              background: responseText === p.response ? "rgba(52, 211, 153, 0.2)" : "rgba(23, 67, 50, 0.65)",
              border: responseText === p.response ? "1px solid #34D399" : "1px solid rgba(240, 229, 206, 0.18)",
              color: "#F2E8D2",
              cursor: "pointer",
            }}
          >
            {p.label.split("(")[0].trim()}
          </button>
        ))}
      </div>

      {/* Input Card */}
      <div
        style={{
          background: "rgba(10, 32, 22, 0.85)",
          border: "1px solid rgba(52, 211, 153, 0.22)",
          borderRadius: "12px",
          padding: "0.9rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <textarea
          value={responseText}
          onChange={(e) => {
            setResponseText(e.target.value);
            if (contextDocs.trim() || prompt.trim()) {
              setPrompt("");
              setContextDocs("");
              setEnableLiveSearch(true);
            }
          }}
          placeholder="Paste AI-generated answer to verify..."
          rows={4}
          style={{
            width: "100%",
            background: "rgba(4, 18, 12, 0.85)",
            border: "1px solid rgba(240, 229, 206, 0.16)",
            borderRadius: "8px",
            padding: "0.75rem",
            color: "#F2E8D2",
            fontSize: "0.9rem",
            lineHeight: 1.5,
            resize: "vertical",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
          <button
            type="button"
            onClick={() => setShowOptions(!showOptions)}
            style={{
              background: "transparent",
              border: "1px solid rgba(240, 229, 206, 0.2)",
              borderRadius: "6px",
              padding: "0.4rem 0.65rem",
              color: "#D6C7A9",
              fontSize: "0.74rem",
              fontFamily: "var(--font-mono)",
              cursor: "pointer",
            }}
          >
            {showOptions ? "Hide Options ▴" : "Grounding Options ▾"}
          </button>

          <button
            type="button"
            onClick={() => {
              setPrompt("");
              setResponseText("");
              setContextDocs("");
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "#A8A29E",
              fontSize: "0.75rem",
              cursor: "pointer",
            }}
          >
            Clear
          </button>
        </div>

        {showOptions && (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", paddingTop: "0.25rem", borderTop: "1px solid rgba(240, 229, 206, 0.1)" }}>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Original question (optional)"
              style={{
                width: "100%",
                background: "rgba(4, 18, 12, 0.85)",
                border: "1px solid rgba(240, 229, 206, 0.14)",
                borderRadius: "6px",
                padding: "0.55rem 0.7rem",
                color: "#F2E8D2",
                fontSize: "0.82rem",
              }}
            />
            <textarea
              value={contextDocs}
              onChange={(e) => setContextDocs(e.target.value)}
              placeholder="Reference context / evidence (optional)"
              rows={2}
              style={{
                width: "100%",
                background: "rgba(4, 18, 12, 0.85)",
                border: "1px solid rgba(240, 229, 206, 0.14)",
                borderRadius: "6px",
                padding: "0.55rem 0.7rem",
                color: "#F2E8D2",
                fontSize: "0.82rem",
              }}
            />
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "#D6C7A9" }}>
              <input
                type="checkbox"
                checked={enableLiveSearch}
                onChange={(e) => setEnableLiveSearch(e.target.checked)}
              />
              Enable Live Tavily Web Search
            </label>
          </div>
        )}

        <label style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.875rem", marginBottom: "0.65rem", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={enableLiveSearch}
            onChange={(e) => setEnableLiveSearch(e.target.checked)}
          />
          <span>Search the live web</span>
        </label>

        <button
          type="button"
          onClick={onAnalyze}
          disabled={loading || !responseText.trim()}
          className="primary-hero-btn"
          style={{ width: "100%", justifyContent: "center", minHeight: "44px", fontSize: "0.92rem" }}
        >
          {loading ? "Verifying Claims..." : "Verify Answer ➔"}
        </button>
        <p style={{ fontSize: "0.75rem", opacity: 0.72, marginTop: "0.5rem", marginBottom: 0 }}>
          AI-assisted check. It can be wrong; open the sources. Your text is sent to our search and AI providers; don&apos;t paste private data.
        </p>

        {error && (
          <div style={{ padding: "0.65rem", borderRadius: "8px", background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.4)", color: "#FCA5A5", fontSize: "0.8rem" }}>
            {error}
          </div>
        )}
      </div>

      {/* Mobile Tabbed Report */}
      {report && (
        <div
          style={{
            background: "rgba(10, 32, 22, 0.9)",
            border: "1px solid rgba(52, 211, 153, 0.25)",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          {/* Report Tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid rgba(240, 229, 206, 0.12)", overflowX: "auto" }}>
            {(["verdict", "revised", "claims", "evidence"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setReportTab(tab)}
                style={{
                  flex: "1 0 auto",
                  padding: "0.7rem 0.65rem",
                  background: reportTab === tab ? "rgba(52, 211, 153, 0.14)" : "transparent",
                  border: "none",
                  borderBottom: reportTab === tab ? "2px solid #34D399" : "2px solid transparent",
                  color: reportTab === tab ? "#34D399" : "#D6C7A9",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  cursor: "pointer",
                }}
              >
                {tab === "claims" ? `Claims (${claims.length})` : tab}
              </button>
            ))}
          </div>

          <div style={{ padding: "0.9rem" }}>
            {reportTab === "verdict" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "#A8A29E" }}>FINAL VERDICT</span>
                  <VerdictPill verdict={overallVerdict} size="md" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                  <div style={{ background: "rgba(0,0,0,0.28)", padding: "0.6rem", borderRadius: "8px" }}>
                    <div style={{ fontSize: "1.15rem", fontWeight: 700, color: "#F2E8D2" }}>{report.total_claims}</div>
                    <div style={{ fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "#A8A29E" }}>TOTAL CLAIMS</div>
                  </div>
                  <div style={{ background: "rgba(0,0,0,0.28)", padding: "0.6rem", borderRadius: "8px" }}>
                    <div style={{ fontSize: "1.15rem", fontWeight: 700, color: "#34D399" }}>{report.supported_claims}</div>
                    <div style={{ fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "#A8A29E" }}>SUPPORTED</div>
                  </div>
                  <div style={{ background: "rgba(0,0,0,0.28)", padding: "0.6rem", borderRadius: "8px" }}>
                    <div style={{ fontSize: "1.15rem", fontWeight: 700, color: "#F87171" }}>{report.contradicted_claims + report.outdated_claims}</div>
                    <div style={{ fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "#A8A29E" }}>REFUTED / STALE</div>
                  </div>
                  <div style={{ background: "rgba(0,0,0,0.28)", padding: "0.6rem", borderRadius: "8px" }}>
                    <div style={{ fontSize: "1.15rem", fontWeight: 700, color: "#FBBF24" }}>{report.insufficient_evidence_claims}</div>
                    <div style={{ fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "#A8A29E" }}>UNCONFIRMED</div>
                  </div>
                </div>
                {report.overall_assessment && (
                  <p style={{ fontSize: "0.84rem", lineHeight: 1.55, color: "#E5DEC9", margin: 0 }}>
                    {report.overall_assessment}
                  </p>
                )}
              </div>
            )}

            {reportTab === "revised" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#F2E8D2", margin: 0 }}>
                  {correctedText}
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  style={{
                    alignSelf: "flex-start",
                    padding: "0.45rem 0.85rem",
                    borderRadius: "6px",
                    background: "rgba(52, 211, 153, 0.16)",
                    border: "1px solid rgba(52, 211, 153, 0.4)",
                    color: "#34D399",
                    fontSize: "0.78rem",
                    fontFamily: "var(--font-mono)",
                    cursor: "pointer",
                  }}
                >
                  {copied ? "✓ Copied" : "Copy Revised Answer"}
                </button>
              </div>
            )}

            {reportTab === "claims" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {claims.map((c, idx) => {
                  const isSel = activeClaim?.claim.claim_id === c.claim.claim_id;
                  return (
                    <div
                      key={c.claim.claim_id}
                      onClick={() => setSelectedClaim(c)}
                      style={{
                        background: isSel ? "rgba(52, 211, 153, 0.1)" : "rgba(0,0,0,0.28)",
                        border: isSel ? "1px solid #34D399" : "1px solid rgba(240, 229, 206, 0.12)",
                        borderRadius: "8px",
                        padding: "0.75rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.45rem",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#A8A29E" }}>
                          CLAIM #{idx + 1}
                        </span>
                        <VerdictPill verdict={c.verification.verdict} size="sm" />
                      </div>
                      <div style={{ fontSize: "0.84rem", color: "#F2E8D2", lineHeight: 1.45 }}>
                        “{c.claim.normalized_text || c.claim.original_text}”
                      </div>
                      {c.verification.explanation && (
                        <div style={{ fontSize: "0.76rem", color: "#D6C7A9", lineHeight: 1.4 }}>
                          {c.verification.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {reportTab === "evidence" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {(report.evidence_sources || []).length === 0 ? (
                  <p style={{ fontSize: "0.82rem", color: "#A8A29E", margin: 0 }}>
                    No external evidence sources recorded for this run.
                  </p>
                ) : (
                  (report.evidence_sources || []).slice(0, 8).map((ev) => (
                    <div
                      key={ev.evidence_id}
                      style={{
                        background: "rgba(0,0,0,0.28)",
                        border: "1px solid rgba(240, 229, 206, 0.12)",
                        borderRadius: "8px",
                        padding: "0.75rem",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.35rem",
                      }}
                    >
                      <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "#34D399" }}>
                        {ev.source_title || ev.source_domain || "Authority Record"}
                      </div>
                      <div style={{ fontSize: "0.76rem", color: "#D6C7A9", lineHeight: 1.45 }}>
                        “{ev.citation_text.slice(0, 180)}”
                      </div>
                      {ev.source_url && (
                        <a
                          href={ev.source_url}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "#E9A65C" }}
                        >
                          Open Source ↗
                        </a>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
