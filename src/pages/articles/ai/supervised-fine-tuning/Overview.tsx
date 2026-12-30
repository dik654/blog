import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import SftBoundaryViz from "./viz/SftBoundaryViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">SFT는 어떤 토큰을 정답으로 삼아 모델을 훈련할까?</h2>
      <SftBoundaryViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
            pretrained language model은 다음 token distribution을 이미 학습한 상태지만, 사용자의 요청에 어떤 형식과 품질로 답할지는 명시적으로
            정해져 있지 않다. 이 빈자리를 supervised fine-tuning(SFT)이 채운다. prompt와 원하는 response로 된 demonstration을 보여 주고
            선택한 target token의 likelihood를 높이면, model이 그 행동 pattern을 학습한다.
          </p>
        <p className="leading-8">
          <Link to="/cs/ai/transformer-architecture#output-head">언어 모델의 정책</Link>이 다음 토큰의 확률 분포를 내면 <Link to="/cs/ai/cross-entropy#cross-entropy">교차 엔트로피 손실(NLL)</Link>로 응답 토큰의 예측을 교정한다. 이때 어떤 역할의 어떤 토큰을 손실 계산에 넣는지 명시한다.
        </p>
        <p className="leading-8">
          학습 때 정답 토큰을 앞에 주는 방식(teacher forcing)과 추론 때 모델이 쓴 답을 이어 가는 방식은 입력이 다르다. 여러 예시를 한 줄로 묶었다면 서로 다른 예시가 상대의 토큰을 볼 수 없는지도 확인해야 같은 SFT를 재현할 수 있다.
        </p>
      </div>
      <ContentBoundary article="supervised-fine-tuning" />
    </section>
  );
}
