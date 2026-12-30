import SceneShell from "./SceneShell";

/**
 * 본문 대응: #message-validation — Prysm v7.3.1에서 B352가 일곱 단계 중 어디서 빠져 어떤 판정을 받는가.
 * 단계와 출구는 본문 목록(1~7)과 DECISIONS 카드의 예시만 사용한다. 마지막 장면은 timeout wrapper.
 */
type Verdict = "Accept" | "Reject" | "Ignore";

const STEPS: readonly { label: string; exits: readonly { when: string; verdict: Verdict }[] }[] = [
  {
    label: "직접 발행 여부와 초기 동기화 확인",
    exits: [
      { when: "직접 발행", verdict: "Accept" },
      { when: "동기화 중 받은 블록", verdict: "Ignore" },
    ],
  },
  { label: "포크에 맞춰 SSZ-Snappy 읽기", exits: [{ when: "복원 불가 또는 다른 타입", verdict: "Reject" }] },
  { label: "중복과 슬롯 시간, DB와 대기열", exits: [{ when: "중복 또는 이른 도착", verdict: "Ignore" }] },
  {
    label: "최종 확정 지점과 부모 상태",
    exits: [
      { when: "무효로 판명된 부모", verdict: "Reject" },
      { when: "이미 처리한 후보", verdict: "Ignore" },
    ],
  },
  { label: "부모 블록을 아는가", exits: [{ when: "모름 → 서명 확인 후 대기·요청", verdict: "Ignore" }] },
  { label: "조상 블록, 서명, 제안자, 포크별 조건", exits: [{ when: "잘못된 서명 또는 제안자 번호", verdict: "Reject" }] },
  { label: "msg.ValidatorData에 블록 전달", exits: [{ when: "모두 통과", verdict: "Accept" }] },
];

const COLOR: Record<Verdict, string> = { Accept: "#16a34a", Reject: "#dc2626", Ignore: "#d97706" };

const SCENES = [
  { label: "발행과 수신", summary: "직접 발행 → Accept · 초기 동기화 중 수신 → Ignore", note: "직접 발행한 메시지는 재검사 없이 Accept로 처리한다. 초기 동기화 중에 이웃이 보낸 블록은 Ignore다. 둘 다 블록 내용을 읽기 전에 정한다." },
  { label: "형식 확인", summary: "복원 불가 → Reject", note: "주제에 적힌 포크에 맞춰 SSZ-Snappy로 받은 자료를 읽는다. 복원할 수 없거나 블록 타입이 아니면 Reject다." },
  { label: "중복과 시간", summary: "중복 또는 이른 도착 → Ignore", note: "슬롯과 제안자가 같은 블록을 이미 봤는지, 슬롯 시간이 맞는지 확인한다. 데이터베이스와 대기열에서 블록 루트도 찾는다. 중복이거나 너무 일찍 도착한 경우에는 전파하지 않고 이웃에게 책임을 묻지 않는다." },
  { label: "확정 지점과 부모", summary: "부모 무효 → Reject · 이미 처리한 후보 → Ignore", note: "최종 확정된 지점과 부모 블록을 살핀다. 부모가 이미 무효로 판명됐다면 Reject다. 이미 처리한 후보라면 Ignore다." },
  { label: "부모를 모를 때", summary: "대기열 등록과 부모 요청 → Ignore", note: "부모 블록을 모르면 제안자 서명을 확인한다. 검사를 통과한 B352를 대기열에 넣고 부모를 요청한다. 지금은 부모가 없어 Ignore로 처리한다." },
  { label: "합의 규칙", summary: "잘못된 서명이나 제안자 번호 → Reject", note: "부모가 있으면 포크 선택 규칙에 따라 앞선 블록과의 관계를 확인한다. 서명과 제안자 번호, 포크별 실행 조건과 데이터 조건도 살핀다. 서명이나 제안자 번호가 잘못됐다면 Reject다." },
  { label: "전파 허용", summary: "ValidatorData → 구독자", note: "검사를 통과한 블록을 msg.ValidatorData에 넣고 Accept를 돌려준다. 이제 이웃에게 전파할 수 있다. 노드 안에서는 구독자에게 넘긴 뒤에 상태 갱신과 포크 선택을 처리한다." },
  { label: "제한 시간", summary: "시간 초과와 함께 나온 Reject → Ignore", note: "검사를 감싸는 함수는 시간 초과와 함께 나온 Reject를 Ignore로 바꾼다. 우리 노드의 CPU 처리나 상태 조회가 늦어진 탓일 수 있어서다." },
] as const;

function Chip({ verdict, when, strong, dim }: { verdict: Verdict; when: string; strong: boolean; dim: boolean }) {
  return (
    <span
      className={`inline-flex min-w-0 items-center gap-1.5 rounded-md border px-1.5 py-0.5 text-[11px] leading-4 ${dim ? "opacity-35" : ""}`}
      style={{ borderColor: strong ? COLOR[verdict] : "#cbd5e1", borderWidth: strong ? 1.25 : 1 }}
    >
      <span className="font-mono text-[10px] font-black" style={{ color: COLOR[verdict] }}>
        {verdict}
      </span>
      <span className="break-keep text-muted-foreground">{when}</span>
    </span>
  );
}

export default function BlockValidationBranchViz() {
  return (
    <SceneShell
      eyebrow="B352의 검증 경로"
      title="B352를 전파해도 되는지 어느 단계에서 알 수 있을까?"
      description="각 단계에서 검사를 끝내는 조건과 판정을 함께 읽는다. Accept면 전파할 수 있고 Reject면 전파를 멈추며 벌점이 따를 수 있다. Ignore면 전파를 멈추되 보낸 이웃에게 책임을 묻지 않는다."
      note="Prysm v7.3.1이 처리하는 일곱 단계를 따른다. 3단계와 6단계에 각 판정의 예를 표시했다. 마지막에는 검사 시간이 초과된 경우를 따로 본다."
      ariaLabel="비콘 블록의 전파 여부를 정하는 일곱 단계와 Accept, Reject, Ignore 판정"
      scenes={SCENES}
      compact
      render={(active) => {
        const wrapperOn = active === 7;
        const current = wrapperOn ? -1 : active;
        return (
          <div className={`min-w-0 rounded-lg border p-2 ${wrapperOn ? "border-[#d97706]" : "border-dashed border-border"}`}>
            <ol className="mb-2 grid grid-cols-7 gap-1 sm:hidden" aria-hidden="true">
              {STEPS.map((step, index) => (
                <li
                  key={step.label}
                  className={`rounded border py-1 text-center font-mono text-[11px] ${
                    index === current ? "border-primary font-bold" : !wrapperOn && index < current ? "border-green-600 text-green-700 dark:text-green-400" : "border-border text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </li>
              ))}
            </ol>
            <ol className="space-y-1">
              {STEPS.map((step, index) => {
                const isCurrent = index === current;
                const passed = !wrapperOn && index < current;
                return (
                  <li
                    key={step.label}
                    className={`${isCurrent ? "grid" : "hidden sm:grid"} min-w-0 gap-1 rounded-md border px-2 py-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:items-center ${
                      isCurrent ? "border-primary bg-primary/5" : "border-border bg-background"
                    }`}
                  >
                    <span className={`break-keep text-xs leading-5 ${isCurrent ? "font-bold" : passed ? "" : "text-muted-foreground"}`}>
                      <span className="mr-1 font-mono">{index + 1}.</span>
                      {step.label}
                      {passed && <span className="ml-1 text-[10px] text-green-700 dark:text-green-400">통과</span>}
                    </span>
                    <span className={`min-w-0 flex-wrap gap-1 ${isCurrent || wrapperOn ? "flex" : "hidden sm:flex"}`}>
                      {step.exits.map((exit) => (
                        <Chip key={exit.when} verdict={exit.verdict} when={exit.when} strong={isCurrent} dim={!isCurrent && !wrapperOn} />
                      ))}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className={`mt-2 flex flex-wrap items-center gap-1.5 px-1 text-[11px] leading-5 ${wrapperOn ? "" : "opacity-35"}`}>
              <span className="font-bold">wrapper:</span>
              <span className="font-mono font-black" style={{ color: COLOR.Reject }}>Reject</span>
              <span className="text-muted-foreground">+ 시간 초과 →</span>
              <span className="font-mono font-black" style={{ color: COLOR.Ignore }}>Ignore</span>
            </p>
          </div>
        );
      }}
    />
  );
}
