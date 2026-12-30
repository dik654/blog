import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/** 본문 대응: damages 절 머리 그림이자 ExplainedFormula — 배상액이 파기 결정을 어디로 옮기는가 */
const SCENES = [
  "배상이 상대의 이익과 같을 때",
  "배상이 작으면 안 해도 될 파기를 한다",
  "배상이 크면 해야 할 파기를 안 한다",
  "세 경우를 나란히 놓으면",
] as const;

/** 상대가 이행으로 얻는 이익 */
const V = 100;
const DAMAGES = [100, 60, 150] as const;
/** 각 장면에서 들여다볼 사례의 이행 비용 */
const SAMPLE = [130, 80, 130] as const;
const MAXC = 200;

const OK = "#047857";
const WARN = "#b91c1c";
const ACCENT = "#4338ca";

const NOTES = [
  `배상액을 상대의 이익과 같은 ${DAMAGES[0]}으로 두면, 파기하는 쪽은 이행 비용이 ${DAMAGES[0]}을 넘을 때만 파기한다. 사회적으로 파기가 나은 조건도 이행 비용이 ${V}을 넘는 것이어서 두 경계가 정확히 겹친다.`,
  `배상을 ${DAMAGES[1]}으로 낮추면 파기 경계도 ${DAMAGES[1]}으로 내려온다. 이행 비용이 ${SAMPLE[1]}인 사례에서는 파기하면 ${DAMAGES[1]}, 이행하면 ${SAMPLE[1]}이 드니 파기를 고른다. 사회로서는 ${SAMPLE[1]}을 들여 ${V}짜리를 만드는 편이 나았으므로 ${V - SAMPLE[1]}만큼 사라진다.`,
  `배상을 ${DAMAGES[2]}으로 올리면 반대가 된다. 이행 비용이 ${SAMPLE[2]}인 사례에서 파기하면 ${DAMAGES[2]}, 이행하면 ${SAMPLE[2]}이 드니 이행을 고르는데, ${SAMPLE[2]}을 들여 ${V}짜리를 만드는 것은 ${SAMPLE[2] - V}만큼 손해다.`,
  "배상이 상대의 이익과 같을 때만 두 경계가 겹친다. 낮으면 안 해도 될 파기가 일어나고 높으면 해야 할 파기가 막히는데, 어긋난 구간의 폭이 곧 배상액과 상대 이익의 차이다.",
] as const;

const pct = (c: number) => `${(c / MAXC) * 100}%`;

/** 0~200 눈금 위에서 from부터 끝까지 칠하는 막대 */
function Row({ label, from, color }: { label: string; from: number; color: string }) {
  return (
    <div>
      <p className="text-sm font-bold" style={{ color }}>{label}</p>
      <div className="relative mt-0.5 h-3 rounded-sm bg-muted sm:mt-1 sm:h-4">
        <div className="absolute inset-y-0 right-0 rounded-sm" style={{ left: pct(from), backgroundColor: color, opacity: 0.85 }} />
      </div>
    </div>
  );
}

function Case({ i }: { i: 0 | 1 | 2 }) {
  const d = DAMAGES[i];
  const c = SAMPLE[i];
  const breaches = c > d;
  const shouldBreach = c > V;
  const aligned = breaches === shouldBreach;
  return (
    <div className="min-w-0 space-y-2 sm:space-y-3">
      <Row label={`어기는 쪽: 비용이 배상 ${d}을 넘으면 파기`} from={d} color={WARN} />
      <Row label={`사회: 비용이 상대 이익 ${V}을 넘으면 파기가 나음`} from={V} color={OK} />
      <div>
        <div className="relative h-8">
          <span
            className="absolute bottom-0 flex -translate-x-1/2 flex-col items-center whitespace-nowrap text-sm font-bold leading-tight"
            style={{ left: pct(c), color: ACCENT }}
          >
            사례 {c}
            <span aria-hidden="true" className="size-0 border-x-[0.35rem] border-t-[0.4rem] border-x-transparent border-t-current" />
          </span>
        </div>
        <div className="relative h-6 border-t border-muted-foreground pt-1 text-xs tabular-nums text-muted-foreground">
          {[0, 50, 100, 150, MAXC].map((cost) => (
            <span
              key={cost}
              className="absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full"
              style={{ left: pct(cost) }}
            >
              {cost}
            </span>
          ))}
        </div>
        <p className="mt-1 text-right text-xs text-muted-foreground">이행 비용</p>
      </div>
      <p className="text-sm font-bold" style={{ color: aligned ? OK : WARN }}>
        {breaches ? "어기는 쪽은 파기를 고른다" : "어기는 쪽은 이행을 고른다"} · {shouldBreach ? "사회로서도 파기가 낫다" : "사회로서는 이행이 낫다"}
      </p>
      <p className="text-sm font-bold" style={{ color: aligned ? OK : WARN }}>
        {aligned
          ? "두 판단이 일치한다"
          : `어긋나는 구간 ${Math.min(d, V)}~${Math.max(d, V)} · 사라지는 값 ${Math.abs(c - V)}`}
      </p>
    </div>
  );
}

function Summary() {
  const rows = [
    { label: `배상 ${DAMAGES[1]} · 상대 이익보다 작음`, result: "안 해도 될 파기가 일어남", color: WARN },
    { label: `배상 ${DAMAGES[0]} · 상대 이익과 같음`, result: "두 경계가 정확히 겹침", color: OK },
    { label: `배상 ${DAMAGES[2]} · 상대 이익보다 큼`, result: "해야 할 파기가 막힘", color: WARN },
  ];
  return (
    <div className="min-w-0 space-y-2">
      {rows.map((row) => (
        <div key={row.label} className="rounded-md border px-3 py-2 text-sm" style={{ borderColor: row.color }}>
          <p className="font-bold" style={{ color: row.color }}>{row.label}</p>
          <p>{row.result}</p>
        </div>
      ))}
      <p className="text-sm font-bold" style={{ color: ACCENT }}>어긋난 구간의 폭 = 배상액과 상대 이익의 차이</p>
    </div>
  );
}

export default function BreachIncentiveViz() {
  const scenes = useAnimatedScenes(SCENES.length, 3800);

  return (
    <VizFrame
      documentFlow
      eyebrow="배상과 유인"
      title="배상액을 어디에 두느냐가 파기할지 말지를 정한다"
      description="어기는 쪽은 배상액과 이행 비용을 견주고, 사회는 이행 비용과 상대의 이익을 견준다."
      note={`상대가 이행으로 얻는 이익을 ${V}으로 고정하고 배상액만 바꾼 예다. 사정 변경은 사후에 드러난다고 두었고 소송 비용은 넣지 않았다.`}
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="배상액에 따른 파기 결정"
        onKeyDown={scenes.onKeyDown}
        className="min-w-0 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((title) => (
            <div key={title} className="min-w-0">
              <h4 className="text-base font-bold">{title}</h4>
            </div>
          ))}
        />
        <StableSceneStack
          active={scenes.active}
          className="mt-2 sm:mt-4"
          scenes={SCENES.map((title, i) =>
            i < 3 ? <Case key={title} i={i as 0 | 1 | 2} /> : <Summary key={title} />
          )}
        />
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={NOTES.map((note) => (
            <p key={note} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{note}</p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={SCENES} />
        <StaticSceneList labels={SCENES} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
