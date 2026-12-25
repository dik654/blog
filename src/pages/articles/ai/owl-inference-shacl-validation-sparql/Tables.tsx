/** 비교표와 본문 틀. ../late-order-ontology-walkthrough/Tables.tsx와 같은 모양입니다. */
export const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
export const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

export function DataTable({
  caption,
  head,
  rows,
  mono = true,
  min = "34rem",
}: {
  caption?: string;
  head: readonly string[];
  rows: readonly (readonly (string | number)[])[];
  mono?: boolean;
  min?: string;
}) {
  return (
    <div className="my-6 overflow-x-auto">
      {caption ? <p className="mb-1 text-base font-semibold">{caption}</p> : null}
      <table className="w-full border-collapse text-base" style={{ minWidth: min }}>
        <thead>
          <tr className="border-b text-left">
            {head.map((h) => (
              <th key={h} className="py-2 pr-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="align-top">
          {rows.map((r, i) => (
            <tr key={i} className="border-b">
              {r.map((c, j) => (
                <td key={j} className={"py-2 pr-3 " + (mono && j < 2 ? "font-mono text-sm" : "")}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 객체 배열을 열 이름 그대로 표로 */
export function RecordTable<T extends Record<string, string | number>>({ caption, rows }: { caption?: string; rows: readonly T[] }) {
  const head = Object.keys(rows[0]);
  return <DataTable caption={caption} head={head} rows={rows.map((r) => head.map((h) => r[h]))} />;
}
