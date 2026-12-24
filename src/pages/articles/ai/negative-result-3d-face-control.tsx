import Overview from "./negative-result-3d-face-control/Overview";
import WindingBug from "./negative-result-3d-face-control/WindingBug";
import ShapeSurvival from "./negative-result-3d-face-control/ShapeSurvival";
import SeedControl from "./negative-result-3d-face-control/SeedControl";
import BrokenNotDifferent from "./negative-result-3d-face-control/BrokenNotDifferent";
import NegativeGate from "./negative-result-3d-face-control/NegativeGate";
import { GenerativeControlLocator, GenerativeControlMapReturn } from "./shared/GenerativeControlLocator";

/**
 * 3D 메쉬로 정한 얼굴형이 결과까지 전해졌는지 확인하는 순서
 *
 * 자체 측정값은 쓰지 않는다. 숫자는 모두 설명용 가정이다. 장면 데이터: ./negative-result-3d-face-control/viz/control.shorts.ts
 */
export default function NegativeResult3dFaceControlArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="negative" />
      <Overview />
      <WindingBug />
      <ShapeSurvival />
      <SeedControl />
      <BrokenNotDifferent />
      <NegativeGate />
      <GenerativeControlMapReturn current="negative" />
    </div>
  );
}
