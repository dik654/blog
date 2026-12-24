import Overview from "./generative-identity-diversity/Overview";
import SeedNull from "./generative-identity-diversity/SeedNull";
import BlendRegression from "./generative-identity-diversity/BlendRegression";
import DistillationBottleneck from "./generative-identity-diversity/DistillationBottleneck";
import BankCapacity from "./generative-identity-diversity/BankCapacity";
import DiversityGate from "./generative-identity-diversity/DiversityGate";
import {
  GenerativeControlLocator,
  GenerativeControlMapReturn,
} from "./shared/GenerativeControlLocator";

/**
 * 서로 다른 인물을 만들 때 무엇을 바꿔야 하는지 가리는 실험 설계
 *
 * 자체 측정값은 쓰지 않는다. 숫자는 모두 설명용 가정이며 계산은 본문 CalculationWalkthrough에 있다.
 * 장면 데이터: ./generative-identity-diversity/viz/diversity.shorts.ts
 */
export default function GenerativeIdentityDiversityArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="diversity" />
      <Overview />
      <SeedNull />
      <BlendRegression />
      <DistillationBottleneck />
      <BankCapacity />
      <DiversityGate />
      <GenerativeControlMapReturn current="diversity" />
    </div>
  );
}
