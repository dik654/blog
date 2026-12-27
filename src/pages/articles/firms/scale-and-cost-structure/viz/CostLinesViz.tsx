import SceneShell from "./SceneShell";

/**
 * 본문 대응: #minimum-market·#all-methods — 세 비용선이 만나는 수량과 가장 낮은 선을 그린다.
 * A=10N, B=60+4N, C=300+N, C′=75+N (모두 본문의 가정). 네·다섯 번째 장면은 가로축 0~20개 확대.
 */
type LineId = "A" | "B" | "C" | "C′";

const LINES: Record<LineId, { setup: number; unit: number; color: string }> = {
  A: { setup: 0, unit: 10, color: "#64748b" },
  B: { setup: 60, unit: 4, color: "#2563eb" },
  C: { setup: 300, unit: 1, color: "#d97706" },
  "C′": { setup: 75, unit: 1, color: "#16a34a" },
};

interface Mark { n: number; c: number; text: string; dx: number; dy: number; anchor: "start" | "end" }
interface Band { from: number; to: number; text: string }

const SCENES: ReadonlyArray<{
  label: string;
  summary: string;
  note: string;
  xMax: number;
  yMax: number;
  lines: readonly LineId[];
  faint: readonly LineId[];
  /** 가장 낮은 선 구간 [시작 수량, 끝 수량, 방법] */
  envelope: ReadonlyArray<readonly [number, number, LineId]>;
  marks: readonly Mark[];
  bands: readonly Band[];
}> = [
  {
    label: "A와 B는 10개에서 만난다",
    summary: "60 ÷ 6 = 10",
    note: "A는 10 × 수량, B는 60 + 4 × 수량이 든다. B에서 먼저 쓴 60을 부품 하나마다 6씩 아끼므로 두 선은 10개에서 만난다. 둘 다 비용이 100이다. 10개를 넘으면 B가 A보다 아래에 있다.",
    xMax: 100, yMax: 500, lines: ["A", "B"], faint: [], envelope: [],
    marks: [{ n: 10, c: 100, text: "10개 · 100", dx: 6, dy: 16, anchor: "start" }], bands: [],
  },
  {
    label: "B와 C는 80개에서 만난다",
    summary: "240 ÷ 3 = 80",
    note: "C는 B보다 처음에 300 − 60 = 240을 더 쓰고 한 개마다 3을 아낀다. 두 선은 80개에서 비용 380으로 만난다. 81개부터 C가 더 싸다. C의 300은 별도 설비에 쓰는 돈이므로 B의 60과 더하지 않는다.",
    xMax: 100, yMax: 500, lines: ["B", "C"], faint: ["A"], envelope: [],
    marks: [{ n: 80, c: 380, text: "80개 · 380", dx: 4, dy: 22, anchor: "start" }], bands: [],
  },
  {
    label: "세 선 중 가장 낮은 선",
    summary: "A → B → C",
    note: "수량마다 가장 싼 부분을 진하게 그렸다. 10개 미만은 A, 10개 초과 80개 미만은 B, 80개 초과는 C다. 10개와 80개에서는 두 방법의 비용이 같다. A는 50개에서 500이 되고 이후 그림 위로 나간다.",
    xMax: 100, yMax: 500, lines: [], faint: ["A", "B", "C"],
    envelope: [[0, 10, "A"], [10, 80, "B"], [80, 100, "C"]],
    marks: [
      { n: 10, c: 100, text: "10", dx: 6, dy: 16, anchor: "start" },
      { n: 80, c: 380, text: "80", dx: 4, dy: 22, anchor: "start" },
    ],
    bands: [],
  },
  {
    label: "C′를 넣고 0~20개를 확대",
    summary: "75 ÷ 9 ≈ 8.33",
    note: "(가정) C′는 준비 비용이 75이고 한 개당 1이 드는 별도 대안이다. 가로축을 0~20개로 바꿨다. A와 C′는 약 8.33개에서 만난다. 가장 낮은 선은 B를 거치지 않고 A에서 C′로 바뀐다. C(300)는 한 개당 비용이 같고 준비 비용이 225 더 커서 항상 C′보다 비싸므로 그리지 않았다.",
    xMax: 20, yMax: 200, lines: [], faint: ["A", "B", "C′"],
    envelope: [[0, 75 / 9, "A"], [75 / 9, 20, "C′"]],
    marks: [
      { n: 75 / 9, c: 75 + 75 / 9, text: "A=C′ 약 8.33개", dx: 6, dy: 16, anchor: "start" },
      { n: 10, c: 100, text: "A=B 10개", dx: -6, dy: -8, anchor: "end" },
    ],
    bands: [],
  },
  {
    label: "B가 가장 낮은 수량은 없다",
    summary: "10개 이상 ∩ 5개 이하 = 없음",
    note: "B가 A보다 비싸지 않으려면 10개 이상, C′보다 비싸지 않으려면 5개 이하여야 한다. 겹치는 수량이 없어서 B는 한 번도 가장 아래에 오지 않는다. 9개면 A는 90, B는 96, C′는 84가 들어 C′를 고른다.",
    xMax: 20, yMax: 200, lines: ["A", "B", "C′"], faint: [], envelope: [],
    marks: [
      { n: 5, c: 80, text: "B=C′ 5개", dx: -6, dy: -8, anchor: "end" },
      { n: 9, c: 84, text: "9개: C′ 84", dx: 6, dy: 16, anchor: "start" },
      { n: 9, c: 96, text: "B 96", dx: 6, dy: -4, anchor: "start" },
      { n: 9, c: 90, text: "A 90", dx: -6, dy: 4, anchor: "end" },
    ],
    bands: [
      { from: 0, to: 5, text: "B ≤ C′" },
      { from: 10, to: 20, text: "B ≤ A" },
    ],
  },
];

const W = 360;
const H = 236;
const L = 44;
const R = 334;
const T = 16;
const B = 196;

function Chart({ index }: { index: number }) {
  const s = SCENES[index];
  const x = (n: number) => L + (n / s.xMax) * (R - L);
  const y = (c: number) => B - (c / s.yMax) * (B - T);
  /** 그림 위쪽(yMax)을 넘으면 그 수량에서 선을 끊습니다. */
  const segment = (id: LineId, from: number, to: number) => {
    const line = LINES[id];
    const cap = Math.min(to, (s.yMax - line.setup) / line.unit);
    return { x1: x(from), y1: y(line.setup + line.unit * from), x2: x(cap), y2: y(line.setup + line.unit * cap) };
  };
  const xTicks = Array.from({ length: 6 }, (_, k) => (s.xMax / 5) * k);
  const yTicks = Array.from({ length: 6 }, (_, k) => (s.yMax / 5) * k);
  const shown: readonly LineId[] = [...s.lines, ...s.faint];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full max-w-[30rem]" role="img" aria-label={`${s.label}: 주문 수량에 따른 전체 비용 선`}>
      {s.bands.map((band) => (
        <g key={band.text}>
          <rect x={x(band.from)} y={T} width={x(band.to) - x(band.from)} height={B - T} fill="#2563eb" fillOpacity={0.08} />
          <text x={(x(band.from) + x(band.to)) / 2} y={T + 12} textAnchor="middle" fontSize={10} fontWeight={700} fill="#2563eb">{band.text}</text>
        </g>
      ))}
      {yTicks.map((c) => (
        <g key={`y${c}`}>
          <line x1={L} x2={R} y1={y(c)} y2={y(c)} stroke="#94a3b8" strokeOpacity={0.25} strokeWidth={1} />
          <text x={L - 5} y={y(c) + 3.5} textAnchor="end" fontSize={9} fill="#64748b">{c}</text>
        </g>
      ))}
      {xTicks.map((n) => (
        <text key={`x${n}`} x={x(n)} y={B + 13} textAnchor="middle" fontSize={9} fill="#64748b">{n}</text>
      ))}
      <line x1={L} x2={R} y1={B} y2={B} stroke="#94a3b8" strokeWidth={1} />
      <text x={R} y={B + 28} textAnchor="end" fontSize={9} fill="#64748b">주문 수량(개)</text>
      <text x={4} y={T - 4} fontSize={9} fill="#64748b">전체 비용</text>
      {shown.map((id) => {
        const seg = segment(id, 0, s.xMax);
        const faint = s.faint.includes(id);
        return (
          <g key={id}>
            <line {...seg} stroke={LINES[id].color} strokeWidth={1} strokeOpacity={faint ? 0.35 : 1} />
            <text x={Math.min(seg.x2 + 4, W - 10)} y={seg.y2 + (seg.y2 < T + 8 ? 9 : 3)} fontSize={11} fontWeight={700} fill={LINES[id].color}>{id}</text>
          </g>
        );
      })}
      {s.envelope.map(([from, to, id]) => {
        const seg = segment(id, from, to);
        return <line key={`e${id}`} {...seg} stroke={LINES[id].color} strokeWidth={1.25} />;
      })}
      {s.marks.map((m) => (
        <g key={m.text}>
          <circle cx={x(m.n)} cy={y(m.c)} r={3.5} fill="#0f172a" stroke="#ffffff" strokeWidth={1} />
          <text x={x(m.n) + m.dx} y={y(m.c) + m.dy} textAnchor={m.anchor} fontSize={10} fontWeight={700} fill="#64748b">{m.text}</text>
        </g>
      ))}
    </svg>
  );
}

export default function CostLinesViz() {
  return (
    <SceneShell
      eyebrow="비용선과 동률 수량"
      title="수량이 늘 때 가장 낮은 비용선이 바뀌는 자리"
      description="가로축은 주문량, 세로축은 전체 비용이다. 같은 화폐 단위로 가정했다. 아래쪽 선일수록 싸다. 정수로 주문한 수량 사이를 선으로 이었을 때 두 선이 만나는 지점이 비용 동률 수량이다."
      note="(가정) 준비 비용과 한 개당 비용은 설명을 위해 정했다. 이 범위에서 생산 여력이 충분하고 준비 비용은 아직 내지 않았다고 본다."
      ariaLabel="A, B, C, C′ 비용선의 교차와 가장 낮은 선"
      scenes={SCENES}
      render={(index) => <Chart index={index} />}
    />
  );
}
