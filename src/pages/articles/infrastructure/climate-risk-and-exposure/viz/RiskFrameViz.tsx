import SceneShell from "./SceneShell";

/**
 * 본문 대응: #source — IPCC 틀을 글의 설명대로 간추린 지도(원 그림을 옮긴 것이 아님).
 * 세 요소의 상호작용 → 위험. 대응이 세 요소를 조정한다. 대응에서도 위험이 생길 수 있다.
 */
const SCENES = [
  { label: "세 요소의 상호작용", summary: "사례: 홍수 같음, 손실 10과 60", respond: false, backfire: false, note: "A와 B는 같은 홍수를 겪고도 노출과 손상 비율이 달라 10과 60을 각각 잃었다. 세 요소가 서로 작용한다는 설명과 연결된다. 이 곱셈은 특정 홍수를 가정한 계산이다. IPCC가 모든 피해에 적용하라고 제시한 함수는 아니다." },
  { label: "대응이 세 요소에 영향을 준다", summary: "방재 20→10%, 보험 40 지급", respond: true, backfire: false, note: "그림 1.4의 설명에 따르면 대응(responses)에 따라 세 요소가 달라진다. 그림 1.5는 대응이 위해와 취약성, 노출 각각에 미치는 영향을 새롭게 강조한다. 4절에서 방재를 하거나 보험금을 지급한 일이 이런 대응의 예다." },
  { label: "대응에서도 위험이 생길 수 있다", summary: "줄이기만 하는 장치가 아님", respond: true, backfire: true, note: "IPCC 용어집은 기후 변화에 대한 사람의 대응에서도 위험이 생길 수 있다고 설명한다. 대응이 언제나 위험을 줄인다고 할 수는 없다." },
] as const;

const INK = "#475569";
const MUTED = "#64748b";
const ACCENT = "#2563eb";
const WARN = "#dc2626";

const NODES = [
  { x: 10, name: "위해", ex: "같은 홍수" },
  { x: 124, name: "노출", ex: "자산 100 · 300" },
  { x: 238, name: "취약성", ex: "손상 10% · 20%" },
] as const;
const NODE_W = 100;

export default function RiskFrameViz() {
  return (
    <SceneShell
      eyebrow="IPCC의 틀과 사례"
      title="위험을 이해하려면 세 요소가 어떻게 맞물리는지 살핀다"
      description="IPCC 그림을 그대로 옮기지 않고 본문 설명을 간추려 그렸다. 상자 안의 값은 사례를 단순화해 가정한 수치다."
      ariaLabel="위해, 노출, 취약성과 대응, 위험의 관계"
      scenes={SCENES}
      render={(active) => {
        const s = SCENES[active];
        return (
          <svg viewBox="0 0 348 222" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${s.label}: ${s.summary}`}>
            <rect x={70} y={8} width={208} height={32} rx={8} fill="none" stroke={s.respond ? ACCENT : "#94a3b8"} strokeWidth={s.respond ? 1.25 : 1} strokeDasharray={s.respond ? undefined : "4 3"} />
            <text x={174} y={29} textAnchor="middle" fontSize={12} fontWeight={700} fill={s.respond ? ACCENT : MUTED}>대응 (방재, 보험 등)</text>
            {NODES.map((n) => (
              <g key={n.name}>
                {s.respond && (
                  <g>
                    <line x1={n.x + NODE_W / 2} x2={n.x + NODE_W / 2} y1={40} y2={70} stroke={ACCENT} strokeWidth={1} />
                    <path d={`M${n.x + NODE_W / 2 - 4} 64 L${n.x + NODE_W / 2} 70 L${n.x + NODE_W / 2 + 4} 64`} fill="none" stroke={ACCENT} strokeWidth={1} />
                  </g>
                )}
                <rect x={n.x} y={70} width={NODE_W} height={52} rx={8} fill="none" stroke="#94a3b8" strokeWidth={1} />
                <text x={n.x + NODE_W / 2} y={91} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>{n.name}</text>
                <text x={n.x + NODE_W / 2} y={110} textAnchor="middle" fontSize={11} fill={MUTED}>{n.ex}</text>
                <line x1={n.x + NODE_W / 2} x2={n.x + NODE_W / 2} y1={122} y2={162} stroke="#94a3b8" strokeWidth={1} />
                <path d={`M${n.x + NODE_W / 2 - 4} 156 L${n.x + NODE_W / 2} 162 L${n.x + NODE_W / 2 + 4} 156`} fill="none" stroke="#94a3b8" strokeWidth={1} />
              </g>
            ))}
            {[110, 224].map((x) => (
              <path key={x} d={`M${x + 1} 96 h12 M${x + 6} 92 l-5 4 5 4 M${x + 8} 92 l5 4 -5 4`} fill="none" stroke={MUTED} strokeWidth={1} />
            ))}
            <rect x={10} y={162} width={328} height={36} rx={8} fill="none" stroke={INK} strokeWidth={1.25} />
            <text x={174} y={185} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK}>위험</text>
            {s.backfire ? (
              <g>
                <path d="M278 24 H344 V180 H338" fill="none" stroke={WARN} strokeWidth={1.25} strokeDasharray="4 3" />
                <path d="M344 176 L338 180 L344 184" fill="none" stroke={WARN} strokeWidth={1.25} />
                <text x={338} y={214} textAnchor="end" fontSize={11} fontWeight={700} fill={WARN}>대응 자체에서 생기는 위험</text>
              </g>
            ) : (
              <text x={174} y={214} textAnchor="middle" fontSize={11} fill={MUTED}>{s.respond ? "방재는 손상 비율을 낮춘 예, 보험은 지급의 예" : "가운데 화살표: 세 요소가 서로 작용"}</text>
            )}
          </svg>
        );
      }}
    />
  );
}
