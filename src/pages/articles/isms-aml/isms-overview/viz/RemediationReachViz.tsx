import SceneShell from "./SceneShell";

/**
 * 본문 대응: #audit-remediation "처음 뽑은 표본에서 누락을 찾았다면" 두 문단.
 * 퇴직자 한 명의 활성 계정 → HR event 누락 원인 → 전체 퇴직자 모집단·API key·VPN certificate 재대조
 * → 원래 표본과 확장 표본(퇴직자 6명 중 추가 3명, 가정) 재검증 → 종결 기록.
 * 퇴직자 수·표본 수는 칸을 그리기 위한 가정이며, 확장 표본은 전수 대조와 달리 일부 칸만 칠한다.
 */
const PEOPLE = ["퇴직자 1", "퇴직자 2", "퇴직자 3", "퇴직자 4", "퇴직자 5", "퇴직자 6"] as const;
const CREDS = ["계정", "API 키", "VPN 인증서"] as const;
const SAMPLE = [0, 2, 4] as const;
const EXTENDED = [1, 3, 5] as const;
const FOUND = 2;

const SCENES = [
  {
    label: "표본에서 결함",
    summary: "3명 중 1명 접속 가능",
    note: "퇴직자 명단과 회수 기록을 대조한다. 처음 고른 세 명 중 한 명의 계정이 여전히 열려 있다. 인원수는 설명을 위해 가정했다.",
  },
  {
    label: "증상만 고치면",
    summary: "한 칸만 끔",
    note: "우선 그 계정에서 접속을 막는다. 다른 퇴직자의 권한이나 같은 사람이 쓰던 다른 인증 수단에도 문제가 있는지 아직 모른다.",
  },
  {
    label: "원인과 영향 범위",
    summary: "퇴사 알림 누락을 확인",
    note: "인사 시스템에서 퇴사 알림이 빠진 경로를 고친다. 퇴직자 전원에게 발급한 API 키와 VPN 인증서도 함께 대조한다. 점선은 결과를 기다리는 칸이다.",
  },
  {
    label: "재검증과 종결",
    summary: "원래 표본 + 추가 3명",
    note: "재발을 막을 대책과 그동안 쓸 보완책을 정한다. 처음 뽑은 3명의 계정을 다시 보고 나머지 3명의 접근 수단을 추가로 확인한다. 여섯 명을 다 봐도 처음 3명의 키와 인증서는 이 표본에 빠져 있다. 담당자와 완료일, 검증자와 잔여위험을 적는다.",
  },
] as const;

function cellState(active: number, person: number, cred: number) {
  const inSample = (SAMPLE as readonly number[]).includes(person) && cred === 0;
  const isFound = person === FOUND && cred === 0;
  if (active === 0) return isFound ? "found" : inSample ? "checked" : "idle";
  if (active === 1) return isFound ? "fixed" : inSample ? "checked" : "idle";
  if (active === 2) return isFound ? "fixed" : "probe";
  if (isFound || inSample) return "recheck";
  return (EXTENDED as readonly number[]).includes(person) ? "recheck-ext" : "outside";
}

const CELL = {
  idle: { cls: "border border-border/60 text-muted-foreground/60", text: "미확인" },
  checked: { cls: "border border-border bg-muted/40", text: "표본 확인" },
  found: { cls: "border-2 border-red-600 bg-red-500/[0.1] font-bold text-red-700 dark:text-red-400", text: "활성" },
  fixed: { cls: "border-2 border-amber-600 bg-amber-500/[0.1] font-semibold", text: "비활성화" },
  probe: { cls: "border border-dashed border-primary text-primary", text: "조사 대상" },
  recheck: { cls: "border-2 border-primary bg-primary/[0.08] font-semibold", text: "원래 표본" },
  "recheck-ext": { cls: "border border-primary/70 bg-primary/[0.04]", text: "확장 표본" },
  outside: { cls: "border border-border/60 text-muted-foreground/60", text: "표본 밖" },
} as const;

export default function RemediationReachViz() {
  return (
    <SceneShell
      eyebrow="결함 보완"
      title="권한이 남은 한 계정에서 시작해 다른 퇴직자까지 확인한다"
      description="한 줄에 퇴직자 한 명, 한 칸에 접속 수단 한 가지를 놓았다. 퇴직자 6명 중 처음에 3명, 다음에 추가로 3명을 고른 예다."
      ariaLabel="퇴직자 계정 결함을 표본에서 찾고 영향 범위로 넓혀 재검증하는 네 장면"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0">
          <div className="grid min-w-0 grid-cols-[4.25rem_repeat(3,minmax(0,1fr))] gap-1 text-xs">
            <span />
            {CREDS.map((c) => (
              <span key={c} className="pb-1 text-center font-semibold text-muted-foreground">
                {c}
              </span>
            ))}
            {PEOPLE.map((person, p) => (
              <div key={person} className="contents">
                <span className="flex items-center text-muted-foreground">{person}</span>
                {CREDS.map((c, ci) => {
                  const state = CELL[cellState(active, p, ci)];
                  return (
                    <span key={c} className={`flex min-h-[2rem] items-center justify-center rounded px-1 text-center leading-4 ${state.cls}`}>
                      {state.text}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="mt-3 grid min-h-[2.75rem] min-w-0 gap-1 text-xs leading-5 sm:grid-cols-2">
            <p className={active >= 2 ? "" : "invisible"}>
              <span className="font-semibold">원인:</span> HR event 누락 → 같은 원인이 닿을 수 있는 전체 모집단
            </p>
            <p className={active >= 3 ? "" : "invisible"}>
              <span className="font-semibold">종결 기록:</span> owner · 완료일 · 검증자 · 잔여위험
            </p>
          </div>
        </div>
      )}
    />
  );
}
