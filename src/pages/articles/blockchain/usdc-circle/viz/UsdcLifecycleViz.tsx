import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "입금 확정",
  "발행",
  "출발지 소각",
  "서명",
  "목적지 발행",
  "상환 소각",
  "은행 지급",
  "공시·사업",
] as const;

type Ledger = {
  reserve: number;
  ethereum: number;
  base: number;
  issue: number;
  cctp: number;
  payout: number;
};

const SCENES: readonly {
  question: string;
  answer: string;
  owner: string;
  event: string;
  result: string;
  stillOpen: string;
  ledger: Ledger;
}[] = [
  {
    question: "100달러를 입금하면 곧바로 100 USDC가 생길까?",
    answer:
      "자격을 갖춘 Circle Mint 고객의 입금이 확정됐다. 준비금에 100이 들어왔지만 체인에는 아직 토큰이 없다.",
    owner: "은행 지급망 → 발행자 정산 장부",
    event: "100달러 정산",
    result: "발행 대기 100",
    stillOpen: "토큰을 발행할 체인과 주소가 남았다.",
    ledger: { reserve: 100, ethereum: 0, base: 0, issue: 100, cctp: 0, payout: 0 },
  },
  {
    question: "어느 지갑에서나 100 USDC를 만들 수 있을까?",
    answer:
      "권한을 받은 발행자만 가능하다. 일시 중지 여부와 차단 목록, 발행 한도를 확인하면 이더리움의 총공급량과 고객 잔액이 함께 100 늘어난다.",
    owner: "Circle 발행 담당자 → FiatToken 계약",
    event: "mint(customer, 100)",
    result: "이더리움 공급량 100",
    stillOpen: "계약이 거래소의 가격을 1달러로 고정하지 않는다.",
    ledger: { reserve: 100, ethereum: 100, base: 0, issue: 0, cctp: 0, payout: 0 },
  },
  {
    question: "25 USDC를 베이스로 보낼 때 준비금도 움직일까?",
    answer:
      "CCTP는 이더리움에서 공식 USDC 25를 소각한다. 목적지와 수령인, 수량과 수수료, 확정 수준을 담은 메시지를 만들고 준비금 100은 그대로 둔다.",
    owner: "출발지 TokenMessengerV2",
    event: "depositForBurn(25, Base, recipient)",
    result: "이더리움 75 · CCTP 대기 25",
    stillOpen: "출발지에서 소각해도 베이스의 잔액은 아직 그대로다.",
    ledger: { reserve: 100, ethereum: 75, base: 0, issue: 0, cctp: 25, payout: 0 },
  },
  {
    question: "Iris의 서명은 준비금 100을 확인한 기록일까?",
    answer:
      "Iris는 특정 소각 메시지가 요청한 확인 단계에 이르렀을 때 서명한다. 월간 준비금 인증과는 확인하는 대상이 다르다.",
    owner: "Circle의 서명 서비스 Iris",
    event: "sign(message, executed finality)",
    result: "목적지에서 확인할 메시지와 서명",
    stillOpen: "목적지 계약에 서명을 제출하고 nonce와 도메인을 확인해야 한다.",
    ledger: { reserve: 100, ethereum: 75, base: 0, issue: 0, cctp: 25, payout: 0 },
  },
  {
    question: "서명한 메시지가 두 번 도착하면 베이스에 50이 생길까?",
    answer:
      "목적지에서 서명과 도메인, 호출자와 버전, nonce 사용 여부를 확인한다. 이미 쓴 nonce는 다시 쓸 수 없어 검사를 마친 25만 발행된다.",
    owner: "목적지 MessageTransmitterV2 → TokenMessengerV2",
    event: "receiveMessage(message, attestation)",
    result: "이더리움 75 · 베이스 25",
    stillOpen: "토큰을 받은 앱의 후속 동작은 따로 검토한다.",
    ledger: { reserve: 100, ethereum: 75, base: 25, issue: 0, cctp: 0, payout: 0 },
  },
  {
    question: "이더리움에서 40 USDC를 소각하면 은행에 40달러가 들어왔을까?",
    answer:
      "상환용 소각으로 유통량은 40 줄었다. 은행이 지급하기 전까지는 고객에게 지급할 40을 따로 기록한다.",
    owner: "Circle Mint 상환 장부 → FiatToken 소각",
    event: "burn(40)",
    result: "이더리움 35 · 지급 대기 40",
    stillOpen: "은행과 계정 상태, 규제 요건을 확인하고 달러를 지급해야 한다.",
    ledger: { reserve: 100, ethereum: 35, base: 25, issue: 0, cctp: 0, payout: 40 },
  },
  {
    question: "상환은 언제 끝날까?",
    answer:
      "고객 계좌에 입금된 기록을 확인해야 끝난다. 이 사례에서 준비금은 100에서 60으로 줄고 지급 대기액은 40에서 0이 된다. 체인에는 이더리움 35와 베이스 25가 남는다.",
    owner: "발행자 자금 담당자 → 제휴 은행 → 고객 은행",
    event: "40달러 지급",
    result: "준비금 60 · 공급량 합계 60",
    stillOpen: "이 한 건으로 모든 보유자의 즉시 상환이나 시장 가격 1달러가 보장되지는 않는다.",
    ledger: { reserve: 60, ethereum: 35, base: 25, issue: 0, cctp: 0, payout: 0 },
  },
  {
    question: "USDC 전체를 볼 때는 무엇을 대조할까?",
    answer:
      "같은 시점의 체인별 유통량과 준비금 보고서를 대조한다. 직접 상환 자격과 지급 대기, CCTP 메시지와 관리 권한도 살핀다. Circle은 준비금 운용으로 수익을 얻고 그중 상당액을 유통과 거래에 쓴다.",
    owner: "발행자 공시 담당자와 회계사, 체인 자료 수집자와 운영자",
    event: "같은 시점의 장부 대조",
    result: "준비금과 이동, 지급과 사업 실적을 따로 검증",
    stillOpen: "월간 인증은 실시간 내역이나 시장 가격, 모든 보유자의 Circle 계정을 보장하지 않는다.",
    ledger: { reserve: 60, ethereum: 35, base: 25, issue: 0, cctp: 0, payout: 0 },
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) =>
    `${LABELS[index]}. ${scene.question} ${scene.answer} ${scene.result}.`,
);

const LEDGER_LABELS: readonly [keyof Ledger, string][] = [
  ["reserve", "예시 준비금"],
  ["ethereum", "이더리움 공급량"],
  ["base", "베이스 공급량"],
  ["issue", "발행 대기"],
  ["cctp", "CCTP 대기"],
  ["payout", "은행 지급 대기"],
] as const;

export default function UsdcLifecycleViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9800, { loop: false });
  const scene = SCENES[scenes.active];
  const tracked =
    scene.ledger.ethereum +
    scene.ledger.base +
    scene.ledger.issue +
    scene.ledger.cctp +
    scene.ledger.payout;

  return (
    <VizFrame
      eyebrow="한 고객의 100달러를 끝까지 추적"
      title="100달러를 입금한 뒤 두 체인과 은행에 얼마가 남을까?"
      description="공급량이 바뀔 때 발행 대기, CCTP 메시지, 은행 지급 대기 기록도 함께 본다."
      note="100·25·40과 이더리움에서 베이스로 옮기는 경로는 예시다. 수수료는 0으로 둔다. 추적 금액은 이해를 돕는 값이며 Circle의 공식 회계나 준비금 인증 기준과는 다르다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="USDC 100달러 원장 이동 탐색기"
      >
        <div data-viz-live-only className="space-y-4">
          <div
            data-viz-scene-stage
            className="min-h-[39rem] space-y-3 sm:min-h-[34rem] xl:min-h-[31rem]"
          >
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-4 xl:grid-cols-8">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`min-w-0 border px-1 py-2 text-center text-xs font-black leading-4 ${
                    index === scenes.active
                      ? "border-primary bg-primary/10"
                      : index < scenes.active
                        ? "border-foreground/30 bg-background"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.25fr)_minmax(14rem,0.75fr)]">
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-black text-primary">
                  처리 단계 · {LABELS[scenes.active]}
                </p>
                <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">
                  {scene.question}
                </h4>
                <p className="mt-3 break-keep text-xs leading-6 text-muted-foreground">
                  {scene.answer}
                </p>
              </article>
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-bold text-muted-foreground">
                  담당자와 계약
                </p>
                <p className="mt-2 break-words border-l-2 border-primary pl-3 text-xs font-black leading-5">
                  {scene.owner}
                </p>
                <p className="mt-4 text-xs font-bold text-muted-foreground">
                  실제 사건
                </p>
                <p className="mt-2 [overflow-wrap:anywhere] font-mono text-xs font-black leading-5 sm:text-xs">
                  {scene.event}
                </p>
              </article>
            </div>

            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {LEDGER_LABELS.map(([key, label]) => (
                <article key={key} className="min-w-0 border border-border bg-background p-2.5">
                  <p className="break-keep text-xs font-bold leading-4 text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-1 font-mono text-sm font-black tabular-nums">
                    {scene.ledger[key]}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-2">
              <article className="min-w-0 border border-primary/60 bg-background p-3">
                <p className="text-xs font-bold text-muted-foreground">추적 금액</p>
                <p className="mt-1 font-mono text-sm font-black">{tracked}</p>
                <p className="mt-1 break-keep text-xs leading-4 text-muted-foreground">
                  공급량과 세 대기량의 합
                </p>
              </article>
              <article className="min-w-0 border border-amber-500/50 bg-amber-500/5 p-3">
                <p className="text-xs font-bold text-muted-foreground">추가로 확인할 점</p>
                <p className="mt-1 break-keep text-xs font-black leading-4 sm:leading-5">
                  {scene.stillOpen}
                </p>
              </article>
            </div>

            <p className="break-keep border-l-2 border-primary pl-3 text-xs font-black leading-5">
              처리 결과 · {scene.result}
            </p>
          </div>

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="USDC 100달러 경로 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
