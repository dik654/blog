import Overview from "./masked-edit-verb-routing/Overview";
import Sections from "./masked-edit-verb-routing/Sections";
import {
  GenerativeControlLocator,
  GenerativeControlMapReturn,
} from "./shared/GenerativeControlLocator";

/**
 * "편집"은 한 동작이 아니라 요구가 서로 다른 여섯 동작입니다
 *
 * 실험 설계와 문헌 글이다. 모든 수는 설명용 가정이며 실험 값이 아니다.
 * 확인한 출처(초록): InstructPix2Pix 2211.09800, FLUX.1 Kontext 2506.15742, ControlNet 2302.05543, RePaint 2201.09865.
 * 장면 데이터: ./masked-edit-verb-routing/viz/verb.shorts.ts
 */
export default function MaskedEditVerbRoutingArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="verbs" />
      <Overview />
      <Sections />
      <GenerativeControlMapReturn current="verbs" />
    </div>
  );
}
