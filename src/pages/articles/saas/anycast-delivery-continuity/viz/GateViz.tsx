import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: ContinuityGate.tsx — 층별 확인 항목과 최종 판정 */
const SCENES = ["지점 층 확인", "서버 층 확인", "판정 층 확인", "변경 층 확인"] as const;
const NOTES = [
  "지점 하나를 뺀 뒤 그 캐치먼트가 어디로 가고 그쪽에 여유가 얼마나 있는지 직접 잰다.",
  "서버 한 대를 뺀 뒤 기존 연결이 살아남는지 확인하고 자리를 옮긴 연결을 센다.",
  "설정에 적힌 주기와 실패 횟수로 감지 시간을 구해 장애 시간과 같은 단위로 맞춘다.",
  "설정이든 코드든 전역에 한꺼번에 퍼지는 경로가 남아 있으면 앞의 확인은 모두 무의미해진다.",
] as const;

const OK = "#10b981";
const BAD = "#ef4444";
const EDGE = "#6366f1";
const WARN = "#f59e0b";
const MUTED = "#94a3b8";

const ROWS = [
  { n: "지점 층", q: "한 지점을 빼면 캐치먼트가 어디로 가는가", m: "옆 지점의 여유 용량", c: EDGE },
  { n: "서버 층", q: "한 대를 빼면 기존 연결이 살아남는가", m: "자리를 옮긴 연결 수", c: OK },
  { n: "판정 층", q: "실제 고장을 몇 초 만에 잡는가", m: "주기 × 실패 허용 횟수", c: WARN },
  { n: "변경 층", q: "전역에 한 번에 닿는 경로가 있는가", m: "단계 비율과 되돌리기 시간", c: BAD },
];

export default function GateViz() {
  const scenes = useAnimatedScenes(SCENES.length, 2600);
  const step = scenes.active;
  return (
    <VizFrame
      eyebrow="판정"
      title="층마다 잴 값이 다르다. 하나라도 빠지면 주장에 그친다"
      description="네 층에서 어떤 질문을 던지고 각각 무엇을 재야 할까?"
      note="네 항목은 여기서 정리한 확인 기준이며 특정 제품의 점검 목록과는 구분해야 한다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="무중단 확인 항목"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">Scene · {String(step + 1).padStart(2, "0")}</p>
          <h4 className="mt-2 text-base font-bold">{SCENES[step]}</h4>
          <svg viewBox="0 0 480 200" className="mt-4 w-full max-w-2xl">
            {ROWS.map((r, i) => {
              const active = i === step;
              const c = active ? r.c : MUTED;
              return (
                <g key={r.n}>
                  <rect x={24} y={30 + i * 38} width={72} height={28} fill={c} fillOpacity={active ? 0.14 : 0.05} stroke={c} strokeWidth={active ? 1.25 : 1} />
                  <text x={60} y={49 + i * 38} textAnchor="middle" fontSize={9} fontWeight={700} fill={c}>
                    {r.n}
                  </text>
                  <text x={108} y={44 + i * 38} fontSize={8} fill={c}>
                    {r.q}
                  </text>
                  <text x={108} y={58 + i * 38} fontSize={8} fontWeight={active ? 700 : 400} fill={c}>
                    재는 값 · {r.m}
                  </text>
                </g>
              );
            })}
            <text x={24} y={20} fontSize={9} fill={MUTED}>
              구성도만으로는 알 수 없어 실측값으로 판단한다
            </text>
            <text x={24} y={192} fontSize={8} fontWeight={700} fill={step === 3 ? BAD : MUTED}>
              {step === 3
                ? "마지막 줄에서 확인할 대상은 인프라가 아니라 배포 파이프라인이다."
                : "네 줄을 모두 재야 옮기는 데 걸린 시간을 더할 수 있다."}
            </text>
          </svg>
          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{NOTES[step]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
