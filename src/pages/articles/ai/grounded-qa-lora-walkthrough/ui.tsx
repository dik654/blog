import type { ReactNode } from "react";

export const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
export const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/** 가로로 밀리는 비교·참조용 표. 본문에서 설명을 끝낸 뒤에만 쓴다. */
export function RefTable({ head, rows, min = "36rem" }: { head: readonly string[]; rows: readonly (readonly ReactNode[])[]; min?: string }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-base" style={{ minWidth: min }}>
        <thead>
          <tr className="border-b text-left">
            {head.map((h) => (
              <th key={h} className="py-2 pr-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="align-top">
          {rows.map((r, i) => (
            <tr key={i} className="border-b">
              {r.map((c, j) => (
                <td key={j} className="py-2 pr-3">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
