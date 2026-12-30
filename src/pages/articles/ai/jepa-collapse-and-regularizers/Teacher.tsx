import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";

import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TEACHER_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: ema-teacher. 숫자(교사 1.00, 학생 2.00, m=0.996)는 설명용 가정. 코드는 복사하지 않고, 한 스텝의 의사코드는 첫 글(jepa-predict-representations)로 링크한다. */
export default function Teacher() {
  return (
    <section id="ema-teacher" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 느린 복사본을 목표로 삼고 기울기를 끊는다</h2>
      <ShortExplainer spec={TEACHER_HEAD_SHORT} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          붕괴가 쉬운 이유는 학생과 목표를 만드는 인코더가 같은 가중치로 같이 움직이기 때문이다. 학생이 입력을 0으로 보내면 목표도 그 순간 0이 되어 따라온다. 첫 번째 방법은 이 연동을 끊는 것이다. 목표를 만드는 교사 인코더를 학생의 지수 이동 평균(EMA)으로 두고, 거리 손실의 기울기가 교사로는 흐르지 않게 막는다.
        </p>
        <p className="leading-7">
          지수 이동 평균은 매 스텝 교사 가중치를 m배로 남기고 학생 가중치를 (1−m)만큼 섞는 갱신이다. 신호로 받는 것은 학생의 현재 가중치뿐이고, 조절하는 것은 목표가 학생을 따라오는 속도다. m이 1에 가까울수록 교사는 오래전의 학생에 가깝고 학생이 한 번 크게 바뀌어도 목표는 거의 안 움직인다.
        </p>
      </div>
      <CalculationWalkthrough
        title="교사가 학생을 따라오는 속도 (가정)"
        question="교사 가중치 하나가 1.00, 학생 가중치가 2.00에서 멈췄을 때 교사는 얼마나 빨리 2.00에 닿는가?"
        scope="가중치 하나만 보고 학생이 2.00에 고정되었다고 가정한다. m은 I-JEPA 논문이 밝힌 시작 값 0.996을 쓴다."
        steps={[
          {
            label: "한 스텝 뒤",
            expression: "0.996 × 1.00 + 0.004 × 2.00",
            result: "1.004",
            reason: "교사의 99.6%에 학생의 0.4%를 섞으므로 1.00이 0.004만 움직인다.",
          },
          {
            label: "100스텝 뒤의 남은 차이",
            expression: "0.996를 100번 곱함 = 0.670",
            result: "격차 0.670",
            reason: "스텝마다 격차(학생 − 교사)가 0.996배로 줄어 처음 격차 1.00이 0.670으로 남는다.",
          },
          {
            label: "100스텝 뒤의 교사",
            expression: "2.00 − 0.670",
            result: "1.330",
            reason: "교사는 학생 쪽으로 0.33만 왔으므로 목표가 학생의 급한 변화를 따라 흔들리지 않는다.",
          },
          {
            label: "격차가 반으로 줄기까지",
            expression: "ln 0.5 ÷ ln 0.996",
            result: "약 173스텝",
            reason: "0.996의 거듭제곱이 0.5가 되는 지점이 목표가 학생을 절반 따라잡는 시간이다.",
          },
        ]}
        conclusion="교사는 학생을 173스텝쯤 걸려 절반 따라오고, 그 사이에 학생이 목표와 함께 0으로 미끄러질 길이 막힌다."
        caveats={["실제 모멘텀은 학습 중 1.0까지 올라가는 일정표를 따르고, 가중치는 수억 개라 한 개의 격차만 본 이 계산은 속도의 감각을 위한 것이다."]}
      />
      <div className={PROSE}>
        <p className="leading-7">
          작은 숫자로 보면 이렇다. 2절의 표에서 학생이 한 스텝 만에 모든 조각을 (0, 0)으로 보내도 교사 가중치는 99.6%가 그대로라 목표 표현은 표의 두 번째 열과 거의 같다(근사). 예측 (0, 0)의 제곱 오차 합은 조각마다 1.2² + 0.6² = 1.8이고, 여덟 칸의 평균 제곱 오차는 0이 아니라 0.9다. 목표가 학생과 같이 0이 되던 지름길이 막혀 붕괴가 손해가 된다. </p>
        <p className="leading-7">
          다만 교사는 173스텝쯤 지나면 학생을 절반 따라오므로, 학생이 계속 0에 머물면 교사도 결국 0으로 끌려간다. 그러니 교사가 하는 일은 붕괴를 되돌리는 것이 아니라 붕괴로 가는 길을 늦추는 것이다.
        </p>
        <p className="leading-7">
          기울기를 끊는다는 것은 손실을 미분할 때 교사 쪽 경로를 상수로 취급한다는 뜻이다. 거리 손실이 줄어드는 방향으로 학생 가중치만 바뀌고 교사는 EMA로만 바뀐다. 이 두 장치가 한 쌍으로 쓰인다는 점이 중요하다. 교사가 느려도 기울기가 흘러 들어가면 목표가 학생과 함께 끌려 내려가고, 기울기를 끊어도 교사가 학생과 똑같이 움직이면 같은 연동이 남는다.
        </p>
        <p className="leading-7">
          공개 코드로 실제 계산이 이 설명과 맞는지 확인했다. I-JEPA 저장소의 학습 스크립트는 인코더를 통째로 복사해 교사를 만들고 그 매개변수의 기울기 계산을 꺼 두었다. 교사의 순전파는 기울기 없는 구간에서 돌리고, 특징 차원으로 층 정규화를 한 값을 목표로 쓴다. 학생 갱신 뒤에 교사 매개변수를 모멘텀으로 섞는 줄도 있다.
        </p>
        <p className="leading-7">
          세부에서 본문과 어긋나는 곳이 둘 있었다. I-JEPA 논문은 손실을 평균 L2 거리로 적었지만 코드는 smooth L1(작은 오차는 제곱, 큰 오차는 절댓값으로 다루는 손실)을 쓴다. V-JEPA 2 코드의 손실은 지수를 설정에서 받는 절댓값 차이의 평균이고, 첫 글이 설정 파일을 열어 지수가 1.0, 곧 논문이 적은 L1임을 확인했다.
        </p>
        <p className="leading-7">
          I-JEPA 저장소는 비상업 조건의 라이선스를 달고 있고 V-JEPA 2 저장소는 MIT 라이선스지만, 두 쪽 모두 이 글에는 코드를 옮기지 않았다. 한 스텝의 순서는 <Link to="/cs/ai/jepa-predict-representations">첫 글의 의사코드</Link>와 같아서 다시 적지 않는다. 교사로 목표를 만들고 학생만 갱신한 뒤 교사를 이동 평균으로 섞는 그 순서에서, 교사와 관련된 두 줄이 붕괴를 어떻게 막는지만 이 글이 맡는다.
        </p>
      </div>
      <div className={PROSE}>
        <p className="leading-7">
          이 방법의 비용은 가볍다. 교사는 순전파만 하므로 매개변수 한 벌의 메모리가 더 들 뿐 기울기와 최적화 상태는 필요 없고, 손실에 더하는 항도 없다. 대신 m의 일정표라는 조절 값이 생기고, 값이 어긋나면 교사가 너무 굳거나 너무 빨라진다. I-JEPA와 V-JEPA 2가 이 방식을 쓴다는 것은 각 논문이 직접 적은 내용이다.
        </p>
        <p className="leading-7">
          한계는 이유를 모른다는 점이다. I-JEPA 논문은 EMA 교사가 비전 트랜스포머 학습에 필수였다고 적었다. 하지만 교사 없이 학습하는 방법이 따로 있는 것(4, 5절)을 보면 필수라는 말은 그 시점의 경험적 판단에 가깝다. 8절에서 이 주장이 어디까지 증명되었는지 따로 가른다.
        </p>
      </div>
    </section>
  );
}
