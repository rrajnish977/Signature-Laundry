import { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  FlaskConical,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  buildRichResultsTestUrl,
  buildSchemaOrgValidatorUrl,
  validateJsonLdString,
  type SchemaCheckSeverity,
  type SchemaValidationReport,
} from '../utils/schemaValidator';

type InspectorTab = 'checks' | 'raw' | 'test';

const BROKEN_JSON_SAMPLE = `{
  "@context": "https://example.com/invalid-context",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "name": "Signature Laundry",
      "address": {
        "@type": "PostalAddress",
        "postalCode": "121007"
      }
    }
  ]
}`;

interface SchemaValidatorModalProps {
  open: boolean;
  report: SchemaValidationReport | null;
  onRescan: () => void;
  onClose: () => void;
}

function SeverityIcon({ severity }: { severity: SchemaCheckSeverity }) {
  if (severity === 'pass') {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E7A5F]" aria-hidden="true" />;
  }
  if (severity === 'warning') {
    return <AlertTriangle className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />;
  }
  return <AlertCircle className="h-4 w-4 shrink-0 text-[#B42318]" aria-hidden="true" />;
}

export function SchemaValidatorModal({
  open,
  report,
  onRescan,
  onClose,
}: SchemaValidatorModalProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('checks');
  const [copied, setCopied] = useState(false);
  const [customJson, setCustomJson] = useState('');
  const [customReport, setCustomReport] = useState<SchemaValidationReport | null>(null);

  useEffect(() => {
    if (open && report) {
      setCustomJson(report.formattedJson);
      setCustomReport(null);
      setCopied(false);
    }
  }, [open, report?.canonicalUrl, report?.validatedAt]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open || !report) return null;

  const displayedReport = activeTab === 'test' && customReport ? customReport : report;
  const richResultsUrl = buildRichResultsTestUrl(report.canonicalUrl);
  const schemaValidatorUrl = buildSchemaOrgValidatorUrl(report.canonicalUrl);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(report.formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleRunCustomValidation = () => {
    const result = validateJsonLdString(customJson, {
      expectedCanonicalUrl: report.canonicalUrl,
      pageTitle: report.pageTitle,
    });
    setCustomReport(result);
  };

  const handleResetCustom = () => {
    setCustomJson(report.formattedJson);
    setCustomReport(null);
  };

  const statusHeading =
    displayedReport.status === 'valid'
      ? 'Valid Schema.org Markup'
      : displayedReport.status === 'warning'
        ? 'Parsed with Warnings'
        : 'Schema Errors Detected';

  const statusTone =
    displayedReport.status === 'valid'
      ? 'border-[#0E7A5F]/30 bg-[#ECFDF5] text-[#065F46]'
      : displayedReport.status === 'warning'
        ? 'border-[#D97706]/35 bg-[#FFFBEB] text-[#92400E]'
        : 'border-[#DC2626]/35 bg-[#FEF2F2] text-[#991B1B]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061220]/70 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schema-validator-title"
      data-testid="schema-validator-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl border border-[#DCE5EE] bg-white shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Deep Midnight Header */}
        <div className="bg-[#061220] px-6 py-5 text-white flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7CC4FA]">
              Structured Data Verification · Live DOM Scan
            </p>
            <h2
              id="schema-validator-title"
              className="mt-1 font-display text-[28px] font-medium leading-tight tracking-[-0.015em]"
            >
              JSON-LD Schema Inspector
            </h2>
            <p className="mt-1 text-xs text-white/70 truncate max-w-lg" title={report.canonicalUrl}>
              Canonical: {report.canonicalUrl || 'https://signaturelaundry.in/'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close JSON-LD Schema Inspector"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-white/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Summary Strip & Tabs */}
        <div className="border-b border-[#DCE5EE] bg-[#F7FAFC] px-6 py-3.5 shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                data-testid="schema-validator-status"
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold ${statusTone}`}
              >
                {displayedReport.status === 'valid' ? (
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                ) : displayedReport.status === 'warning' ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{statusHeading}</span>
              </span>
              <span className="text-xs font-medium text-[#3A4D61] tabular-nums">
                {displayedReport.passedCount}/{displayedReport.totalChecks} checks passed
              </span>
              <span className="text-xs text-[#64748B]" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-[#3A4D61] tabular-nums">
                {displayedReport.entities.length}{' '}
                {displayedReport.entities.length === 1 ? 'entity' : 'entities'} ·{' '}
                {displayedReport.scriptTagCount}{' '}
                {displayedReport.scriptTagCount === 1 ? 'script tag' : 'script tags'}
              </span>
            </div>

            <button
              type="button"
              onClick={onRescan}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#C6D5E3] bg-white px-2.5 py-1.5 text-xs font-medium text-[#071422] hover:bg-[#EEF4FA] transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Re-scan DOM</span>
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Schema validator views"
            className="mt-3.5 flex items-center gap-1 border-b border-transparent"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'checks'}
              onClick={() => setActiveTab('checks')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'checks'
                  ? 'bg-[#071422] text-white'
                  : 'text-[#3A4D61] hover:bg-[#E7EFF7] hover:text-[#071422]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Validation Checks</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'raw'}
              onClick={() => setActiveTab('raw')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'raw'
                  ? 'bg-[#071422] text-white'
                  : 'text-[#3A4D61] hover:bg-[#E7EFF7] hover:text-[#071422]'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Raw JSON-LD</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'test'}
              onClick={() => setActiveTab('test')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'test'
                  ? 'bg-[#071422] text-white'
                  : 'text-[#3A4D61] hover:bg-[#E7EFF7] hover:text-[#071422]'
              }`}
            >
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Test Custom JSON-LD</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {activeTab === 'checks' && (
            <>
              {/* Detected Entities */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5F7286]">
                  Parsed Schema.org Entities
                </h3>
                <div
                  className={`mt-2.5 grid grid-cols-1 gap-2.5 ${
                    report.entities.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                  }`}
                >
                  {report.entities.map((entity, idx) => (
                    <div
                      key={`${entity.types.join('-')}-${idx}`}
                      className="rounded-md border border-[#DCE5EE] bg-[#FCFDFF] p-3"
                    >
                      <p className="text-xs font-semibold text-[#071422]">
                        {entity.types.join(' / ')}
                      </p>
                      {entity.name && (
                        <p className="mt-0.5 text-[11px] text-[#3A4D61] line-clamp-1">
                          {entity.name}
                        </p>
                      )}
                      {entity.itemCountLabel && (
                        <p className="mt-1 text-[11px] font-medium text-[#0A5EB0]">
                          {entity.itemCountLabel}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Search Engine Checks */}
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5F7286]">
                  Search Engine &amp; Rich Results Verification
                </h3>
                <ul className="mt-2.5 divide-y divide-[#E7EEF5] rounded-md border border-[#DCE5EE] bg-white">
                  {report.checks.map((check) => (
                    <li key={check.id} className="flex items-start gap-3 px-3.5 py-2.5">
                      <div className="pt-0.5">
                        <SeverityIcon severity={check.severity} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#071422]">{check.label}</p>
                        <p className="mt-0.5 text-xs text-[#4C6075] leading-relaxed break-words">
                          {check.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {activeTab === 'raw' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#4C6075]">
                  Live payload extracted directly from{' '}
                  <code className="rounded bg-[#EEF4FA] px-1.5 py-0.5 font-mono text-[11px] text-[#071422]">
                    &lt;script type=&quot;application/ld+json&quot;&gt;
                  </code>
                </p>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#C6D5E3] bg-white px-3 py-1.5 text-xs font-medium text-[#071422] hover:bg-[#F3F7FB] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0E7A5F]" aria-hidden="true" />
                      <span>Copied JSON-LD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy JSON-LD</span>
                    </>
                  )}
                </button>
              </div>
              <pre
                data-testid="raw-jsonld-preview"
                className="max-h-[340px] overflow-auto rounded-md border border-[#DCE5EE] bg-[#0B1726] p-4 font-mono text-[11.5px] leading-relaxed text-[#E2EDF8]"
              >
                {report.formattedJson}
              </pre>
            </div>
          )}

          {activeTab === 'test' && (
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="custom-jsonld-input"
                    className="text-xs font-semibold text-[#071422]"
                  >
                    Paste or edit JSON-LD to verify parsing &amp; required fields
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCustomJson(BROKEN_JSON_SAMPLE);
                        setCustomReport(null);
                      }}
                      className="text-xs font-medium text-[#0A5EB0] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Load flawed sample
                    </button>
                    <span className="text-[#CBD5E1]" aria-hidden="true">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={handleResetCustom}
                      className="text-xs font-medium text-[#4C6075] hover:text-[#071422] hover:underline underline-offset-4 cursor-pointer"
                    >
                      Reset to live schema
                    </button>
                  </div>
                </div>
                <textarea
                  id="custom-jsonld-input"
                  value={customJson}
                  onChange={(e) => setCustomJson(e.target.value)}
                  rows={8}
                  spellCheck={false}
                  className="mt-2 w-full rounded-md border border-[#C6D5E3] bg-[#FCFDFF] p-3 font-mono text-xs leading-relaxed text-[#071422] focus:border-[#0A5EB0] focus:outline-none focus:ring-2 focus:ring-[#0A5EB0]/15"
                />
                <div className="mt-2.5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleRunCustomValidation}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#0A5EB0] px-4 py-2 text-xs font-medium text-white hover:bg-[#084B8E] transition-colors cursor-pointer"
                  >
                    <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Run Validation</span>
                  </button>
                </div>
              </div>

              {customReport && (
                <div data-testid="custom-validation-results">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5F7286]">
                    Test Result — {customReport.passedCount}/{customReport.totalChecks} Passed ·{' '}
                    {customReport.errorCount} Errors · {customReport.warningCount} Warnings
                  </h3>
                  <ul className="mt-2 divide-y divide-[#E7EEF5] rounded-md border border-[#DCE5EE] bg-white">
                    {customReport.checks.map((check) => (
                      <li key={check.id} className="flex items-start gap-3 px-3.5 py-2.5">
                        <div className="pt-0.5">
                          <SeverityIcon severity={check.severity} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#071422]">{check.label}</p>
                          <p className="mt-0.5 text-xs text-[#4C6075] leading-relaxed">
                            {check.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer External Validator Tools */}
        <div className="border-t border-[#DCE5EE] bg-[#F7FAFC] px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="text-[#5F7286] font-medium">External search validators:</span>
            <a
              href={richResultsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#0A5EB0] hover:underline underline-offset-4"
            >
              <span>Google Rich Results Test</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <a
              href={schemaValidatorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#0A5EB0] hover:underline underline-offset-4"
            >
              <span>Schema.org Validator</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] rounded-md border border-[#C6D5E3] bg-white px-4 py-1.5 text-xs font-medium text-[#071422] hover:bg-[#EEF4FA] transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
