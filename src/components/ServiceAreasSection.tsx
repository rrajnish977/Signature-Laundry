interface ServiceAreasSectionProps {
  onBookArea: (areaLabel: string) => void;
}

interface AreaCluster {
  zone: string;
  subtitle: string;
  sectors: string[];
}

const AREA_CLUSTERS: AreaCluster[] = [
  {
    zone: "Greater Faridabad (Neharpar)",
    subtitle: "High-frequency daily pickup & 48-hour delivery routes",
    sectors: [
      "Sector 75 & Sector 76",
      "Sector 77, 78 & 79",
      "Sector 81, 82 & 83",
      "Sector 84, 85 & 86",
      "Sector 87, 88 & 89",
    ],
  },
  {
    zone: "Central & Established Faridabad",
    subtitle: "Scheduled doorstep service for independent homes & builder floors",
    sectors: [
      "Sector 14 & Sector 15",
      "Sector 16 & Sector 17",
      "Sector 21C & Sector 21D",
      "Sector 28 & Sector 29",
      "Sector 30 & Sector 31",
    ],
  },
  {
    zone: "Surajkund & North Faridabad Belt",
    subtitle: "48-hour scheduled pickup windows",
    sectors: [
      "Charmwood Village",
      "Greenfields Colony",
      "Surajkund Road Societies",
      "Sector 37 & Sector 46",
      "Ashoka Enclave",
    ],
  },
];

export default function ServiceAreasSection({
  onBookArea,
}: ServiceAreasSectionProps) {
  return (
    <section
      id="areas"
      className="bg-white py-16 sm:py-24 lg:py-28 border-t border-slate-200/70 scroll-mt-16 sm:scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Faridabad Service Coverage
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
              Doorstep pickup across Faridabad.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Operating from Tigaon Road (Neharpar) with reliable 48-hour
              pickup and delivery loops across Greater Faridabad and key central
              sectors.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookArea("Faridabad Doorstep Pickup")}
            className="w-full sm:w-auto self-start md:self-auto inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 whitespace-nowrap transition hover:bg-slate-50 active:scale-[0.98] touch-manipulation cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Check Slot in Your Sector
          </button>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {AREA_CLUSTERS.map((cluster) => (
            <div
              key={cluster.zone}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  {cluster.zone}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {cluster.subtitle}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {cluster.sectors.map((sector) => (
                    <li key={sector} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-blue-700 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{sector}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onBookArea(cluster.zone)}
                className="mt-4 inline-flex min-h-[44px] items-center text-left text-xs font-semibold text-blue-700 hover:text-blue-800 transition cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                Book pickup in {cluster.zone} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
