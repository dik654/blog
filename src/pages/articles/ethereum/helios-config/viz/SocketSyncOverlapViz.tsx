import HeliosSceneShell from "./HeliosSceneShell";

/**
 * 본문 대응: #client-init "socket과 sync는 순차 단계가 아니라 겹쳐 진행된다".
 * 세 줄 = JSON-RPC task, consensus sync task, [A] 배포 플랫폼의 traffic 판정.
 * 네 칸 = 순서만 나타내는 단계이며 시간 길이는 대상 환경에서 재지 않았다([M]).
 */
type Tone = "off" | "run" | "warn" | "ok";
type Cell = { text: string; tone: Tone };

const PHASES = ["① 구성", "② 열림·동기화 중", "③ 동기화 완료", "④ [A] 판정"] as const;

/** 각 장면에서 칸 내용: [lane][phase]. 아직 오지 않은 단계는 빈칸으로 둔다. */
const LANES = ["JSON-RPC", "Sync", "[A] Traffic"] as const;

const EMPTY: Cell = { text: "", tone: "off" };

const GRID: readonly (readonly (readonly Cell[])[])[] = [
  [
    [{ text: "spawn", tone: "run" }, EMPTY, EMPTY, EMPTY],
    [{ text: "시작", tone: "run" }, EMPTY, EMPTY, EMPTY],
    [{ text: "없음", tone: "off" }, EMPTY, EMPTY, EMPTY],
  ],
  [
    [{ text: "spawn", tone: "run" }, { text: "listening", tone: "run" }, EMPTY, EMPTY],
    [{ text: "시작", tone: "run" }, { text: "Syncing", tone: "warn" }, EMPTY, EMPTY],
    [{ text: "없음", tone: "off" }, { text: "대기", tone: "off" }, EMPTY, EMPTY],
  ],
  [
    [{ text: "spawn", tone: "run" }, { text: "listening", tone: "run" }, { text: "listening", tone: "run" }, EMPTY],
    [{ text: "시작", tone: "run" }, { text: "Syncing", tone: "warn" }, { text: "Synced + block", tone: "ok" }, EMPTY],
    [{ text: "없음", tone: "off" }, { text: "대기", tone: "off" }, { text: "대기", tone: "off" }, EMPTY],
  ],
  [
    [{ text: "spawn", tone: "run" }, { text: "listening", tone: "run" }, { text: "listening", tone: "run" }, { text: "listening", tone: "run" }],
    [{ text: "시작", tone: "run" }, { text: "Syncing", tone: "warn" }, { text: "Synced + block", tone: "ok" }, { text: "Synced", tone: "ok" }],
    [{ text: "없음", tone: "off" }, { text: "대기", tone: "off" }, { text: "대기", tone: "off" }, { text: "점검 통과 후 편입", tone: "ok" }],
  ],
];

const SCENES = [
  {
    label: "두 작업을 시작한다",
    summary: "서버 작업과 합의 동기화",
    note: "rpc_address가 있으면 HeliosClient::new()가 JSON-RPC 서버 작업을 바로 시작한다. 합의 동기화도 ConsensusClient::new()에서 시작하므로 두 줄의 시작 시점이 겹칠 수 있다.",
  },
  {
    label: "포트가 먼저 열리면",
    summary: "연결은 받지만 동기화 중이다",
    note: "소켓이 연결을 받는 동안에도 동기화는 진행 중일 수 있다. 포트가 열린 시점에 곧바로 요청을 보내면 동기화 중인 복제본이 받을 수 있다.",
  },
  {
    label: "wait_synced가 기다리는 것",
    summary: "Synced와 초기 블록",
    note: "wait_synced()는 합의 상태가 Synced가 되면 최신 블록이 노드 캐시에 들어오는지 본다. 확정 블록이 있다면 그 블록도 기다린다. 명령줄 기본 실행 과정은 이 메서드를 호출하지 않는다.",
  },
  {
    label: "[A] 배포 플랫폼에서 판단한다",
    summary: "같은 배포본에서 네 조건",
    note: "[A] 같은 배포본에서 eth_syncing=false와 예상 체인 ID, 최신 블록 나이와 증명으로 확인한 대표 조회를 살핀다. 하나라도 실패하면 파드가 살아 있어도 요청 대상에서 뺀다.",
  },
] as const;

const TONE: Record<Tone, string> = {
  off: "border-border/60 text-muted-foreground",
  run: "border-primary/60 bg-primary/[0.05]",
  warn: "border-amber-600 bg-amber-500/[0.08] text-amber-800 dark:text-amber-300",
  ok: "border-emerald-600 bg-emerald-600/[0.07] text-emerald-800 dark:text-emerald-300",
};

export default function SocketSyncOverlapViz() {
  return (
    <HeliosSceneShell
      eyebrow="Socket ∥ sync"
      title="JSON-RPC 소켓이 열리는 시각과 동기화가 끝나는 시각은 다르다"
      description="가로 칸은 시작 순서다. 세 줄은 JSON-RPC 서버, 합의 동기화, 배포 플랫폼의 요청 허용 여부를 표시한다. [A]는 운영 제안이다."
      note="칸의 너비는 순서만 나타낸다. 대상 환경에서 각 단계에 걸리는 시간은 아직 재지 않았다([M] 미측정)."
      ariaLabel="JSON-RPC와 동기화가 겹쳐 진행되고 준비 여부를 따로 판단하는 네 장면"
      scenes={SCENES}
      render={(active) => {
        const grid = GRID[active] ?? GRID[0];
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[3.75rem_repeat(4,minmax(0,1fr))] gap-1 sm:grid-cols-[6rem_repeat(4,minmax(0,1fr))] sm:gap-1.5">
              <span />
              {PHASES.map((phase, i) => (
                <span
                  key={phase}
                  className={`break-keep [overflow-wrap:anywhere] text-center font-mono text-xs leading-4 sm:text-xs ${i === active ? "font-bold text-primary" : "text-muted-foreground"}`}
                >
                  {phase}
                </span>
              ))}
              {LANES.map((lane, li) => (
                <div key={lane} className="contents">
                  <span className="flex items-center break-keep [overflow-wrap:anywhere] font-mono text-xs font-bold leading-4 sm:text-xs">{lane}</span>
                  {(grid[li] ?? []).map((cell, pi) => (
                    <span
                      key={pi}
                      className={`flex min-h-[2.75rem] min-w-0 items-center justify-center rounded-md border px-0.5 text-center text-xs leading-4 break-keep [overflow-wrap:anywhere] sm:text-xs ${
                        cell.text === "" ? "border-dashed border-border/40" : TONE[cell.tone]
                      }`}
                    >
                      {cell.text}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-3 break-keep [overflow-wrap:anywhere] text-xs leading-5 text-muted-foreground sm:text-sm">
              {active === 1
                ? "[A] 확인 없이 포트만 보고 ②에서 요청을 보내면 동기화 중인 복제본이 요청을 받을 수 있다."
                : active === 2
                  ? "CLI 기본 실행 과정은 wait_synced()를 호출하지 않고 프로세스를 유지한다."
                  : active === 3
                    ? "헬리오스가 동기화 상태를 기록하고 배포 플랫폼이 요청을 보낼지 정한다."
                    : "네이티브 환경에서 rpc_address를 지정했다."}
            </p>
          </div>
        );
      }}
    />
  );
}
