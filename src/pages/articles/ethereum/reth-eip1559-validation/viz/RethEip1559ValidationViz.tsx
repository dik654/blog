import { StableSceneStack } from "@/components/viz/StableSceneStack";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["조건 고정", "기준값", "경로 대조", "경계 확인", "복구", "결정"] as const;
const NOTES = [
  "한 실행 번호에 Reth v2.8.1과 커밋 d763342…, Alloy EIPs와 Consensus v2.5.0을 기록한다. ChainSpec 요약값과 포크 시각, 부모 헤더와 거래도 보관한다.",
  "EIP-1559 명세와 기준 구현으로 예상 금액을 wei 단위까지 구한다. 목표보다 하나 적게, 같게, 하나 많이 쓴 경우와 최대 사용량, 낮은 기본 수수료와 거래 상한의 경계를 포함한다.",
  "같은 부모 블록과 계산 조건으로 후보 작성과 헤더 검증, 대기열 갱신 경로에서 구한 다음 기본 수수료를 대조한다. 한 곳만 맞으면 채택할 수 없다.",
  "런던 전환 전후와 체인별 계수, 잘못된 0, 큰 중간 곱을 확인한다. 가격 상한이 기본 수수료에 못 미칠 때의 처리와 영수증 정산을 비교해 첫 차이를 찾는다.",
  "헤더가 다르면 새 실행 파일과 ChainSpec의 배포를 멈춘다. 부모 블록과 계수, 계산 기록을 남겨 둔다. 이전 실행 파일과 설정으로 돌아가 같은 입력을 다시 실행한다.",
  "헤더와 거래, 영수증과 복구 결과가 일치할 때만 처리 비용을 비교한다. 아직 대상 환경의 측정값이 없어 제안 단계에 있다.",
] as const;

function Cell({
  title,
  body,
  tone = "plain",
  className = "",
}: {
  title: string;
  body: string;
  tone?: "plain" | "active" | "warn";
  className?: string;
}) {
  const toneClass =
    tone === "active"
      ? "border-primary text-primary"
      : tone === "warn"
        ? "border-amber-500/70 text-amber-700 dark:text-amber-300"
        : "border-border";
  return (
    <div className={`min-w-0 border bg-background p-3 ${toneClass} ${className}`}>
      <strong className="block break-keep text-xs">{title}</strong>
      <span className="mt-2 block break-keep text-[10px] leading-4 text-muted-foreground">
        {body}
      </span>
    </div>
  );
}

export default function RethEip1559ValidationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 7800, { loop: false });
  const active = scenes.active;
  return (
    <VizFrame
      className="scroll-mt-20"
      eyebrow="실무 경로 · EIP-1559 변경 검증"
      title="세 경로의 기본 수수료를 1 wei까지 대조한다"
      description="ChainSpec을 고정하고 블록 작성과 헤더 검증, 대기열 관리를 비교한다. 배포 여부를 정하기 전에 이전 버전으로 복구할 수 있는지도 확인한다."
      note="격리한 환경에서 진행할 시험 계획이다. 운영 노드의 성능과 복구 시간은 아직 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-eip1559-validation-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth EIP-1559 변경을 경계값과 여러 실행 경로에서 검증하고 복구하는 과정"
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
            <section key={label} className="mt-3 min-h-[22rem] border border-border bg-background p-3 sm:min-h-[18rem] sm:p-5">
              {step === 0 ? (
                <div className="grid min-h-[15rem] grid-cols-2 content-center gap-2 sm:grid-cols-3">
                  <Cell title="RETH" body="v2.8.1 · d763342…" tone="active" />
                  <Cell title="ALLOY" body="EIPs·Consensus v2.5.0" tone="active" />
                  <Cell title="CHAIN" body="설정 요약값·포크 시각·계수" />
                  <Cell title="PARENT" body="번호·해시·한도·사용량·기본료" />
                  <Cell title="TRANSACTION" body="유형·두 상한·가스 사용량" />
                  <Cell title="RUNTIME" body="빌드 기능·환경·실행 파일" />
                </div>
              ) : null}
              {step === 1 ? (
                <div className="grid min-h-[15rem] content-center gap-3">
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {[
                      ["TARGET−1", "감소 분기"],
                      ["TARGET", "값 유지"],
                      ["TARGET+1", "+1 wei 가능"],
                      ["2×TARGET", "상승 경계"],
                      ["USED 0", "하락 경계"],
                      ["큰 곱", "중간값 범위"],
                    ].map(([title, body], index) => (
                      <Cell key={title} title={title} body={body} tone={index === 2 ? "active" : "plain"} />
                    ))}
                  </div>
                  <p className="border-y border-primary/40 py-3 text-center text-xs font-bold text-primary">
                    예상 금액(wei)과 실제 팁, 소각액과 수령액
                  </p>
                </div>
              ) : null}
              {step === 2 ? (
                <div className="grid min-h-[15rem] content-center gap-3">
                  <div className="grid grid-cols-3 gap-px bg-border p-px">
                    <Cell title="PAYLOAD" body="다음 블록의 실행 환경에 넣을 가격" />
                    <Cell title="CONSENSUS" body="받은 헤더에서 기대하는 가격" />
                    <Cell title="TXPOOL" body="다음 블록의 예상 가격" />
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-border p-px">
                    <Cell title="같은 입력" body="부모·시각·ChainSpec" />
                    <Cell title="같은 결과" body="u64로 나타낸 wei" tone="active" />
                    <Cell title="서로 다른 역할" body="작성·검증·분류" />
                  </div>
                </div>
              ) : null}
              {step === 3 ? (
                <div className="grid min-h-[15rem] content-center gap-3">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <Cell title="FORK" body="런던 전환 직전과 전환 블록" tone="warn" />
                    <Cell title="PARAM" body="체인별 E·D·시각" />
                    <Cell title="INTEGER" body="낮은 가격과 큰 곱, 정수 버림" tone="warn" />
                    <Cell title="TX CAP" body="기본료 미만·동일·초과" />
                  </div>
                  <p className="border-y border-border py-3 text-center text-xs font-bold">
                    헤더와 영수증, 잔액에서 첫 차이가 나면 멈춘다.
                  </p>
                </div>
              ) : null}
              {step === 4 ? (
                <div className="grid min-h-[15rem] content-center gap-3">
                  <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-5">
                    {[
                      ["발견", "1 wei 차이·영수증 불일치"],
                      ["중지", "후보 배포"],
                      ["보존", "부모·계수·기록"],
                      ["복구", "실행 파일과 설정 복원"],
                      ["재확인", "모든 시험 자료 재실행"],
                    ].map(([title, body], index) => (
                      <Cell
                        key={title}
                        title={title}
                        body={body}
                        tone={index === 0 ? "warn" : index === 4 ? "active" : "plain"}
                        className={index === 4 ? "col-span-2 sm:col-span-1" : undefined}
                      />
                    ))}
                  </div>
                  <p className="text-center text-xs text-muted-foreground">
                    기준 체인의 헤더에 후보가 계산한 값을 덮어쓰지 않는다.
                  </p>
                </div>
              ) : null}
              {step === 5 ? (
                <div className="grid min-h-[15rem] content-center gap-3">
                  <div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">
                    <Cell title="HEADER" body="기본 수수료 일치" />
                    <Cell title="TRANSACTION" body="가격 조건과 팁 일치" />
                    <Cell title="ACCOUNTING" body="영수증과 잔액 일치" />
                    <Cell title="RECOVERY" body="복구 후 재실행 결과 일치" />
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-border p-px">
                    <Cell title="STATUS" body="proposed" />
                    <Cell title="채택" body="모든 검사 통과" tone="active" />
                    <Cell title="기각" body="1 wei 차이 한 건" tone="warn" />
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
          controlLabels={["조건", "기준값", "경로", "경계", "복구", "결정"]}
          playLabel="EIP-1559 검증 재생"
          className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
