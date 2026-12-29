import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #shutdown 첫 두 문단 — payload를 먼저 쓰고 flag를 release로 공개하며,
 * 받는 쪽은 같은 scope의 acquire로 flag를 관측한 뒤 payload를 읽는다.
 * 줄 = 위에서 아래로 시간 순서, 열 = 누가 그 일을 하는가.
 * 마지막 장면은 본문 둘째 문단의 scope 선택 세 갈래다.
 */
const LANES = ["보내는 쪽", "작업 블록", "받는 쪽"] as const;

type Row = { lane: 0 | 1 | 2; text: string; from: number; wrong?: string };

const ROWS: readonly Row[] = [
  { lane: 0, text: "① 작업 기술자 쓰기", from: 0 },
  { lane: 0, text: "② ready.store(true, release)", from: 1, wrong: "② release 없이 준비 신호 공개" },
  { lane: 1, text: "③ ready.load(acquire) = true", from: 2, wrong: "③ acquire 없이 준비 신호 관측" },
  { lane: 1, text: "④ 기술자 읽기 → ①에서 쓴 값", from: 2, wrong: "④ 기술자 읽기 → ①의 값이 안 보일 수 있음" },
  { lane: 1, text: "⑤ 실행 후 결과 쓰기", from: 4 },
  { lane: 1, text: "⑥ completion.store(status, release)", from: 4 },
  { lane: 2, text: "⑦ completion.load(acquire) → 결과 읽기", from: 4 },
];

const SCENES = [
  { label: "① 내용 쓰기", summary: "① descriptor", note: "보내는 쪽은 대기열에 연산 종류와 텐서 주소, 모양, 완료 신호를 둘 위치를 쓴다. 아직 어느 블록에도 준비를 알리지 않았다." },
  { label: "② release로 공개", summary: "내용을 쓴 뒤 알림", note: "release로 신호를 저장하면 그 전에 쓴 내용도 함께 공개된다. 참여자를 모두 포함하는 범위에서 그 신호를 acquire로 읽으면 ①에서 쓴 값도 볼 수 있다." },
  { label: "③④ acquire로 확인", summary: "공개 → 확인 → 읽기", note: "블록이 ready=true를 acquire로 확인한 뒤 ①에서 쓴 기술자를 읽는다. 실제로 누가 맡을지는 번호표로 정한다." },
  { label: "순서가 빠지면", summary: "내용보다 신호가 먼저 보일 수 있다", note: "번호표를 원자 연산으로 받아도 내용이 보이는 순서까지 정해지지는 않는다. release와 acquire의 짝이 빠지면 준비 신호를 봤는데도 기술자의 새 값이 안 보일 수 있다." },
  { label: "⑤⑥⑦ 결과 전달", summary: "결과 → 완료 → 읽기", note: "블록은 결과를 다 쓴 다음 완료 상태를 release로 저장한다. 받는 쪽은 완료를 acquire로 확인한 뒤 결과를 읽는다." },
  { label: "범위 선택", summary: "장치와 시스템, API", note: "CPU가 같은 원자 변수에 직접 접근할 때는 시스템 범위와 메모리 종류, 장치의 지원 조건까지 모두 맞아야 한다." },
] as const;

const BRANCHES = [
  { who: "같은 GPU의 블록만 참여", then: "장치 범위를 고려한다" },
  { who: "CPU도 같은 원자 변수에 접근", then: "시스템 범위와 통합·매핑 메모리, 장치 지원을 확인한다" },
  { who: "직접 접근 조건이 안 맞을 때", then: "CPU가 CUDA 스트림이나 이벤트, 복사 API로 확인한다" },
] as const;

const LANE_COL = ["sm:col-start-1", "sm:col-start-2", "sm:col-start-3"] as const;
const LANE_INDENT = ["ml-0", "ml-5", "ml-10"] as const;

function Lanes({ scene }: { scene: number }) {
  const wrongScene = scene === 3;
  return (
    <div className="min-w-0">
      <div className="hidden grid-cols-3 gap-1 border-b border-border pb-1 text-center text-xs font-bold sm:grid">
        {LANES.map((lane) => (
          <span key={lane}>{lane}</span>
        ))}
      </div>
      <div className="relative mt-1">
        <div className="pointer-events-none absolute inset-0 hidden grid-cols-3 sm:grid" aria-hidden="true">
          {LANES.map((lane) => (
            <span key={lane} className="mx-auto h-full w-px bg-border" />
          ))}
        </div>
        <ol className="relative space-y-1">
          {ROWS.map((row, index) => {
            const shown = scene >= row.from && !(wrongScene && row.from > 2);
            const bad = wrongScene && row.wrong !== undefined;
            const current = !bad && scene === row.from;
            return (
              <li key={index} className="grid min-h-8 grid-cols-1 gap-1 sm:grid-cols-3">
                <span
                  className={`${LANE_COL[row.lane]} ${LANE_INDENT[row.lane]} flex min-w-0 flex-col justify-center rounded-sm border px-2 py-1 font-mono sm:py-0.5 text-[10px] leading-4 [overflow-wrap:anywhere] sm:ml-0 sm:text-[11px] ${
                    !shown
                      ? "invisible"
                      : bad
                        ? "border-[#dc2626] bg-[#dc2626]/10 text-[#b91c1c] dark:text-[#f87171]"
                        : current
                          ? "border-[#2563eb] bg-[#2563eb]/10 text-foreground"
                          : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  <span className="font-sans text-[9px] font-bold text-muted-foreground sm:hidden">{LANES[row.lane]}</span>
                  {bad ? row.wrong : row.text}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function ScopeBranch() {
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold">누가 준비와 완료 신호를 읽고 쓸까</p>
      <div className="mt-3 grid gap-2">
        {BRANCHES.map((branch) => (
          <div key={branch.who} className="min-w-0 rounded-sm border border-[#0f766e] bg-[#0f766e]/10 px-3 py-2 text-xs leading-5 sm:text-sm sm:leading-6">
            <span className="block font-bold">{branch.who}</span>
            <span className="block text-muted-foreground">→ {branch.then}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PublicationOrderViz() {
  return (
    <SceneShell
      eyebrow="데이터를 공개하는 순서"
      title="내용을 먼저 쓰고 신호를 공개해야 받는 쪽이 같은 값을 본다"
      description="보내는 쪽과 처리하는 블록, 받는 쪽을 나눴다. 시간은 아래로 흐른다. release는 앞선 쓰기를 함께 공개한다. acquire로 그 신호를 본 뒤에 다음 값을 읽는다."
      ariaLabel="상주 커널이 작업 기술자와 완료 상태를 release와 acquire로 주고받는 순서"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0" role="img" aria-label={SCENES[active].note}>
          <StableSceneStack active={active === 5 ? 1 : 0} scenes={[<Lanes key="lanes" scene={Math.min(active, 4)} />, <ScopeBranch key="scope" />]} />
        </div>
      )}
    />
  );
}
