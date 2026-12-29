import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #recovery — "Rollback은 binary만 낮추는 작업이 아닙니다".
 * 행 = migration이 옮기는 자료 묶음(본문 #experiment 02·03·04)과 StorageSettings, 열 = 세 backend.
 * 장면마다 각 묶음이 어느 저장소에 있는지 보여 주고, cleanup 뒤 binary만 낮춘 상태와
 * 세 저장소를 같은 시점 snapshot으로 함께 되돌린 상태를 비교한다.
 */
type Cell = "has" | "orig" | "copied" | "cleared" | "none" | "missing" | "check";

const GROUPS = [
  { name: "계정 변경", dest: "static" },
  { name: "저장 공간 변경", dest: "static" },
  { name: "영수증", dest: "static" },
  { name: "거래 번호", dest: "rocks" },
  { name: "계정 이력", dest: "rocks" },
  { name: "저장 공간 이력", dest: "rocks" },
] as const;

const SCENES = [
  { label: "V1 원본", summary: "여섯 묶음 모두 MDBX", binary: "검증한 이전 판본", settings: "V1", step: 0, note: "옮길 여섯 묶음이 MDBX에 있는 V1 사본을 기준으로 둔다. 정적 파일은 블록 구간별로 묶은 파일이다. RocksDB는 별도의 키와 값 저장소다." },
  { label: "파일에 복사", summary: "02·03 · 변경 내역과 영수증", binary: "v2.8.1 · migrate-v2", settings: "V1", step: 1, note: "계정과 저장 공간의 변경 내역과 영수증을 정적 파일에 쓴다. 여기서는 영수증도 복사한다고 가정한다. 예전 표를 정리하기 전이라 양쪽에 자료가 있다." },
  { label: "색인 복사", summary: "04 · 해시와 이력", binary: "v2.8.1 · migrate-v2", settings: "V1", step: 2, note: "거래 해시와 번호, 계정과 저장 공간의 이력 색인을 RocksDB로 옮긴다. 아직 저장 설정은 V1이다." },
  { label: "버전 변경", summary: "05 · StorageSettings V1 → V2", binary: "v2.8.1 · migrate-v2", settings: "V2", step: 3, note: "자료를 옮긴 뒤 MDBX에서 StorageSettings를 V2로 바꾼다. 자료의 위치는 그대로이고 설정만 바뀐다." },
  { label: "정리", summary: "06 · MDBX 표와 공간 정리", binary: "v2.8.1 · migrate-v2", settings: "V2", step: 4, note: "옮긴 변경 내역과 색인의 예전 표를 비우고 공간을 정리한다. 영수증은 비울 표의 목록에 없어 별도로 확인한다. 노드를 다시 시작하면 남은 자료를 다시 만든다." },
  { label: "실행 파일만 교체", summary: "자료 위치는 그대로", binary: "검증한 이전 판본", settings: "V2", step: 5, note: "실행 파일만 바꿔도 비운 표가 다시 채워지지는 않는다. 저장 설정도 V2로 남아 있어 V1에서 읽던 자료를 그대로 찾을 수 없다." },
  { label: "같은 시점으로 복원", summary: "세 저장소를 함께 복원", binary: "검증한 이전 판본", settings: "V1", step: 6, note: "옮기기 전 MDBX와 그때의 정적 파일, RocksDB 디렉터리를 함께 복원한다. 검증한 체인 자료로 다시 만들 수도 있다. 모든 결과를 대조한 뒤에 요청을 받는다." },
] as const;

const LABELS = SCENES.map((scene) => scene.label);
const NOTES = SCENES.map((scene) => scene.note);

function cellsFor(step: number, dest: "static" | "rocks"): [Cell, Cell, Cell] {
  const copiedAt = dest === "static" ? 1 : 2;
  if (step === 0 || step === 6) return ["has", "none", "none"];
  const copied = step >= copiedAt;
  const mdbx: Cell = step === 5 ? "missing" : step >= 4 ? "cleared" : copied ? "orig" : "has";
  const target: Cell = copied ? "copied" : "none";
  return dest === "static" ? [mdbx, target, "none"] : [mdbx, "none", target];
}

const CELL_STYLE: Record<Cell, { text: string; cls: string }> = {
  check: { text: "별도 확인", cls: "border-border text-muted-foreground" },
  has: { text: "있음", cls: "border-foreground/60 font-semibold" },
  orig: { text: "원본 유지", cls: "border-border text-muted-foreground" },
  copied: { text: "옮겨짐", cls: "border-primary font-semibold text-primary" },
  cleared: { text: "지움", cls: "border-dashed border-border text-muted-foreground" },
  missing: { text: "비어 있음", cls: "border-dashed border-amber-600 font-semibold text-amber-700 dark:text-amber-400" },
  none: { text: "—", cls: "border-transparent text-muted-foreground/50" },
};

const COLUMNS = ["MDBX", "정적 파일", "RocksDB"] as const;

function Matrix({ active }: { active: number }) {
  const scene = SCENES[active];
  const warn = scene.step === 5;
  return (
    <div className="min-w-0">
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className={`min-w-0 border px-2 py-1.5 ${warn ? "border-amber-600" : "border-border"}`}>
          <span className="block text-[10px] text-muted-foreground">실행 파일</span>
          <strong className="block break-keep">{scene.binary}</strong>
        </div>
        <div className={`min-w-0 border px-2 py-1.5 ${warn ? "border-amber-600" : scene.settings === "V2" ? "border-primary" : "border-border"}`}>
          <span className="block text-[10px] text-muted-foreground">MDBX 저장 설정</span>
          <strong className="block">{scene.settings}</strong>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[minmax(0,1.25fr)_repeat(3,minmax(0,1fr))] gap-1 text-[10px] leading-4 sm:gap-2 sm:text-xs">
        <span />
        {COLUMNS.map((column) => (
          <strong key={column} className="break-keep text-center">{column}</strong>
        ))}
        {GROUPS.map((group) => {
          const cells = cellsFor(scene.step, group.dest);
          if (group.name === "영수증" && (scene.step === 4 || scene.step === 5)) cells[0] = "check";
          return [
            <span key={`${group.name}-label`} className="self-center break-keep">{group.name}</span>,
            ...cells.map((cell, column) => (
              <span key={`${group.name}-${column}`} className={`flex min-h-7 items-center justify-center break-keep rounded border px-1 text-center ${CELL_STYLE[cell].cls}`}>
                {CELL_STYLE[cell].text}
              </span>
            )),
          ];
        })}
      </div>
    </div>
  );
}

export default function RethRollbackLocationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6400, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame
      eyebrow="복구 때 살필 자료 위치"
      title="실행 파일만 되돌려도 옮겨 쓴 자료는 그대로다"
      description="행은 옮길 자료 묶음이고 열은 세 저장소다. 단계마다 자료가 있는 곳을 표시한다. 영수증은 정리 단계에서 MDBX의 표를 따로 확인한다."
      note="중단 시험의 순서를 따른 그림이다. 대상 환경에서 측정한 복구 결과는 아직 없다."
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="V1에서 V2로 옮기는 동안 여섯 묶음의 위치가 바뀌고 복원되는 과정"
        onKeyDown={scenes.onKeyDown}
        className="flex min-h-full min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{scene.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{scene.summary}</span>
            </div>
          ))}
        />
        <div className="mt-3 min-w-0">
          <StableSceneStack active={active} scenes={SCENES.map((s, i) => <Matrix key={s.label} active={i} />)} />
        </div>
        <StableSceneStack
          active={active}
          className="mt-3"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">
              {scene.note}
            </p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={LABELS} controlLabels={["V1", "파일", "색인", "버전", "정리", "실행 파일", "복원"]} playLabel="자료 위치 변화 재생" />
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
