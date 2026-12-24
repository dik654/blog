import Overview from "./generative-measurement-controls/Overview";
import Sections from "./generative-measurement-controls/Sections";
import {
  GenerativeControlLocator,
  GenerativeControlMapReturn,
} from "./shared/GenerativeControlLocator";

/**
 * 계측기도 답을 아는 입력으로 먼저 검증해야 합니다
 *
 * 실험 설계와 문헌 글이다. 점수·임계·바닥값은 모두 설명용 가정이며 실험 값이 아니다.
 * 확인한 출처: ArcFace(arXiv 1801.07698) 초록, Latent Diffusion(arXiv 2112.10752) 초록.
 * 장면 데이터: ./generative-measurement-controls/viz/controls.shorts.ts
 */
export default function GenerativeMeasurementControlsArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="measurement" />
      <Overview />
      <Sections />
      <GenerativeControlMapReturn current="measurement" />
    </div>
  );
}
