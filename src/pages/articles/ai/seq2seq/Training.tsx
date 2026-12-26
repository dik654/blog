import ExplainedFormula from "@/components/ui/explained-formula";
import TrainInferenceGapViz from "./viz/TrainInferenceGapViz";
import TeacherForcingMaskViz from "./viz/TeacherForcingMaskViz";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

export default function Training({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="training" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">학습할 때는 왜 앞의 정답을 보여 줄까?</h2>
      <TrainInferenceGapViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          ‘고마워요’가 정답인데 모델이 ‘감사’를 먼저 골랐다고 하자(가정).
          번역할 때는 ‘감사’ 다음에 올 말을 예측한다. 학습할 때는 정답인 ‘고마워’를 보여 주고 ‘요’에 얼마나 높은 확률을 주는지 본다.
          이처럼 직전 정답을 입력하는 학습 방식을 교사 강요(teacher forcing)라고 한다.
        </p>
        <p>
          정답이 A B C라면 모델이 앞에서 무엇을 골랐든 C를 예측할 때는 A B를 조건으로 쓴다.
          정답을 한 칸 오른쪽으로 밀고 맨 앞에 SOS를 넣으면 이렇게 입력할 수 있다.
          그러면 매번 같은 정답 접두사에서 손실을 안정적으로 계산한다.
          다만 순환형 디코더는 이전 상태가 필요하므로 모든 시점을 한꺼번에 계산할 수는 없다.
        </p>
        <p>
          이번에는 짧은 번역을 써 보자. 정답 두 개는 ‘고마워’와 EOS이고 세 번째 칸은 패딩이다(가정).
          각 정답에 부여한 확률에 자연로그를 취하고 부호를 바꾼 값이 음의 로그 우도(NLL)다.
          정답에 높은 확률을 줄수록 이 손실은 작아진다.
        </p>
      </div>
      <TeacherForcingMaskViz />

      <ExplainedFormula
        question="정답 두 개 뒤에 패딩이 하나 있으면 평균 손실을 몇으로 나눌까?"
        idea={<>정답 앞부분을 보고 각 위치의 정답에 준 확률을 구한다. 손실을 계산할 위치만 1로 표시한 마스크를 써서 합을 구하고 1의 개수로 나눈다.</>}
        formula={String.raw`\begin{aligned}p_t^*&=P_\theta(y_t^*\mid y_{<t}^*,X)\\N&=\sum_{t=1}^{T}m_t\\\mathcal L_{\rm TF}&=-\frac{1}{N}\sum_{t=1}^{T}m_t\log p_t^*\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}p_t^*=P_\theta(y_t^*\mid y_{<t}^*,X)\\[4pt]N=\sum_{t=1}^{T}m_t\\[4pt]\mathcal L_{\rm TF}=-\frac{1}{N}\sum_{t=1}^{T}m_t\log p_t^*\end{gathered}`}
        annotatedFormula={String.raw`\begin{aligned}p_t^*&=\underbrace{P_\theta(y_t^*\mid y_{<t}^*,X)}_{\text{앞의 정답을 보고 구한 확률}}\\N&=\underbrace{\sum_{t=1}^{T}m_t}_{\text{유효한 토큰 수}}\\\mathcal L_{\rm TF}&=\underbrace{-\frac{1}{N}\sum_{t=1}^{T}m_t\log p_t^*}_{\text{토큰당 평균 손실}}\end{aligned}`}
        operations={[
          { expression: String.raw`P_\theta(y_t^*\mid y_{<t}^*,X)`, annotation: "앞의 정답을 보여 주고 다음 정답의 확률을 구한다. 여기서는 0.8과 0.5로 가정한다." },
          { expression: String.raw`\sum_{t=1}^{T}m_t`, annotation: "실제 정답에는 1을, 패딩에는 0을 쓴다. 마스크가 (1,1,0)이므로 유효한 토큰 수 N은 2다." },
          { expression: String.raw`-\frac{1}{N}\sum_{t=1}^{T}m_t\log p_t^*`, annotation: "마스크가 1인 두 칸만 더해 2로 나눈다. 자연로그를 쓰면 −(ln 0.8+ln 0.5)/2≈0.458이다. 패딩은 합과 분모에서 모두 뺀다." },
        ]}
        terms={[
          { symbol: "y_t^*", name: "정답 토큰", description: "학습 자료에서 t번째에 나와야 하는 토큰이다." },
          { symbol: "y_{<t}^*", name: "정답 접두사", description: "디코더에 지금까지 보여 준 정답의 앞부분이다." },
          { symbol: "m_t", name: "마스크", description: "패딩 등 손실에서 제외할 위치를 0으로 표시한다." },
          { symbol: "\\sum_t m_t", name: "평균을 낼 때 쓰는 분모", description: "한 묶음마다 토큰 수가 달라도 실제로 채점한 토큰당 손실을 비교하게 해 준다." },
        ]}
        assumptions={[
          "여기서는 교차 엔트로피를 유효 토큰당 평균으로 구한다. 분모가 0이 되지 않도록 유효한 토큰이 있어야 한다.",
          "정답 분포를 부드럽게 조정하는 레이블 스무딩을 쓰거나 클래스마다 가중치를 다르게 주면 손실 계산도 달라진다.",
        ]}
        interpretation="평균 손실이 낮으면 앞의 정답을 보여 줬을 때 다음 정답을 잘 맞혔다는 뜻이다. 틀린 번역을 이어 쓰면서 스스로 바로잡는 능력이나 좋은 번역을 찾아내는 능력까지 보장하지는 않는다."
      />
      <CodeViewButton
        onClick={() => onCodeRef("training-loop", codeRefs["training-loop"])}
      />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          정답 확률이 0.8과 0.5이면 손실은 각각 약 0.223과 0.693이다. 둘을 더한 0.916을 2로 나누면 평균은 약 0.458이다.
          빈칸까지 넣어 3으로 나누면 실제로 채점한 두 토큰의 평균이 나오지 않는다.
        </p>
        <p>
          파이토치 발췌 코드도 학습할 때는 매번 정답을 넘긴다.
          다만 이 버전의 예제는 EOS 뒤에 덧붙인 패딩을 손실 계산에서 빼지 않는다.
          위 식과 같은 평균을 얻으려면 패딩 위치를 제외해야 한다.
        </p>
        <h3>처음에 틀리면 끝까지 틀릴까?</h3>
        <p>
          학습할 때는 정답을 보지만 번역할 때는 모델이 앞서 쓴 말을 본다. 이 조건 차이를 노출 편향(exposure bias)이라고 한다.
          두 번째 토큰을 틀렸다면 세 번째 토큰을 고를 때 학습 중에 보지 못한 접두사를 만날 수 있다.
        </p>
        <p>
          앞의 오류가 시간이 갈수록 늘 커진다고 단정할 수는 없다. 모델이 다음 토큰부터 스스로 잘못을 바로잡는 경우도 보고됐다.
          어떤 조치가 필요할까? 앞부분을 일부러 바꾼 뒤 얼마나 회복하는지와 번역 전체의 품질을 따로 측정해 판단한다.
        </p>
      </div>

      <div id="paper-scheduled-sampling" className="not-prose my-8 border-l border-primary/50 pl-4 scroll-mt-24">
        <p className="text-xs font-bold text-primary">논문 읽기 · 모델이 고른 토큰을 조금씩 늘리면?</p>
        <p className="mt-2 text-sm font-semibold">Scheduled Sampling for Sequence Prediction with Recurrent Neural Networks</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          저자들은 학습과 생성의 차이를 줄이려고 모델이 뽑은 토큰을 입력하는 비율을 점차 높였다.
          이를 스케줄드 샘플링(scheduled sampling)이라고 한다.
          실험은 순환 신경망을 써서 이미지 설명을 만들고 구문과 음성을 처리하는 세 작업에 한정됐다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          입력을 바꾸는 일정과 추정 방법, 작업에 따라 학습 목표와 추정값의 분산도 달라질 수 있다.
          어떤 작업에서나 번역이나 생성 품질이 좋아진다는 보장은 없다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline" href="https://proceedings.neurips.cc/paper/2015/hash/e995f98d56967d946471af29d7bf99f1-Abstract.html" target="_blank" rel="noreferrer">원 논문과 입력을 바꾸는 일정 보기</a>
      </div>

      <div id="paper-self-recovery" className="not-prose my-8 border-l border-primary/50 pl-4 scroll-mt-24">
        <p className="text-xs font-bold text-primary">논문 읽기 · 모델이 스스로 회복하는 경우</p>
        <p className="mt-2 text-sm font-semibold">Exposure Bias versus Self-Recovery</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          저자들은 접두사를 일부러 바꾼 다음 모델이 다시 정상적인 출력을 이어 가는지와 생성 품질을 측정했다.
          앞선 오류가 계속 커진다는 설명을 어디까지 적용해도 되는지 알아보기 위해서다.
          모델이 스스로 회복한 사례가 있어도 학습과 실제 생성에서 받는 입력의 차이는 남는다.
        </p>
        <a className="mt-3 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline" href="https://aclanthology.org/2021.emnlp-main.415/" target="_blank" rel="noreferrer">논문과 평가 설정 보기</a>
      </div>
    </section>
  );
}
