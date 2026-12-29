import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "다섯 행",
  "선택·집계",
  "검증 기록",
  "8칸 확장",
  "합 검사",
  "한 점 평가",
  "열기",
  "검증 범위",
] as const;

const SCENES = [
  {
    question: "어떤 조회의 결과를 확인할까?",
    answer: "공식 시험에 쓰인 다섯 행에서 b=99인 앞 네 행을 고른다. 이 행들의 c를 더하면 410이고 행 수는 4다.",
    state: "WHERE b=99 → SUM(c)=410 · COUNT(*)=4",
    confirmed: "반환한 결과 표에 담긴 〈410,4〉가 맞는지 확인한다.",
    next: "다섯 행에서 어떻게 410과 4가 나올까?",
    phase: 0,
  },
  {
    question: "WHERE와 SUM, COUNT를 어떻게 함께 나타낼까?",
    answer: "각 행의 b가 99이면 1, 그 외에는 0을 표시한다. 표시와 c를 곱해 더하면 410이고 표시만 더하면 4다.",
    state: "s=[1,1,1,1,0] · Σ(s·c)=410 · Σs=4",
    confirmed: "선택 조건과 집계 결과를 같은 행의 표시로 연결한다.",
    next: "어떤 쿼리와 결과를 대조했는지 어떻게 기록할까?",
    phase: 1,
  },
  {
    question: "증명자는 질문값을 받기 전에 무엇을 고정할까?",
    answer: "설정 해시와 직렬화한 계획, 결과, 각 표의 길이와 참조 열의 커밋먼트, 시작 행과 라운드 메시지를 차례로 기록한다.",
    state: "setup → plan → result → lengths → column commitments → messages",
    confirmed: "이 구현은 필요한 열의 커밋먼트와 길이를 검증 기록에 직접 담는다.",
    next: "다섯 행을 검사할 때 왜 세 변수를 쓸까?",
    phase: 2,
  },
  {
    question: "다섯 행을 왜 여덟 칸에 놓을까?",
    answer: "서로 다른 다섯 칸을 가리키려면 3비트가 필요하다. 2³=8칸 중 끝 세 칸은 길이 표시를 보고 실제 행에서 제외한다.",
    state: "5 rows → ceil(log₂5)=3 variables → 8 Boolean vertices",
    confirmed: "표의 길이도 검증 대상이다. 빈자리는 실제 데이터로 세지 않는다.",
    next: "여덟 칸을 모두 보내지 않고 합을 어떻게 확인할까?",
    phase: 3,
  },
  {
    question: "합 검사는 어떻게 한 점까지 줄어들까?",
    answer: "세 라운드에 걸쳐 변수 하나씩을 검증자의 질문값으로 고정한다. 라운드마다 일변수 다항식의 합이 앞서 확인한 값과 맞아야 한다. 마지막에는 한 점의 값만 남는다.",
    state: "cube sum → r₁ → r₂ → r₃ → claim at r=(r₁,r₂,r₃)",
    confirmed: "임의로 정한 점에서 대조하면 모든 행을 열지 않고도 잘못된 합을 높은 확률로 가려낼 수 있다.",
    next: "그 점의 값이 원래 열에서 나온 것인지 어떻게 확인할까?",
    phase: 4,
  },
  {
    question: "한 점에서 무엇을 다시 계산할까?",
    answer: "검증자는 계획을 그 점에서 다시 평가한다. 반환 결과의 MLE 평가값이 맞는지, 합 검사 관계를 다시 구성한 결과가 마지막 주장과 일치하는지 따로 확인한다.",
    state: "plan_eval(r)=result_eval(r) · sumcheck_eval(r)=expected_eval(r)",
    confirmed: "반환 결과와 합 검사에는 각각 대조할 값이 있다.",
    next: "평가값이 처음 정한 열과 맞는지 어떻게 확인할까?",
    phase: 5,
  },
  {
    question: "마지막 검사에는 꼭 Dory를 써야 할까?",
    answer: "QueryProof는 CommitmentEvaluationProof라는 공통 인터페이스를 쓴다. Dory, HyperKZG, 내적 계열처럼 이 인터페이스를 구현한 방식으로 여러 평가값을 한 번에 검사할 수 있다.",
    state: "QueryProof<CP> · CP::new(...) · CP.verify_batched_proof(...) ",
    confirmed: "Dory는 열의 평가값을 확인할 수 있는 여러 선택지 중 하나다.",
    next: "앱이 별도로 확인해야 하는 것은 무엇일까?",
    phase: 6,
  },
  {
    question: "검증에 성공하면 최신 데이터와 모든 SQL 의미가 보장될까?",
    answer: "검증은 같은 계획과 결과, 길이, 커밋먼트, 설정을 전제로 한다. 최신 사본 선택, 커밋먼트 배포, 지원 문법, 비공개 여부와 데이터 가용성은 앱에서 살핀다.",
    state: "cryptographic validity ≠ freshness · availability · universal SQL · automatic ZK",
    confirmed: "검증의 범위는 외부에서 받은 커밋먼트와 데이터 정책에 따라 달라진다.",
    next: "배포 시 코드와 지원 문법, 오류 검사와 비용을 어떻게 관리할까?",
    phase: 7,
  },
] as const;

const NOTES = SCENES.map(
  (scene, index) => `${LABELS[index]}. ${scene.question} ${scene.answer} ${scene.confirmed}`,
);

const ROWS = [
  ["0", "99", "101", "1", "101"],
  ["1", "99", "102", "1", "102"],
  ["2", "99", "103", "1", "103"],
  ["3", "99", "104", "1", "104"],
  ["4", "0", "105", "0", "0"],
] as const;

const TRANSCRIPT = ["설정", "계획", "결과", "길이", "열", "메시지"] as const;
const CHECKS = ["결과 MLE", "합 검사", "열기"] as const;

export default function ProofSQLFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 9000, { loop: false });

  return (
    <VizFrame
      eyebrow="공식 집계 시험 · 5행"
      title="다섯 행에서 구한 합계 410과 행 수 4를 확인한다"
      description="같은 다섯 행으로 선택 표시와 검증 기록, 3라운드 합 검사, 커밋먼트를 여는 방식과 앱의 정책을 살펴본다."
      note="숫자와 쿼리는 sxt-proof-of-sql의 커밋 f28544df에 있는 aggregate_exec_test.rs에서 가져왔다. Σ(sᵢcᵢ)는 SQL의 뜻을 설명하는 식이다. 실제로는 집계 열을 beta로 묶은 ZeroSum 부분 다항식을 쓴다."
      documentFlow
      canvasClassName="p-3 sm:p-6"
    >
      <div
        id={scenes.playbackId}
        tabIndex={0}
        onKeyDown={scenes.onKeyDown}
        aria-label="Proof of SQL 여덟 장면 탐색기"
        className="outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div data-viz-live-only className="space-y-4">
          <StableSceneStack
            active={scenes.active}
            scenes={SCENES.map((scene, activeIndex) => (
              <div key={scene.phase} className="min-w-0 space-y-4 [overflow-wrap:anywhere]">
            <div className="grid grid-cols-4 gap-1.5 lg:grid-cols-8">
              {LABELS.map((label, index) => (
                <div
                  key={label}
                  className={`min-w-0 border px-1 py-2 text-center text-xs font-black ${
                    index === activeIndex
                      ? "border-primary bg-primary/10"
                      : index < activeIndex
                        ? "border-foreground/25 bg-background"
                        : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {index + 1}. {label}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.45fr)_minmax(15rem,0.55fr)]">
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-black text-primary">질문 · {LABELS[activeIndex]}</p>
                <h4 className="mt-2 break-keep text-base font-black leading-6 sm:text-lg">{scene.question}</h4>
                <p className="mt-2 break-keep text-xs leading-6 text-muted-foreground">{scene.answer}</p>
              </article>
              <article className="min-w-0 bg-background p-4 sm:p-5">
                <p className="text-xs font-bold text-muted-foreground">이 장면의 상태</p>
                <p className="mt-2 break-words font-mono text-xs font-black leading-5">{scene.state}</p>
              </article>
            </div>

            <div className="grid gap-px bg-border p-px lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-primary">같은 다섯 행을 끝까지 유지</p>
                <div className="mt-3 overflow-hidden border border-border">
                  <div className="grid grid-cols-5 bg-muted/30 text-center text-xs font-black text-muted-foreground">
                    {["행", "b", "c", "s", "s·c"].map((cell) => <div key={cell} className="px-0.5 py-1.5 sm:px-1.5">{cell}</div>)}
                  </div>
                  {ROWS.map((row) => (
                    <div key={row[0]} className="grid grid-cols-5 border-t border-border text-center font-mono text-xs">
                      {row.map((cell, index) => (
                        <div key={`${row[0]}-${index}`} className={`px-0.5 py-1.5 sm:px-1.5 ${scene.phase >= 1 && index >= 3 ? "bg-primary/[0.05] font-black" : ""}`}>{cell}</div>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 text-center text-xs font-black">
                  <div className="border border-border p-2">SUM(c) = 410</div>
                  <div className="border border-border p-2">COUNT(*) = 4</div>
                </div>
              </article>

              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-primary">5행과 8칸을 구별</p>
                <div className="mt-3 grid grid-cols-4 gap-1 sm:grid-cols-8 lg:grid-cols-4 xl:grid-cols-8">
                  {Array.from({ length: 8 }, (_, index) => (
                    <div
                      key={index}
                      className={`min-w-0 border p-2 text-center font-mono text-xs font-black ${
                        index < 5 ? "border-primary/50 bg-primary/[0.05]" : "border-dashed border-border text-muted-foreground"
                      }`}
                    >
                      {index < 5 ? `row ${index}` : "pad"}
                    </div>
                  ))}
                </div>
                <p className="mt-3 break-keep text-xs leading-5 text-muted-foreground">
                  {scene.phase >= 3 ? "변수 3개가 8칸의 주소를 정한다. 길이 5를 나타내는 표시가 끝의 빈자리를 구분한다." : "행 수가 2의 거듭제곱이 아닐 때도 같은 다항식 공간을 쓴다."}
                </p>
              </article>
            </div>

            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-primary">검증 기록의 순서</p>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {TRANSCRIPT.map((item, index) => (
                    <div key={item} className={`min-w-0 border p-2 text-center text-xs font-black ${scene.phase >= 2 && index <= Math.min(scene.phase + 2, 5) ? "border-primary/55 bg-primary/[0.05]" : "border-border"}`}>
                      {index + 1}. {item}
                    </div>
                  ))}
                </div>
              </article>
              <article className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-primary">검증자가 대조하는 세 가지</p>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {CHECKS.map((item, index) => (
                    <div key={item} className={`min-w-0 border p-2 text-center text-xs font-black ${scene.phase >= 5 + index ? "border-emerald-500/55 bg-emerald-500/[0.05]" : "border-border"}`}>
                      {index + 1}. {item}
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <div className="grid gap-px bg-border p-px sm:grid-cols-2">
              <article className="bg-background p-4">
                <p className="text-xs font-bold text-primary">새로 확정된 결과</p>
                <p className="mt-2 break-keep text-xs font-semibold leading-5">{scene.confirmed}</p>
              </article>
              <article className="bg-background p-4">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-300">다음 질문</p>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{scene.next}</p>
              </article>
            </div>
              </div>
            ))}
          />

          <AnimatedSceneControls
            {...scenes}
            labels={LABELS}
            controlLabels={LABELS}
            playLabel="Proof of SQL 검증 경로 재생"
            compact
          />
        </div>
        <StaticSceneList labels={LABELS} notes={NOTES} />
      </div>
    </VizFrame>
  );
}
