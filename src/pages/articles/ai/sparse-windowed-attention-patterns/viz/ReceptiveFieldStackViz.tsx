import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

// #window. 위치는 0부터 센다. 층마다 이동할 수 있는 거리와 실제 문맥에서 닿는 위치를 구분한다.
const LENGTH = 32_768;
const LAST = LENGTH - 1;
const W = 4_096;
const FRONT = Array.from({ length: 8 }, (_, position) => position);
const format = (n: number) => n.toLocaleString("ko-KR");

function scene(layers: number, includesSelf: boolean, note: string) {
  const stride = includesSelf ? W - 1 : W;
  const distance = layers * stride;
  const first = Math.max(0, LAST - distance);
  return {
    label: `${includesSelf ? "창 " : ""}${layers}층`,
    summary: `${format(stride)} × ${layers} = ${format(distance)}`,
    note,
    stride,
    first,
    calculation: first === 0
      ? `${format(distance)} ≥ ${format(LAST)} → 0번`
      : `${format(LAST)} − ${format(distance)} = ${format(first)}번`,
  };
}

const SCENES = [
  scene(1, false, "한 층에 최대 4,096칸을 거슬러 가면 28,671번에 닿는다."),
  scene(2, false, "첫 층에서 읽은 위치를 따라가면 두 층에서 8,192칸까지 닿는다."),
  scene(4, false, "네 층이면 최대 16,384칸이다. 아직 0번에는 닿지 않는다."),
  scene(8, false, "0번까지는 32,767칸이다. 8층이면 맨 앞까지 닿는다."),
  scene(32, false, "32층의 이론상 거리는 문맥 길이의 4배인 131,072칸이다. 여기서는 0번이 한계다."),
  scene(8, true, "현재까지 4,096개를 읽으면 과거로는 4,095칸이다. 층마다 한 칸 덜 가서 7번에 닿는다."),
  scene(9, true, "한 층을 더 거슬러 간다. 남은 7칸도 4,095칸 안에 들어오므로 0번까지 닿는다."),
];

// 전체 축에서는 일곱 칸이 한 픽셀보다 좁다. 첫 여덟 자리는 별도의 눈금으로 펼친다.
function Reach({ active }: { active: number }) {
  const { label, stride, first, calculation } = SCENES[active];
  const front = first === 0 ? "앞 여덟 자리에 모두 닿는다."
    : first >= FRONT.length ? "앞 여덟 자리에는 닿지 않는다." : "앞 여덟 자리 중 7번에만 닿는다.";
  return (
    <div className="reach-range mx-auto w-full max-w-[30rem] text-sm leading-5 tabular-nums sm:text-base">
      <div role="img" aria-label={`${label}, 한 층에 과거로 ${format(stride)}칸. ${format(LAST)}번에서 ${format(first)}번까지 닿는다. 확대 범위는 0번부터 7번까지다.`}>
        <div className="reach-ticks grid grid-cols-3 font-semibold text-[#42566a]">
          <span>0번</span><span className="text-center">16,384</span><span className="text-right">32,767번</span>
        </div>
        <svg viewBox={`0 0 ${LAST} 22`} width="100%" height="22" className="overflow-visible" preserveAspectRatio="none" aria-hidden="true">
          <rect x={0} y={4} width={LAST} height={15} fill="#dae4ec" />
          <rect
            x={first} y={4} width={LAST - first} height={15} fill="#155e93"
            className="motion-safe:transition-[x,width] motion-safe:duration-500"
          />
          {/* 오른쪽 끝에서 한 층씩 거슬러 간 경계다. 7칸이 남는 차이는 아래에서 확대한다. */}
          {FRONT.slice(1).map(i => (
            <line key={i} x1={LAST - stride * i} x2={LAST - stride * i} y1={4} y2={19}
              stroke="#ffffff" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          ))}
          {[0, LENGTH / 2, LAST].map(position => (
            <line key={position} x1={position} x2={position} y1={0} y2={4} stroke="#42566a" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <StableSceneStack
          active={active}
          className="mt-1 text-center font-bold text-[#155e93]"
          scenes={SCENES.map(item => item.calculation)}
        />
        <div className="reach-front mt-2 flex items-center gap-2">
          <span className="shrink-0 font-semibold">앞쪽 확대</span>
          <div className="grid min-w-0 flex-1 grid-cols-8 gap-px text-center">
            {FRONT.map(position => (
              <span key={position} className={`border leading-6 ${position >= first
                ? "border-[#155e93] bg-[#155e93] font-bold text-white"
                : "border-dashed border-[#91a3b5] text-[#475569]"}`}>
                {position}
              </span>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only" role="status" aria-atomic="true">{label}. {calculation}. {front}</span>
    </div>
  );
}

export default function ReceptiveFieldStackViz() {
  return (
    <SceneShell
      worked="reach"
      eyebrow="토큰 32,768개 · 마지막 질의"
      title="몇 층이면 0번에 닿을까?"
      description="0번에 사실 하나를 둔다(가정). 32,767번에서 한 층씩 거슬러 갈 때 닿는 범위를 파란색으로 표시한다. 경로가 있어도 그 사실을 찾는다는 보장은 없다."
      ariaLabel="한 층에 과거로 4,096칸 가는 경우와 현재를 포함해 4,096개를 읽는 경우의 도달 거리"
      scenes={SCENES}
      render={(active) => <Reach active={active} />}
    />
  );
}
