import SceneShell from "./SceneShell";

/**
 * 본문 대응: #quote-policy — 부팅 뒤 파일 하나가 바뀐 급여 처리 노드(본문 lead).
 * Quote 서명(Q)·nonce(N)·log replay(L)는 통과해도 runtime policy(P)에서 막혀 R = 0이 되는 순서.
 * 본문 failure "PCR은 맞지만 IMA file hash drift → Runtime policy mismatch, 격리와 reason receipt"와 같은 경우입니다.
 * 파일 세 개·hash 이름·nonce 이름은 그림을 위한 가정입니다.
 */
type Gate = "pass" | "fail" | "open" | "skip";

const FILES = [
  { name: "파일 1", hash: "h₁", allowed: true },
  { name: "파일 2", hash: "h₂", allowed: true },
  { name: "파일 3", hash: "h₃′", allowed: false },
] as const;
const ALLOWLIST = "h₁ · h₂ · h₃";

const GATES = [
  { key: "Q", name: "보고서 서명" },
  { key: "N", name: "일회용 값" },
  { key: "L", name: "로그 재계산" },
  { key: "P", name: "정책" },
  { key: "C", name: "수신 채널" },
  { key: "R", name: "비밀 지급" },
] as const;

const GATE_STATES: readonly (readonly Gate[])[] = [
  ["pass", "pass", "open", "open", "open", "open"],
  ["pass", "pass", "pass", "open", "open", "open"],
  ["pass", "pass", "pass", "fail", "open", "open"],
  ["pass", "pass", "pass", "fail", "skip", "fail"],
];

const SCENES = [
  {
    label: "이번 요청에 대한 진짜 보고서인지 확인",
    summary: "Q = 1 · N = 1",
    note: "증명 보고서는 검증자가 보낸 일회용 값과 PCR 10의 측정값을 묶어 TPM의 증명 키(AK)로 서명한 것이다. 서명과 PCR 선택이 맞으면 Q, 일회용 값이 이번 요청과 맞으면 N을 통과한다. 어떤 파일을 실행했는지, 허용한 파일인지는 아직 알 수 없다.",
  },
  {
    label: "로그로 다시 계산해 서명된 값과 대조",
    summary: "v3 = 서명된 PCR 10 → L = 1",
    note: "PCR 확장 연산은 ‘새 PCR = 해시(이전 PCR ‖ 측정값)’처럼 두 값을 붙여 해시를 다시 계산한다. 목록을 따라 차례로 계산한 v3가 서명된 PCR 10과 일치하면 L을 통과한다. 목록이 일관되더라도 파일의 허용 여부는 따로 확인한다.",
  },
  {
    label: "허용 목록과 비교",
    summary: "h₃′ 없음 → P = 0",
    note: "부팅 뒤 파일 3이 바뀌어 측정값이 h₃′이 됐다. 실행 정책에는 h₃만 있어 로그가 맞아도 P = 0이다. 본문에서 PCR은 일치하지만 IMA의 파일 해시값이 기준과 다른 경우가 이 예다.",
  },
  {
    label: "비밀을 내줄지 판정",
    summary: "R = 0 · 키와 데이터 지급 없음",
    note: "다섯 조건이 모두 참일 때만 R이 참이다. P = 0이므로 수신 채널 C를 확인하기 전이라도 지급을 중단한다. 해당 노드를 격리하고 에이전트와 정책 버전, 증거 해시값, 사유를 기록한다.",
  },
] as const;

const GATE_STYLE: Record<Gate, { text: string; box: string; mark: string }> = {
  pass: { text: "통과", box: "border-green-600 text-green-700 dark:text-green-400", mark: "1" },
  fail: { text: "실패", box: "border-red-600 text-red-700 dark:text-red-400", mark: "0" },
  open: { text: "확인 전", box: "border-dashed border-border text-muted-foreground", mark: "?" },
  skip: { text: "검사 생략", box: "border-dashed border-border text-muted-foreground", mark: "–" },
};

export default function ImaReplayPolicyViz() {
  return (
    <SceneShell
      eyebrow="보고서와 측정 로그, 실행 정책"
      title="서명과 일회용 값이 맞고 로그도 일치하지만 파일 하나가 바뀌어 비밀을 내주지 않는다"
      description="이 예에서 IMA는 커널이 연 파일의 해시값을 측정 목록에 적고 TPM의 PCR 10에 누적한다. 파일 세 개와 해시값, 일회용 값의 이름은 설명을 위해 정했다."
      ariaLabel="Keylime의 보고서 검증, IMA 로그 재계산, 실행 정책 대조와 지급 판정"
      scenes={SCENES}
      render={(active) => {
        const gates = GATE_STATES[active];
        return (
          <div className="min-w-0 space-y-3 text-xs sm:text-sm">
            <div className={`rounded-lg border p-3 ${active === 0 ? "border-primary" : "border-border"}`}>
              <p className="font-semibold">보고서 · AK 서명</p>
              <p className="mt-1 break-keep font-mono text-muted-foreground">
                이번 요청의 일회용 값 n · PCR 10 = S (서명된 값){active >= 1 ? " = v3" : ""}
              </p>
            </div>
            <div className={`rounded-lg border ${active === 1 || active === 2 ? "border-primary" : "border-border"}`}>
              <div className="grid grid-cols-[minmax(0,1fr)_3rem_4rem] gap-2 border-b border-border px-3 py-2 font-semibold sm:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1.3fr)_6rem]">
                <span>IMA 목록</span>
                <span>측정값</span>
                <span className="hidden sm:block">재계산</span>
                <span>허용 목록</span>
              </div>
              {FILES.map((file, index) => {
                const showPolicy = active >= 2;
                return (
                  <div key={file.name} className="grid grid-cols-[minmax(0,1fr)_3rem_4rem] items-baseline gap-2 px-3 py-1.5 sm:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1.3fr)_6rem]">
                    <span className={!file.allowed && active >= 2 ? "font-semibold text-red-700 dark:text-red-400" : ""}>
                      {file.name}{!file.allowed ? " (부팅 뒤 변경)" : ""}
                    </span>
                    <span className="font-mono">{file.hash}</span>
                    <span className="order-last col-span-3 min-w-0 [overflow-wrap:anywhere] font-mono text-muted-foreground sm:order-none sm:col-span-1">
                      {active >= 1 ? `v${index + 1} = H(v${index} ‖ ${file.hash})` : "–"}
                    </span>
                    <span className={`font-semibold ${showPolicy ? (file.allowed ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400") : "text-muted-foreground"}`}>
                      {showPolicy ? (file.allowed ? "있음" : "없음") : "–"}
                    </span>
                  </div>
                );
              })}
              <p className="border-t border-border px-3 py-2 text-muted-foreground">
                v0 = 0 (시작값) · 실행 정책에서 허용한 해시값 <span className="font-mono">{ALLOWLIST}</span>
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {GATES.map((gate, index) => {
                const style = GATE_STYLE[gates[index]];
                return (
                  <div key={gate.key} className={`rounded-md border px-2 py-1.5 text-center ${style.box} ${gate.key === "R" ? "border-[1.25px]" : ""}`}>
                    <span className="block font-mono font-bold">{gate.key} = {style.mark}</span>
                    <span className="block text-[11px] leading-4">{gate.name}</span>
                    <span className="block text-[11px] leading-4">{style.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
