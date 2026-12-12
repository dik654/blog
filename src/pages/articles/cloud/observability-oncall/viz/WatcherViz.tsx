import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 숫자가 사람에게 닿는 길(저장소 → 규칙 → 전달기 → 바깥 감시자 → 사람)을 그리고,
 * 저장소가 죽은 순간(small-case의 180만 줄, 23:10) 감시자의 위치에 따라 사람이 깨는지 보여 준다.
 * 바깥 감시자는 1분마다 신호를 받고 5분 무신호면 호출한다(가정, trace 절과 같은 값).
 */
type Cell = "ok" | "dead" | "silent" | "alarm";
type Scene = { label: string; cells: readonly Cell[]; watcherInside: boolean; person: string; personOk: boolean };

const STAGES = ["저장소", "규칙", "전달기", "바깥 감시자", "사람"] as const;

const SCENES: readonly Scene[] = [
  {
    label: "평소",
    cells: ["ok", "ok", "ok", "ok", "ok"],
    watcherInside: false,
    person: "항상 울리는 신호가 1분마다 바깥 감시자에 닿음 · 사람은 잠",
    personOk: true,
  },
  {
    label: "감시자 없이 저장소 죽음",
    cells: ["dead", "silent", "silent", "silent", "silent"],
    watcherInside: false,
    person: "알림 0건 · 아무 일 없는 밤과 같은 화면",
    personOk: false,
  },
  {
    label: "바깥 감시자 있음",
    cells: ["dead", "silent", "silent", "alarm", "alarm"],
    watcherInside: false,
    person: "5분 무신호 → 주 온콜 호출",
    personOk: true,
  },
  {
    label: "감시자가 같은 계정 안",
    cells: ["dead", "silent", "silent", "dead", "silent"],
    watcherInside: true,
    person: "감시자도 함께 꺼져 다시 침묵",
    personOk: false,
  },
];

const NOTES = [
  "규칙이 저장소의 숫자를 읽고, 항상 울리는 신호 하나가 전달기를 거쳐 회사 바깥 감시자에게 1분마다 닿습니다. 신호가 오는 동안 사람은 잡니다.",
  "저장소가 메모리 부족으로 죽으면 규칙이 읽을 숫자가 없어 알림이 하나도 생기지 않습니다. 사람에게는 평온한 밤과 똑같이 보입니다.",
  "같은 고장에서도 바깥 감시자는 신호가 끊긴 것을 셉니다. 5분 동안 아무것도 오지 않으면 그 사실 자체를 장애로 보고 사람을 깨웁니다.",
  "감시자를 같은 계정이나 같은 저장소 위에 두면 같은 원인에 함께 꺼집니다. 상태 페이지가 장애 난 S3에 기대던 것과 같은 구조입니다.",
] as const;

const CELL_STYLE: Record<Cell, string> = {
  ok: "border-primary/60 text-foreground",
  dead: "border-[#b45309] bg-[#b45309]/10 text-[#b45309]",
  silent: "border-dashed border-border text-muted-foreground",
  alarm: "border-[#b45309] text-[#b45309] font-bold",
};

const CELL_TEXT: Record<Cell, string> = {
  ok: "동작",
  dead: "꺼짐",
  silent: "조용",
  alarm: "울림",
};

export default function WatcherViz() {
  const scene = useAnimatedScenes(SCENES.length, 4200);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="숫자가 사람에게 닿는 길"
      title="침묵을 신호로 바꾸려면 감시자가 감시 대상 밖에 있어야 합니다"
      description="1분 신호와 5분 무신호 기준은 계산을 보이려고 정한 값입니다(가정). 저장소가 죽는 원인은 3절의 180만 줄입니다."
      note="전달기와 규칙을 단순화해 한 칸씩으로 그렸습니다. 실제로는 저장소마다 규칙이 붙고 전달기는 여러 대일 수 있습니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="저장소가 죽었을 때 감시자의 위치에 따라 사람이 깨는지"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {STAGES.map((stage, i) => (
                  <div key={stage} className={`min-w-0 border px-2 py-2 text-xs ${CELL_STYLE[s.cells[i]]}`}>
                    <div className="font-bold">{stage}</div>
                    <div className="mt-1">{CELL_TEXT[s.cells[i]]}</div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                바깥 감시자 위치: {s.watcherInside ? "서비스와 같은 계정 안" : "회사 바깥 다른 장애 영역"}
              </p>
              <p
                className={`mt-3 border-l-2 pl-3 text-sm font-bold ${
                  s.personOk ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
                }`}
              >
                {s.person}
              </p>
              <p className="mt-3 border-l border-primary/50 pl-4 text-sm leading-6 text-muted-foreground">{NOTES[index]}</p>
            </div>
          ))}
        />
        <AnimatedSceneControls {...scene} labels={labels} />
        <StaticSceneList labels={labels} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
