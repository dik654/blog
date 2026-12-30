import { ArrowDown, ArrowRight } from "lucide-react";
import VizFrame from "@/components/viz/VizFrame";
import PqSceneShell from "./PqSceneShell";

function Down() {
  return <ArrowDown aria-hidden="true" className="mx-auto my-1 text-muted-foreground" size={18} strokeWidth={1.25} />;
}

export function TransferOverviewViz() {
  return (
    <VizFrame
      eyebrow="민지의 7번 요청 (가정)"
      title="민지가 승인한 송금은 어디에 기록될까?"
      description="계정 A가 B에게 0.1 ETH를 보내는 예다. 두 계정의 잔액과 별도로 비용을 맡겨 둔 곳도 확인한다."
      documentFlow
    >
      <div className="@container mx-auto max-w-lg text-center text-sm leading-6">
        <p className="rounded-lg border border-primary/50 bg-background p-2 font-semibold">민지의 지갑 · 7번 송금 요청</p>
        <Down />
        <p>계정이 송금 권한을 확인한다.</p>
        <Down />
        <div className="grid grid-cols-1 items-center gap-2 @min-[12rem]:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-lg border px-1 py-2">계정 A<br /><strong>1 ETH</strong></div>
          <div className="text-primary"><strong>0.1 ETH</strong><ArrowRight size={20} strokeWidth={1.25} aria-hidden="true" className="mx-auto rotate-90 @min-[12rem]:rotate-0" /></div>
          <div className="rounded-lg border px-1 py-2">수신자 B<br /><strong>0 ETH</strong></div>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">양쪽 잔액은 보내기 전 금액이다.</p>
        <Down />
        <dl className="grid gap-3 border-t pt-3 sm:grid-cols-2">
          <div><dt>송금 후 잔액</dt><dd className="font-semibold">A 0.9 ETH · B 0.1 ETH</dd></div>
          <div><dt>비용 정산 후 예치금</dt><dd className="font-semibold">0.019 ETH</dd></div>
        </dl>
      </div>
    </VizFrame>
  );
}

function Units({ count }: { count: 10 | 20 }) {
  return (
    <div aria-hidden="true" className="grid grid-cols-10 gap-1">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={index === count - 1
            ? "h-6 rounded-sm border border-primary bg-primary"
            : "h-6 rounded-sm border border-muted-foreground bg-background"}
        />
      ))}
    </div>
  );
}

export function TransferLedgerViz() {
  return (
    <VizFrame
      eyebrow="송금과 정산에 성공한 경우 (가정)"
      title="A가 보낸 한 칸과 비용으로 낸 한 칸의 크기가 다르다"
      description="테두리만 있는 칸은 A에게 남은 금액이다. 각 장부의 마지막 칸을 칠해 B가 받은 돈과 실제로 낸 비용을 표시했다."
      documentFlow
    >
      <div className="space-y-6 text-sm leading-6 tabular-nums">
        <div>
          <p className="mb-2 flex flex-wrap justify-between gap-x-3"><strong>송금 잔액 1 ETH</strong><span>한 칸에 0.1 ETH</span></p>
          <Units count={10} />
          <p className="mt-2 flex flex-wrap justify-between gap-x-3"><span>A에 0.9 ETH</span><strong className="text-primary">B에 0.1 ETH</strong></p>
        </div>
        <div>
          <p className="mb-2 flex flex-wrap justify-between gap-x-3"><strong>예치금 0.020 ETH</strong><span>한 칸에 0.001 ETH</span></p>
          <Units count={20} />
          <p className="mt-2 flex flex-wrap justify-between gap-x-3"><span>남은 돈 0.019 ETH</span><strong className="text-primary">비용 0.001 ETH</strong></p>
        </div>
      </div>
    </VizFrame>
  );
}

export function RequestOutcomeViz() {
  return (
    <VizFrame
      eyebrow="검증을 통과한 7번 요청 (가정)"
      title="거래 묶음이 성공해도 7번 송금의 결과는 다를 수 있다"
      description="다음 순번이 8로 남은 두 경우를 비교한다. B의 처음 잔액은 0 ETH다."
      documentFlow
    >
      <div className="@container mx-auto max-w-xl text-center text-sm leading-6">
        <p className="border-b pb-2 font-semibold">B에게 0.1 ETH를 보내는 호출</p>
        <div className="grid grid-cols-1 gap-2 @min-[12rem]:grid-cols-2 sm:gap-4">
          {[
            ["호출 성공", "B가 0.1 ETH를 받음", "비용 0.001 ETH"],
            ["호출 실패", "B의 잔액은 0 ETH", "시도 비용은 기록에서 확인"],
          ].map(([outcome, received, cost]) => (
            <div key={outcome}>
              <Down />
              <div className="rounded-lg border bg-background px-2 py-3">
                <p className="font-bold">{outcome}</p>
                <p>{received}</p>
                <p className="text-muted-foreground">{cost}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </VizFrame>
  );
}

const TRACE = [
  {
    label: "요청 확인",
    summary: "계정 A · 순번 7",
    note: "getUserOpHash는 체인과 검증 계약 정보를 7번 요청의 해시에 반영한다. B가 받을 금액은 0.1 ETH다.",
    call: "getUserOpHash",
    number: "7", sent: "0", deposit: "0.020",
  },
  {
    label: "검증",
    summary: "0.003 ETH 예약",
    note: "검증 과정에서 비용을 예약하고 다음 순번을 8로 올린다. 아직 B에게 돈은 가지 않았다. 거래 전체를 취소하면 두 변경도 사라진다.",
    call: "_validateAndUpdateNonce",
    number: "8 (잠정)", sent: "0", deposit: "0.017",
  },
  {
    label: "실행과 정산",
    summary: "0.002 ETH 환급",
    note: "A가 B에게 0.1 ETH를 보낸다. 정산할 때 예약액에서 실제 비용 0.001 ETH를 뺀 0.002 ETH를 예치금에 돌려준다.",
    call: "_executeUserOp",
    number: "8", sent: "0.1", deposit: "0.019",
  },
] as const;

export function EntryPointTraceViz() {
  return (
    <PqSceneShell
      roomForSteps
      eyebrow="EntryPoint.sol · 1c6b669"
      title="handleOps에서 검증이 끝나야 송금이 시작된다"
      description="7번 요청의 성공 사례를 코드에 대입했다. 첫 장면은 검증 중 요청을 식별하는 부분이다. 잔액과 예약액은 설명용 가정이다."
      ariaLabel="7번 요청의 순번과 수신 잔액, 예약액을 제외한 예치금이 달라지는 순서"
      scenes={TRACE}
      render={(active) => {
        const current = TRACE[active];
        return (
          <div className="space-y-4 text-sm">
            <ol>
              {TRACE.map(({ call, label }, index) => (
                <li key={call} aria-current={index === active ? "step" : undefined}>
                  {index > 0 && <Down />}
                  <div className={index === active
                    ? "rounded-lg border border-primary bg-background p-2 text-center font-bold text-primary"
                    : "rounded-lg border p-2 text-center"}>
                    <span>{label}</span>
                    <code className="block text-xs [overflow-wrap:anywhere]">{call}</code>
                  </div>
                </li>
              ))}
            </ol>
            <dl className="divide-y tabular-nums">
              {[
                ["다음 순번", current.number],
                ["B의 잔액", current.sent + " ETH"],
                ["예약액을 뺀 예치금", current.deposit + " ETH"],
              ].map(([name, value]) => (
                <div key={name} className="flex flex-wrap justify-between gap-x-3 py-1">
                  <dt>{name}</dt><dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        );
      }}
    />
  );
}
