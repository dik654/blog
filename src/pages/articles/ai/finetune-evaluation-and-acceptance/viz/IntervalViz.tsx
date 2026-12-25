import SceneShell, { type ShellScene } from "./SceneShell";

/**
 * 본문 대응: ladder(3절)·interval(4절). 비교 사다리 다섯 줄의 점수와 95% 신뢰구간(정규 근사, 1.96 × √(p(1−p)/n)).
 * 점수는 모두 설명용 가정: ① 0.52 ② 0.61 ③ 0.74 ④ 0.78 ⑤ 0.80, 평가셋 200문항. 반폭 200문항: 6.9·6.8·6.1·5.7·5.5, 1,000문항: 3.1·3.0·2.7·2.6·2.5.
 */
const W = 460;
const H = 236;
const X0 = 150;
const X1 = 395;
const VMIN = 40;
const VMAX = 90;
const x = (v: number) => X0 + ((v - VMIN) / (VMAX - VMIN)) * (X1 - X0);

interface Row {
  name: string;
  p: number;
  half200: number;
  half1000: number;
}
const ROWS: readonly Row[] = [
  { name: "① 지시문만", p: 52, half200: 6.9, half1000: 3.1 },
  { name: "② + 예시", p: 61, half200: 6.8, half1000: 3.0 },
  { name: "③ + 검색", p: 74, half200: 6.1, half1000: 2.7 },
  { name: "④ 미세조정", p: 78, half200: 5.7, half1000: 2.6 },
  { name: "⑤ 큰 모델", p: 80, half200: 5.5, half1000: 2.5 },
];

interface Scene extends ShellScene {
  rows: number;
  n: 200 | 1000;
  overlap?: boolean;
}

const SCENES: readonly Scene[] = [
  { label: "①", summary: "0.52", note: "기반 모델에 지시문만 준 점수입니다. 같은 평가셋 200문항이 모든 줄의 공통 잣대입니다.", rows: 1, n: 200 },
  { label: "②", summary: "0.61", note: "예시를 몇 개 붙이면 올라갑니다. 학습 없이 얻은 이득이라 학습의 이득으로 세면 안 됩니다.", rows: 2, n: 200 },
  { label: "③", summary: "0.74", note: "검색으로 근거를 붙이면 더 오릅니다. 미세조정이 이겨야 할 진짜 기준선은 여기입니다.", rows: 3, n: 200 },
  { label: "④", summary: "0.78", note: "미세조정은 ③보다 4점 높지만 두 오차 막대가 크게 겹칩니다. 점수 한 줄로는 이득이라고 말할 수 없습니다.", rows: 4, n: 200, overlap: true },
  { label: "⑤", summary: "0.80", note: "큰 상용 모델이 있다면 상한을 보여 줍니다. 작은 모델이 거기에 얼마나 다가갔는지가 학습의 값입니다.", rows: 5, n: 200, overlap: true },
  { label: "1,000문항", summary: "±2.5~3.1", note: "같은 점수에 평가셋이 1,000문항이면 오차 막대가 절반 아래로 줄어 ③과 ④의 겹침이 거의 사라집니다. 건수가 판정을 정합니다.", rows: 5, n: 1000, overlap: true },
];

export default function IntervalViz() {
  return (
    <SceneShell
      eyebrow="비교 사다리"
      title="미세조정 점수는 기준선과 오차 막대와 함께 봅니다"
      description="가로는 정답률(%), 점은 점수, 가로 선은 95% 신뢰구간입니다. 점수는 설명용 가정입니다."
      note="가정 값이며 실제 평가 결과가 아닙니다."
      ariaLabel="비교 사다리 장면 선택"
      scenes={SCENES}
      render={(active) => {
        const sc = SCENES[active];
        const rows = ROWS.slice(0, sc.rows);
        const three = ROWS[2];
        const four = ROWS[3];
        const half = (r: Row) => (sc.n === 200 ? r.half200 : r.half1000);
        const bandL = four.p - half(four);
        const bandR = three.p + half(three);
        return (
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="비교 사다리 정답률과 신뢰구간" className="h-auto w-full">
            {[40, 50, 60, 70, 80, 90].map((v) => (
              <g key={v}>
                <line x1={x(v)} x2={x(v)} y1={18} y2={H - 30} stroke="currentColor" strokeOpacity={0.12} strokeWidth={1} />
                <text x={x(v)} y={H - 14} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.7}>
                  {v}
                </text>
              </g>
            ))}
            <text x={(X0 + X1) / 2} y={H - 1} textAnchor="middle" fontSize={11} fill="currentColor" fillOpacity={0.7}>
              정답률(%), 평가셋 {sc.n.toLocaleString("en-US")}문항
            </text>
            {sc.overlap && sc.rows >= 4 && bandL < bandR && (
              <rect x={x(bandL)} y={22} width={x(bandR) - x(bandL)} height={H - 56} fill="#f59e0b" fillOpacity={0.18} />
            )}
            {rows.map((r, i) => {
              const y = 40 + i * 36;
              const lo = r.p - half(r);
              const hi = r.p + half(r);
              return (
                <g key={r.name}>
                  <text x={X0 - 10} y={y + 4} textAnchor="end" fontSize={12} fill="currentColor">
                    {r.name}
                  </text>
                  <line x1={x(lo)} x2={x(hi)} y1={y} y2={y} stroke="#2563eb" strokeWidth={1.25} />
                  <line x1={x(lo)} x2={x(lo)} y1={y - 5} y2={y + 5} stroke="#2563eb" strokeWidth={1.25} />
                  <line x1={x(hi)} x2={x(hi)} y1={y - 5} y2={y + 5} stroke="#2563eb" strokeWidth={1.25} />
                  <circle cx={x(r.p)} cy={y} r={4} fill="#2563eb" />
                  <text x={x(hi) + 6} y={y + 4} fontSize={11} fill="currentColor" fillOpacity={0.8}>
                    {(r.p / 100).toFixed(2)} ±{half(r).toFixed(1)}
                  </text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
