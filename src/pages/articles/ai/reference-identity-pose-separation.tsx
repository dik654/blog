import Overview from "./reference-identity-pose-separation/Overview";
import ReferenceCoupling from "./reference-identity-pose-separation/ReferenceCoupling";
import AttentionInjection from "./reference-identity-pose-separation/AttentionInjection";
import SkeletonAmbiguity from "./reference-identity-pose-separation/SkeletonAmbiguity";
import ThreeSignals from "./reference-identity-pose-separation/ThreeSignals";
import SeparationGate from "./reference-identity-pose-separation/SeparationGate";
import {
  GenerativeControlLocator,
  GenerativeControlMapReturn,
} from "./shared/GenerativeControlLocator";

/**
 * 정체성과 포즈를 한 장치에 맡기면 둘 다 반만 됩니다
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고 계산은 CalculationWalkthrough로 푼다. 장면 데이터: ./reference-identity-pose-separation/viz/signals.shorts.ts
 * 근거(2026-12-24 초록 페이지를 열어 확인): arXiv 2308.06721(IP-Adapter), 2302.05543(ControlNet), 2311.17117(Animate Anyone).
 * 이 글은 실험 보고가 아니라 제거 실험의 설계와 문헌 정리다. 측정값은 싣지 않는다. 계산 숫자(인물 5·시드 20·각도 4)는 설명용 가정.
 */
export default function ReferenceIdentityPoseSeparationArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="signals" />
      <Overview />
      <ReferenceCoupling />
      <AttentionInjection />
      <SkeletonAmbiguity />
      <ThreeSignals />
      <SeparationGate />
      <GenerativeControlMapReturn current="signals" />
    </div>
  );
}
