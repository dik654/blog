import SceneShell from "./SceneShell";

/** #audit-evidence · 전체 52명 중 50명을 확인했고 두 명의 클라우드 접근 키가 남은 예다. */
const POPULATION = 52;
const EXCEPTIONS = [17, 38] as const;
const VERIFIED = POPULATION - EXCEPTIONS.length;
const COVERAGE = ((VERIFIED / POPULATION) * 100).toFixed(1);
const SYSTEMS = ["IAM", "VPN", "클라우드", "DB"] as const;
const CLOUD = 2;

interface Scene {
  label: string;
  summary: string;
  note: string;
  joined: boolean;
  flagged: boolean;
  report: boolean;
}

const SCENES: readonly Scene[] = [
  {
    label: "전체 퇴직자부터 확인한다",
    summary: `인사팀 명단 ${POPULATION}명`,
    note: "정해 둔 기간에 퇴직한 사람을 인사팀 명단에서 찾는다. 퇴직자 한 명당 한 칸이다. 계정을 쉽게 찾을 수 있는 사람만 고르면 빠진 권한을 놓칠 수 있다.",
    joined: false,
    flagged: false,
    report: false,
  },
  {
    label: "네 곳의 계정을 대조한다",
    summary: "같은 직원 번호와 기준 시각",
    note: "직원 번호로 계정 관리 시스템(IAM)과 가상 사설망(VPN), 클라우드와 DB의 기록을 찾아 같은 시각에 비교한다. 칸에 있는 점 하나가 한 시스템을 나타낸다.",
    joined: true,
    flagged: false,
    report: false,
  },
  {
    label: "예외를 따로 모은다",
    summary: `접근 키가 남은 ${EXCEPTIONS.length}명`,
    note: `명단과 맞지 않거나 회수 기한을 넘긴 사람을 표시한다. 이 사례에서는 ${EXCEPTIONS.length}명의 클라우드 API 키가 남았다.`,
    joined: true,
    flagged: true,
    report: false,
  },
  {
    label: "확인 비율과 예외를 보고한다",
    summary: `${VERIFIED} ÷ ${POPULATION} × 100 ≈ ${COVERAGE}%`,
    note: `모두 회수한 것으로 확인한 비율은 약 ${COVERAGE}%다. 남은 ${EXCEPTIONS.length}명의 키 사용을 막고 원인을 고친 뒤 전체 명단을 다시 확인한다.`,
    joined: true,
    flagged: true,
    report: true,
  },
];

const OK = "#2563eb";
const BAD = "#ef4444";
const IDLE = "#cbd5e1";


export default function LeaverCoverageViz() {
  const exceptionSet = new Set<number>(EXCEPTIONS);
  return (
    <SceneShell
      eyebrow="퇴직자 명단 대조"
      title="퇴직자 52명의 권한을 어디까지 회수했을까?"
      description="한 칸에 퇴직자 한 명을 표시했다. 위쪽 두 점은 IAM과 VPN, 아래쪽은 클라우드와 DB다. 회색은 대조 중, 파란색은 회수 완료, 빨간색은 미회수다."
      note="인원수와 두 예외의 위치는 설명을 위한 예시다."
      ariaLabel="퇴직자 52명의 계정을 네 곳에서 대조해 예외 2명을 찾고 확인 비율 96.2퍼센트를 계산하는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <div className="mx-auto grid max-w-xl grid-cols-[repeat(13,minmax(0,1fr))] gap-1">
              {Array.from({ length: POPULATION }, (_, person) => {
                const isException = scene.flagged && exceptionSet.has(person);
                const border = isException ? BAD : scene.report && !isException ? OK : "#94a3b8";
                return (
                  <div
                    key={person}
                    className="flex aspect-square min-w-0 items-center justify-center rounded-[3px] border"
                    style={{ borderColor: border, borderWidth: isException ? 1.25 : 1 }}
                  >
                    <span className={`grid grid-cols-2 gap-[2px] ${scene.joined ? "" : "invisible"}`} aria-hidden>
                      {SYSTEMS.map((system, index) => (
                        <span
                          key={system}
                          className="block h-[4px] w-[4px] rounded-full sm:h-[5px] sm:w-[5px]"
                          style={{
                            backgroundColor:
                              exceptionSet.has(person) && index === CLOUD && scene.flagged ? BAD : scene.flagged ? OK : "#94a3b8",
                          }}
                        />
                      ))}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mx-auto mt-3 grid max-w-xl grid-cols-3 gap-2 text-center text-xs sm:text-sm">
              <div className="rounded-lg border border-border/80 px-2 py-1.5">
                <span className="block text-muted-foreground">모집단</span>
                <span className="font-mono font-bold">{POPULATION}</span>
              </div>
              <div className="rounded-lg border px-2 py-1.5" style={{ borderColor: scene.report ? OK : IDLE }}>
                <span className="block text-muted-foreground">검증 완료</span>
                <span className="font-mono font-bold">{scene.flagged ? VERIFIED : "−"}</span>
              </div>
              <div className="rounded-lg border px-2 py-1.5" style={{ borderColor: scene.flagged ? BAD : IDLE }}>
                <span className="block text-muted-foreground">예외</span>
                <span className="font-mono font-bold">{scene.flagged ? EXCEPTIONS.length : "−"}</span>
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
