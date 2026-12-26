import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { HAND_CALC_HEAD_SHORT, SUCCESS_HEAD_SHORT, LATENCY_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import { COST_TAIL_SHORT } from "./viz/tail.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: hand-calc(3절) → success(4절) → latency(5절) → tail(6절). 숫자는 ../cost-per-solved-task.tsx 머리 주석. */
export default function Compare() {
  return (
    <>
      <section id="hand-calc" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 손으로 따라가는 비교: 큰 모델 짧게, 작은 모델 길게</h2>
        <ShortExplainer spec={HAND_CALC_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            입력 2,000토큰에 답 500토큰인 과제를 두 모델에 맡긴다고 해 보자(값은 모두 설명용 가정이다). 큰 모델은 출력 단가가 입력의 다섯 배이고 생각을 1,000토큰 쓰는 반면, 작은 모델은 단가가 12.5배 싼 대신 생각을 12,000토큰 쓴다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 한 건당 비용과 손익분기"
          question="입력 2,000, 답 500토큰인 과제에서 큰 모델(생각 1,000)과 작은 모델(생각 12,000)의 한 건 비용은 얼마이고, 작은 모델의 생각이 몇 토큰을 넘으면 더 비싸질까?"
          scope="(가정) 큰 모델 입력 5달러·출력 25달러, 작은 모델 입력 0.5달러·출력 2달러(모두 100만 토큰당). 성공률과 속도는 4·5절에서 넣는다."
          steps={[
            { label: "큰 모델", expression: "2,000 × 5 ÷ 1e6 + 1,500 × 25 ÷ 1e6 = 0.010 + 0.0375", result: "0.0475달러", reason: "생각 1,000과 답 500을 합친 1,500토큰이 출력 단가로 청구된다." },
            { label: "작은 모델", expression: "2,000 × 0.5 ÷ 1e6 + 12,500 × 2 ÷ 1e6 = 0.001 + 0.025", result: "0.026달러", reason: "출력 단가가 12.5배 싼 덕분에 생각이 12배 길어도 큰 모델의 55퍼센트다." },
            { label: "생각 30,000이면", expression: "0.001 + 30,500 × 2 ÷ 1e6", result: "0.062달러", reason: "작은 모델의 생각이 늘면 큰 모델의 0.0475달러를 넘는다." },
            { label: "손익분기", expression: "(0.0475 − 0.001) ÷ 0.000002 − 500", result: "생각 22,750토큰", reason: "큰 모델의 한 건 값에서 입력비를 빼 출력 단가로 나누면 출력 23,250토큰이고, 답 500토큰을 빼면 생각이 남는다." },
          ]}
          conclusion="단가가 12.5배 싸도 생각이 약 23배 넘게 늘면 큰 모델보다 비싸다. 이 예에서 작은 모델의 여유는 생각 길이 22,750토큰까지다."
          caveats={[
            "단가와 토큰 수는 모두 설명용 가정이며 실제 모델의 값이 아니다.",
            "큰 모델의 생각 길이를 1,000으로 고정했다. 큰 모델도 생각이 길어지면 손익분기는 같이 올라간다.",
          ]}
        />
      </section>

      <section id="success" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 풀지 못한 시도도 값을 낸다: 성공률로 나누기</h2>
        <ShortExplainer spec={SUCCESS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            값이 싸도 틀리면 다시 해야 한다. 큰 모델의 성공률이 0.9이고 작은 모델이 0.7이라고 가정하면(설명용) 성공 하나당 비용은 0.0475 ÷ 0.9 = 0.0528달러 대 0.026 ÷ 0.7 = 0.0371달러다. 작은 모델이 여전히 싸지만 큰 모델 대비 비용이 55퍼센트에서 70퍼센트로 올라 격차가 좁아진다.
          </p>
          <p className="leading-7">
            이 격차는 두 가정이 조금만 움직여도 뒤집힌다. 작은 모델의 성공률이 0.6으로 내려가면 큰 모델의 성공당 값 0.0528에 맞추는 손익분기가 (0.0528 × 0.6 − 0.001) ÷ 0.000002 − 500 = 약 14,840토큰이다. 성공률 0.7에서 같은 식으로 구하면 약 17,480토큰이어서, 성공률이 0.1 내려가는 것만으로 여유가 약 2,640토큰 줄어든다. 앞의 22,750은 성공률로 나누기 전의 한 건 값에 맞춘 손익분기라 이 비교에는 쓰지 않는다.
          </p>
          <p className="leading-7">
            그래서 비교표에는 한 모델당 한 줄이 아니라 설정마다 한 줄이 필요하다. 모델, 노력 단계, 성공률, 성공당 비용, 생각 토큰의 중앙값과 99번째 백분위를 같이 적어야 어느 가정이 결론을 쥐고 있는지 보인다.
          </p>
        </div>
      </section>

      <section id="latency" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 값이 싼 쪽이 더 오래 기다리게 한다</h2>
        <ShortExplainer spec={LATENCY_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 가정에서 큰 모델이 초당 60토큰, 작은 모델이 초당 100토큰을 만든다면 큰 모델은 1,500 ÷ 60 = 25초, 작은 모델은 12,500 ÷ 100 = 125초가 걸린다. 작은 모델이 토큰 하나는 더 빨리 만드는데도 생각이 길어서 다섯 배 오래 기다린다.
          </p>
          <p className="leading-7">
            값만 보고 고르면 대화형 사용에서 곧바로 문제가 된다. 사람이 앉아서 기다리는 경로는 지연에 상한이 있고, 밤에 도는 배치는 값만 보면 된다. 같은 모델 쌍이라도 쓰임에 따라 답이 갈리는 이유다.
          </p>
        </div>
      </section>

      <section id="tail" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 평균이 아니라 꼬리를 본다</h2>
        <ShortExplainer spec={COST_TAIL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞의 계산은 생각이 늘 12,000토큰이라고 놓았다. 실제로는 같은 질문을 반복 실행해도 생각 토큰이 최대 9.7배 흔들렸다는 보고(앞의 연구, 저자 평가)가 있어서 요청 하나의 비용은 값이 아니라 분포다.
          </p>
          <p className="leading-7">
            분포의 꼬리가 중요한 이유는 손익분기가 문턱이기 때문이다. 평균 12,000이던 생각이 어느 요청에서 24,000으로 늘기만 해도 22,750을 넘고(가정) 그 요청은 큰 모델보다 비싸다. 그러니 평균 비용에 더해 상위 1퍼센트의 비용과, 출력 상한에 걸려 끊기는 비율을 같이 기록해야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
