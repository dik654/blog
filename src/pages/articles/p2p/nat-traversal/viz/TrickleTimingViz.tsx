import SceneShell from "./SceneShell";

/**
 * 본문 대응: #ice — Trickle ICE는 candidate를 찾는 즉시 상대에게 추가해 checks를 일찍 시작하게 한다.
 * 바뀌는 것은 candidate 공급 시점이고 pair 검사·nomination 기준은 같다.
 * 칸은 순서만 뜻하며 실제 시간 길이가 아니다. host → srflx → relay 발견 순서는 설명용 가정.
 */
const STEPS = ["host 발견", "srflx 발견", "relay 발견", "그 다음"] as const;

type Cell = { text: string; tone: "idle" | "send" | "check" };

const WAIT: readonly Cell[] = [
  { text: "아직 보내지 않음", tone: "idle" },
  { text: "아직 보내지 않음", tone: "idle" },
  { text: "세 후보를 한꺼번에 보냄", tone: "send" },
  { text: "그제야 첫 check", tone: "check" },
];

const TRICKLE: readonly Cell[] = [
  { text: "host 바로 보냄 · check 시작 가능", tone: "check" },
  { text: "srflx 추가 · check 계속", tone: "check" },
  { text: "relay 추가 · check 계속", tone: "check" },
  { text: "check 계속", tone: "check" },
];

const SCENES = [
  {
    label: "후보를 하나씩 찾는다",
    summary: "host → srflx → relay (순서 가정)",
    reveal: 0,
    note: "기기 주소는 내 네트워크 인터페이스에 있다. 반사 주소는 STUN 응답을 받고 중계 주소는 TURN 할당을 받아야 알 수 있다. 예시에서는 이 순서로 후보를 얻는다고 가정한다.",
  },
  {
    label: "모두 모은 뒤 보내면",
    summary: "마지막 후보까지 기다림",
    reveal: 1,
    note: "후보를 모아서 한꺼번에 보내면 마지막 후보가 생길 때까지 상대가 아무것도 받지 못해 첫 연결 검사도 늦어진다.",
  },
  {
    label: "트리클 ICE는 찾는 즉시 보낸다",
    summary: "check가 더 이른 칸에서 시작",
    reveal: 2,
    note: "트리클 ICE는 새 후보를 찾는 즉시 알린다. 먼저 도착한 후보로 쌍을 만들면 나머지를 모으면서 검사할 수 있다.",
  },
  {
    label: "판정 기준은 그대로",
    summary: "STUN check → valid → nominate",
    reveal: 3,
    note: "두 경우 모두 STUN 검사에 성공한 쌍 중에서 경로를 고른다. 후보를 일찍 보내도 직접 연결 성공이나 일정한 연결 시간까지 보장되지는 않는다.",
  },
] as const;

const TONE: Record<Cell["tone"], string> = {
  idle: "border-dashed border-border text-muted-foreground",
  send: "border-[#2563eb] bg-[#2563eb]/10 font-semibold text-[#1d4ed8] dark:text-[#93c5fd]",
  check: "border-[#16a34a] bg-[#16a34a]/10 font-semibold text-[#15803d] dark:text-[#86efac]",
};

function LaneCell({ cell, show }: { cell: Cell; show: boolean }) {
  return (
    <div
      className={`flex min-h-[2.75rem] min-w-0 items-center rounded-md border px-2 py-1.5 text-xs leading-5 ${show ? TONE[cell.tone] : "border-border/50 text-transparent"}`}
    >
      {cell.text}
    </div>
  );
}

export default function TrickleTimingViz() {
  return (
    <SceneShell
      eyebrow="Trickle ICE"
      title="후보를 보낼 때가 달라진다"
      description="위에서 아래로 한 칸이 한 사건이다. 높이는 순서만 나타낸다. 파란 칸에서는 후보만 보내고 초록 칸에서는 검사도 할 수 있다. 트리클 ICE의 초록 칸에서는 전송과 검사가 겹친다."
      ariaLabel="모든 후보를 모은 뒤 보내는 방식과 trickle 방식의 check 시작 시점 비교"
      scenes={SCENES}
      render={(active) => {
        const reveal = SCENES[active].reveal;
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[4.75rem_minmax(0,1fr)_minmax(0,1fr)] gap-2">
              <p className="text-xs font-bold text-muted-foreground">사건</p>
              <p className="text-xs font-bold">모두 모은 뒤</p>
              <p className="text-xs font-bold">Trickle</p>
              {STEPS.map((step, index) => (
                <div key={step} className="contents">
                  <div className={`flex items-center text-xs ${index < 3 ? "font-semibold" : "text-muted-foreground"}`}>
                    {index + 1}. {step}
                  </div>
                  <LaneCell cell={WAIT[index]} show={reveal >= 1} />
                  <LaneCell cell={TRICKLE[index]} show={reveal >= 2} />
                </div>
              ))}
            </div>
            <div
              className={`mt-3 rounded-md border px-3 py-2 text-center text-xs leading-5 ${reveal >= 3 ? "border-[#64748b] font-semibold" : "border-border/50 text-transparent"}`}
            >
              두 방식 모두: STUN check 성공 → valid pair → nominate
            </div>
          </div>
        );
      }}
    />
  );
}
