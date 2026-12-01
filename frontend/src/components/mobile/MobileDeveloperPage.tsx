import { useState } from "react";

export function MobileDeveloperPage() {
  const [tab, setTab] = useState<"ts" | "py" | "curl">("ts");
  const [copied, setCopied] = useState(false);

  const snippets = {
    ts: `import { EpoClaimClient } from "@epoclaim/sdk";

const client = new EpoClaimClient({
  baseUrl: "https://epoclaim.onrender.com",
});

const report = await client.verify({
  prompt: "Who is the CEO of OpenAI?",
  responseText: "Its interim CEO is Mira Murati.",
  enableLiveSearch: true,
});`,
    py: `from epoclaim import EpoClaimClient

client = EpoClaimClient(
    base_url="https://epoclaim.onrender.com"
)
report = client.verify(
    prompt="Who is the CEO of OpenAI?",
    response_text="Its interim CEO is Mira Murati.",
    enable_live_search=True,
)`,
    curl: `curl -X POST "https://epoclaim.onrender.com/api/v1/analyze" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "Who is the CEO of OpenAI?",
    "response_text": "Its interim CEO is Mira Murati.",
    "enable_live_search": true
  }'`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippets[tab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", paddingBottom: "1.5rem" }}>
      <div style={{ padding: "0.25rem 0.15rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#34D399", letterSpacing: "0.08em" }}>
          DEVELOPER INFRASTRUCTURE
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", fontWeight: 800, color: "#F2E8D2", margin: "0.15rem 0 0" }}>
          Developer Hub
        </h1>
      </div>

      {/* Production Endpoint */}
      <div style={{ background: "rgba(10, 32, 22, 0.85)", border: "1px solid rgba(52, 211, 153, 0.25)", borderRadius: "12px", padding: "0.85rem" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "#E9A65C", marginBottom: "0.3rem" }}>
          PRODUCTION BASE URL
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "#F2E8D2", wordBreak: "break-all" }}>
          https://epoclaim.onrender.com
        </div>
      </div>

      {/* SDK Quickstart Card */}
      <div style={{ background: "rgba(10, 32, 22, 0.9)", border: "1px solid rgba(240, 229, 206, 0.16)", borderRadius: "12px", overflow: "hidden" }}>
        <div style={{ display: "flex", borderBottom: "1px solid rgba(240, 229, 206, 0.12)" }}>
          {(["ts", "py", "curl"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: "0.65rem 0.5rem",
                background: tab === t ? "rgba(52, 211, 153, 0.14)" : "transparent",
                border: "none",
                borderBottom: tab === t ? "2px solid #34D399" : "2px solid transparent",
                color: tab === t ? "#34D399" : "#D6C7A9",
                fontFamily: "var(--font-mono)",
                fontSize: "0.74rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {t === "ts" ? "TypeScript" : t === "py" ? "Python" : "cURL"}
            </button>
          ))}
        </div>

        <pre
          style={{
            margin: 0,
            padding: "0.85rem",
            overflowX: "auto",
            fontSize: "0.75rem",
            lineHeight: 1.5,
            color: "#E5DEC9",
            fontFamily: "var(--font-mono)",
            background: "rgba(4, 18, 12, 0.7)",
          }}
        >
          <code>{snippets[tab]}</code>
        </pre>

        <div style={{ padding: "0.65rem 0.85rem", display: "flex", justifyContent: "flex-end", borderTop: "1px solid rgba(240, 229, 206, 0.1)" }}>
          <button
            type="button"
            onClick={handleCopy}
            style={{
              padding: "0.4rem 0.75rem",
              borderRadius: "6px",
              background: "rgba(52, 211, 153, 0.16)",
              border: "1px solid rgba(52, 211, 153, 0.4)",
              color: "#34D399",
              fontSize: "0.74rem",
              fontFamily: "var(--font-mono)",
              cursor: "pointer",
            }}
          >
            {copied ? "✓ Copied" : "Copy Snippet"}
          </button>
        </div>
      </div>

      {/* API Routes */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
        {[
          { method: "POST", path: "/api/v1/analyze", desc: "Decompose, retrieve, and verify AI responses" },
          { method: "GET", path: "/api/v1/health", desc: "Engine & integration health telemetry" },
          { method: "POST", path: "/api/v1/evaluate", desc: "Run empirical benchmark scenarios" },
        ].map((ep) => (
          <div
            key={ep.path}
            style={{
              background: "rgba(10, 32, 22, 0.8)",
              border: "1px solid rgba(240, 229, 206, 0.12)",
              borderRadius: "10px",
              padding: "0.75rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", fontWeight: 700, color: "#34D399" }}>
                {ep.method}
              </span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "#F2E8D2" }}>
                {ep.path}
              </span>
            </div>
            <div style={{ fontSize: "0.76rem", color: "#A8A29E", marginTop: "0.25rem" }}>{ep.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
