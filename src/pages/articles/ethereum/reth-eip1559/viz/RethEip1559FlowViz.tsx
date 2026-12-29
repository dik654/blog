import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "지난 블록",
  "목표",
  "기본료",
  "거래 상한",
  "정산",
  "구현",
] as const;

const NOTES = [
  "지난 블록의 가스 한도는 30,000,000, 사용량은 18,000,000이다. 가스당 기본 수수료는 20 gwei다. Alice는 가격 상한을 40 gwei, 팁 상한을 3 gwei로 잡았다.",
  "메인넷의 탄력 계수는 2다. 가스 한도를 2로 나누면 목표는 15,000,000이 된다. 지난 블록은 목표보다 3,000,000, 곧 20% 더 썼다.",
  "20%를 8로 나누면 2.5%다. 20 gwei의 2.5%인 0.5 gwei를 더하면 다음 블록의 기본 수수료는 20.5 gwei다.",
  "가격 상한 40 gwei에서 20.5 gwei를 빼면 19.5 gwei가 남는다. 팁 상한 3 gwei가 이보다 작으므로 실제 팁은 가스당 3 gwei다.",
  "실제 가스 사용량은 25,000이다. 512,500 gwei를 소각하고 75,000 gwei는 수령 주소로 보낸다. Alice가 낸 실행 수수료는 587,500 gwei, 곧 0.0005875 ETH다.",
  "Reth의 ChainSpec은 시각에 맞는 계수를 고르고 Alloy는 정수로 계산한다. 후보 작성, 헤더 검증, 대기열 분류에 같은 가격을 쓰지만 계수의 기준 시각과 상태를 관리하는 곳은 다르다.",
] as const;

function Cell({
  title,
  value,
  detail,
  tone = "plain",
  className = "",
}: {
  title: string;
  value: string;
  detail: string;
  tone?: "plain" | "active" | "burn";
  className?: string;
}) {
  const toneClass =
    tone === "active"
      ? "border-primary text-primary"
      : tone === "burn"
        ? "border-amber-500/70 text-amber-700 dark:text-amber-300"
        : "border-border";
  return (
    <div className={`min-w-0 border bg-background p-3 sm:p-4 ${toneClass} ${className}`}>
      <span className="block text-[9px] font-black tracking-[0.12em] text-muted-foreground">
        {title}
      </span>
      <strong className="mt-2 block break-keep text-sm leading-5 sm:text-base">
        {value}
      </strong>
      <span className="mt-2 block break-keep text-[10px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">
        {detail}
      </span>
    </div>
  );
}

function Equation({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-y border-primary/40 py-3 text-center font-mono text-xs font-bold leading-6 text-primary sm:text-sm">
      {children}
    </p>
  );
}

export default function RethEip1559FlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7800, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      className="scroll-mt-20"
      eyebrow="개념 경로 · 한 거래의 가격과 정산"
      title="지난 블록의 사용량으로 Alice가 낼 금액을 구한다"
      description="헤더에서 기본 수수료를 구하고 거래 상한을 적용한 뒤 소각액과 팁을 나눈다. 마지막에는 각 값을 구하는 코드를 확인한다."
      note="30M과 18M, 20 gwei와 가스 25,000은 예시로 정한 값이다. 현재 네트워크와 다를 수 있다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-eip1559-scene={active}
        tabIndex={0}
        role="group"
        aria-label="EIP-1559에서 부모 블록의 가스 사용량으로 다음 기본 수수료를 정하고 거래 수수료를 나누는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">
          {SCENES.map((label, index) => (
            <div
              key={label}
              className={`min-w-0 bg-background px-2 py-2.5 ${
                index === active ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              <span
                className={`mb-2 block h-1 w-7 ${
                  index === active
                    ? "bg-primary"
                    : index < active
                      ? "bg-primary/35"
                      : "bg-border"
                }`}
              />
              <span className="font-mono text-[9px] font-black">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong className="mt-1 block break-keep text-[11px] leading-4">
                {label}
              </strong>
            </div>
          ))}
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[24rem] border border-border bg-background p-3 sm:min-h-[20rem] sm:p-5">
              {step === 0 ? (
                <div className="grid min-h-[17rem] content-center gap-3 sm:grid-cols-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Cell title="PARENT LIMIT" value="30,000,000" detail="가스 한도" />
                    <Cell title="PARENT USED" value="18,000,000" detail="실제 사용량" tone="active" />
                    <Cell title="PARENT BASE" value="20 gwei" detail="다음 계산의 입력" />
                    <Cell title="CHAIN PARAM" value="E=2 · D=8" detail="메인넷 예시" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Cell title="ALICE MAX" value="40 gwei" detail="총 가격 상한" />
                    <Cell title="ALICE TIP" value="3 gwei" detail="팁 상한" />
                    <Cell title="ACTUAL GAS" value="25,000" detail="영수증에서 확인" />
                    <Cell title="QUESTION" value="얼마를 낼까?" detail="다음 블록" tone="active" />
                  </div>
                </div>
              ) : null}

              {step === 1 ? (
                <div className="grid min-h-[17rem] content-center gap-4">
                  <div className="grid grid-cols-3 gap-2">
                    <Cell title="LIMIT" value="30M" detail="부모 블록 헤더" />
                    <Cell title="ELASTICITY" value="÷ 2" detail="ChainSpec" />
                    <Cell title="TARGET" value="15M gas" detail="유지 기준" tone="active" />
                  </div>
                  <Equation>18M − 15M = 3M · 목표보다 20% 초과</Equation>
                  <p className="text-center text-xs leading-5 text-muted-foreground">
                    지금 대기 중인 거래 수나 Alice의 가격 상한은 계산에 넣지 않는다.
                  </p>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid min-h-[17rem] content-center gap-4">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <Cell title="OVER TARGET" value="20%" detail="3M ÷ 15M" />
                    <Cell title="DENOMINATOR" value="÷ 8" detail="변화 완화" />
                    <Cell title="CHANGE" value="+2.5%" detail="0.5 gwei" tone="active" />
                    <Cell title="NEXT BASE" value="20.5 gwei" detail="다음 헤더" tone="active" />
                  </div>
                  <Equation>20 gwei × 3M ÷ 15M ÷ 8 = 0.5 gwei</Equation>
                  <p className="text-center text-xs leading-5 text-muted-foreground">
                    정수 wei로 계산한다. 올릴 때 증가분이 0으로 떨어지면 1 wei를 더한다.
                  </p>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="grid min-h-[17rem] content-center gap-4">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <Cell title="MAX FEE" value="40" detail="gwei/gas" />
                    <Cell title="BASE FEE" value="−20.5" detail="기본 수수료" />
                    <Cell title="REMAINING CAP" value="19.5" detail="팁으로 쓸 수 있는 금액" />
                    <Cell title="EFFECTIVE TIP" value="min(3, 19.5) = 3" detail="gwei/gas" tone="active" />
                  </div>
                  <Equation>실제 팁 = min(팁 상한, 가격 상한 − 기본 수수료)</Equation>
                  <p className="text-center text-xs leading-5 text-muted-foreground">
                    가격 상한이 기본 수수료보다 작으면 이 블록에서 실행할 수 없다.
                  </p>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="grid min-h-[17rem] content-center gap-4">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <Cell title="BURN" value="20.5 × 25,000" detail="512,500 gwei" tone="burn" />
                    <Cell title="BENEFICIARY" value="3 × 25,000" detail="75,000 gwei" tone="active" />
                    <Cell title="ALICE TOTAL" value="587,500 gwei" detail="0.0005875 ETH" />
                  </div>
                  <Equation>사용량 × (기본 수수료 + 실제 팁)</Equation>
                  <p className="text-center text-xs leading-5 text-muted-foreground">
                    한도와 상한은 여기서 쓰지 않는다. 영수증으로 확인한 실제 사용량에 실제 가격을 곱한다.
                  </p>
                </div>
              ) : null}

              {step === 5 ? (
                <div className="grid min-h-[17rem] content-center gap-3">
                  <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-5">
                    <Cell title="CHAIN SPEC" value="계수 선택" detail="시각과 포크" />
                    <Cell title="ALLOY" value="정수 계산" detail="기본료와 팁" tone="active" />
                    <Cell title="PAYLOAD" value="후보 작성" detail="다음 실행 환경" />
                    <Cell title="CONSENSUS" value="헤더 검증" detail="계산값과 대조" />
                    <Cell
                      title="TXPOOL"
                      value="수수료로 분류"
                      detail="예상 기본료"
                      className="col-span-2 sm:col-span-1"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-border p-px">
                    <Cell title="정본" value="채택한 헤더" detail="합의 상태" />
                    <Cell title="계산 담당" value="ChainSpec + Alloy" detail="공통 함수" tone="active" />
                    <Cell title="적용 경로" value="작성·검증·분류" detail="각자 관리" />
                  </div>
                </div>
              ) : null}
            </section>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={NOTES.map((note, index) => (
            index === active
              ? <p key={index} data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
              : <p key={index} className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
          ))}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["지난 블록", "목표", "Base", "Cap", "정산", "구현"]}
          playLabel="EIP-1559 계산 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
