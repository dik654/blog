import { choices } from "../model";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #limits — 안에 들인 개수별 합계의 모양.
 * 설립비 0: 24·21·19·18·18·19·21, 설립비 5: 24·26·24·23·23·24·26,
 * 안이 항상 5: 24+n, 안이 항상 3: 24−n (뒤의 둘은 밖 4, 설립비 없이 그림).
 */
const COUNTS = [0, 1, 2, 3, 4, 5, 6] as const;
const NO_SETUP = choices(4).totals;

const SCENES = [
  { label: "설립비 0", summary: "24 → 21 → … 최저 18", totals: NO_SETUP, ghost: false, note: "밖에서 4가 들 때 첫 작업을 옮기면 합계는 3 줄어든다. 세 개와 네 개에서 18로 가장 낮다." },
  { label: "설립비 5", summary: "24 → 26 → … 최저 23", totals: choices(4, 5).totals, ghost: true, note: "점선은 설립비가 0일 때다. 하나라도 직접 하면 5를 더 내야 할 때는 첫 작업에서 합계가 24에서 26으로 오른다. 그래도 세 개나 네 개면 23이어서 전부 밖에 맡긴 24보다 싸다." },
  { label: "안이 항상 5", summary: "24 → 25 → … → 30", totals: COUNTS.map((n) => 24 + n), ghost: false, note: "안에서 5, 밖에서 4가 들면 직접 하나씩 맡을 때마다 1씩 늘어 모두 밖에 두는 편이 가장 싸다. 내부 비용이 늘 오를 필요는 없다. 그림에선 설립비를 뺐지만(가정) 5를 더해도 전부 밖에 맡길 때 가장 싸다." },
  { label: "안이 항상 3", summary: "24 → 23 → … → 18", totals: COUNTS.map((n) => 24 - n), ghost: false, note: "안에서 3, 밖에서 4가 들면 여섯 가지 모두 직접 한다. 여섯 작업에 한정한 계산이다. 세상 모든 거래가 한 회사 안으로 모인다는 뜻은 아니다. 설립비 5를 더해도 여섯 가지를 직접 할 때 23으로 가장 싸다." },
] as const;

const xOf = (n: number) => 36 + n * 50;
const yOf = (v: number) => 172 - (v - 16) * 9;
const path = (values: readonly number[]) => values.map((v, n) => `${xOf(n)},${yOf(v)}`).join(" ");

export default function SetupCurveViz() {
  return (
    <SceneShell
      eyebrow="합계의 모양"
      title="첫 작업에서 합계가 올라도 다음엔 줄어들 수 있다"
      description="가로축은 직접 맡은 작업 수, 세로축은 여섯 작업의 전체 비용이다. 세로축은 16부터 그렸다. 수치는 모두 설명을 위해 정했다(가정)."
      ariaLabel="안에 들인 개수별 합계를 설립비와 안쪽 비용 조건별로 비교한 선 그래프"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const totals: readonly number[] = scene.totals;
        const minimum = Math.min(...totals);
        const first = totals[1] - totals[0];
        const lowest = COUNTS.filter((n) => totals[n] === minimum);
        return (
          <svg viewBox="0 0 368 206" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: 안 0개부터 6개까지 합계 ${totals.join(", ")}`}>
            <text x={12} y={14} fontSize={12} fontWeight={700} fill={first > 0 ? "#d97706" : "#16a34a"}>첫 작업 {first > 0 ? `+${first}` : `−${Math.abs(first)}`}</text>
            <text x={356} y={14} textAnchor="end" fontSize={12} fontWeight={700} fill="#2563eb">최저 {minimum} · 안 {lowest.join("개·")}개</text>
            <line x1={20} x2={352} y1={172} y2={172} stroke="#94a3b8" strokeWidth={1} />
            {scene.ghost && <polyline points={path(NO_SETUP)} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="4 3" />}
            <line x1={xOf(0)} y1={yOf(totals[0])} x2={xOf(1)} y2={yOf(totals[1])} stroke={first > 0 ? "#d97706" : "#16a34a"} strokeWidth={1.25} />
            <polyline points={totals.slice(1).map((v, i) => `${xOf(i + 1)},${yOf(v)}`).join(" ")} fill="none" stroke="#2563eb" strokeWidth={1.25} />
            {totals.map((v, n) => {
              const isLow = lowest.includes(n as (typeof COUNTS)[number]);
              return (
                <g key={n}>
                  <circle cx={xOf(n)} cy={yOf(v)} r={isLow ? 5 : 3} fill={isLow ? "#2563eb" : "#64748b"} />
                  <text x={xOf(n)} y={yOf(v) - 9} textAnchor="middle" fontSize={12} fontWeight={isLow ? 700 : 400} fill={isLow ? "#2563eb" : "#64748b"}>{v}</text>
                  <text x={xOf(n)} y={188} textAnchor="middle" fontSize={11} fill="#64748b">{n}개</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
