import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";

/**
 * 본문 대응: why-two 절. 바깥 변전소에서 서버 전원까지 여섯 칸을 A·B 두 경로로 그리고,
 * 한 원인이 두 경로를 함께 끊는 자리(같은 변전소, 같은 방, 같은 줄)를 장면마다 하나씩 고장 낸다.
 * 0.167초는 2회선 자동 전환 공백(국내 논문 사례)으로 small-case 절과 같은 값이다.
 */
type Cell = "ok" | "dead" | "bridge";
type Row = { role: string; shared?: string; a: Cell; b: Cell };
type Scene = { label: string; cause: string; rows: readonly Row[]; servers: "up" | "down"; result: string };

const ROLES = ["변전소", "바깥 회선", "전압 낮추는 곳", "배터리 장치", "랙 콘센트 줄", "서버 전원"] as const;

const allOk = (): Row[] => ROLES.map((role) => ({ role, a: "ok", b: "ok" }));

function withRows(edit: (rows: Row[]) => void): Row[] {
  const rows = allOk();
  edit(rows);
  return rows;
}

const SCENES: readonly Scene[] = [
  {
    label: "같은 변전소",
    cause: "변전소 안의 모선 고장",
    rows: withRows((r) => {
      r[0] = { role: ROLES[0], shared: "변전소 하나에서 두 회선", a: "dead", b: "dead" };
      r[1] = { role: ROLES[1], a: "dead", b: "dead" };
      r[2] = { role: ROLES[2], a: "dead", b: "dead" };
      r[3] = { role: ROLES[3], a: "bridge", b: "bridge" };
    }),
    servers: "up",
    result: "두 회선이 함께 끊겨 배터리와 비상 발전으로 넘어갑니다",
  },
  {
    label: "다른 변전소",
    cause: "한쪽 변전소 고장",
    rows: withRows((r) => {
      r[0] = { role: ROLES[0], a: "dead", b: "ok" };
      r[1] = { role: ROLES[1], a: "dead", b: "ok" };
      r[3] = { role: ROLES[3], a: "bridge", b: "bridge" };
    }),
    servers: "up",
    result: "남은 회선으로 넘어가며 0.167초 공백은 배터리 장치가 메웁니다",
  },
  {
    label: "같은 방",
    cause: "배터리 장치가 있는 방의 화재",
    rows: withRows((r) => {
      r[3] = { role: ROLES[3], shared: "두 장치가 같은 방", a: "dead", b: "dead" };
      r[4] = { role: ROLES[4], a: "dead", b: "dead" };
      r[5] = { role: ROLES[5], a: "dead", b: "dead" };
    }),
    servers: "down",
    result: "회로도에서는 둘이었지만 불 하나에 함께 멈춥니다",
  },
  {
    label: "같은 줄",
    cause: "콘센트 줄 하나의 차단기 동작",
    rows: withRows((r) => {
      r[4] = { role: ROLES[4], shared: "두 코드를 한 줄에 꽂음", a: "dead", b: "dead" };
      r[5] = { role: ROLES[5], a: "dead", b: "dead" };
    }),
    servers: "down",
    result: "서버 전원은 둘인데 위쪽이 하나라 함께 꺼집니다",
  },
  {
    label: "모두 따로",
    cause: "B쪽 배터리 장치 고장",
    rows: withRows((r) => {
      r[3] = { role: ROLES[3], a: "ok", b: "dead" };
      r[4] = { role: ROLES[4], a: "ok", b: "dead" };
      r[5] = { role: ROLES[5], a: "ok", b: "dead" };
    }),
    servers: "up",
    result: "B쪽만 꺼지고 A쪽이 랙 전체를 받습니다. 3절의 40% 한도가 여기서 쓰입니다",
  },
];

const NOTES = [
  "두 회선을 받아도 출발점이 한 변전소면 그 변전소 안의 고장 하나가 두 회선을 함께 끊습니다.",
  "출발점이 다른 변전소면 한쪽만 끊깁니다. 다만 전환하는 0.167초도 서버에게는 정전이라 배터리 장치가 그 틈을 메웁니다.",
  "2022년 판교 화재에서는 같은 공간의 배터리 장치 두 대가 함께 멈춰 거기서 전기를 받던 서버가 꺼졌습니다.",
  "서버 전원 두 개를 한 줄에 꽂으면 줄 하나, 차단기 하나가 서버를 끄는 단일 지점이 됩니다.",
  "모든 칸을 따로 두면 고장 하나는 한쪽만 끕니다. 대신 남은 쪽이 혼자 전체를 들 수 있어야 합니다.",
] as const;

function tone(cell: Cell) {
  if (cell === "dead") return "border-[#b45309] bg-[#b45309]/10 text-[#b45309]";
  if (cell === "bridge") return "border-primary bg-primary/10 text-foreground";
  return "border-border bg-background text-muted-foreground";
}

function word(cell: Cell) {
  if (cell === "dead") return "꺼짐";
  if (cell === "bridge") return "배터리로 버팀";
  return "정상";
}

function SceneBody({ scene }: { scene: Scene }) {
  return (
    <div className="grid gap-1.5">
      <div className="grid grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)] gap-2 text-xs font-bold text-muted-foreground">
        <span />
        <span>A 경로</span>
        <span>B 경로</span>
      </div>
      {scene.rows.map((row) => (
        <div key={row.role} className="grid grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)] items-stretch gap-2 text-xs">
          <span className="self-center font-semibold text-foreground">{row.role}</span>
          {row.shared ? (
            <span className={`col-span-2 border border-dashed px-2 py-1.5 ${tone(row.a)}`}>
              {row.shared} · {word(row.a)}
            </span>
          ) : (
            <>
              <span className={`border px-2 py-1.5 ${tone(row.a)}`}>{word(row.a)}</span>
              <span className={`border px-2 py-1.5 ${tone(row.b)}`}>{word(row.b)}</span>
            </>
          )}
        </div>
      ))}
      <p
        className={`mt-2 border-l-2 pl-3 text-sm font-bold ${
          scene.servers === "up" ? "border-primary text-foreground" : "border-[#b45309] text-[#b45309]"
        }`}
      >
        원인: {scene.cause} → 서버 {scene.servers === "up" ? "계속 동작" : "정지"}
      </p>
      <p className="text-sm leading-6 text-muted-foreground">{scene.result}</p>
    </div>
  );
}

export default function SharedCauseViz() {
  const scene = useAnimatedScenes(SCENES.length, 4600);
  const labels = SCENES.map((s) => s.label);
  return (
    <VizFrame
      eyebrow="여섯 칸, 두 경로"
      title="둘을 두었는지보다 한 원인에 함께 꺼지는 칸이 있는지를 셉니다"
      description="칸 이름은 다음 절에서 표준 용어로 바꿉니다. 고장 장면은 공개 사고와 국내 논문 사례를 단순화한 것입니다."
      note="점선 칸은 두 경로가 한 원인을 나눠 가진 자리입니다."
    >
      <div
        id={scene.playbackId}
        role="group"
        tabIndex={0}
        onKeyDown={scene.onKeyDown}
        aria-label="두 전원 경로에서 한 원인이 함께 끊는 자리를 장면마다 고장 내 보기"
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scene.active}
          scenes={SCENES.map((s, index) => (
            <div key={index} className="pb-3">
              <p className="mb-3 text-sm font-bold text-foreground">{labels[index]}</p>
              <SceneBody scene={s} />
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
