import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: overview — 정치 전체를 한 줄기로 먼저 놓고, 이 글이 여는 칸을 표시한다.
 * 뒤따르는 글들이 각각 어느 칸을 맡는지도 같은 그림 위에 올려 커리큘럼의 목차를 대신한다.
 */
const SCENES = [
  "하나로 정해야 하는 결정",
  "정하려면 필요한 강제력",
  "힘이 생기면 묶고 나누기",
  "여기서 여는 칸은 맨 앞 하나",
] as const;

const NOTES = [
  "각자 고르면 되는 일과 달리, 한 사회에 하나만 존재할 수 있고 반대한 사람에게도 적용되는 결정이 있다.",
  "빼놓을 수 없는 것은 자발적 기여로 만들기 어려우므로, 내지 않는 사람에게서도 걷을 힘이 필요해진다.",
  "힘이 생기면 그것을 제어할 장치와, 누가 쓸지 정하는 절차와, 실제로 집행하는 기구가 따라온다.",
  "여기서 여는 것은 그 줄기의 첫 칸, 곧 '왜 각자에게 맡기면 안 되는가'뿐이다.",
] as const;

const ACCENT = "#6366f1";
const OK = "#10b981";
const MUTED = "#94a3b8";

const STEPS = [
  { id: "problem", label: "집합적 결정", detail: "이 글", x: 8, y: 34 },
  { id: "state", label: "국가·강제력", detail: "2편", x: 160, y: 34 },
  { id: "limits", label: "헌정·권력분립", detail: "3·4편", x: 160, y: 92 },
  { id: "choose", label: "선거·대표", detail: "5~7편", x: 8, y: 92 },
  { id: "execute", label: "집행·국제질서", detail: "8·9편", x: 8, y: 150 },
];

const NODE_W = 132;
const NODE_H = 40;

/** 장면마다 밝히는 칸의 범위 */
const SHOWN = [1, 2, 5, 5];

export default function PoliticsMapViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3400);
  const step = scenes.active;
  const shown = SHOWN[step];

  return (
    <VizFrame
      eyebrow="정치 전체 지도"
      title="결정 하나에서 줄줄이 따라오는 것들"
      description="이 그림 한 장이 정치 카테고리 전체의 목차다. 이어지는 글들이 칸을 하나씩 연다."
      note="실제 정치학은 이 줄기 밖에도 많은 주제를 다루며, 이 그림에는 이어지는 글들이 맡는 범위만 그렸다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="집합적 결정에서 국제질서까지의 줄기"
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
              viewBox="0 0 300 230"
              role="img"
              aria-label={SCENES[step]}
              className="h-auto w-full max-w-md"
            >
              <text x={8} y={18} fontSize={12} fill={MUTED}>
                각자 고르면 되는 일은 여기에 없다
              </text>

              {STEPS.map((item, index) => {
                if (index >= shown) return null;
                const isThisArticle = step === 3 && index === 0;
                const color = isThisArticle ? OK : ACCENT;
                const prev = STEPS[index - 1];
                return (
                  <g key={item.id}>
                    {prev && (
                      <line
                        x1={prev.y === item.y ? (prev.x < item.x ? prev.x + NODE_W : prev.x) : prev.x + NODE_W / 2}
                        y1={prev.y === item.y ? prev.y + NODE_H / 2 : prev.y + NODE_H}
                        x2={prev.y === item.y ? (prev.x < item.x ? item.x : item.x + NODE_W) : item.x + NODE_W / 2}
                        y2={prev.y === item.y ? item.y + NODE_H / 2 : item.y}
                        stroke={MUTED}
                        strokeWidth={1}
                      />
                    )}
                    <rect
                      x={item.x}
                      y={item.y}
                      width={NODE_W}
                      height={NODE_H}
                      fill={color}
                      fillOpacity={isThisArticle ? 0.18 : 0.07}
                      stroke={color}
                      strokeWidth={isThisArticle ? 1.25 : 1}
                    />
                    <text x={item.x + NODE_W / 2} y={item.y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
                      {item.label}
                    </text>
                    <text x={item.x + NODE_W / 2} y={item.y + 33} textAnchor="middle" fontSize={11} fill={MUTED}>
                      {item.detail}
                    </text>
                  </g>
                );
              })}

              {step === 0 && (
                <g>
                  <text x={8} y={104} fontSize={12} fontWeight={700} fill={ACCENT}>
                    국방 · 치안 · 세율 · 통행 방향
                  </text>
                  <text x={8} y={214} fontSize={12} fill={MUTED}>
                    정해지면 반대한 사람에게도 적용된다
                  </text>
                </g>
              )}

              {step === 1 && (
                <text x={8} y={214} fontSize={12} fill={MUTED}>
                  못 빼놓으면 자발적 기여로는 안 모인다
                </text>
              )}

              {step === 2 && (
                <text x={8} y={214} fontSize={12} fill={MUTED}>
                  만든 힘을 어떻게 다룰지가 새 문제다
                </text>
              )}

              {step === 3 && (
                <g>
                  <rect x={8} y={198} width={284} height={26} fill={OK} fillOpacity={0.08} stroke={OK} strokeWidth={1} />
                  <text x={150} y={215} textAnchor="middle" fontSize={12} fontWeight={700} fill={OK}>
                    이 글: 왜 각자에게 맡기면 안 풀릴까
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
