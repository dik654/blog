import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { JEPA_FOLLOWUPS_SHORT } from "./viz/followups.shorts";
import { JEPA_CTX_LOSS_SHORT } from "./viz/ctxloss.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → visible-loss. 숫자는 ../jepa-followups-and-open-questions.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 후속 논문 넷이 한 주에 도착했을 때</h2>
        <ShortExplainer spec={JEPA_FOLLOWUPS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            로봇 팔 계획에 쓸 표현 모델을 고르는 팀이 있다고 해 보자. 읽을 논문이 네 편 쌓였는데, 하나는 보이는 조각에도 손실을 걸었더니 집기 성공률이 올랐다고 하고, 하나는 이미 학습된 특징을 얼려 두고 예측기만 배우면 된다고 한다.
          </p>
          <p className="leading-7">
            세 번째는 작은 인코더와 예측기를 처음부터 함께 학습한다고 하고, 네 번째는 예측이 완벽해도 먼 목표는 못 고른다고 한다. 서로 반박하는 글은 아니다. 앞의 셋은 표현을 어떻게 얻고 예측기를 어떻게 붙일지에 대한 서로 다른 답이고, 마지막은 어느 쪽으로 만든 모델이든 계획에 쓸 때 부딪히는 벽을 잰다.
          </p>
          <p className="leading-7">
            까다로운 점은 숫자의 출처다. 로봇도, 환경도, 계획 설정도 논문마다 달라서, 이 값들을 한 표에 늘어놓으면 순위가 생긴 것처럼 보이지만 같은 줄에 놓을 수 없는 값이 섞여 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            바탕이 되는 내용은 앞선 세 글에 있다. 가려진 조각을 픽셀 대신 표현으로 맞히는 이유는 <Link to="/cs/ai/jepa-predict-representations">표현을 맞히는 JEPA</Link>가 다룬다. 모든 표현이 같아지는 붕괴를 막는 방법은 <Link to="/cs/ai/jepa-collapse-and-regularizers">붕괴와 규제</Link>가, 행동을 받는 예측기와 후보 행동 탐색은 <Link to="/cs/ai/jepa-action-conditioned-planning">행동 조건 계획</Link>이 맡는다.
          </p>
          <p className="leading-7">
            여기서는 그 위에 2026년에 나온 후속을 하나씩 열어 본다. 방법의 핵심 아이디어와 어디서 깨지는지를 먼저 보고, 끝에서 무엇이 보였고 무엇이 아직 보이지 않았는지를 표 하나에 모은다. 월드 모델 다섯 갈래 가운데서는 <Link to="/cs/ai/world-model-five-meanings">표현 예측 갈래</Link>의 후속에 해당한다.
          </p>
          <p className="leading-7">
            읽는 규칙이 하나 있다. 제안한 쪽의 주장은 누가 주장했는지를 붙여 적고, 평가는 제안자가 아닌 쪽의 근거를 앞에 둔다. 마지막에 읽을 계획 범위 연구는 V-JEPA 2.1 논문과 저자 명단이 겹치지 않는 연구진의 것이라 그 역할을 맡는다. 그 연구도 시뮬레이션 중심이라는 한계는 따로 적는다.
          </p>
        </div>
        <ContentBoundary article="jepa-followups-and-open-questions" />
      </section>

      <section id="visible-loss" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 보이는 조각에도 손실을 거는 V-JEPA 2.1</h2>
        <ShortExplainer spec={JEPA_CTX_LOSS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            V-JEPA의 원래 손실은 가려진 자리에만 걸린다. 학생이 보이는 조각만 보고 가려진 조각의 표현을 맞히면 그 거리가 손실이고, 보이는 조각 자체의 출력에는 아무 신호가 없다. 2.1은 여기에 보이는 조각의 출력도 같은 교사 표현과 비교하는 항을 더했다.
          </p>
          <p className="leading-7">
            목표는 조각마다 붙는 특징, 곧 밀집 특징을 좋게 만드는 것이다. 이 글이 읽은 범위에서 저자들이 밝힌 이유는 표 6 캡션의 문장 하나, 깊이 이해와 밀집 특징이 좋아져 집기가 나아졌다는 것이다. 다만 세기를 조절하지 않고 모든 보이는 조각에 같은 세기로 걸면 이미지 분류 같은 전역 과제가 나빠졌다고 적었다.
          </p>
          <p className="leading-7">
            그래서 가중을 둔다. 보이는 조각 하나의 가중은 λ를 가린 조각까지 블록 거리의 제곱근으로 나눈 값이고, 가린 곳에 가까울수록 크다. λ에는 에폭 50부터 100 사이에 서서히 올리는 워밍업이 붙는다. 제곱근을 쓴 이유는 논문에도 설명이 없고, 공개 코드의 주석이 거리 감소를 덜 급하게 하려는 것이라고만 적었다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 거리 가중을 손으로 따라가기"
          question="가린 곳까지 블록 거리가 1, 4, 9인 보이는 조각 셋의 맥락 손실은 얼마가 되나?"
          scope="설명용 가정이다. λ는 0.5, 세 조각의 오차는 모두 0.6이라고 둔다. 논문이 쓴 실제 λ와 오차 값이 아니다."
          steps={[
            { label: "조각 A (거리 1)", expression: "가중 0.5 ÷ √1 = 0.50, 기여 0.50 × 0.6", result: "0.30", reason: "가린 곳에 가장 가까워 가중이 가장 크다." },
            { label: "조각 B (거리 4)", expression: "가중 0.5 ÷ √4 = 0.25, 기여 0.25 × 0.6", result: "0.15", reason: "거리가 4배인데 가중은 절반으로만 줄었다." },
            { label: "조각 C (거리 9)", expression: "가중 0.5 ÷ √9 ≈ 0.17, 기여 0.17 × 0.6", result: "0.10", reason: "거리가 9배여도 가중은 3분의 1로만 줄어 먼 조각도 신호를 받는다." },
            { label: "맥락 손실의 합", expression: "0.30 + 0.15 + 0.10", result: "0.55", reason: "가중 없이 0.5를 똑같이 걸면 0.5 × 0.6 × 3 = 0.9가 된다." },
          ]}
          conclusion="거리 가중은 먼 조각의 몫을 줄이되 없애지는 않는다. 같은 세기로 걸었을 때의 0.9가 0.55로 줄어든다."
          caveats={["거리는 블록 단위 시공간 거리이고, 실제 구현은 격자 크기로 거리를 한 번 더 나눌 수 있다(공개 코드의 offset 옵션).", "실제 λ와 오차는 논문 설정에 따라 다르다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            두 번째 변경은 깊이 방향이다. 인코더 중간 블록 셋의 출력을 마지막 출력과 이어 붙이고 MLP로 합친 뒤, 예측기가 네 수준의 출력을 내어 두 손실을 수준마다 건다. 위쪽 층만 신호를 받던 구조에서 중간 층도 직접 신호를 받는 구조로 바뀐 셈이다.
          </p>
          <p className="leading-7">
            붕괴를 막는 방식은 달라지지 않았다. 공개 코드의 학습 루프를 열어 보면 목표 인코더는 학생의 지수 이동 평균 복사본이고 기울기가 흐르지 않는 구간에서 계산된다. 이 방식이 왜 붕괴를 막는지는 앞선 <Link to="/cs/ai/jepa-collapse-and-regularizers">붕괴와 규제</Link> 글이 정리한다.
          </p>
          <p className="leading-7">
            함께 바뀐 것이 많다는 점도 읽어야 한다. 학습 자료가 약 1억 6,300만 표본의 혼합(VisionMix)으로 바뀌었고, 모델은 20억 매개변수 ViT-G로 커졌으며, 이미지와 영상을 같은 토크나이저가 받는다. 그래서 집기 성공률이 오른 몫이 새 손실의 것인지 자료와 크기의 것인지는 이 글이 읽은 범위에서 갈라 볼 수 없었다. 손실 하나만 뺀 비교는 열어 확인하지 못했다.
          </p>
        </div>
      </section>
    </>
  );
}
