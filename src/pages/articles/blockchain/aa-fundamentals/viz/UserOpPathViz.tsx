import SceneShell from "./SceneShell";

/**
 * 본문 대응: #erc4337 · #prefund · #source — 7번 요청이 서명 → 접수 → 제출 → 검증 → 실행 → 정산을 지나며 장부가 바뀌는 순서.
 * 3절 가정값: Alice 200·Bob 0·누적사용 0·nonce 7·예치금 0.01 ETH.
 * 검증에서 nonce 7 → 8, 예치금 0.003 확보(0.007), 실행에서 160/40·누적 40, 정산에서 0.001 청구·0.002 환급(0.009).
 */
const STAGES = ["서명", "접수", "제출", "검증", "실행", "정산"] as const;

type Ledger = readonly string[];
const LEDGER_LABELS = ["Alice USDC", "Bob USDC", "열쇠 누적 사용", "다음 nonce", "대납 예치금 ETH"] as const;

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  ledger: Ledger;
  changed: readonly number[];
}[] = [
  {
    label: "Alice가 요청에 서명",
    summary: "아직 아무 장부도 안 바뀜",
    ledger: ["200", "0", "0", "7", "0.01"],
    changed: [],
    note: "계정 주소, nonce 7, Bob에게 USDC 40개를 보내는 호출과 비용 조건에 서명한다. 체인 ID와 EntryPoint 주소까지 묶어 다른 체인이나 계약에서 재사용하지 못하게 한다.",
  },
  {
    label: "Bundler가 모의 후 접수",
    summary: "접수됨 ≠ 송금됨",
    ledger: ["200", "0", "0", "7", "0.01"],
    changed: [],
    note: "전달자(bundler)가 모의 실행으로 서명과 예치금, 검증 규칙을 확인해 대기 목록에 넣는다. 접수됐다는 응답이 와도 장부는 그대로다.",
  },
  {
    label: "재검사 후 handleOps 제출",
    summary: "바깥 거래 ≠ UserOperation",
    ledger: ["200", "0", "0", "7", "0.01"],
    changed: [],
    note: "전달자는 제출 직전에 다시 검사한 뒤 handleOps를 호출하는 바깥 거래에 요청들을 담는다. 이 거래의 비용은 전달자가 먼저 내고 나중에 보상받는다.",
  },
  {
    label: "EntryPoint가 검증",
    summary: "nonce 7 → 8 · 0.003 확보",
    ledger: ["200", "0", "0", "8", "0.007"],
    changed: [3, 4],
    note: "처리 계약인 EntryPoint가 계정에 검증을 요청하고 nonce 7을 확인해 8로 올린다. 대납자의 예치금 0.01 ETH에서 0.003 ETH를 확보하면 잠시 0.007 ETH가 남는다.",
  },
  {
    label: "계정이 USDC 전송 실행",
    summary: "200/0 → 160/40 · 누적 40",
    ledger: ["160", "40", "40", "8", "0.007"],
    changed: [0, 1, 2],
    note: "EntryPoint가 실행 함수를 부르면 계정이 USDC 계약에 Bob에게 40개를 보내라고 요청한다. 임시 열쇠의 누적 사용량도 실행 중에 40개로 바꾼다고 가정했다.",
  },
  {
    label: "실제 비용 정산",
    summary: "0.001 청구 · 0.002 환급 → 0.009",
    ledger: ["160", "40", "40", "8", "0.009"],
    changed: [4],
    note: "실제 청구액 0.001 ETH를 제외한 0.002 ETH를 돌려주면 예치금이 0.009 ETH가 된다. 정산 결과에 나온 성공 여부와 실제 비용까지 확인한다.",
  },
];

export default function UserOpPathViz() {
  return (
    <SceneShell
      eyebrow="7번 요청의 경로"
      title="접수만으로는 잔액이 바뀌지 않는다"
      description="위에는 현재 단계, 아래에는 그 단계가 끝난 뒤의 장부가 보인다. 색이 든 칸은 값이 바뀌었다. 수량과 비용은 3절에서 가정한 값이다."
      ariaLabel="ERC-4337 요청 하나가 서명부터 정산까지 지나며 잔액·nonce·예치금이 바뀌는 순서"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <ol className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
              {STAGES.map((stage, index) => (
                <li
                  key={stage}
                  className={`rounded-md border px-1 py-1.5 text-center text-xs font-semibold ${
                    index === active ? "border-primary bg-primary/10 text-primary" : index < active ? "border-border text-foreground" : "border-dashed border-border/60 text-muted-foreground"
                  }`}
                >
                  {index + 1}. {stage}
                </li>
              ))}
            </ol>
            <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:grid-cols-5 sm:gap-2">
              {LEDGER_LABELS.map((label, index) => {
                const changed = scene.changed.includes(index);
                return (
                  <div
                    key={label}
                    className={`rounded-md border px-2 py-2 ${changed ? "border-emerald-600 bg-emerald-600/10" : "border-border"}`}
                  >
                    <span className="block text-[11px] leading-4 text-muted-foreground">{label}</span>
                    <span className={`block font-mono text-sm font-bold sm:text-base ${changed ? "text-emerald-700 dark:text-emerald-400" : ""}`}>{scene.ledger[index]}</span>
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
