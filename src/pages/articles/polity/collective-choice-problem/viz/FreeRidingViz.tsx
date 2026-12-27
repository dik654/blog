import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: free-riding·self-governance — 같은 계산이 집단 크기에 따라 뒤집힌다 */
const SCENES = [
  "다섯 명이면 내는 쪽이 이득",
  "백 명이면 안 내는 쪽이 이득",
  "사회 전체로는 여전히 내는 쪽",
  "전제가 깨지면 달라지는 계산",
] as const;

const BENEFIT = 100;
const COST = 10;
const SIZES = [5, 100];

function share(n: number) {
  return BENEFIT / n;
}

const NOTES = [
  `내가 낸 ${COST}이 만든 혜택 ${BENEFIT}을 다섯이 나누면 내 몫이 ${share(5)}이라 내는 쪽이 이득이다.`,
  `같은 기여가 백 명에게 나뉘면 내 몫은 ${share(100)}뿐이다. 비용 ${COST}보다 작으니 안 내는 쪽이 이득이 된다.`,
  `사회 전체로는 ${BENEFIT} 대 ${COST}이라 언제나 내는 쪽이 이득이다. 개인 판정과 사회 판정이 여기서 갈라진다.`,
  "서로를 알아보고 계속 마주치면 평판과 제재가 붙어 개인 계산 자체가 바뀐다.",
] as const;

const OK = "#10b981";
const WARN = "#ef4444";
const MUTED = "#94a3b8";
const ACCENT = "#6366f1";

export default function FreeRidingViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3400);
  const step = scenes.active;
  const n = step === 0 ? SIZES[0] : SIZES[1];
  const myShare = share(n);
  const scale = 2.4;

  return (
    <VizFrame
      eyebrow="집합행동의 논리"
      title="같은 기여가 이득도 손해도 되는 까닭"
      description="줄어드는 것은 개인이 되돌려 받는 몫뿐이고, 사회 전체의 계산은 바뀌지 않는다."
      note={`혜택 ${BENEFIT}·비용 ${COST}은 계산이 보이도록 고른 예시이며, 혜택이 모두에게 똑같이 나뉜다는 단순화 위에 있다.`}
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="집단 크기와 기여 유인"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(step + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>

          <div className="mt-4 w-full min-w-0">
            <svg
              viewBox="0 0 300 210"
              role="img"
              aria-label={SCENES[step]}
              className="h-auto w-full max-w-md"
            >
              {step <= 2 && (
                <g>
                  <text x={10} y={18} fontSize={12} fontWeight={700} fill={MUTED}>
                    {step === 2
                      ? "같은 기여를 두 기준으로 본다"
                      : `구성원 ${n}명 · 내가 내는 비용 ${COST}`}
                  </text>

                  <text x={10} y={46} fontSize={12} fill={MUTED}>
                    내가 만든 사회 전체 혜택
                  </text>
                  <rect x={10} y={54} width={BENEFIT * scale} height={24} fill={ACCENT} fillOpacity={0.14} stroke={ACCENT} strokeWidth={1} />
                  <text x={10 + (BENEFIT * scale) / 2} y={71} textAnchor="middle" fontSize={12} fontWeight={700} fill={ACCENT}>
                    {BENEFIT}
                  </text>

                  {step <= 1 && (
                    <g>
                      <text x={10} y={104} fontSize={12} fill={MUTED}>
                        그중 내 몫
                      </text>
                      <rect
                        x={10}
                        y={112}
                        width={Math.max(myShare * scale, 2)}
                        height={24}
                        fill={myShare > COST ? OK : WARN}
                        fillOpacity={0.2}
                        stroke={myShare > COST ? OK : WARN}
                        strokeWidth={1}
                      />
                      <text x={10 + Math.max(myShare * scale, 2) + 8} y={129} fontSize={12} fontWeight={700} fill={myShare > COST ? OK : WARN}>
                        {myShare} {myShare > COST ? ">" : "<"} 비용 {COST}
                      </text>
                      <line x1={10 + COST * scale} y1={106} x2={10 + COST * scale} y2={144} stroke={MUTED} strokeWidth={1} strokeDasharray="3 3" />
                      <text x={10 + COST * scale + 4} y={156} fontSize={11} fill={MUTED}>
                        비용선
                      </text>
                      <text x={10} y={188} fontSize={13} fontWeight={700} fill={myShare > COST ? OK : WARN}>
                        {myShare > COST ? "개인 판정: 낸다" : "개인 판정: 안 낸다"}
                      </text>
                    </g>
                  )}

                  {step === 2 && (
                    <g>
                      <text x={10} y={104} fontSize={12} fill={MUTED}>
                        사회 전체가 치르는 비용
                      </text>
                      <rect x={10} y={112} width={COST * scale} height={24} fill={OK} fillOpacity={0.2} stroke={OK} strokeWidth={1} />
                      <text x={10 + COST * scale + 8} y={129} fontSize={12} fontWeight={700} fill={OK}>
                        {BENEFIT} &gt; {COST} · 사회 판정: 만든다
                      </text>
                      <text x={10} y={164} fontSize={12} fontWeight={700} fill={WARN}>
                        개인 판정: 안 낸다 (백 명일 때)
                      </text>
                      <text x={10} y={188} fontSize={11} fill={MUTED}>
                        모두가 원해도 아무도 안 내면 안 생긴다
                      </text>
                    </g>
                  )}
                </g>
              )}

              {step === 3 && (
                <g>
                  <text x={10} y={14} fontSize={12} fontWeight={700} fill={MUTED}>
                    식이 서 있던 세 전제와 깨지는 경우
                  </text>
                  {[
                    { label: "혜택이 모두에게 똑같이 나뉜다", broken: "크게 이득 보는 쪽은 혼자서도 공급" },
                    { label: "기여 여부가 보이지 않는다", broken: "작은 집단은 누가 안 냈는지 드러남" },
                    { label: "한 번만 만난다", broken: "계속 마주치면 다음 차례가 걸림" },
                  ].map((item, index) => (
                    <g key={item.label}>
                      <rect x={10} y={24 + index * 54} width={280} height={22} fill={MUTED} fillOpacity={0.08} stroke={MUTED} strokeWidth={1} />
                      <text x={150} y={39 + index * 54} textAnchor="middle" fontSize={11} fill={MUTED}>
                        {item.label}
                      </text>
                      <rect x={10} y={48 + index * 54} width={280} height={22} fill={OK} fillOpacity={0.1} stroke={OK} strokeWidth={1} />
                      <text x={150} y={63 + index * 54} textAnchor="middle" fontSize={11} fontWeight={700} fill={OK}>
                        → {item.broken}
                      </text>
                    </g>
                  ))}
                  <text x={10} y={198} fontSize={11} fill={MUTED}>
                    질문이 "가능한가"에서 "어떤 조건에서"로
                  </text>
                </g>
              )}
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[step]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
