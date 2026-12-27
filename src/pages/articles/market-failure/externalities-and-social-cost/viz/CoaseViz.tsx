import { AnimatedSceneControls } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: bargaining 절 — 권리를 누구에게 주든 수량은 같고 돈의 방향만 다르다 */
const SCENES = [
  "만드는 쪽에 권리가 있으면",
  "피해 쪽에 권리가 있으면",
  "수량은 같아도 누가 돈을 낼지는 다르다",
  "협상에 비용이 들면 수량이 갈린다",
] as const;

/** 넷째 한 개를 두고 벌어지는 일 */
const MAKER_GAIN = 0;
const VICTIM_LOSS = 2;
/** 협상에 드는 값이 이보다 크면 협상이 성사되지 않는다 */
const GAP = VICTIM_LOSS - MAKER_GAIN;
const NEGOTIATION_COST = 3;

const Q_MARKET = 4;
const Q_SOCIAL = 3;

const OK = "#10b981";
const WARN = "#ef4444";
const ACCENT = "#6366f1";
const MUTED = "#94a3b8";

const CASES = [
  {
    right: "만드는 쪽",
    who: "이웃이 돈을 주고 생산을 막는다",
    flow: `피해 쪽 → 만드는 쪽 · ${MAKER_GAIN}에서 ${VICTIM_LOSS} 사이`,
    q: Q_SOCIAL,
    ok: true,
  },
  {
    right: "피해 쪽",
    who: "생산자가 허락을 사야 한다",
    flow: `만드는 쪽이 ${VICTIM_LOSS} 이상을 줘야 하는데 얻는 것이 ${MAKER_GAIN}`,
    q: Q_SOCIAL,
    ok: true,
  },
  {
    right: "둘 다",
    who: "어느 쪽이든 넷째는 만들지 않는다",
    flow: "수량은 같아도 돈을 제안할 쪽은 바뀐다",
    q: Q_SOCIAL,
    ok: true,
  },
  {
    right: "만드는 쪽",
    who: `협상에 ${NEGOTIATION_COST}이 들면 이득 ${GAP}로는 모자란다`,
    flow: "협상하지 않아 넷째를 그대로 만든다",
    q: Q_MARKET,
    ok: false,
  },
] as const;

const X0 = 120;

export default function CoaseViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4200);
  const s = scenes.active;
  const c = CASES[s];

  const NOTES = [
    `생산자가 넷째를 만들 권리를 갖는다. 그 한 개로 벌 돈은 ${MAKER_GAIN}이고 이웃이 잃는 값은 ${VICTIM_LOSS}다. 이웃이 그 사이의 돈을 주고 만들지 말라고 하면 양쪽 모두 더 낫다.`,
    `이웃에게 권리가 있으면 생산자가 허락을 사야 한다. 이웃은 적어도 ${VICTIM_LOSS}를 요구하지만 생산자가 벌 돈은 ${MAKER_GAIN}이다. 허락을 사지 않고 생산을 멈춘다.`,
    `어느 경우든 넷째를 만들지 않아 ${Q_SOCIAL}개에서 멈춘다. 권리에 따라 누가 돈을 제안할지, 실제로 돈이 오갈지가 다르다. 수량은 같아도 몫이 달라질 수 있다는 점에서 2편의 교환 비율과 4편의 가격을 떠올릴 수 있다.`,
    `협상에 ${NEGOTIATION_COST}이 든다고 하자. 넷째를 막아 얻는 이득이 ${GAP}뿐이라 협상할 이유가 없다. 생산자에게 권리가 있으면 넷째를 만들고 이웃에게 있으면 협상 없이도 막는다.`,
  ] as const;

  return (
    <VizFrame
      eyebrow="권리를 누구에게 줄 것인가"
      title="협상 비용이 0이면 수량은 어디서 멈출까?"
      description="권리가 누구에게 있는지에 따라 누가 돈을 제안할지가 달라진다. 협상에 비용이 들면 생산량까지 달라질 수 있다."
      note="넷째 한 개만 놓고 양쪽이 서로의 숫자를 알고 상대를 특정할 수 있다고 가정했다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="권리 배정과 협상의 결과"
        onKeyDown={scenes.onKeyDown}
        className="flex h-[min(30rem,calc(100svh-15rem))] min-h-[23rem] min-w-0 flex-col overflow-y-auto outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <p className="text-[11px] font-black text-primary">
            Scene · {String(s + 1).padStart(2, "0")}
          </p>
          <h4 className="mt-2 text-base font-bold">{SCENES[s]}</h4>

          <div className="mt-4 w-full min-w-0 overflow-x-auto">
            <svg
              viewBox="0 0 480 200"
              role="img"
              aria-label={SCENES[s]}
              className="h-auto w-full min-w-[30rem] max-w-2xl"
            >
              <text x={14} y={24} fontSize={8} fontWeight={700} fill={MUTED}>
                넷째 한 개
              </text>
              <text x={X0} y={24} fontSize={9} fill={MUTED}>
                만드는 쪽이 얻는 것 {MAKER_GAIN} · 피해 쪽이 잃는 것 {VICTIM_LOSS}
              </text>

              <line x1={14} y1={36} x2={456} y2={36} stroke={MUTED} strokeWidth={0.75} strokeOpacity={0.4} />

              <text x={14} y={58} fontSize={8} fontWeight={700} fill={MUTED}>
                권리
              </text>
              <rect
                x={X0}
                y={46}
                width={110}
                height={18}
                fill={ACCENT}
                fillOpacity={0.24}
                stroke={ACCENT}
                strokeWidth={1}
              />
              <text x={X0 + 8} y={59} fontSize={10} fontWeight={700} fill={ACCENT}>
                {c.right}
              </text>

              <text x={14} y={88} fontSize={8} fontWeight={700} fill={MUTED}>
                무슨 일이
              </text>
              <text x={X0} y={88} fontSize={9} fill={MUTED}>
                {c.who}
              </text>

              <text x={14} y={112} fontSize={8} fontWeight={700} fill={MUTED}>
                돈의 흐름
              </text>
              <text x={X0} y={112} fontSize={9} fill={MUTED}>
                {c.flow}
              </text>

              <line x1={14} y1={126} x2={456} y2={126} stroke={MUTED} strokeWidth={0.75} strokeOpacity={0.4} />

              <text x={14} y={150} fontSize={8} fontWeight={700} fill={MUTED}>
                만들어지는 양
              </text>
              <text x={X0} y={150} fontSize={14} fontWeight={700} fill={c.ok ? OK : WARN}>
                {c.q}개
              </text>
              <text x={X0 + 48} y={150} fontSize={9} fontWeight={700} fill={c.ok ? OK : WARN}>
                {c.ok ? "피해까지 센 수량" : `넷째 때문에 총잉여가 ${VICTIM_LOSS}만큼 준다`}
              </text>

              <text x={14} y={178} fontSize={9} fontWeight={700} fill={s === 2 ? ACCENT : MUTED}>
                {s === 2
                  ? "권리가 누구에게 있느냐에 따라 돈을 제안할 쪽이 바뀐다"
                  : s === 3
                    ? `협상 비용 ${NEGOTIATION_COST}이 이득 ${GAP}보다 커서 협상하지 않는다`
                    : "서로를 특정할 수 있고 각자의 이득과 피해를 안다고 가정한다"}
              </text>
              <text x={14} y={194} fontSize={9} fontWeight={700} fill={s === 3 ? WARN : MUTED}>
                {s === 3
                  ? "협상이 막히면 협상 결과를 미리 따져 권리를 정하는 편이 낫다"
                  : "여기까지는 협상 비용이 들지 않는다고 가정했다"}
              </text>
            </svg>
          </div>

          <p className="mt-5 border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
            {NOTES[s]}
          </p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} />
      </div>
    </VizFrame>
  );
}
