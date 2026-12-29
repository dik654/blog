import SceneShell from "./SceneShell";

/**
 * 본문 대응: #detect-enforce-observe 둘째 문단 — SIEM은 firewall·WAF·IDS/IPS·VPN·identity·application log를
 * common identity·asset·request/session ID·clock으로 연결한다. 수집 성공 ≠ detection rule 동작,
 * parsing failure·late arrival·duplicate를 관측하고 raw event→alert→case→response action provenance를 재생한다.
 * 40분 지연은 release 표의 "SIEM collector backlog로 40분 지연" 행이다. 시각·ID·각 event 내용은 예(가정)이다.
 */
type Row = { source: string; time: string; event: string; state: "ok" | "late" | "parse" | "dup"; key?: string; join?: string };

/** 공통 키(가정). request ID를 보지 못하는 네트워크 장비 줄은 자산과 시각(join)으로 잇는다. 해석에 실패한 줄은 키가 비어 묶이지 않는다. */
const KEY = "u-3/h-9/req-17";

const BASE: readonly Row[] = [
  { source: "VPN", time: "09:00:00", event: "접속 시작", state: "ok" },
  { source: "Identity", time: "09:00:01", event: "인증 성공", state: "ok" },
  { source: "Firewall", time: "09:00:02", event: "연결 허용", state: "ok", join: "h-9 + 시각" },
  { source: "WAF", time: "09:00:02", event: "요청 검사", state: "ok" },
  { source: "IDS/IPS", time: "09:00:03", event: "경보", state: "ok", join: "h-9 + 시각" },
  { source: "Application", time: "09:00:03", event: "403 응답", state: "ok" },
];

const LATE: readonly Row[] = BASE.map((row): Row => (row.source === "IDS/IPS" ? { ...row, state: "late" } : row));

const BROKEN: readonly Row[] = [
  ...BASE.map((row): Row => (row.source === "WAF" ? { ...row, event: "필드 해석 실패", state: "parse", key: "비어 있음" } : row)),
  { source: "Firewall", time: "09:00:02", event: "같은 연결의 중복 기록", state: "dup", join: "h-9 + 시각" },
];

const SCENES = [
  {
    label: "흩어진 기록을 한 건으로 묶는다",
    summary: "사용자, 자산, 요청 또는 세션 번호, 시각",
    note: "여섯 곳이 같은 요청에 대해 저마다 다른 기록을 남겼다. SIEM은 사용자와 자산, 요청 또는 세션 번호, 시각을 맞춰 각 기록의 관계를 찾는다.",
  },
  {
    label: "기록 한 줄이 40분 늦게 들어왔다",
    summary: "대기열이 길어지면 탐지가 늦어질 수 있다",
    note: "수집할 기록이 쌓여 IDS와 IPS의 신호가 40분 늦게 도착했다. 이 신호를 기다리는 탐지도 늦어질 수 있다. 대기 건수와 탐지 시간, 기록 손실과 당직자 전달 시각을 나눠 잰다.",
  },
  {
    label: "형식을 읽지 못한 기록이 있다",
    summary: "수집한 건수와 검사할 수 있는 건수",
    note: "웹 방화벽 기록은 항목을 읽지 못해 요청 번호가 비었다. 방화벽에서는 같은 기록이 두 번 왔다. 기록이 들어온 사실과 탐지 규칙이 그 기록에 작동한 결과를 각각 확인한다.",
  },
  {
    label: "대응 내역에서 원본으로 돌아간다",
    summary: "원본 기록 → 경보 → 조사 건 → 대응",
    note: "담당자가 어떤 경보에 대응했는지 찾는다. 그 경보와 연결된 조사 번호, 경보를 일으킨 원본 기록까지 따라갈 수 있어야 한다.",
  },
] as const;

const STATE_TEXT: Record<Row["state"], string> = {
  ok: "연결됨",
  late: "40분 늦음",
  parse: "키 없음",
  dup: "중복",
};

function Table({ rows }: { rows: readonly Row[] }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-border/70 text-xs leading-5 sm:text-sm">
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_4.75rem] gap-2 bg-muted/40 px-3 py-1.5 font-semibold sm:grid-cols-[6.5rem_5.5rem_minmax(0,1fr)_8.5rem_4.5rem]">
        <span>기록 출처</span>
        <span className="hidden sm:block">시각</span>
        <span>
          내용<span className="sm:hidden"> · 키</span>
        </span>
        <span className="hidden sm:block">공통 키</span>
        <span className="text-right">상태</span>
      </div>
      {rows.map((row, index) => {
        const bad = row.state !== "ok";
        return (
          <div
            key={`${row.source}-${index}`}
            className={`grid grid-cols-[5.5rem_minmax(0,1fr)_4.75rem] gap-2 border-t border-border/60 px-3 py-1 sm:grid-cols-[6.5rem_5.5rem_minmax(0,1fr)_8.5rem_4.5rem] ${bad ? "bg-red-500/10" : ""}`}
          >
            <span className="font-medium">{row.source}</span>
            <span className="hidden font-mono text-muted-foreground sm:block">{row.time}</span>
            <span className="min-w-0 break-keep text-muted-foreground">
              {row.event}
              {row.state === "late" && (
                <>
                  <span className="sm:hidden"> · 09:00:03 발생, 09:40:03 도착</span>
                  <span className="hidden sm:inline"> · 09:40:03에 도착</span>
                </>
              )}
              <span className={`block whitespace-nowrap text-[11px] sm:hidden ${row.key ? "text-red-700 dark:text-red-400" : ""}`}>{row.key ?? row.join ?? KEY}</span>
            </span>
            <span className={`hidden whitespace-nowrap font-mono text-xs sm:block ${row.key ? "text-red-700 dark:text-red-400" : "text-muted-foreground"}`}>{row.key ?? row.join ?? KEY}</span>
            <span className={`text-right font-semibold ${bad ? "text-red-700 dark:text-red-400" : "text-blue-700 dark:text-blue-400"}`}>{STATE_TEXT[row.state]}</span>
          </div>
        );
      })}
    </div>
  );
}

const CHAIN = ["원본 기록", "경보", "조사 건", "대응"] as const;

export default function SiemJoinViz() {
  return (
    <SceneShell
      eyebrow="SIEM의 기록 대조"
      title="급여 조회 한 건이 여섯 곳에 남긴 흔적"
      description="u-3은 사용자, h-9는 자산, req-17은 요청 번호다. 요청 번호가 없는 방화벽과 IDS·IPS 기록은 자산과 시각으로 같은 사건인지 대조한다."
      note="40분 지연은 아래 변경 시험에서 가정한 상황이다. 시각과 식별자, 기록은 모두 예시다."
      ariaLabel="여섯 곳의 기록을 한 사건으로 묶고 지연, 형식 오류, 중복을 확인한 뒤 원본까지 추적하는 과정"
      scenes={SCENES}
      render={(active) => {
        if (active === 3) {
          return (
            <div className="min-w-0">
              <ol className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-stretch sm:gap-0">
                {CHAIN.map((step, index) => (
                  <li key={step} className="flex min-w-0 flex-col items-stretch sm:flex-1 sm:flex-row sm:items-center">
                    <div className="min-w-0 flex-1 rounded-lg border border-border/70 px-3 py-2.5 text-center">
                      <p className="text-[11px] font-bold text-primary">{String(index + 1).padStart(2, "0")}</p>
                      <p className="mt-0.5 text-sm font-semibold">{step}</p>
                    </div>
                    {index < CHAIN.length - 1 && (
                      <span className="py-0.5 text-center text-xs text-muted-foreground sm:w-6 sm:py-0" aria-hidden>
                        <span className="sm:hidden">↓</span>
                        <span className="hidden sm:inline">→</span>
                      </span>
                    )}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">마지막 대응에서 출발해 첫 기록까지 거꾸로 찾아본다.</p>
            </div>
          );
        }
        return <Table rows={active === 0 ? BASE : active === 1 ? LATE : BROKEN} />;
      }}
    />
  );
}
