import { Link } from "react-router-dom";
import PerceptionDistortionViz from "./viz/PerceptionDistortionViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

export default function UpscaleKnownAnswer() {
  return (
    <section id="upscale-known-answer" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">확대 방법은 왜곡과 지각 품질을 따로 재서 고른다</h2>
        <PerceptionDistortionViz />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          확대 방법을 고를 때 흔히 "더 선명해 보이는가"로 판단한다. 그런 판단으로는 없던 디테일을 지어낸 것과 원래 있던 것을 되살린 것을 가릴 수 없다. 확대 모델도 생성 모델이어서 이 구분이 필요하다.
        </p>
        <p className="leading-7">
          Blau와 Michaeli의 논문은 이 문제를 수학으로 다룬다. 복원 방법은 PSNR·SSIM 같은 왜곡 지표나 사람의 평가로 재는데, 논문은 두 목표가 서로 상충한다는 것을 증명했다고 한다. 평균 왜곡이 낮아질수록 결과가 진짜 이미지와 구별될 확률이 높아져 지각 품질이 나빠지며, 이 결과는 어떤 왜곡 지표에서도 성립한다고 말한다.
        </p>
        <p className="leading-7">
          실무로 옮기면 흐린 결과가 왜곡 지표에서 높은 점수를 받을 수 있다는 뜻이다. 추측을 하지 않으려는 보간은 평균적으로 원본에 가깝지만 피부결과 머리카락이 비어 보인다. 거꾸로 세부를 지어내는 방법은 왜곡 지표에서 손해를 보게 마련이어서, 지표 하나로 순위를 매기면 한쪽 끝의 방법만 뽑힌다.
        </p>
      </div>

      <div className={PROSE}>
        <h3 className="mt-8 text-xl font-semibold">직접 재야 하는 것: 정답을 아는 확대</h3>
        <p className="leading-7">
          고해상 원본을 일정 배율로 줄여 입력으로 쓰고, 방법마다 복원한 결과를 원본과 비교한다. 원본이 정답이므로 "맞았는가"를 물을 수 있다. 방법이 학습 중에 본 적 없는 원본을 쓰고, 줄이는 방식(보간 종류·압축)은 실제 입력과 닮게 맞춘다.
        </p>
        <p className="leading-7">
          지표는 적어도 세 가지를 따로 기록한다. 왜곡(PSNR 같은 픽셀 오차), 세부 복원(원본 대비 엣지 에너지, 곧 기울기 크기 평균의 비율), 정체성(얼굴 인식 임베딩 유사도)이다. 엣지 에너지 비율은 1에 가까울수록 원본만큼 세부가 돌아온 것이고, 1보다 많이 낮으면 매끈하게 다시 그린 것이다.
        </p>
        <p className="leading-7">
          결과는 한 줄짜리 순위가 아니라 왜곡 대 지각 평면의 점으로 놓고 본다. 같은 평면에 연산 시간을 세 번째 축으로 두면 "미리보기는 빠른 방법, 최종본은 복원 전용 방법"처럼 목적에 따라 다른 선택이 나온다.
        </p>
        <p className="leading-7">
          타일로 나눠 낮은 노이즈 비율로 다시 그리는 방식은 확대가 아니라 재해석일 수 있다. 이 가설은 같은 실험에서 정체성 유사도와 엣지 에너지 비율이 함께 떨어지는지를 보고 가린다. 이 글은 방법별 순위를 주장하지 않으며, 그림체와 열화 방식이 다르면 순위가 달라질 수 있다.
        </p>
        <p className="leading-7">
          답을 아는 입력으로 도구를 검증하는 절차 자체는{" "}
          <Link to="/cs/ai/generative-measurement-controls#overview">계측기 검증</Link>에서 다룬다. 이 절은 그 절차를 확대 방법 고르기에 적용한 설계다.
        </p>
      </div>
    </section>
  );
}
