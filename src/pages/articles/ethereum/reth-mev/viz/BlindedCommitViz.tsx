import SceneShell from "./SceneShell";

/**
 * 본문 대응: #flashbots, #selection, #failure-boundary — getHeader로 받은 것은 Bid C의 header뿐이고 body는 relay에 남는다.
 * Proposer가 그 header를 담은 blinded block에 서명하면 그 header에 약속한 상태가 되고, 그 뒤 getPayload로 body를 회수해 대조한다.
 * 위 띠 = 단계와 서명 경계, 아래 = proposer가 가진 것 · 중계자 응답 · local L로 바꿀 수 있는지. relay 두 곳은 설명용 개수.
 */
interface CommitScene {
  label: string;
  summary: string;
  step: number;
  header: string;
  signature: string;
  body: string;
  bodyTone: "none" | "ok" | "bad";
  relays: readonly [string, string];
  local: string;
  localOpen: boolean;
  note: string;
}

const SCENES: readonly CommitScene[] = [
  {
    label: "getHeader",
    summary: "C의 헤더와 값 수신",
    step: 0,
    header: "C의 헤더 · 값 7",
    signature: "아직 없음",
    body: "중계자가 보관",
    bodyTone: "none",
    relays: ["C 응답과 본문 보관", "다른 제안 전달(가정)"],
    local: "선택 가능 · 서명 전",
    localOpen: true,
    note: "제안자 쪽은 C의 헤더와 값 7을 담은 서명된 제안서를 받는다. 전체 본문은 아직 중계자가 갖고 있다. 제안자는 아직 서명하지 않아 로컬 후보 L을 고를 수도 있다.",
  },
  {
    label: "블록 서명",
    summary: "C의 헤더 확정",
    step: 1,
    header: "C의 헤더 · 값 7",
    signature: "C의 헤더를 담은 블라인드 블록에 서명",
    body: "중계자가 보관",
    bodyTone: "none",
    relays: ["C 본문 보관 · 요청 전", "요청 전"],
    local: "전환 불가 · C의 헤더 확정",
    localOpen: false,
    note: "제안자가 C의 실행 헤더를 담은 블라인드 블록에 서명한다. 이제 문제가 생겨도 로컬 후보 L로 바꿀 수 없다.",
  },
  {
    label: "본문 수신",
    summary: "헤더와 대조 → 첫 유효 본문 채택 → 제안",
    step: 2,
    header: "C의 헤더 · 값 7",
    signature: "서명 완료",
    body: "C의 본문 · 서명한 헤더와 일치",
    bodyTone: "ok",
    relays: ["유효한 본문 먼저 도착 → 채택", "늦게 도착 (가정)"],
    local: "전환 불가 · C의 헤더 확정",
    localOpen: false,
    note: "제안자 쪽 클라이언트가 여러 중계자에게 동시에 본문을 요청한다. 기한 안에 도착한 응답을 verifyPayload로 검사해 처음 통과한 본문을 채택한다. 블록 해시와 포크별 내용이 서명한 헤더와 맞아야 블록을 제안할 수 있다.",
  },
  {
    label: "본문 미전달",
    summary: "시간 초과 · 빈 결과",
    step: 2,
    header: "C의 헤더 · 값 7",
    signature: "서명 완료",
    body: "기한 안에 유효한 본문 없음",
    bodyTone: "bad",
    relays: ["유효한 본문 없음", "유효한 본문 없음"],
    local: "전환 불가 · C의 헤더 확정",
    localOpen: false,
    note: "기한 안에 유효한 본문이 하나도 오지 않으면 빈 결과를 반환한다. 기다림은 끝나도 이미 서명한 슬롯에서 제안을 되살릴 수는 없다. 서명 전에 외부 제안이 없는 경우와 달리 블록을 제안할 기회 자체를 잃을 수 있다.",
  },
];

const STEPS = ["① getHeader", "② 블록 서명", "③ getPayload"] as const;

const BODY_TONE: Record<CommitScene["bodyTone"], string> = {
  none: "border-dashed border-border text-muted-foreground",
  ok: "border-[#16a34a] bg-[#16a34a]/10 text-[#15803d]",
  bad: "border-dashed border-[#dc2626] bg-[#dc2626]/10 text-[#dc2626]",
};

function Cell({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[7rem_minmax(0,1fr)]">
      <span className="text-[11px] text-muted-foreground sm:text-xs">{label}</span>
      <span className={`min-w-0 break-keep rounded-md border px-2 py-1.5 text-[11px] font-semibold leading-4 sm:text-xs ${className}`}>{value}</span>
    </div>
  );
}

export default function BlindedCommitViz() {
  return (
    <SceneShell
      eyebrow="헤더 선택과 본문 수신"
      title="제안자는 C의 본문을 받기 전에 서명한다"
      description="외부 제안 C(7)를 골랐다고 하자. 블라인드 블록은 실행 본문 대신 실행 헤더를 담은 비콘 블록이다. 제안자는 본문을 보기 전에 이 블록에 서명한다."
      note="중계자가 두 곳이고 두 번째 중계자의 응답이 늦는다고 가정했다. 7은 본문과 같은 임의의 값이다."
      ariaLabel="getHeader, 블라인드 블록 서명, getPayload 성공과 미전달을 비교하는 네 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-1 text-center text-[10px] font-bold sm:text-xs">
              {STEPS.map((step, index) => (
                <div key={step} className="contents">
                  {index === 2 ? (
                    <span className="flex w-5 flex-col items-center justify-center sm:w-6" aria-hidden>
                      <span className="h-full w-px bg-[#dc2626]" />
                    </span>
                  ) : null}
                  <span
                    className={`rounded-md border px-1 py-2 break-keep ${
                      index === scene.step ? "border-[#2563eb] bg-[#2563eb]/10 text-[#2563eb]" : index < scene.step ? "border-border text-foreground" : "border-dashed border-border text-muted-foreground"
                    }`}
                  >
                    {step}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[10px] leading-4 text-[#dc2626] sm:text-[11px]">빨간 선은 서명을 마친 시점이다. 그전에는 L을 고를 수 있다. 그 뒤에는 C의 헤더와 맞는 본문만 쓸 수 있다.</p>

            <div className="space-y-1.5">
              <Cell label="받은 헤더" value={scene.header} className="border-[#2563eb] text-[#2563eb]" />
              <Cell label="제안자 서명" value={scene.signature} className={scene.step >= 1 ? "border-[#b45309] text-[#b45309]" : "border-dashed border-border text-muted-foreground"} />
              <Cell label="전체 본문" value={scene.body} className={BODY_TONE[scene.bodyTone]} />
              <Cell label="중계자 응답" value={`R1: ${scene.relays[0]} · R2: ${scene.relays[1]}`} className="border-border text-foreground" />
              <Cell
                label="로컬 L 전환"
                value={scene.local}
                className={scene.localOpen ? "border-[#16a34a] text-[#15803d]" : "border-dashed border-[#dc2626] text-[#dc2626]"}
              />
            </div>
          </div>
        );
      }}
    />
  );
}
