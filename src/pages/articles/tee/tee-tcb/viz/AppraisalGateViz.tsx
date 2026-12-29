import TcbSceneShell from "./TcbSceneShell";

/**
 * 본문 대응: #pcr-log-appraisal, #release-gate — 네 판정(Authenticity·Freshness·Replay·Meaning)을
 * 차례로 통과해야 하며, log·PCR 일치(Replay)는 "일관된 기록"일 뿐 "좋은 software"가 아니다.
 * 주입 사례는 release gate 목록(reordered log, missing event, newly approved update, revoked old image)과
 * 본문의 "악성 image를 측정해 정직하게 보고" 사례에서 가져왔다.
 */
type GateState = "pass" | "stop" | "skip";
type Verdict = "accept" | "reject" | "false-reject";

const GATES = [
  ["1", "출처 확인", "서명·인증 경로"],
  ["2", "최신성 확인", "일회용 값·시기"],
  ["3", "로그 재계산", "로그 → PCR"],
  ["4", "승인 기준 대조", "명세·철회 정책"],
] as const;

const CASES: readonly { label: string; summary: string; note: string; stopAt: number | null; verdict: Verdict }[] = [
  {
    label: "정상 기록",
    summary: "1·2·3·4 통과 → 수락",
    note: "보고서의 서명과 인증 경로가 유효하고 이번 요청의 일회용 값도 들어 있다. 같은 초기값부터 로그를 따라 계산한 결과가 서명된 PCR 값과 같다. 각 해시값도 기준 명세와 정책에 맞는다. 네 단계를 모두 통과해 수락한다.",
    stopAt: null,
    verdict: "accept",
  },
  {
    label: "로그 순서 변경",
    summary: "3단계 재계산에서 거부",
    note: "PCR 값에는 측정 순서가 반영된다. 이 예에서는 실제 순서와 다르게 적힌 로그로 재계산한 값이 서명된 값과 다르다. 서명과 일회용 값이 맞아도 여기서 멈춘다.",
    stopAt: 2,
    verdict: "reject",
  },
  {
    label: "로그 항목 누락",
    summary: "3단계 재계산에서 거부",
    note: "PCR에 반영한 항목이 로그에서 빠졌다. 이 로그로 다시 계산하면 서명된 값과 일치하지 않아 재계산 단계에서 멈춘다.",
    stopAt: 2,
    verdict: "reject",
  },
  {
    label: "악성 이미지의 측정 기록",
    summary: "1·2·3 통과 → 명세에 없으면 4에서 거부",
    note: "악성 이미지도 그대로 측정해 보고하면 로그와 PCR 값이 일치한다. 기록이 일관돼 3단계를 통과했지만 이 해시값은 기준 명세에 없어 4단계에서 거부한다. 알 수 없는 값을 신뢰하는 검증자는 배포하지 않는다.",
    stopAt: 3,
    verdict: "reject",
  },
  {
    label: "새 업데이트와 낡은 명세",
    summary: "4단계에서 잘못 거부",
    note: "이미 승인한 업데이트지만 기준 명세에는 아직 해당 해시값이 없다. 4단계에서 정상 요청을 잘못 거부한다. 이런 경우를 다루려면 기준값의 서명과 관리 주체, 유효 기간, 이전 버전으로 되돌릴 절차도 TCB 운영에 포함해야 한다.",
    stopAt: 3,
    verdict: "false-reject",
  },
  {
    label: "승인을 철회한 옛 이미지",
    summary: "4단계에서 올바르게 거부",
    note: "로그와 PCR 값이 일치해도 철회 정책과 허용할 최소 TCB 버전을 적용하면 이 버전은 허용 대상에서 빠진다. 4단계에서 거부하고 사유 코드를 남긴다.",
    stopAt: 3,
    verdict: "reject",
  },
];

const STATE_STYLE: Record<GateState, { color: string; text: string }> = {
  pass: { color: "#16a34a", text: "통과" },
  stop: { color: "#dc2626", text: "멈춤" },
  skip: { color: "#94a3b8", text: "검사 전" },
};

const VERDICT_STYLE: Record<Verdict, { color: string; text: string }> = {
  accept: { color: "#16a34a", text: "수락" },
  reject: { color: "#dc2626", text: "거부" },
  "false-reject": { color: "#d97706", text: "거부 · 오판" },
};

function stateOf(gate: number, stopAt: number | null): GateState {
  if (stopAt === null || gate < stopAt) return "pass";
  return gate === stopAt ? "stop" : "skip";
}

function render(active: number) {
  const item = CASES[active];
  const verdict = VERDICT_STYLE[item.verdict];
  return (
    <div className="min-w-0">
      <ol className="grid min-w-0 grid-cols-2 gap-2 md:grid-cols-4">
        {GATES.map(([num, name, detail], gate) => {
          const style = STATE_STYLE[stateOf(gate, item.stopAt)];
          return (
            <li key={name} className="min-w-0 rounded-lg border p-3" style={{ borderColor: style.color }}>
              <p className="text-xs font-bold text-muted-foreground">
                {num} · {detail}
              </p>
              <p className="mt-1 text-sm font-semibold">{name}</p>
              <p className="mt-2 text-xs font-bold" style={{ color: style.color }}>
                {style.text}
              </p>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-border p-3">
        <span className="text-xs text-muted-foreground">주입한 경우: {item.label}</span>
        <span className="rounded-md border px-2 py-1 text-xs font-bold" style={{ borderColor: verdict.color, color: verdict.color }}>
          판정: {verdict.text}
        </span>
      </div>
    </div>
  );
}

export default function AppraisalGateViz() {
  return (
    <TcbSceneShell
      eyebrow="증거를 평가하는 네 단계"
      title="로그와 PCR 값이 일치하면 승인 기준과 대조한다"
      description="아래 네 칸은 이 절에서 설명할 1~4단계다. 04절에서 다루는 배포 전 시험과 이 절의 악성 이미지 사례를 한 장면씩 살펴본다. 그림에서는 처음 멈춘 단계 뒤의 칸을 모두 ‘검사 전’으로 표시했다."
      ariaLabel="정상 기록, 순서 변경, 누락, 악성 이미지, 낡은 명세, 승인 철회 사례를 네 단계로 평가한 결과"
      scenes={CASES}
      render={render}
    />
  );
}
