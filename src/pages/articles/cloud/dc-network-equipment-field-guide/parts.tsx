import type { ReactNode } from "react";

export const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문에서 설명을 끝낸 뒤 비교·참조용으로만 쓰는 표. 좁은 화면에서는 가로로 밀어 본다. */
export function RefTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly ReactNode[])[];
}) {
  return (
    <figure className="not-prose my-6 min-w-0">
      <figcaption className="mb-2 text-sm font-semibold text-foreground">{caption}</figcaption>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[34rem] border-collapse text-left text-base leading-7">
          <thead className="bg-muted/50">
            <tr>
              {head.map((cell) => (
                <th key={cell} className="border-b border-border px-3 py-2 font-semibold text-foreground">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="align-top">
                {row.map((cell, column) => (
                  <td
                    key={column}
                    className={`border-b border-border/70 px-3 py-2 last:border-b-0 ${column === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
