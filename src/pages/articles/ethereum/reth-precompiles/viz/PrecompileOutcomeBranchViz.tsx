import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: #failure-boundaries — 표의 네 입력이 주소 조회 → gas 판정 → 함수 실행 순서의 어느 갈림길에서 갈라지는지.
 * 숫자는 본문 그대로: SHA-256 abc 3바이트 비용 72, 전달 gas 71 → PrecompileOOG·gas 0·빈 output,
 * ecRecover gas 3,000·잘못된 v → Return·gas 0·빈 output, 미등록 주소 → Ok(None), provider fatal error → Err.
 */

type EdgeKey = "callD1" | "d1A" | "d1D2" | "d2B" | "d2Exec" | "execErr" | "execEmpty" | "execOk";
type LeafKey = "A" | "B" | "Err" | "Empty" | "Ok";

interface BranchScene {
  label: string;
  summary: string;
  call: string;
  d1: string;
  d2: string;
  edges: readonly EdgeKey[];
  leaves: readonly LeafKey[];
  note: string;
}

const SCENES: readonly BranchScene[] = [
  {
    label: "미등록 주소",
    summary: "① 등록 안 됨 → Ok(None)",
    call: "목록에 없는 주소",
    d1: "없음",
    d2: "—",
    edges: ["callD1", "d1A"],
    leaves: ["A"],
    note: "적용할 포크의 목록에 주소가 없으면 제공자는 Ok(None)을 돌려준다. 내장 함수가 없다는 뜻이다. 인터프리터는 일반 계정이나 계약에 대한 호출로 이어 간다. 비용을 확인하기 전이라 내장 함수의 가스 부족과는 무관하다.",
  },
  {
    label: "SHA-256 · gas 71",
    summary: "② 71 < 72 → PrecompileOOG",
    call: "0x02 · abc · gas 71",
    d1: "있음",
    d2: "71 < 72",
    edges: ["callD1", "d1D2", "d2B"],
    leaves: ["B"],
    note: "목록에서 0x02를 찾았다. abc의 3바이트를 처리하려면 가스 72가 필요한데 71만 받았다. 해시 라이브러리를 호출하기 전에 PrecompileOOG로 끝난다. 호출이 중단되고 남은 가스는 0이며 출력은 비어 있다.",
  },
  {
    label: "ecRecover의 잘못된 v",
    summary: "③ 정상 반환 · 빈 출력",
    call: "ecRecover · gas 3,000",
    d1: "있음",
    d2: "통과",
    edges: ["callD1", "d1D2", "d2Exec", "execEmpty"],
    leaves: ["Empty"],
    note: "가스 3,000이면 실행할 수 있다. 이 예는 v가 잘못돼 빈 결과를 돌려준다. 가스를 모두 썼지만 호출은 Return으로 정상 종료됐다. 서명을 확인했다는 뜻은 아니다.",
  },
  {
    label: "제공자 오류",
    summary: "③ 실행 중 오류 → Err",
    call: "등록한 내장 함수",
    d1: "있음",
    d2: "통과",
    edges: ["callD1", "d1D2", "d2Exec", "execErr"],
    leaves: ["Err"],
    note: "제공자가 내장 함수를 실행하다 치명적 오류를 돌려주면 run()이 map_err로 그 오류를 전달한다. 완전한 실행 결과가 없어 호출한 쪽이 처리한다. 특정 입력이나 가스에 대응시킨 예가 아니므로 숫자를 붙이지 않았다.",
  },
  {
    label: "출력만 비교",
    summary: "빈 출력 둘 · 다른 상태",
    call: "두 사례 비교",
    d1: "있음",
    d2: "갈림",
    edges: ["callD1", "d1D2", "d2B", "d2Exec", "execEmpty"],
    leaves: ["B", "Empty"],
    note: "가스 71인 SHA-256과 v가 잘못된 ecRecover는 둘 다 출력이 비어 있다. 앞쪽은 가스가 부족해 중단됐고 뒤쪽은 가스를 쓴 뒤 정상 반환했다. 미등록 주소에서는 내장 함수 자체를 실행하지 않는다.",
  },
];

const ACTIVE = "#2563eb";
const IDLE = "#94a3b8";
const MUTED = "#64748b";

const W = 360;
const H = 322;
const SPINE_X = 170;
const SPINE_W = 180;
const LEAF_X = 10;
const LEAF_W = 120;

const EDGE_PATHS: Record<EdgeKey, string> = {
  callD1: "M260 40 V64",
  d1A: "M170 80 H130",
  d1D2: "M260 96 V128",
  d2B: "M170 144 H130",
  d2Exec: "M260 160 V192",
  execErr: "M260 224 V238 H63 V254",
  execEmpty: "M260 224 V238 H180 V254",
  execOk: "M260 224 V238 H297 V254",
};

const LEAVES: Record<LeafKey, { x: number; y: number; w: number; h: number; cond: string; result: string; detail: string; color: string; empty: boolean }> = {
  A: { x: LEAF_X, y: 56, w: LEAF_W, h: 48, cond: "내장 함수 없음", result: "Ok(None)", detail: "일반 호출로", color: MUTED, empty: false },
  B: { x: LEAF_X, y: 120, w: LEAF_W, h: 48, cond: "중단 · 가스 0", result: "PrecompileOOG", detail: "빈 출력", color: "#dc2626", empty: true },
  Err: { x: 10, y: 254, w: 106, h: 62, cond: "제공자 오류", result: "Err", detail: "성공 결과 없음", color: "#d97706", empty: false },
  Empty: { x: 127, y: 254, w: 106, h: 62, cond: "잘못된 v", result: "Return", detail: "빈 출력 · 가스 0", color: "#16a34a", empty: true },
  Ok: { x: 244, y: 254, w: 106, h: 62, cond: "정상 입력", result: "Return", detail: "출력 있음", color: "#16a34a", empty: false },
};

function SpineBox({ y, label, value, on }: { y: number; label: string; value: string; on: boolean }) {
  return (
    <g>
      <rect x={SPINE_X} y={y} width={SPINE_W} height={32} rx={6} fill="none" stroke={on ? ACTIVE : IDLE} strokeWidth={on ? 1.25 : 1} />
      <text x={SPINE_X + 8} y={y + 20} fontSize={10.5} fontWeight={700} fill={on ? ACTIVE : MUTED}>{label}</text>
      <text x={SPINE_X + SPINE_W - 8} y={y + 20} fontSize={10} textAnchor="end" fill={on ? ACTIVE : MUTED}>{value}</text>
    </g>
  );
}

function Leaf({ id, on }: { id: LeafKey; on: boolean }) {
  const leaf = LEAVES[id];
  const cx = leaf.x + leaf.w / 2;
  const top = leaf.h > 50 ? 17 : 15;
  return (
    <g opacity={on ? 1 : 0.55}>
      <rect x={leaf.x} y={leaf.y} width={leaf.w} height={leaf.h} rx={6} fill="none" stroke={on ? leaf.color : IDLE} strokeWidth={on ? 1.25 : 1} strokeDasharray={id === "A" ? "4 3" : undefined} />
      <text x={cx} y={leaf.y + top} fontSize={9} textAnchor="middle" fill={MUTED}>{leaf.cond}</text>
      <text x={cx} y={leaf.y + top + 15} fontSize={11} fontWeight={700} textAnchor="middle" fill={on ? leaf.color : MUTED}>{leaf.result}</text>
      <text x={cx} y={leaf.y + top + 29} fontSize={9} textAnchor="middle" fill={on && leaf.empty ? leaf.color : MUTED}>{leaf.detail}</text>
    </g>
  );
}

function Tree({ active }: { active: number }) {
  const scene = SCENES[active];
  const { edges, leaves } = scene;
  const edgeOn = (key: EdgeKey) => edges.includes(key);
  const d2Reached = edgeOn("d1D2");
  const execReached = edgeOn("d2Exec");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
      {(Object.keys(EDGE_PATHS) as EdgeKey[]).map((key) => (
        <path key={key} d={EDGE_PATHS[key]} fill="none" stroke={edgeOn(key) ? ACTIVE : IDLE} strokeWidth={edgeOn(key) ? 1.25 : 1} opacity={edgeOn(key) ? 1 : 0.6} />
      ))}
      <text x={150} y={74} fontSize={9.5} textAnchor="middle" fill={edgeOn("d1A") ? ACTIVE : MUTED}>없음</text>
      <text x={150} y={138} fontSize={9.5} textAnchor="middle" fill={edgeOn("d2B") ? ACTIVE : MUTED}>부족</text>
      <text x={268} y={116} fontSize={9.5} fill={edgeOn("d1D2") ? ACTIVE : MUTED}>있음</text>
      <text x={268} y={180} fontSize={9.5} fill={edgeOn("d2Exec") ? ACTIVE : MUTED}>충분</text>

      <SpineBox y={8} label="CALL" value={scene.call} on />
      <SpineBox y={64} label="① 목록에 있는 주소인가?" value={scene.d1} on />
      <SpineBox y={128} label="② 가스 ≥ 비용?" value={scene.d2} on={d2Reached} />
      <SpineBox y={192} label="③ 함수 실행" value={execReached ? "진입" : "—"} on={execReached} />

      {(Object.keys(LEAVES) as LeafKey[]).map((key) => <Leaf key={key} id={key} on={leaves.includes(key)} />)}
    </svg>
  );
}

export default function PrecompileOutcomeBranchViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6500, { loop: false });
  const labels = SCENES.map((scene) => scene.label);
  const notes = SCENES.map((scene) => scene.note);
  return (
    <VizFrame
      documentFlow
      className="!h-auto !max-h-none"
      eyebrow="실패 경계 · 판정 순서"
      title="빈 출력을 보려면 반환 상태도 확인해야 한다"
      description="주소를 조회하고 가스를 검사한 뒤 함수를 실행한다. 네 사례가 어디서 갈라지는지 위에서 아래로 따라간다."
      note="오른쪽 아래의 정상 입력은 비교용이다. CALL-02에서는 이 길을 거쳐 32바이트와 가스 28이 돌아온다."
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        role="group"
        aria-label="주소 조회와 가스 검사, 함수 실행 단계에서 갈라지는 네 경우"
        onKeyDown={scenes.onKeyDown}
        className="flex min-w-0 flex-col outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <StableSceneStack
          active={scenes.active}
          scenes={SCENES.map((scene) => (
            <div key={scene.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-base font-bold">{scene.label}</h4>
              <span className="font-mono text-sm font-bold text-primary">{scene.summary}</span>
            </div>
          ))}
        />
        <div className="mt-4 min-w-0">
          <Tree active={scenes.active} />
        </div>
        <StableSceneStack
          active={scenes.active}
          className="mt-4"
          scenes={SCENES.map((scene) => (
            <p key={scene.label} className="border-l border-primary/50 pl-4 text-sm leading-7 text-muted-foreground">{scene.note}</p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={labels} playLabel="갈림길 재생" />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
