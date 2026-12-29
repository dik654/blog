import SceneShell from "./OpteeSceneShell";

/**
 * 본문 대응: #execution-boundary — CONTEXT → INVOKE → COMMIT → CLOSE와
 * #identity-key의 A = S ∧ C ∧ M ∧ K, 03절 실패 주입 표의
 * "Shared length·direction 변조", "Storage write 중 power loss" 행.
 * 위 = 요청이 지나는 위치(Normal World / SMC / Secure World), 아래 = 네 조건과 effect 판정(고정 자리).
 */
type NodeId = "client" | "driver" | "smc" | "core" | "ta" | "storage";
type Bit = "-" | "1" | "0";

interface PathScene {
  label: string;
  summary: string;
  note: string;
  lit: readonly NodeId[];
  fail: readonly NodeId[];
  carries: string;
  bits: readonly [Bit, Bit, Bit, Bit];
  effect: string;
  effectTone: "wait" | "ok" | "fail" | "info";
}

const NORMAL: readonly { id: NodeId; tag: string }[] = [
  { id: "client", tag: "클라이언트 앱" },
  { id: "driver", tag: "리눅스 드라이버" },
];
const SECURE: readonly { id: NodeId; tag: string }[] = [
  { id: "core", tag: "OP-TEE 코어" },
  { id: "ta", tag: "사용자 TA" },
  { id: "storage", tag: "보안 저장소" },
];

const BIT_NAMES = [
  ["S", "세션"],
  ["C", "명령"],
  ["M", "메모리"],
  ["K", "키"],
] as const;

const SCENES: readonly PathScene[] = [
  {
    label: "OpenSession",
    summary: "TA의 UUID 확인 → 세션 생성",
    note: "클라이언트는 TA의 UUID를 지정해 세션을 연다. 드라이버와 SMC는 요청을 보안 영역으로 전달한다. 업무를 허용할지는 따로 판단한다. TA의 UUID와 로그인 방식, 인수의 종류를 검증해 세션의 식별 정보를 만들면 S = 1이다.",
    lit: ["client", "driver", "smc", "core"],
    fail: [],
    carries: "TA UUID · 로그인 방식 · 인수 종류",
    bits: ["1", "-", "-", "-"],
    effect: "결과 반영 전",
    effectTone: "wait",
  },
  {
    label: "InvokeCommand",
    summary: "명령 ID와 공유 버퍼 확인",
    note: "같은 세션으로 명령 ID와 공유 버퍼를 보낸다. 클라이언트도 쓸 수 있는 메모리라 내용을 그대로 믿지 않는다. 이 예에서는 OP-TEE 코어가 TA를 부르기 전 버퍼를 복사하면서 크기와 방향, 시작 위치와 참조 영역의 겹침을 확인하고 복사본만 넘긴다. 허용한 명령이면 C가 1이고 버퍼 검사를 통과하면 M이 1이다.",
    lit: ["client", "driver", "smc", "core", "ta"],
    fail: [],
    carries: "명령 ID · 공유 버퍼(크기, 방향, 시작 위치, 참조 영역의 겹침)",
    bits: ["1", "1", "1", "-"],
    effect: "결과 반영 전",
    effectTone: "wait",
  },
  {
    label: "상태 확정",
    summary: "네 조건 모두 1 → 한 번 갱신",
    note: "암호 연산이나 보안 저장소의 변경을 반영하기 전에 키 핸들과 객체의 용도, 트랜잭션 결과를 확인한다. 키 조건 K까지 1이면 A = S ∧ C ∧ M ∧ K = 1이다. 저장할 상태를 한 번 갱신한다.",
    lit: ["core", "ta", "storage"],
    fail: [],
    carries: "키 핸들 · 객체 용도 · 트랜잭션 결과",
    bits: ["1", "1", "1", "1"],
    effect: "A = 1 → 상태 갱신",
    effectTone: "ok",
  },
  {
    label: "버퍼 방향 오류",
    summary: "보안 영역 진입 성공 · A = 0",
    note: "세션은 올바르지만 출력 전용 버퍼가 입력으로 표시된 경우다. 이 예에서는 코어가 TA를 부르기 전 복사와 범위를 검사하면서 M = 0으로 판정한다. 03절의 표처럼 오류 종류를 알리고 결과는 반영하지 않는다. SMC로 보안 영역에 들어왔어도 A는 0이다. ‘–’는 이번 예에서 정하지 않은 값이다.",
    lit: ["client", "driver", "smc", "core"],
    fail: ["core"],
    carries: "출력 전용 버퍼가 입력으로 표시됨",
    bits: ["1", "-", "0", "-"],
    effect: "A = 0 → 오류 종류만 알리고 중단",
    effectTone: "fail",
  },
  {
    label: "키 용도 불일치",
    summary: "앞 세 조건 통과, K = 0",
    note: "세션과 명령, 메모리 검사를 통과했다고 하자. 핸들이 가리키는 키의 용도가 다르면 K = 0이다. 네 조건이 모두 1이어야 하므로 A도 0이다.",
    lit: ["core", "ta"],
    fail: [],
    carries: "다른 용도의 키 핸들",
    bits: ["1", "1", "1", "0"],
    effect: "A = 0 → 암호 연산과 저장 결과 미반영",
    effectTone: "fail",
  },
  {
    label: "저장 중 전원 차단",
    summary: "이전 객체와 새 객체 중 하나만 유지",
    note: "03절 표의 저장 중 전원 차단 사례다. 네 조건을 통과했어도 저장 도중 전원이 꺼질 수 있다. 다시 시작하면 이전 객체나 새 객체 가운데 하나만 온전히 보여야 한다. 두 객체의 내용이 섞여 보이면 실패다.",
    lit: ["ta", "storage"],
    fail: ["storage"],
    carries: "객체 저장 도중 전원 차단",
    bits: ["1", "1", "1", "1"],
    effect: "재시작 뒤 이전 객체 또는 새 객체만 보임",
    effectTone: "info",
  },
  {
    label: "세션 종료",
    summary: "CloseSession → Finalize",
    note: "세션을 닫고 핸들과 공유 메모리 연결, TA 상태를 정리한다. 제한 시간이 지난 뒤 같은 명령이 오면 작업 ID를 대조해 이미 처리했는지 확인한다.",
    lit: ["client", "driver", "smc", "core", "ta"],
    fail: [],
    carries: "핸들과 공유 메모리 연결, TA 상태 정리",
    bits: ["-", "-", "-", "-"],
    effect: "세션 종료 · 중복 명령은 작업 ID로 확인",
    effectTone: "info",
  },
];

const EFFECT_CLASS = {
  wait: "border-border text-muted-foreground",
  ok: "border-blue-600 font-bold text-blue-700 dark:text-blue-400",
  fail: "border-red-600 font-bold text-red-700 dark:text-red-400",
  info: "border-amber-600 font-bold text-amber-800 dark:text-amber-300",
} as const;

function Node({ tag, lit, fail }: { tag: string; lit: boolean; fail: boolean }) {
  const border = fail ? "border-red-600" : lit ? "border-blue-600" : "border-border/60";
  const head = fail ? "text-red-700 dark:text-red-400" : lit ? "text-blue-700 dark:text-blue-400" : "text-muted-foreground";
  return (
    <div className={`min-w-0 rounded-lg border bg-background px-2 py-1.5 text-xs leading-5 ${border}`}>
      <span className={`block font-bold ${head}`}>{tag}</span>
    </div>
  );
}

export default function OpteeRequestPathViz() {
  return (
    <SceneShell
      eyebrow="급여 토큰 요청 한 건"
      title="보안 영역에 들어온 요청도 업무 권한을 확인한다"
      description="신뢰 응용 프로그램(TA)은 보안 영역에서 실행되는 앱이다. 일반 영역에서 보안 영역으로 넘어갈 때 SMC(Secure Monitor Call)를 사용한다. 02절 식의 S와 C, M, K는 차례대로 세션과 명령, 메모리, 키 조건이다. 네 값이 모두 1일 때만 결과를 반영한다(A = 1)."
      ariaLabel="OP-TEE의 클라이언트 요청이 드라이버와 SMC, 코어, TA, 보안 저장소를 지나는 경로와 네 조건 판정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const isLit = (id: NodeId) => scene.lit.includes(id);
        const isFail = (id: NodeId) => scene.fail.includes(id);
        const smcLit = isLit("smc");
        return (
          <div className="mx-auto min-w-0 max-w-3xl">
            <div className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_4.5rem_minmax(0,3fr)]">
              <div className="min-w-0 rounded-lg border border-dashed border-border p-2">
                <p className="mb-1.5 text-[11px] font-bold tracking-wide text-muted-foreground">일반 영역</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {NORMAL.map((node) => (
                    <Node key={node.id} tag={node.tag} lit={isLit(node.id)} fail={isFail(node.id)} />
                  ))}
                </div>
              </div>
              <div
                className={`flex min-w-0 items-center justify-center rounded-lg border px-2 py-1 text-center sm:py-1.5 text-xs leading-5 ${smcLit ? "border-blue-600 text-blue-700 dark:text-blue-400" : "border-border/60 text-muted-foreground"}`}
              >
                <span>
                  <span className="font-bold sm:block">SMC</span>
                  <span className="sm:hidden"> · </span>
                  <span className="sm:block">영역 전환</span>
                </span>
              </div>
              <div className="min-w-0 rounded-lg border border-dashed border-border p-2">
                <p className="mb-1.5 text-[11px] font-bold tracking-wide text-muted-foreground">보안 영역</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {SECURE.map((node) => (
                    <Node key={node.id} tag={node.tag} lit={isLit(node.id)} fail={isFail(node.id)} />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-3 rounded-lg border border-border px-3 py-2 text-xs leading-5">
              <span className="font-semibold text-muted-foreground">이번에 오가는 것 · </span>
              <span className="[overflow-wrap:anywhere]">{scene.carries}</span>
            </p>
            <div className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,2fr)]">
              {BIT_NAMES.map(([symbol, name], index) => {
                const bit = scene.bits[index];
                const tone = bit === "1" ? "border-blue-600 text-blue-700 dark:text-blue-400" : bit === "0" ? "border-red-600 text-red-700 dark:text-red-400" : "border-border/60 text-muted-foreground";
                return (
                  <div key={symbol} className={`min-w-0 rounded-lg border px-1 py-1.5 text-center text-xs leading-5 ${tone}`}>
                    <span className="block font-mono font-bold">
                      {symbol} = {bit === "-" ? "–" : bit}
                    </span>
                    <span className="block text-[11px] text-muted-foreground">{name}</span>
                  </div>
                );
              })}
              <div className={`col-span-4 flex min-w-0 items-center rounded-lg border px-3 py-1.5 text-xs leading-5 sm:col-span-1 ${EFFECT_CLASS[scene.effectTone]}`}>
                {scene.effect}
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
