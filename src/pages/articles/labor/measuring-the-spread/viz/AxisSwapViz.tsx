import SceneShell from "./SceneShell";

/**
 * 본문 대응: #cumulate-and-draw — 지금의 관례(가로 사람, 세로 몫)와 Lorenz 218쪽(가로 몫, 세로 사람).
 * 같은 점 (사람 %, 몫 %)의 두 좌표를 바꾸면 곡선이 대각선을 기준으로 뒤집혀 위쪽으로 휩니다.
 * 숫자는 Lorenz 214쪽 표를 가난한 쪽부터 쌓은 프로이센 값(BowAndAreaViz와 같음).
 */
const PRUSSIA = {
  1892: { people: [70.1, 96.1, 98.6, 99.3, 99.9, 100], income: [41.2, 71.2, 79.8, 84.0, 91.4, 100] },
  1901: { people: [60.5, 95.3, 98.3, 99.1, 99.8, 100], income: [31.7, 67.0, 76.3, 80.8, 88.9, 100] },
} as const;

const SCENES = [
  {
    label: "지금의 관례: 가로 사람, 세로 몫",
    summary: "곡선이 대각선 아래로 처짐",
    note: "가로축은 누적 인구 비율(%), 세로축은 누적 소득 비율(%)이다. 1901년 첫 구간의 끝점은 가로 60.5, 세로 31.7로 대각선 아래에 놓인다. 앞 그림과 같은 배치다.",
  },
  {
    label: "Lorenz 218쪽: 가로 몫, 세로 사람",
    summary: "같은 점이 (31.7, 60.5)로",
    note: "같은 점에서 두 숫자의 자리만 바꾸면 가로 31.7, 세로 60.5로 대각선 위에 놓인다. 대각선을 따라 종이를 접듯 모든 점을 뒤집으면 곡선은 위로 휜다.",
  },
  {
    label: "해석은 두 축을 바꿔도 같다",
    summary: "활이 더 휜 1901년이 더 쏠림",
    note: "어느 배치에서나 1901년 선이 대체로 1892년 선보다 대각선에서 멀다. 다만 표의 점을 직선으로 잇자 인구 70% 근처와 맨 끝 부근에서는 두 선의 순서가 잠깐 바뀐다. 축을 바꿔도 더 휠수록 더 쏠렸다는 규칙은 같다.",
  },
] as const;

const SIZE = 132;
const PANELS = [
  { x: 28, title: "지금의 관례", xLabel: "사람 %", yLabel: "몫 %", swap: false },
  { x: 206, title: "Lorenz 218쪽 배치", xLabel: "몫 %", yLabel: "사람 %", swap: true },
] as const;
const TOP = 26;
const Y92 = "#6366f1";
const Y01 = "#ef4444";
const EVEN = "#94a3b8";
const MUTED = "#64748b";

type Year = keyof typeof PRUSSIA;
const YEARS: readonly Year[] = [1892, 1901];

export default function AxisSwapViz() {
  return (
    <SceneShell
      eyebrow="축을 바꾸면"
      title="두 축을 맞바꾸면 곡선이 대각선 위로 휜다"
      description="왼쪽은 지금의 관례를 따랐고 오른쪽은 로렌츠의 218쪽 그림처럼 축을 바꿨다. 파랑은 프로이센 1892년, 빨강은 1901년이고 회색 점선은 똑같이 나눈 경우다."
      note="로렌츠(1905)의 214쪽 표를 소득이 적은 쪽부터 더했다. 오른쪽은 원래 그림을 복사한 것이 아니라 같은 점의 좌표를 바꿔 그렸다."
      ariaLabel="같은 Lorenz 곡선을 두 가지 축 배치로 그린 비교"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 196" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={SCENES[active].label + ": " + SCENES[active].summary}>
          {PANELS.map((panel, index) => {
            const on = active === 2 || active === index;
            const px = (v: number) => panel.x + (v / 100) * SIZE;
            const py = (v: number) => TOP + SIZE - (v / 100) * SIZE;
            const pt = (people: number, income: number) => (panel.swap ? [px(income), py(people)] : [px(people), py(income)]);
            const highlight = pt(60.5, 31.7);
            return (
              <g key={panel.title} opacity={on ? 1 : 0.3}>
                <text x={panel.x} y={14} fontSize={11} fontWeight={700} fill={MUTED}>
                  {panel.title}
                </text>
                <rect x={panel.x} y={TOP} width={SIZE} height={SIZE} fill="none" stroke={EVEN} strokeWidth={0.75} />
                <line x1={px(0)} y1={py(0)} x2={px(100)} y2={py(100)} stroke={EVEN} strokeWidth={1.25} strokeDasharray="4 3" />
                {YEARS.map((year) => {
                  const data = PRUSSIA[year];
                  const points = [pt(0, 0), ...data.people.map((p, i) => pt(p, data.income[i]))].map(([a, b]) => a + "," + b).join(" ");
                  return <polyline key={year} points={points} fill="none" stroke={year === 1892 ? Y92 : Y01} strokeWidth={1.25} opacity={active === 2 || year === 1901 ? 1 : 0.45} />;
                })}
                {active !== 2 && (
                  <g>
                    <circle cx={highlight[0]} cy={highlight[1]} r={3.5} fill={Y01} />
                    <text x={highlight[0] + 6} y={highlight[1] + (panel.swap ? 14 : 12)} fontSize={10} fontWeight={700} fill={Y01}>
                      {panel.swap ? "(31.7, 60.5)" : "(60.5, 31.7)"}
                    </text>
                  </g>
                )}
                <text x={panel.x + SIZE / 2} y={TOP + SIZE + 14} fontSize={10} fill={MUTED} textAnchor="middle">
                  가로 {panel.xLabel} · 세로 {panel.yLabel}
                </text>
              </g>
            );
          })}
          <text x={180} y={190} fontSize={10.5} fontWeight={700} fill={active === 2 ? Y01 : MUTED} textAnchor="middle">
            {active === 0 ? "대각선 아래로 처진다" : active === 1 ? "대각선을 따라 뒤집으면 위로 휜다" : "두 배치 모두 1901년이 대체로 더 멀다"}
          </text>
        </svg>
      )}
    />
  );
}
