import SceneShell from "./SceneShell";

/**
 * 본문 대응: #scale-out — 매개변수 1,000개 사례를 자료 병렬 GPU 네 장에 균등하게 나눈 이상적인 모델 상태 장부.
 * 가중치 2,000B · 기울기 2,000B · Adam 상태(FP32 원본·m·v) 12,000B.
 * 분할 없음 16,000 / 1단계 7,000 / 2단계 5,500 / 3단계 4,000 (GPU당).
 */
const GPUS = 4;
const PARTS = [
  { key: "weight", name: "계산용 가중치", bytes: 2_000, color: "#64748b" },
  { key: "gradient", name: "기울기", bytes: 2_000, color: "#d97706" },
  { key: "adam", name: "Adam 상태(원본·m·v)", bytes: 12_000, color: "#2563eb" },
] as const;
type PartKey = (typeof PARTS)[number]["key"];

const SCENES = [
  {
    label: "분할 없음",
    summary: "GPU당 16,000B",
    split: [] as readonly PartKey[],
    note: "GPU 네 장에 같은 모델 상태를 복제하면 한 장마다 16,000B를 쓴다. 네 장을 합치면 같은 상태가 네 벌인 셈이다.",
  },
  {
    label: "ZeRO 1단계",
    summary: "2,000 + 2,000 + 12,000÷4 = 7,000B",
    split: ["adam"] as readonly PartKey[],
    note: "FP32 원본과 두 평균 m, v를 합친 Adam 상태 12,000B만 네 장에 나눈다. 한 장에 3,000B씩 맡기되 계산용 가중치와 기울기는 GPU마다 한 벌씩 남긴다.",
  },
  {
    label: "ZeRO 2단계",
    summary: "2,000 + 2,000÷4 + 12,000÷4 = 5,500B",
    split: ["gradient", "adam"] as readonly PartKey[],
    note: "기울기도 네 장에 나누면 한 장에 남는 기울기는 2,000B에서 500B로 줄어든다. 나머지 두 항목과 합하면 GPU당 5,500B다.",
  },
  {
    label: "ZeRO 3단계",
    summary: "16,000 ÷ 4 = 4,000B",
    split: ["weight", "gradient", "adam"] as readonly PartKey[],
    note: "계산용 가중치까지 나누면 한 장에는 모델 상태의 1/4인 4,000B가 남는다. 네 장을 합쳐야 16,000B 한 벌이 된다.",
  },
] as const;

const W = 360;
const COL_W = 64;
const COL_GAP = (W - 2 * 22 - GPUS * COL_W) / (GPUS - 1);
const BASE_Y = 196;
const TOP_Y = 36;
const SCALE = (BASE_Y - TOP_Y) / 16_000;
const MUTED = "#94a3b8";
const INK = "#64748b";

export default function ZeroShardingViz() {
  return (
    <SceneShell
      eyebrow="매개변수 1,000개 · GPU 네 장"
      title="모델 상태를 나누면 한 장에 얼마가 남을까?"
      description="데이터 병렬 학습에서는 GPU마다 같은 모델로 서로 다른 자료를 처리한다. ZeRO는 중복해서 저장하던 Adam 상태부터 나누고 이어서 기울기와 가중치까지 나눈다. 막대 하나가 GPU 한 장이고 회색 점선은 나누기 전의 16,000B를 나타낸다."
      note="매개변수 1,000개의 모델 상태를 네 장에 고르게 나눴을 때의 계산이다. 활성값과 통신 버퍼, 흩어진 값을 잠시 모을 때 쓰는 공간은 포함하지 않았다."
      ariaLabel="매개변수 1,000개를 GPU 네 장에 나눌 때 ZeRO 단계별로 한 장에 남는 모델 상태"
      scenes={SCENES}
      render={(active) => {
        const split = new Set<PartKey>(SCENES[active].split);
        const segments = PARTS.map((part) => ({
          ...part,
          shown: split.has(part.key) ? part.bytes / GPUS : part.bytes,
          isSplit: split.has(part.key),
        }));
        const tops = segments.reduce<number[]>((acc, seg) => [...acc, (acc[acc.length - 1] ?? 0) + seg.shown], []);
        const perGpu = tops[tops.length - 1];
        return (
          <div className="min-w-0">
            <svg viewBox={`0 0 ${W} 232`} className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={`${SCENES[active].label}: GPU당 ${perGpu.toLocaleString("en-US")}B`}>
              {Array.from({ length: GPUS }, (_, gpu) => {
                const x = 22 + gpu * (COL_W + COL_GAP);
                return (
                  <g key={gpu}>
                    <rect x={x} y={TOP_Y} width={COL_W} height={BASE_Y - TOP_Y} fill="none" stroke={MUTED} strokeWidth={1} strokeDasharray="2 3" />
                    {segments.map((seg, i) => {
                      const top = tops[i];
                      const h = seg.shown * SCALE;
                      const y = BASE_Y - top * SCALE;
                      return (
                        <g key={seg.key}>
                          <rect
                            x={x}
                            y={y}
                            width={COL_W}
                            height={h}
                            fill={seg.color}
                            stroke={seg.isSplit ? "#ffffff" : seg.color}
                            strokeWidth={1}
                            strokeDasharray={seg.isSplit ? "3 2" : undefined}
                          />
                          {h >= 14 && (
                            <text x={x + COL_W / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">
                              {seg.shown.toLocaleString("en-US")}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <text x={x + COL_W / 2} y={BASE_Y - perGpu * SCALE - 6} textAnchor="middle" fontSize={15} fontWeight={700} fill={INK}>
                      {perGpu.toLocaleString("en-US")}B
                    </text>
                    <text x={x + COL_W / 2} y={BASE_Y + 20} textAnchor="middle" fontSize={14} fill={INK}>
                      GPU {gpu + 1}
                    </text>
                  </g>
                );
              })}
              <line x1={14} x2={W - 14} y1={BASE_Y} y2={BASE_Y} stroke={MUTED} strokeWidth={1} />
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              {segments.map((part) => (
                <span key={part.key}>
                  <span className="font-semibold" style={{ color: part.color }}>■</span> {part.name} {part.shown.toLocaleString("en-US")}B
                </span>
              ))}
              <span>흰 점선은 GPU마다 1/4씩 맡은 항목이다.</span>
            </div>
          </div>
        );
      }}
    />
  );
}
