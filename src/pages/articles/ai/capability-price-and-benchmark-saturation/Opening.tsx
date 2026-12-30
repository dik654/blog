import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PRICE_THRESHOLD_SHORT } from "./viz/price.shorts";
import { CAP_OVERVIEW_SHORT, CAP_SAME_SHORT, CAP_LEDGER_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → quarterly(2절) → same-model(3절) → task-ledger(4절). 숫자는 ../capability-price-and-benchmark-saturation.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 내년 예산을 13분의 1로 잡아도 될까</h2>
        <ShortExplainer spec={CAP_OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            내년 서비스 예산을 짜는 회의에서 누가 이렇게 말한다고 해 보자. 같은 성능을 내는 값이 해마다 약 13배씩 내려간다니 올해 추론 비용의 13분의 1로 잡자는 것이다. 숫자는 실제 분석(Epoch AI, 2026년 9월)에서 나왔지만 그대로 예산에 옮겨도 되는지는 따로 따져야 한다.
          </p>
          <p className="leading-7">
            이 13배가 무엇의 가격인지, 그리고 가격을 재는 데 쓴 점수가 아직 믿을 만한지를 나눠 봐야 한다. 수치와 저자가 적은 한계는 <Link to="/cs/ai/cost-per-solved-task#price-trend">과제 하나의 값을 다룬 앞 글</Link>이 이미 소개했으니, 여기서는 그 수치가 어떻게 계산되는지 손으로 따라가고 이어서 점수가 어디서 흔들리는지를 본다.
          </p>
        </div>
        <ContentBoundary article="capability-price-and-benchmark-saturation" />
      </section>

      <section id="quarterly" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 분기 47퍼센트는 연 몇 배일까</h2>
        <ShortExplainer spec={PRICE_THRESHOLD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            문턱 방식은 점수 하나를 정해 두고 그 점수를 넘는 모델 가운데 가장 싼 것의 값을 시간 순서로 늘어놓는다. 모델 하나의 단가표가 아니라 문턱의 값을 재기 때문에, 더 싸고 좋은 모델이 나오는 순간 문턱의 값이 한 번에 내려간다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            분석이 분기 하락률로 적은 값을 연 배수로 옮기려면 매 분기 남는 비율을 네 번 곱한 뒤 뒤집으면 된다. 저자가 방법을 바꿔 보았을 때 움직였다는 범위(43에서 58퍼센트)까지 같이 계산하면 수치가 얼마나 민감한지도 보인다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 분기 하락률을 연 배수로"
          question="분기마다 값이 47퍼센트 내려가면 한 해에 몇 배 싸지고, 하락률이 43퍼센트나 58퍼센트라면 어떻게 달라질까?"
          scope="(가정) 문턱 점수를 넘는 가장 싼 모델이 처음에 출력 단가 30달러(100만 토큰당)다. 분기 하락률 47퍼센트와 범위 43~58퍼센트는 Epoch AI 분석이 보고한 값이다."
          steps={[
            { label: "한 분기 뒤", expression: "30 × (1 − 0.47) = 30 × 0.53", result: "15.9달러", reason: "47퍼센트가 내리면 0.53배가 남는다." },
            { label: "한 해 뒤", expression: "30 × 0.53 × 0.53 × 0.53 × 0.53 = 30 × 0.0789", result: "2.37달러", reason: "네 분기를 거치면 0.53을 네 번 곱한 값이 남는다." },
            { label: "연 배수", expression: "30 ÷ 2.37 = 1 ÷ 0.0789", result: "약 12.7배", reason: "남는 비율의 역수가 몇 배 싸졌는지다. 분석의 연 약 13배와 같은 값이다." },
            { label: "43퍼센트일 때", expression: "1 ÷ (0.57 × 0.57 × 0.57 × 0.57) = 1 ÷ 0.1056", result: "약 9.5배", reason: "같은 방식으로 분기 남는 비율만 0.57로 바꾼다." },
            { label: "58퍼센트일 때", expression: "1 ÷ (0.42 × 0.42 × 0.42 × 0.42) = 1 ÷ 0.0311", result: "약 32배", reason: "분기 하락률이 15퍼센트포인트 움직였을 뿐인데 연 배수는 세 배 넘게 벌어진다." },
          ]}
          conclusion="분기 47퍼센트는 연 약 12.7배이고, 평균을 내는 방법에 따라 분기 하락률이 43~58퍼센트로 움직이면 연 9.5배에서 32배까지 흔들린다."
          caveats={[
            "30달러와 문턱 점수는 계산을 따라가기 위한 가정이고, 연 배수는 분기 하락이 네 번 같은 비율로 일어났다고 놓은 환산이다.",
            "분기 하락률과 범위는 분석이 보고한 값이며, 이 계산은 그 값을 연으로 옮긴 것일 뿐 새 측정이 아니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            하락률이 몇 퍼센트포인트만 달라져도 연 배수는 크게 벌어진다. 그러니 "연 13배"는 예측값이 아니라 한 방법으로 잰 과거의 중간값으로 읽어야 한다.
          </p>
        </div>
      </section>

      <section id="same-model" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 같은 모델끼리 비교하면 얼마나 내려갔나</h2>
        <ShortExplainer spec={CAP_SAME_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가격을 잴 때 무엇을 고정하느냐에 따라 값이 달라진다. 2026년 8월의 한 논문(저자 한 명, 워크숍 포스터)은 2025년 1월부터 2026년 7월까지 올라온 가격 21,024건을 벤치마크 점수 4,605개로 맞춘 능력 척도에 이었다.
          </p>
          <p className="leading-7">
            같은 모델이 파는 토큰당 값은 해마다 로그로 0.07 내렸다. 반면 품질을 보정한 지수는 해마다 0.51 내렸고 95퍼센트 구간이 0.11~0.89로 넓었으며, 저자는 이 하락이 전부 시장에 나온 모델의 능력이 올라서 생긴 것이라고 적었다.
          </p>
          <p className="leading-7">
            로그의 밑은 초록에서 확인하지 못했으니 자연로그라고 가정하고 옮겨 보면, 0.07은 연 6.8퍼센트 하락이고 0.51은 연 약 40퍼센트 하락이다. 앞 절의 13배는 로그로 약 2.6이라 크기가 아주 다르지만, 문턱의 최저가와 시장 전체의 보정 지수는 서로 다른 질문의 답이라 두 값을 직접 빼서 비교하지는 않는다.
          </p>
          <p className="leading-7">
            오염이 의심되는 기준점 여섯 개를 빼도 모델 순위는 거의 그대로였지만(순위 상관 0.998) 하락률 추정치는 처리 방식 둘에서 0.40에서 0.51까지 내려갔다고 한다. 순위가 맞는다고 가격의 수준과 증분까지 맞는 것은 아니라는 것이 저자의 결론이고, 완료된 과제 하나당 기준의 하락은 개정판에서 입증하지 못했다며 철회했다.
          </p>
        </div>
      </section>

      <section id="task-ledger" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 단가가 5배 내려도 과제당은 2.7배</h2>
        <ShortExplainer spec={CAP_LEDGER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            새 모델이 같은 점수를 더 싼 단가로 내더라도 그 점수에 이르는 방식이 달라질 수 있다. 아래 예에서 새 모델의 출력 단가는 옛 모델의 5분의 1이지만 출력 토큰은 두 배다. 입력비까지 더하면 옛 모델의 과제당 비용이 새 모델의 약 2.7배다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 같은 점수의 과제당 값"
          question="출력 단가가 5분의 1이 된 새 모델이 같은 점수를 내지만 출력 토큰을 두 배 쓴다면 과제당 값은 몇 배 싸질까?"
          scope="(가정) 두 모델이 내 평가 세트에서 같은 점수를 낸다. 옛 모델은 입력 2달러·출력 10달러(100만 토큰당)에 출력 3,000토큰, 새 모델은 입력 0.4달러·출력 2달러에 출력 6,000토큰이다. 입력은 2,000토큰으로 같다."
          steps={[
            { label: "옛 모델", expression: "2,000 × 2 ÷ 1e6 + 3,000 × 10 ÷ 1e6 = 0.004 + 0.030", result: "0.034달러", reason: "입력과 출력을 각자의 단가로 계산해 더한다." },
            { label: "새 모델", expression: "2,000 × 0.4 ÷ 1e6 + 6,000 × 2 ÷ 1e6 = 0.0008 + 0.0120", result: "0.0128달러", reason: "단가는 쌌지만 출력 토큰이 두 배라 출력비가 0.012달러가 된다." },
            { label: "단가비", expression: "10 ÷ 2", result: "5배", reason: "목록 가격만 보면 5배 내렸다." },
            { label: "과제당 비", expression: "0.034 ÷ 0.0128", result: "약 2.66배", reason: "점수가 같으니 성공률도 같다고 보고 그대로 나눈다. 5배가 아니라 2.7배 가까이만 싸졌다." },
          ]}
          conclusion="같은 점수에서 단가가 5배 내려도 출력 토큰이 두 배면 과제당 값은 약 2.7배만 내려간다. 가격 추세를 예산에 쓰려면 단가가 아니라 이 과제당 비를 내 평가 세트로 다시 재야 한다."
          caveats={["모든 단가와 토큰 수는 설명용 가정이다. 새 모델이 출력 토큰을 더 쓰는지는 모델과 노력 단계마다 다르고 내 과제로 재 봐야 안다."]}
        />
      </section>
    </>
  );
}
