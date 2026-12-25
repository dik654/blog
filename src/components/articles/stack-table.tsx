import type { ReactNode } from "react";

/**
 * 좁은 화면(640px 미만)에서는 행마다 카드로 쌓고, 넓은 화면에서는 보통 표로 보이는 비교표.
 * 열이 4개 이상이라 가로 스크롤이 생기는 표를 360~430px에서도 옆으로 밀지 않고 읽게 하려고 만들었다.
 * 첫 열은 행 이름(카드의 제목)이고, 나머지 열은 "열 이름: 값" 줄로 풀린다.
 */
export default function StackTable({
  columns,
  rows,
  caption,
}: {
  columns: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  caption?: ReactNode;
}) {
  return (
    <div className="my-6">
      <table className="hidden w-full border-collapse text-base sm:table">
        <thead>
          <tr className="border-b text-left">
            {columns.map((column) => (
              <th key={column} className="py-2 pr-3 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="align-top">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-2 pr-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="space-y-3 sm:hidden">
        {rows.map((row, rowIndex) => (
          <li key={rowIndex} className="rounded-lg border border-border/70 px-3 py-2">
            <p className="font-semibold leading-6">{row[0]}</p>
            <dl className="mt-1 space-y-0.5 text-sm leading-6">
              {row.slice(1).map((cell, cellIndex) => (
                <div key={cellIndex} className="flex gap-2">
                  <dt className="w-24 shrink-0 text-muted-foreground">{columns[cellIndex + 1]}</dt>
                  <dd className="min-w-0 flex-1">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      {caption ? <p className="mt-2 text-sm leading-6 text-muted-foreground">{caption}</p> : null}
    </div>
  );
}
