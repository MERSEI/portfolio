import type { CaseChart } from "@/lib/case-meta";

type Lang = "ru" | "en";

const fmt = (n: number, locale: Lang) => n.toLocaleString(locale === "ru" ? "ru-RU" : "en-US");

/**
 * Горизонтальная столбчатая диаграмма без библиотек.
 * - одна шкала, столбцы растут от общей нулевой линии;
 * - каждое значение подписано рядом со столбцом (цвет не единственный носитель смысла);
 * - легенда для 2+ серий, таблица-альтернатива под графиком;
 * - при наведении: подсказка у столбца, остальные столбцы приглушаются;
 * - анимация роста при появлении в зоне видимости (data-reveal).
 */
export function BarChart({
  chart,
  locale,
  tableLabel,
}: {
  chart: CaseChart;
  locale: Lang;
  tableLabel: string;
}) {
  const max = Math.max(...chart.rows.flatMap((r) => r.values));
  const unit = chart.unit[locale];
  let barIndex = 0;

  const table = (
      <table className="mt-3 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="py-1.5 pr-4 font-medium" />
            {chart.series.map((s) => (
              <th key={s.name.en} scope="col" className="py-1.5 pr-4 font-medium text-foreground">
                {s.name[locale]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((row) => (
            <tr key={row.label.en} className="border-b border-border/60">
              <th scope="row" className="py-1.5 pr-4 font-normal">
                {row.label[locale]}
              </th>
              {row.values.map((v, i) => (
                <td key={i} className="py-1.5 pr-4 font-mono tabular-nums text-foreground">
                  {fmt(v, locale)} {unit}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
  );

  return (
    <figure data-reveal className="chart mt-12 rounded-xl border border-border bg-card p-5 sm:p-6">
      <figcaption>
        <h2 className="font-mono text-sm text-warm-accent">{chart.title[locale]}</h2>
        {chart.series.length > 1 && (
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
            {chart.series.map((s) => (
              <li key={s.name.en} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`inline-block size-2.5 rounded-[3px] ${s.emphasis ? "chart-emph" : "chart-base"}`}
                />
                {s.name[locale]}
              </li>
            ))}
          </ul>
        )}
      </figcaption>

      <div aria-hidden="true" className="mt-6 space-y-5">
        {chart.rows.map((row) => (
          <div key={row.label.en} className="grid grid-cols-[4.5rem_1fr] items-center gap-3 sm:grid-cols-[6rem_1fr]">
            <span className="text-sm text-muted-foreground">{row.label[locale]}</span>
            <div className="space-y-[2px]">
              {row.values.map((v, i) => {
                const s = chart.series[i];
                const pct = max > 0 ? (v / max) * 100 : 0;
                const idx = barIndex++;
                return (
                  <div key={i} className="chart-row group/bar relative flex h-5 items-center gap-2">
                    <div className="relative h-full" style={{ width: `calc(${pct}% * 0.82)` }}>
                      <div
                        className={`chart-bar absolute inset-0 rounded-r-[4px] ${s.emphasis ? "chart-emph" : "chart-base"}`}
                        style={{ "--bar-i": idx } as React.CSSProperties}
                      />
                    </div>
                    <span className="chart-value shrink-0 font-mono text-xs tabular-nums text-foreground">
                      {fmt(v, locale)}
                      <span className="text-muted-foreground"> {unit}</span>
                    </span>
                    <span className="chart-tip pointer-events-none absolute -top-8 left-0 z-10 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-xs text-popover-foreground shadow-md">
                      {chart.series.length > 1 && <>{s.name[locale]} · </>}
                      {row.label[locale]}: {fmt(v, locale)} {unit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {chart.note && (
        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{chart.note[locale]}</p>
      )}

      <details className="mt-4 text-xs text-muted-foreground">
        <summary className="cursor-pointer select-none font-mono hover:text-foreground">{tableLabel}</summary>
        <div aria-hidden="true">{table}</div>
      </details>
      {/* Для скринридеров таблица доступна всегда, а не только в раскрытом <details> */}
      <div className="sr-only">{table}</div>
    </figure>
  );
}
