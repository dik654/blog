import Overview from "./removal-is-not-inpainting/Overview";
import Sections from "./removal-is-not-inpainting/Sections";
import {
  GenerativeControlLocator,
  GenerativeControlMapReturn,
} from "./shared/GenerativeControlLocator";

/**
 * 지우기는 인페인팅의 한 종류가 아닙니다
 *
 * 실험 설계와 문헌 글이다. 실험 값을 싣지 않고 수치는 설명용 가정이다.
 * 확인한 출처(초록): LaMa 2109.07161, ObjectDrop 2403.18818, SmartEraser 2501.08279, RePaint 2201.09865.
 * 장면 데이터: ./removal-is-not-inpainting/viz/remove.shorts.ts
 */
export default function RemovalIsNotInpaintingArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="removal" />
      <Overview />
      <Sections />
      <GenerativeControlMapReturn current="removal" />
    </div>
  );
}
