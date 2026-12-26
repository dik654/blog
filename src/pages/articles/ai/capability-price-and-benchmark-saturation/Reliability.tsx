import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BENCHMARK_FLAW_SHORT } from "./viz/flaw.shorts";
import { CAP_SMALL_SHORT, CAP_HORIZON_SHORT, CAP_BUDGET_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: small-beats-large(5절) → saturation(6절) → horizon(7절) → budget(8절). 숫자는 ../capability-price-and-benchmark-saturation.tsx 머리 주석. */
export default function Reliability() {
  return (
    <>
      <section id="small-beats-large" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 1B 모델이 405B를 넘었다는 보고는 어떤 조건이었나</h2>
        <ShortExplainer spec={CAP_SMALL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 점수를 더 싸게 내는 길이 모델을 새로 만드는 것만은 아니다. 한 연구는 후보 풀이를 많이 뽑고 별도의 채점 모델로 고르는 방식으로 작은 모델이 훨씬 큰 모델을 넘는다고 보고했는데, 후보를 뽑고 고르는 방법은 <Link to="/cs/ai/search-based-reasoning-and-test-time-compute">검색 기반 추론 글</Link>이 다루므로 여기서는 보고된 표를 조건과 함께 읽는다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 1B 대 405B, 표 한 줄씩"
          question="1B 모델이 405B 모델을 넘었다는 문장은 어떤 조건에서, 어떤 과제에서 성립했을까?"
          scope="수학 문제 500개(MATH-500)와 올림피아드급 문제 한 해분(AIME24)에서 저자가 보고한 정답률이다. 큰 모델은 풀이를 한 번 쓰는 방식, 작은 모델은 후보를 늘려 고르는 방식이다. 표 값은 요약 도구를 거쳐 읽었다."
          steps={[
            { label: "큰 모델", expression: "405B, 풀이 한 번", result: "71.4", reason: "MATH-500 기준선이다." },
            { label: "작은 모델, 기본 예산", expression: "66.2 − 71.4", result: "−5.2", reason: "후보를 많이 늘리지 않은 기본 예산에서는 작은 모델이 진다." },
            { label: "작은 모델, 후보 512 예산", expression: "72.2 − 71.4", result: "+0.8", reason: "예산을 크게 키우면 근소하게 넘는다. 넘는다는 문장은 이 한 칸에서 나온다." },
            { label: "어려운 문제", expression: "10.0 − 23.3", result: "−13.3", reason: "AIME24에서는 같은 예산에서도 작은 모델이 크게 진다." },
            { label: "향상 폭 검산", expression: "(66.2 − 26.0) ÷ 26.0", result: "1.546", reason: "풀이 한 번의 26.0에서 66.2로 154.6퍼센트 올랐다는 저자의 표 5 문장과 맞는다." },
          ]}
          conclusion="1B가 405B를 넘은 칸은 쉬운 과제에서 예산을 크게 늘린 한 칸이고, 어려운 문제에서는 지거나 크게 뒤집힌다. 채점 모델이 따로 필요하다는 비용도 이 표에는 들어 있지 않다."
          caveats={[
            "저자는 채점 모델이 풀이를 낸 모델이 바뀌면 일반화가 어렵다고 적었고, 수학 외 영역(코딩, 화학)은 한계로 남겼다.",
            "총 연산량이 100~1000배 적다는 저자 계산(3B 모델 1.62e23 대 405B 3.65e25)은 저자가 센 방식이고, 이 글에서 다시 계산하지 않았다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 "작은 모델이 큰 모델을 넘는다"는 문장은 가격 하락 추세와 달리 과제의 난이도와 채점 모델에 매인 조건부 결과다. 내 과제가 쉬운 쪽인지는 내 평가 세트로 재야 한다.
          </p>
        </div>
      </section>

      <section id="saturation" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 점수 자체가 낡을 때: 공개된 문항과 채점 결함</h2>
        <ShortExplainer spec={BENCHMARK_FLAW_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가격 문턱도 과제당 비용도 결국 벤치마크 점수 위에 세워져 있어서, 점수가 낡으면 그 위의 숫자가 같이 흔들린다. 공개 저장소의 실제 이슈 500개로 만든 대표 코딩 벤치마크가 그 사례다.
          </p>
          <p className="leading-7">
            2026년 2월에 한 모델 공급자가 자체 감사를 공개했고, 2026년 9월 3일 독립 평가 기관이 이 벤치마크에 "결함(Flawed)" 등급을 매겼다. 이유는 문제와 정답이 전부 공개돼 모델이 학습 중에 보았을 수 있다는 점과, 정답 풀이를 오답으로 세는 시험이 있다는 점이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 감사한 일부에서 전체의 하한으로"
          question="500문항 중 27.6퍼센트를 감사해 그 59.4퍼센트에서 시험 결함이 나왔다면 전체에서는 몇 퍼센트가 하한일까?"
          scope="공급자 감사(2026-02-23)가 공개한 비율을 독립 평가 기관의 검토(2026-09-03)가 인용한 값이다. 문항 수는 비율에 500을 곱한 반올림이다."
          steps={[
            { label: "감사한 문항", expression: "500 × 0.276", result: "138문항", reason: "감사가 닿은 범위다." },
            { label: "결함 문항", expression: "138 × 0.594", result: "약 82문항", reason: "정답 풀이를 오답으로 세는 시험이 있던 문항이다." },
            { label: "전체의 하한", expression: "82 ÷ 500", result: "16.4퍼센트", reason: "감사하지 않은 362문항은 하나도 결함이 없다고 놓은 값이라 하한이다." },
            { label: "정직한 점수의 상한", expression: "100 − 16.4", result: "83.6", reason: "그 문항의 정답 풀이가 전부 거부된다고 가정한 설명용 산술이다. 실제로는 일부만 거부된다." },
          ]}
          conclusion="감사하지 않은 문항을 빼고도 16.4퍼센트라서, 독립 평가 기관이 20퍼센트를 넘는 문항에 채점 문제가 있다고 본 판단과 어긋나지 않는다."
          caveats={[
            "상한 83.6은 이 글의 산술이고 기관이 낸 수치가 아니다. 채점을 우회하면 만점이 가능하다는 보고도 같은 검토에 있다.",
            "후속 벤치마크의 채점 결함 보도와 한 평가 기관이 포화를 이유로 보관 처리했다는 이야기는 1차 자료를 열지 못해 쓰지 않았다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            점수의 일반적인 쓰임과 지표를 고르는 기준은 <Link to="/cs/ai/llm-evaluation-criteria-and-methods">LLM 평가 기준 글</Link>이 다룬다. 여기서 남기는 것은 가격을 재는 점수가 공개된 문항 위에 있으면 문턱을 넘은 모델의 값이 능력이 아니라 기억의 값일 수 있다는 점이다. 앞 글에서 본 저자들의 한계 목록에도 같은 걱정이 있었다.
          </p>
        </div>
      </section>

      <section id="horizon" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 문항 점수 대신 과제의 길이로 재면</h2>
        <ShortExplainer spec={CAP_HORIZON_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            대안 하나는 점수 대신 "사람이 얼마나 걸리는 과제를 절반의 확률로 해내는가"로 재는 것이다. 한 연구 기관이 2025년 3월에 제안했고 당시 최상위 모델이 약 50분, 2019년 이후 약 7개월마다 두 배라고 보고했다(저자 평가, 초록).
          </p>
          <p className="leading-7">
            7개월마다 두 배가 이어진다고 단순히 늘리면 한 해에 2의 12/7제곱 약 3.3배, 두 해에 약 10.8배다. 다만 이 외삽이 이어질지는 알 수 없고, 같은 기관이 운영하는 안내 페이지(2026-12-25 확인, 더 이상 갱신하지 않는다고 적혀 있음)가 단서를 직접 붙여 두었다.
          </p>
          <p className="leading-7">
            이 길이는 에이전트가 일한 시간이 아니라 과제의 난이도를 사람의 시간으로 옮긴 값이다. 기준이 되는 사람은 맥락이 적고, 과제는 주로 소프트웨어·기계학습·보안이며 채점이 자동으로 되는 깨끗한 것들이다. 16시간을 넘는 측정은 믿기 어렵다고 적혀 있고 99퍼센트 신뢰의 길이는 보고하지 않는다.
          </p>
          <p className="leading-7">
            50퍼센트라는 말도 비용으로 옮겨야 한다. 성공률이 0.5이면 성공 하나에 평균 두 번의 시도 비용이 들고, 이는 앞 글의 성공당 비용 식에서 성공률로 나누는 항이 2가 된 경우와 같다.
          </p>
        </div>
      </section>

      <section id="budget" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 그래서 내년 비용은 얼마로 잡나</h2>
        <ShortExplainer spec={CAP_BUDGET_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            회의 장면으로 돌아가 보자. 세 가지 하락률을 같은 월 비용에 적용하면 "무엇의 가격이 내려가는가"에 따라 예산이 어떻게 갈리는지 보인다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 월 1만 달러가 내년에 얼마가 되나"
          question="같은 트래픽에서 모델을 그대로 쓸 때, 새 모델로 갈아탈 때, 문턱 추세를 그대로 믿을 때 내년 월 비용은 얼마일까?"
          scope="(가정) 올해 월 추론 비용 10,000달러, 트래픽과 과제 수는 그대로다. 하락률은 앞 3절의 자연로그 환산 연 6.8퍼센트(같은 모델)와 연 약 40퍼센트(품질 보정 지수), 2절의 12.7분의 1(문턱)이다."
          steps={[
            { label: "같은 모델 그대로", expression: "10,000 × (1 − 0.068)", result: "9,320달러", reason: "같은 모델의 토큰당 값만 내렸다고 보면 가장 적게 줄어든다." },
            { label: "새 모델로 갈아탐", expression: "10,000 × 0.6", result: "6,000달러", reason: "품질 보정 지수의 연 약 40퍼센트 하락을 새 모델이 주는 경우다. 갈아타는 작업과 재평가 비용은 넣지 않았다." },
            { label: "문턱 추세 그대로", expression: "10,000 ÷ 12.7", result: "약 787달러", reason: "연 13배가 내 서비스에 그대로 옮겨진다고 본 가장 낙관적인 값이다." },
          ]}
          conclusion="같은 가정에서 내년 월 비용이 9,320달러에서 787달러까지 열 배 넘게 벌어진다. 어느 줄이 맞는지는 내가 모델을 갈아탈지와 내 과제의 과제당 값이 실제로 내렸는지에 달려 있다."
          caveats={["세 줄은 전망이 아니라 서로 다른 해석을 같은 숫자에 대 본 것이다. 단가표가 바뀐 달에는 4절의 과제당 비를 같은 평가 세트로 다시 재는 것이 확실하다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            실무에서는 평가 세트를 공개하지 않고 주기적으로 갈아 끼우고, 모델을 바꿀 때마다 같은 세트로 성공당 값과 지연의 꼬리를 다시 재 두면 위의 세 줄 가운데 어디에 서 있는지 알 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
