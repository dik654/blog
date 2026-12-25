import { useState } from "react";

/**
 * 본문 대응: grid(7절). 4문장 × 4시점 검증 격자의 읽는 법을 보이는 그림입니다.
 * 칸의 값은 읽는 법을 설명하려고 지어낸 예시이고 실제로 학습해서 얻은 값이 아닙니다.
 */
const POINTS = ["기준 모델", "400스텝", "800스텝", "1,200스텝"] as const;

interface Row {
  prompt: string;
  role: string;
  cells: readonly string[];
}

const ROWS: readonly Row[] = [
  { prompt: "sks mug on a wooden desk", role: "학습 때 본 구도", cells: ["컵 ×", "컵 △", "컵 ○", "컵 ○"] },
  { prompt: "sks mug on a beach", role: "배경을 바꿈", cells: ["컵 × 배경 ○", "컵 △ 배경 ○", "컵 ○ 배경 ○", "컵 ○ 배경 ×"] },
  { prompt: "a hand holding sks mug", role: "새 맥락", cells: ["컵 × 문장 ○", "컵 △ 문장 ○", "컵 ○ 문장 ○", "컵 ○ 문장 △"] },
  { prompt: "a ceramic mug on a counter", role: "이름 없음", cells: ["새지 않음", "새지 않음", "새지 않음", "내 컵이 새어 나옴"] },
];

const VERDICT: readonly string[] = [
  "기준 모델은 이름을 모르니 컵이 안 닮은 것이 정상입니다. 이 열이 전후 비교의 출발점입니다.",
  "컵이 닮기 시작했지만 아직 흐립니다. 더 학습할 여지가 있습니다.",
  "컵이 닮고, 배경 문장도 따르고, 이름 없는 문장에는 새지 않습니다. 이 사례에서 고를 지점입니다.",
  "컵은 더 닮았지만 책상이 돌아오고 이름 없는 문장에도 내 컵이 나옵니다. 과하게 학습된 모양입니다.",
];

export default function GridViz() {
  const [sel, setSel] = useState(2);
  return (
    <figure data-viz="caption-grid" className="not-prose my-8 min-w-0 rounded-md border bg-muted/30 p-4">
      <figcaption className="mb-3 text-base font-bold leading-7">검증 격자 읽기: 4문장 × 4시점, 시드는 고정(값은 설명용 예시)</figcaption>
      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="시점 선택">
        {POINTS.map((p, i) => (
          <button
            key={p}
            type="button"
            onClick={() => setSel(i)}
            aria-pressed={sel === i}
            className={`min-h-11 rounded border px-2 text-base ${sel === i ? "border-primary bg-primary/10 font-bold" : "bg-background"}`}
          >
            {p}
          </button>
        ))}
      </div>
      <ul className="space-y-2 sm:hidden" aria-label="시점별 결과 카드">
        {ROWS.map((r) => (
          <li key={r.prompt} className="rounded-md border bg-background p-3 text-base">
            <span className="block">{r.prompt}</span>
            <span className="block text-sm text-muted-foreground">{r.role}</span>
            <span className="mt-1 block font-semibold">{POINTS[sel]}: {r.cells[sel]}</span>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full border-collapse text-base">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-3">문장</th>
              {POINTS.map((p, i) => (
                <th key={p} className={`py-2 pr-3 ${sel === i ? "bg-primary/10" : ""}`}>{p}</th>
              ))}
            </tr>
          </thead>
          <tbody className="align-top">
            {ROWS.map((r) => (
              <tr key={r.prompt} className="border-b">
                <td className="py-2 pr-3">
                  <span className="block">{r.prompt}</span>
                  <span className="block text-sm text-muted-foreground">{r.role}</span>
                </td>
                {r.cells.map((c, i) => (
                  <td key={POINTS[i]} className={`py-2 pr-3 ${sel === i ? "bg-primary/10 font-semibold" : ""}`}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 min-h-[5.5rem] text-base leading-7 sm:min-h-[3.5rem]" aria-live="polite">{VERDICT[sel]}</p>
    </figure>
  );
}
