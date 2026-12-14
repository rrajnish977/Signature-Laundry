import { useEffect, useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import {
  buildRichResultsTestUrl,
  buildSchemaOrgValidatorUrl,
  isSchemaAuditQuery,
  validateDocumentJsonLd,
  validateJsonLdString,
  type SchemaCheckSeverity,
  type SchemaValidationReport,
} from "../utils/schemaValidator";

type InspectorTab = "checks" | "source" | "validator";

function SeverityLabel({ severity }: { severity: SchemaCheckSeverity }) {
  if (severity === "pass") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Pass</span>
      </span>
    );
  }
  if (severity === "warning") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 whitespace-nowrap shrink-0">
        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Warning</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0">
      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Error</span>
    </span>
  );
}

export default function SchemaInspectorBox() {
  const [liveReport, setLiveReport] = useState<SchemaValidationReport>(() =>
    validateDocumentJsonLd()
  );
  const [activeTab, setActiveTab] = useState<InspectorTab>("checks");
  const [copied, setCopied] = useState(false);
  const [customJson, setCustomJson] = useState<string>(() =>
    validateDocumentJsonLd().formattedJson
  );
  const [customReport, setCustomReport] =
    useState<SchemaValidationReport | null>(null);

  useEffect(() => {
    const fresh = validateDocumentJsonLd();
    setLiveReport(fresh);
    setCustomJson(fresh.formattedJson);

    if (
      typeof window !== "undefined" &&
      isSchemaAuditQuery(window.location.search)
    ) {
      const target = document.getElementById("schema-inspector");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleRescan = () => {
    const fresh = validateDocumentJsonLd();
    setLiveReport(fresh);
    setCopied(false);
  };

  const handleCopyJson = async () => {
    if (!liveReport.formattedJson) return;
    try {
      await navigator.clipboard.writeText(liveReport.formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleValidateCustom = () => {
    const result = validateJsonLdString(customJson, {
      expectedCanonicalUrl: liveReport.canonicalUrl,
      pageTitle: liveReport.pageTitle,
    });
    setCustomReport(result);
  };

  const handleResetCustom = () => {
    const fresh = validateDocumentJsonLd();
    setLiveReport(fresh);
    setCustomJson(fresh.formattedJson);
    setCustomReport(null);
  };

  const activeCustomResult = customReport ?? liveReport;
  const richResultsUrl = buildRichResultsTestUrl(liveReport.canonicalUrl);
  const schemaOrgUrl = buildSchemaOrgValidatorUrl(liveReport.canonicalUrl);

  return (
    <div
      id="schema-inspector"
      data-testid="schema-inspector-box"
      className="mt-12 sm:mt-16 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-7 scroll-mt-20 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            Structured Data &amp; Crawler Preview
          </p>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 text-balance">
            Schema Inspector &amp; JSON-LD Validator
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            Inspect the live Schema.org JSON-LD graph embedded in this page to
            verify LocalBusiness, Service, OfferCatalog, and FAQPage parsing for
            search crawlers.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRescan}
          className="inline-flex min-h-[44px] w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <RefreshCw className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
          <span>Re-run Live Scan</span>
        </button>
      </div>

      <div
        data-testid="schema-status-summary"
        className="flex flex-wrap items-center justify-between gap-3 border-y border-slate-200/90 py-3.5 text-sm"
      >
        <div className="flex items-center gap-2 font-semibold text-slate-950">
          {liveReport.status === "valid" ? (
            <ShieldCheck
              className="h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
          ) : liveReport.status === "warning" ? (
            <AlertTriangle
              className="h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
          ) : (
            <XCircle
              className="h-5 w-5 shrink-0 text-red-700"
              aria-hidden="true"
            />
          )}
          <span className="tabular-nums">
            {liveReport.status === "valid"
              ? `All ${liveReport.passedCount}/${liveReport.totalChecks} crawler checks passed`
              : `${liveReport.passedCount}/${liveReport.totalChecks} passed · ${liveReport.errorCount} errors · ${liveReport.warningCount} warnings`}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 tabular-nums">
          <span>{liveReport.entities.length} Schema.org entities</span>
          <span aria-hidden="true">·</span>
          <span>
            {liveReport.scriptTagCount} JSON-LD script
            {liveReport.scriptTagCount === 1 ? "" : "s"}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[220px] sm:max-w-none">
            {liveReport.canonicalUrl || "https://signaturelaundry.in/"}
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Schema Inspector Views"
        className="grid grid-cols-3 gap-1 rounded-xl bg-slate-200/70 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "checks"}
          onClick={() => setActiveTab("checks")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            activeTab === "checks"
              ? "bg-white text-slate-950 shadow-xs"
              : "text-slate-600 hover:text-slate-950"
          }`}
        >
          <span>Crawler Checks</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "source"}
          onClick={() => setActiveTab("source")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            activeTab === "source"
              ? "bg-white text-slate-950 shadow-xs"
              : "text-slate-600 hover:text-slate-950"
          }`}
        >
          <Code2 className="hidden sm:inline h-4 w-4 shrink-0" aria-hidden="true" />
          <span>JSON-LD Source</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "validator"}
          onClick={() => setActiveTab("validator")}
          className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap transition touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
            activeTab === "validator"
              ? "bg-white text-slate-950 shadow-xs"
              : "text-slate-600 hover:text-slate-950"
          }`}
        >
          <span>Test Custom JSON</span>
        </button>
      </div>

      {activeTab === "checks" && (
        <div role="tabpanel" className="space-y-4">
          {liveReport.entities.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {liveReport.entities.map((entity, index) => (
                <div
                  key={`${entity.types.join("-")}-${index}`}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1"
                >
                  <p className="text-xs font-bold text-slate-950 break-words">
                    {entity.types.join(" / ")}
                  </p>
                  {entity.itemCountLabel && (
                    <p className="text-xs font-medium text-blue-700 tabular-nums">
                      {entity.itemCountLabel}
                    </p>
                  )}
                  {entity.id && (
                    <p className="text-[11px] font-mono text-slate-500 truncate">
                      {entity.id}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          <ul
            data-testid="schema-checks-list"
            className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white"
          >
            {liveReport.checks.map((check) => (
              <li
                key={check.id}
                className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 p-3.5 sm:px-4"
              >
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-semibold text-slate-950">
                    {check.label}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed break-words">
                    {check.detail}
                  </p>
                </div>
                <SeverityLabel severity={check.severity} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === "source" && (
        <div role="tabpanel" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-600 tabular-nums">
              Live DOM{" "}
              <code className="font-mono text-slate-800">
                script[type=&quot;application/ld+json&quot;]
              </code>{" "}
              · {liveReport.rawJson.trim().length.toLocaleString("en-IN")} bytes
            </p>
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span>Copied JSON-LD</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-500" aria-hidden="true" />
                  <span>Copy JSON-LD</span>
                </>
              )}
            </button>
          </div>

          <pre
            data-testid="schema-jsonld-source"
            className="max-h-80 overflow-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100"
          >
            {liveReport.formattedJson || "No JSON-LD markup found."}
          </pre>
        </div>
      )}

      {activeTab === "validator" && (
        <div role="tabpanel" className="space-y-4">
          <div>
            <label
              htmlFor="custom-jsonld-input"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Edit or Paste JSON-LD to Validate Against Crawler Rules
            </label>
            <textarea
              id="custom-jsonld-input"
              rows={8}
              value={customJson}
              onChange={(e) => setCustomJson(e.target.value)}
              spellCheck={false}
              className="w-full rounded-xl border border-slate-300 bg-white p-3.5 font-mono text-base sm:text-xs leading-relaxed text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              onClick={handleValidateCustom}
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shadow-xs transition hover:bg-blue-800 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Validate Markup
            </button>

            <button
              type="button"
              onClick={handleResetCustom}
              className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Reset to Live DOM
            </button>
          </div>

          <div
            data-testid="custom-validator-result"
            className="rounded-xl border border-slate-200 bg-white p-4 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                Validation Result
              </p>
              <p className="text-xs font-semibold text-slate-900 tabular-nums">
                {activeCustomResult.passedCount}/{activeCustomResult.totalChecks}{" "}
                passed · {activeCustomResult.warningCount} warning
                {activeCustomResult.warningCount === 1 ? "" : "s"} ·{" "}
                {activeCustomResult.errorCount} error
                {activeCustomResult.errorCount === 1 ? "" : "s"}
              </p>
            </div>

            <ul className="divide-y divide-slate-100">
              {activeCustomResult.checks.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-600 break-words">
                      {item.detail}
                    </p>
                  </div>
                  <SeverityLabel severity={item.severity} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className="pt-2 border-t border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Cross-check externally with official search engine validators:
        </p>

        <div className="grid grid-cols-1 sm:flex sm:items-center gap-2">
          <a
            href={richResultsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>Google Rich Results Test</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
          </a>

          <a
            href={schemaOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>Schema.org Validator</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
