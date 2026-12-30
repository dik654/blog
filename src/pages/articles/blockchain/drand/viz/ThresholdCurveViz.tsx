import SceneShell from "./ExplainSceneShell";

/**
 * 본문 대응: #threshold-round — λ_i가 "secret polynomial의 0 지점 값"을 복원한다는 말을 실수 좌표 비유로 그린다.
 * 곡선 f(x) = 4 + 2x − 0.4x² (가정) → share f(1..5) = 5.6, 6.4, 6.4, 5.6, 4.0, 비밀 f(0) = 4.
 * 두 점(1, 3)만 지나는 다른 2차식: 5.5 + 0.1x² (f(0) = 5.5), 2.5 + 4x − 0.9x² (f(0) = 2.5).
 * {1,3,5}: λ = 15/8, −5/4, 3/8 → 10.5 − 8 + 1.5 = 4.  {2,3,4}: λ = 6, −8, 3 → 38.4 − 51.2 + 16.8 = 4.
 */
type Curve = (x: number) => number;

const F: Curve = (x) => 4 + 2 * x - 0.4 * x * x;
const ALT_HIGH: Curve = (x) => 5.5 + 0.1 * x * x;
const ALT_LOW: Curve = (x) => 2.5 + 4 * x - 0.9 * x * x;

const W = 360;
const H = 234;
const LEFT = 40;
const RIGHT = 326;
const BASE = 190;
const TOP = 36;
const Y_MAX = 8;
const px = (x: number) => LEFT + (x / 5) * (RIGHT - LEFT);
const py = (y: number) => BASE - (y / Y_MAX) * (BASE - TOP);

const SAMPLES = Array.from({ length: 51 }, (_, i) => i / 10);
const path = (curve: Curve) => SAMPLES.map((x) => `${px(x).toFixed(1)},${py(curve(x)).toFixed(1)}`).join(" ");

const INDICES = [1, 2, 3, 4, 5] as const;

const SCENES = [
  { label: "노드마다 점 하나", summary: "노드 i의 몫 = f(i) · 비밀 = f(0)", have: [1, 2, 3, 4, 5], curves: ["hidden"], zero: "?", note: "문턱값 t=3을 설명하려고 점 3개로 정해지는 2차식의 그래프를 그렸다. 노드 i의 몫은 x=i일 때의 값이다. x=0일 때의 값이 전체 비밀에 해당한다. 분산 키 생성(DKG)에서는 곡선 전체를 한곳에서 만들지 않으므로 각 노드는 f(0)을 모른다." },
  { label: "두 점 · 1번과 3번", summary: "f(0) 후보 2.5 · 4 · 5.5 …", have: [1, 3], curves: ["f", "high", "low"], zero: "?", note: "실수 좌표에서 두 점을 지나는 2차 곡선은 무수히 많다. 그림 속 세 곡선은 x=1과 x=3에서 만나지만 x=0에서 값이 2.5, 4, 5.5로 갈린다. 1번과 3번의 몫만으로는 하나로 정해지지 않는다." },
  { label: "세 점 · 1번과 3번, 5번", summary: "곡선 하나 → f(0) = 4", have: [1, 3, 5], curves: ["f"], zero: "4", note: "5번의 점까지 지나는 2차 곡선은 하나뿐이다. 그 곡선을 따라 x=0까지 가면 세로축과 4에서 만난다." },
  { label: "다른 세 점 · 2번과 3번, 4번", summary: "같은 곡선 → 같은 f(0) = 4", have: [2, 3, 4], curves: ["f"], zero: "4", note: "같은 곡선의 점 세 개를 다르게 골라도 답이 같다. 2번과 3번, 4번의 계수는 차례로 6, −8, 3이다. 값을 넣으면 6×6.4 − 8×6.4 + 3×5.6 = 4가 나온다." },
  { label: "계수 λ로 곧바로 계산", summary: "15/8·5.6 − 5/4·6.4 + 3/8·4 = 4", have: [1, 3, 5], curves: ["f"], zero: "4", note: "라그랑주 계수는 서명한 노드의 번호로 정해진다. λ1 = (0−3)(0−5) / ((1−3)(1−5)) = 15/8이다. 같은 방식으로 λ3 = −5/4, λ5 = 3/8을 얻는다. 실제 서명은 비밀 f(0)을 꺼내지 않고 이 계수를 지수로 써서 σ = σ1^λ1 · σ3^λ3 · σ5^λ5로 합친다." },
] as const;


const LAMBDA: Record<number, string> = { 1: "λ1 = 15/8", 3: "λ3 = −5/4", 5: "λ5 = 3/8" };

const CURVE_STYLE = {
  hidden: { curve: F, color: "#64748b", dash: "3 4" },
  f: { curve: F, color: "#2563eb", dash: undefined },
  high: { curve: ALT_HIGH, color: "#92400e", dash: "5 3" },
  low: { curve: ALT_LOW, color: "#7c3aed", dash: "5 3" },
} as const;

export default function ThresholdCurveViz() {
  return (
    <SceneShell
      eyebrow="n=5 · t=3 · 보간"
      title="점 세 개를 고르면 왜 같은 곡선이 나올까?"
      description="가로축은 노드 번호, 세로축은 각 노드의 몫을 나타낸다. 실수 좌표에 곡선을 그려 라그랑주 보간의 원리를 보여 준다."
      note="곡선 4 + 2x − 0.4x²과 각 점의 값은 설명용 가정이다. 실제로 비밀 값과 계수는 유한체에서 계산하고 부분 서명은 군의 원소로 다룬다."
      ariaLabel="문턱 3에서 shares 두 개와 세 개가 x=0 값을 정하는지 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const have = scene.have as readonly number[];
        const curves = scene.curves as readonly (keyof typeof CURVE_STYLE)[];
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
              <line x1={LEFT} x2={RIGHT} y1={BASE} y2={BASE} stroke="#64748b" strokeWidth={1} />
              <line x1={LEFT} x2={LEFT} y1={TOP - 6} y2={BASE} stroke="#64748b" strokeWidth={1} />
              {INDICES.map((i) => (
                <text key={i} x={px(i)} y={BASE + 16} textAnchor="middle" fontSize={14} fill="#64748b">{i}</text>
              ))}
              <text x={LEFT} y={BASE + 16} textAnchor="middle" fontSize={14} fontWeight={700} fill="#0f766e">0</text>
              <text x={W - 4} y={BASE + 36} textAnchor="end" fontSize={14} fill="#64748b">노드 번호 x</text>
              {curves.map((key) => {
                const style = CURVE_STYLE[key];
                return <polyline key={key} points={path(style.curve)} fill="none" stroke={style.color} strokeWidth={1.25} strokeDasharray={style.dash} />;
              })}
              {active === 1 && (
                <>
                  {(["high", "f", "low"] as const).map((key) => {
                    const style = CURVE_STYLE[key];
                    const y0 = style.curve(0);
                    return (
                      <g key={key}>
                        <circle cx={px(0)} cy={py(y0)} r={4} fill="#ffffff" stroke={style.color} strokeWidth={1.25} />
                        <text x={px(0) - 8} y={py(y0) + 4} textAnchor="end" fontSize={14} fontWeight={700} fill={style.color}>{y0}</text>
                      </g>
                    );
                  })}
                </>
              )}
              {active !== 1 && (
                <g>
                  <circle cx={px(0)} cy={py(4)} r={5} fill={scene.zero === "?" ? "#ffffff" : "#0f766e"} stroke="#0f766e" strokeWidth={1.25} />
                  <text x={px(0) + 9} y={py(4) + 4} fontSize={14} fontWeight={700} fill="#0f766e">f(0) = {scene.zero}</text>
                </g>
              )}
              {INDICES.map((i) => {
                const on = have.includes(i);
                const y = F(i);
                return (
                  <g key={i}>
                    <circle cx={px(i)} cy={py(y)} r={on ? 5 : 3.5} fill={on ? "#2563eb" : "#ffffff"} stroke={on ? "#2563eb" : "#cbd5e1"} strokeWidth={1.25} />
                    {on && (
                      <text x={px(i)} y={py(y) - 10} textAnchor="middle" fontSize={14} fontWeight={700} fill="#1e3a8a">{y.toFixed(1)}</text>
                    )}
                    {active === 4 && on && LAMBDA[i] && (
                      <text x={i === 5 ? px(i) - 10 : px(i)} y={py(y) - 28} textAnchor="middle" fontSize={14} fontWeight={700} fill="#b45309">{LAMBDA[i]}</text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        );
      }}
    />
  );
}
