import type { ReactNode } from "react";

/** 증상 → 어디를 보나 → 정상 출력의 모양 같은 작은 표. 본문 설명을 끝낸 뒤 참조용으로만 쓴다. */
export default function ReadTable({ head, rows }: { head: readonly string[]; rows: readonly (readonly ReactNode[])[] }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-base">
        <thead>
          <tr className="border-b text-left">
            {head.map((h) => (
              <th key={h} className="py-2 pr-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="align-top">
          {rows.map((row, i) => (
            <tr key={i} className="border-b">
              {row.map((cell, j) => (
                <td key={j} className="py-2 pr-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
