import SceneShell from "./KohakuSceneShell";

/**
 * 본문 대응: #failure-boundary — alpha.13 Helios adapter의 설계된 실패 지점.
 * 생성: executionRpc 없음 → 초기화 거부 / client 생성·waitSynced 실패 → 제공자 없음.
 * 호출(bypassLogs=true getLogs): fetch·JSON 해석·RPC error → 조회 실패.
 * 실패한 Helios 요청을 다른 backend로 바꾸는 fallback은 이 소스에 없음.
 */
type Status = "idle" | "ok" | "fail";

const BUILD = [
  { name: "executionRpc 확인", fail: "초기화 거부" },
  { name: "Helios 생성", fail: "제공자 없음" },
  { name: "waitSynced()", fail: "제공자 없음" },
  { name: "제공자 준비", fail: "" },
] as const;

const CALL = [
  { name: "응답 받기", fail: "조회 실패" },
  { name: "JSON 해석", fail: "조회 실패" },
  { name: "RPC 오류 확인", fail: "조회 실패" },
  { name: "TxLog[] 반환", fail: "" },
] as const;

const SCENES = [
  {
    label: "설정 없음",
    summary: "executionRpc 없음 → 초기화 거부",
    build: ["fail", "idle", "idle", "idle"],
    call: ["idle", "idle", "idle", "idle"],
    note: "실행 노드의 주소가 없으면 첫 칸에서 멈춘다. 앱이 제공자를 받지 못해 로그를 조회할 수 없다.",
  },
  {
    label: "생성·동기화 실패",
    summary: "두 지점 중 한 곳에서 중단",
    build: ["ok", "fail", "fail", "idle"],
    call: ["idle", "idle", "idle", "idle"],
    note: "Helios를 만들거나 동기화하는 중에 문제가 생겨도 제공자를 받지 못한다. 빨간 칸은 각각 실패할 수 있는 지점이다.",
  },
  {
    label: "조회 오류",
    summary: "앱이 오류를 받음",
    build: ["ok", "ok", "ok", "ok"],
    call: ["fail", "fail", "fail", "idle"],
    note: "실행 RPC에서 로그를 받은 사례를 보자. 응답을 받거나 읽는 중에 오류가 나거나 서버가 오류를 보내면 앱에 알려 준다.",
  },
  {
    label: "오류 이후",
    summary: "자동 전환 없음",
    build: ["ok", "ok", "ok", "ok"],
    call: ["idle", "idle", "idle", "idle"],
    note: "이 어댑터는 조회가 실패하면 멈춘다. 다른 제공자에게 자동으로 다시 묻지 않는다.",
  },
] as const satisfies readonly {
  label: string;
  summary: string;
  build: readonly Status[];
  call: readonly Status[];
  note: string;
}[];

const STATUS_CLASS: Record<Status, string> = {
  idle: "border-border bg-background text-muted-foreground",
  ok: "border-emerald-600/60 bg-emerald-500/[0.06] text-foreground",
  fail: "border-red-600 bg-red-500/[0.06] text-foreground",
};

const STATUS_MARK: Record<Status, string> = { idle: "대기", ok: "통과", fail: "실패 가능" };

function Lane({
  title,
  steps,
  statuses,
}: {
  title: string;
  steps: readonly { name: string; fail: string }[];
  statuses: readonly Status[];
}) {
  return (
    <div className="min-w-0">
      <p className="text-xs font-bold text-muted-foreground">{title}</p>
      <ol className="mt-1.5 grid gap-1 sm:mt-2 sm:grid-cols-4 sm:gap-2">
        {steps.map((step, index) => {
          const status = statuses[index];
          const showFail = status === "fail" && step.fail !== "";
          return (
            <li
              key={step.name}
              className={`grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 rounded-md border px-2.5 py-1.5 sm:block sm:rounded-lg sm:py-2 ${STATUS_CLASS[status]}`}
            >
              <span className="min-w-0">
                <span className="hidden font-mono text-[10px] text-muted-foreground sm:block">
                  {String(index + 1).padStart(2, "0")} · {STATUS_MARK[status]}
                </span>
                <strong className="block font-mono text-[11px] leading-4 [overflow-wrap:anywhere] sm:mt-1 sm:text-xs">{step.name}</strong>
              </span>
              <span
                className={`block text-right text-[10px] font-semibold leading-4 sm:mt-1.5 sm:min-h-4 sm:text-left sm:text-[11px] ${
                  showFail ? "text-red-700 dark:text-red-300" : "text-muted-foreground"
                }`}
              >
                <span className="sm:hidden">{showFail ? `→ ${step.fail}` : STATUS_MARK[status]}</span>
                <span className={`hidden sm:inline ${showFail ? "" : "sm:invisible"}`}>↓ {step.fail || "—"}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function KohakuFailureBoundaryViz() {
  return (
    <SceneShell
      eyebrow="블록 17 · 오류를 받은 시점"
      title="준비 도중에 멈췄을까, 조회 중에 멈췄을까?"
      description="위쪽은 제공자가 준비되는 과정이다. 아래쪽은 실행 RPC가 로그에 답한 경우의 조회 과정이다."
      note="실패 지점은 alpha.13의 코드에서 확인했다. 실제 오류 빈도는 측정하지 않았다."
      ariaLabel="Helios에서 제공자를 준비하는 과정과 로그를 조회하는 과정의 오류 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const noFallback = active === 3;
        return (
          <div className="min-w-0 space-y-3 sm:space-y-4">
            <Lane title="제공자 준비" steps={BUILD} statuses={scene.build} />
            <Lane title="로그 조회 · 실행 RPC 사례" steps={CALL} statuses={scene.call} />
            <div
              className={`rounded-lg border border-dashed px-3 py-2.5 text-xs leading-5 ${
                noFallback ? "border-red-600 text-foreground" : "border-border/60 text-muted-foreground"
              }`}
            >
              <span className={`font-mono font-bold ${noFallback ? "line-through decoration-red-600" : ""}`}>
                실패 → 다른 제공자로 자동 전환
              </span>
              <span className={`ml-2 font-semibold ${noFallback ? "text-red-700 dark:text-red-300" : ""}`}>
                이 코드에 없음
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
