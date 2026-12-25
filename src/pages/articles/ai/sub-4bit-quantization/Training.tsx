import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SUB4_CLIFF_SHORT } from "./viz/cliff.shorts";
import { SUB4_TERNARY_DOT_SHORT } from "./viz/ternary.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: cliff(4절) → native(5절). 숫자는 ../sub-4bit-quantization.tsx 머리 주석. */
export default function Training() {
  return (
    <>
      <section id="cliff" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 3비트와 2비트 사이의 절벽</h2>
        <div className={PROSE}>
          <p className="leading-7">
            여러 비트 수를 한 방법으로 비교한 연구(ParetoQ)는 1비트, 삼진, 2비트, 3비트, 4비트를 같은 틀에서 재학습시키고 3비트와 2비트 사이에서 학습의 성질이 달라진다고 보고했습니다. 3비트 이상은 재학습 뒤에도 원래 모델의 분포 근처에 머물고, 2비트 이하는 내부 표현이 크게 바뀐다는 것입니다.
          </p>
          <p className="leading-7">
            근거는 재학습 전후의 가중치 변화입니다. 3·4비트에서는 약 10~20퍼센트가 움직이는데 1비트·삼진·2비트에서는 약 40퍼센트가 움직였고, 성능이 더 오르지 않을 때까지 필요한 토큰도 약 100억 개 대 약 300억 개로 달랐습니다. 저자는 앞쪽을 보정, 뒤쪽을 재구성이라 불렀습니다.
          </p>
        </div>
        <ShortExplainer spec={SUB4_CLIFF_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 예산 배분도 따로 보고했습니다. 가장 작은 모델(1억 2천 5백만 개)에서 토큰 1,000억 개를 16비트 학습에 약 90퍼센트, 양자화 재학습에 약 10퍼센트 나눌 때 가장 좋았고, 처음부터 양자화로만 학습하는 것보다 재학습이 낫다고 합니다(저자 평가, 소형 모델 한정).
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 3B 모델의 비트별 손실과 바이트"
          question="같은 3B 모델을 낮은 비트로 재학습하면 16비트 대비 몇 점을 잃고 바이트는 얼마나 줄며, 더 작은 모델을 더 높은 비트로 쓰는 쪽과 비교하면 어떤가요?"
          scope="저자 보고의 8개 상식 추론 과제 평균 정확도(표 2~5, 2026-12-25에 원문 HTML과 대조함). LLaMA 3B 16비트 65.2, 4비트 65.4, 3비트 64.5, 2비트 63.2, 삼진 61.9. MobileLLM 1B 2비트 61.0, 600M 4비트 59.2. 바이트는 파라미터 × 비트 ÷ 8이고 배율은 넣지 않았습니다."
          steps={[
            { label: "점수 변화", expression: "65.4−65.2, 64.5−65.2, 63.2−65.2, 61.9−65.2", result: "+0.2, −0.7, −2.0, −3.3", reason: "4비트는 오히려 근소하게 높고 삼진까지 내려갈수록 손실이 커집니다." },
            { label: "3B의 바이트", expression: "3 × 10⁹ × (4, 3, 2, 1.58) ÷ 8", result: "1.50, 1.13, 0.75, 0.59GB", reason: "4비트에서 삼진으로 가면 바이트는 약 2.5분의 1이 되고 점수는 3.5점 낮아집니다." },
            { label: "2비트 1B", expression: "10⁹ × 2 ÷ 8", result: "0.25GB", reason: "점수는 61.0입니다." },
            { label: "4비트 600M", expression: "6 × 10⁸ × 4 ÷ 8", result: "0.30GB", reason: "점수는 59.2입니다." },
            { label: "같은 바이트에서", expression: "61.0 − 59.2", result: "+1.8점", reason: "더 작은 바이트의 2비트 1B가 앞섭니다. 저자도 같은 문장으로 보고했습니다." },
          ]}
          conclusion="같은 모델에서는 비트를 내릴수록 점수가 낮아지지만, 바이트를 고정하면 더 큰 모델을 낮은 비트로 쓰는 쪽이 이깁니다. 2비트·삼진·3비트의 크기 대비 정확도가 비슷하고 4비트와 1비트보다 낫다는 것이 저자의 결론입니다."
          caveats={[
            "측정 모델이 1억 2천 5백만~30억 개의 소형 모델이고 과제도 상식 추론 평균입니다. 큰 모델과 긴 추론에는 이 표가 없습니다.",
            "표 2의 삼진 행(ParetoQ 3B, 평균 61.9)은 원문의 파라미터 열로 LLaMA 3B와 대응되고 16비트 65.2보다 3.3점 낮다는 저자 문장과도 맞습니다. 표 3~5의 2·3·4비트 값도 모델 이름 열까지 확인했습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 연구는 삼진 6억 개 모델이 이전의 삼진 30억 개 모델보다 정확하다고도 주장합니다(파라미터 5분의 1, 저자 평가). 다만 이는 삼진 방법끼리의 비교이고 16비트 모델과 맞붙은 결과가 아닙니다.
          </p>
        </div>
      </section>

      <section id="native" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 처음부터 삼진으로 배운 모델</h2>
        <div className={PROSE}>
          <p className="leading-7">
            재학습으로 메우는 길과 달리 처음부터 삼진 가중치로 학습하는 길이 있습니다. 한 대기업 연구팀이 공개한 약 20억 개짜리 모델(모델 카드)은 4조 토큰으로 처음부터 학습했고, 가중치는 평균 절댓값 배율로 −1, 0, +1에 담고 활성값은 토큰마다 최댓값으로 8비트에 맞춥니다.
          </p>
          <p className="leading-7">
            삼진이 중요한 까닭은 크기만이 아닙니다. 가중치가 −1, 0, +1이면 내적에서 곱셈이 사라지고 더하기와 빼기만 남습니다.
          </p>
        </div>
        <ShortExplainer spec={SUB4_TERNARY_DOT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            카드의 비교표(공급자의 자체 측정, 에너지는 추정)를 한 줄씩 읽어 보겠습니다. 비교 대상은 점수가 가장 가까운 모델과, 크기가 가장 가까운 모델입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 삼진 모델 대 비슷한 크기의 16비트급 모델"
          question="카드가 공개한 표에서 삼진 2B 모델은 점수가 비슷한 모델보다 메모리·지연·에너지를 얼마나 덜 쓰고, 점수는 얼마나 잃었나요?"
          scope="모델 카드의 지시 조정 모델 비교표. 삼진 2B는 비임베딩 메모리 0.4GB, CPU 디코딩 29ms, 추정 에너지 0.028J, 평균 점수 54.19입니다. 비교 모델 Qwen2.5 1.5B는 2.6GB, 65ms, 0.347J, 55.23이고 Gemma-3 1B는 1.4GB, 41ms, 0.186J, 43.74입니다."
          steps={[
            { label: "메모리", expression: "2.6 ÷ 0.4", result: "6.5배", reason: "삼진 2B가 점수가 가까운 Qwen2.5 1.5B보다 6.5배 작습니다." },
            { label: "지연", expression: "65 ÷ 29", result: "약 2.2배", reason: "CPU에서 토큰 하나를 만드는 시간이 짧습니다." },
            { label: "에너지", expression: "0.347 ÷ 0.028", result: "약 12.4배", reason: "카드의 추정치이고 Gemma-3 1B 대비로는 0.186 ÷ 0.028 약 6.6배입니다." },
            { label: "점수", expression: "54.19 − 55.23", result: "−1.04", reason: "점수는 Qwen2.5 1.5B가 근소하게 높습니다. 같은 카드에서 Gemma-3 1B는 43.74로 훨씬 낮습니다." },
            { label: "저장 검산", expression: "약 20억 × 1.58 ÷ 8", result: "약 0.4GB", reason: "표의 0.4GB와 같은 규모입니다. 임베딩을 제외한 파라미터 수는 카드에 없어 정확한 일치는 확인하지 못했습니다." },
          ]}
          conclusion="같은 점수대의 16비트급 모델에 견줘 메모리 6.5분의 1, 지연 2.2분의 1, 에너지 12분의 1이지만 점수를 약 1점 잃었습니다. 이 이득은 카드의 조건(CPU, 전용 런타임)에서 공급자가 잰 값입니다."
          caveats={[
            "카드는 일반 라이브러리로 돌리면 효율 이득을 기대하지 말고 전용 C++ 런타임을 쓰라고 적었습니다. 에너지는 추정치입니다.",
            "점수의 평균에 들어간 과제와 비교 모델의 학습 데이터는 같지 않아 공정한 일대일 비교가 아닙니다.",
          ]}
        />
      </section>
    </>
  );
}
