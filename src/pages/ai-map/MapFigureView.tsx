import type { FigureTone, MapFigure } from "@/content/maps/types";

/**
 * 지도 카드의 작은 그림. SVG 좌표 대신 HTML 상자로 그려서 360px 폭에서도 글자가
 * 14px 아래로 줄지 않고, 긴 이름은 상자 안에서 줄을 바꿉니다. 모바일에서는 비교 열도 세로로 쌓습니다.
 */

const TONE_CLASS: Record<FigureTone, string> = {
  base: "border-border bg-background",
  accent: "border-sky-500/70 bg-sky-500/10",
  store: "border-emerald-500/70 bg-emerald-500/10",
  muted: "border-dashed border-border bg-muted/40 text-muted-foreground",
  warn: "border-amber-500/80 bg-amber-500/10",
};

function Box({ label, note, tone = "base" }: { label: string; note?: string; tone?: FigureTone }) {
  return (
    <div className={`min-w-0 rounded-md border px-3 py-2 ${TONE_CLASS[tone]}`}>
      <p className="break-keep text-sm font-semibold leading-5 [overflow-wrap:anywhere]">{label}</p>
      {note ? <p className="mt-0.5 break-keep text-sm sm:text-xs leading-5 text-muted-foreground [overflow-wrap:anywhere]">{note}</p> : null}
    </div>
  );
}

export default function MapFigureView({ figure }: { figure: MapFigure }) {
  return (
    <figure className="mt-3 rounded-lg border border-border bg-muted/20 p-3" data-map-figure={figure.kind}>
      <figcaption className="mb-2 break-keep text-sm sm:text-xs font-semibold leading-5 text-muted-foreground">
        {figure.caption}
      </figcaption>
      {figure.kind === "flow" ? (
        <ol className="flex flex-col">
          {figure.steps.map((step, index) => (
            <li key={`${step.label}-${index}`} className="flex flex-col">
              <Box {...step} />
              {index < figure.steps.length - 1 ? (
                <div className="flex min-h-7 items-center gap-2 py-1 pl-4" aria-hidden={!figure.links?.[index]}>
                  <span className="text-sm leading-none text-muted-foreground">↓</span>
                  {figure.links?.[index] ? (
                    <span className="break-keep text-sm sm:text-xs leading-5 text-muted-foreground">{figure.links[index]}</span>
                  ) : null}
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      ) : null}
      {figure.kind === "compare" ? (
        <div className={`grid grid-cols-1 gap-2 ${figure.columns.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {figure.columns.map((column) => (
            <div key={column.title} className={`min-w-0 rounded-md border px-3 py-2 ${TONE_CLASS[column.tone ?? "base"]}`}>
              <p className="break-keep text-sm font-semibold leading-5 [overflow-wrap:anywhere]">{column.title}</p>
              <ul className="mt-1 space-y-1">
                {column.items.map((item) => (
                  <li key={item} className="break-keep text-sm sm:text-xs leading-5 [overflow-wrap:anywhere]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
      {figure.kind === "nest" ? (
        <div>
          <p className="mb-2 flex flex-wrap items-center gap-x-1 text-sm sm:text-xs leading-5 text-muted-foreground">
            {figure.path.map((segment, index) => (
              <span key={`${segment}-${index}`} className="inline-flex items-center gap-1">
                {index > 0 ? <span aria-hidden="true">›</span> : null}
                <span className={index === figure.path.length - 1 ? "font-semibold text-foreground" : undefined}>{segment}</span>
              </span>
            ))}
          </p>
          <div className="rounded-md border-2 border-border p-2">
            <p className="mb-2 break-keep text-sm font-bold leading-5">{figure.title}</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {figure.parts.map((part, index) => (
                <Box key={`${part.label}-${index}`} {...part} />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </figure>
  );
}
