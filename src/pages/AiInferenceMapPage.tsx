import { AI_INFERENCE_MAP } from "@/content/maps";
import BigPictureMapPage from "./ai-map/BigPictureMapPage";

/** AI 추론 인프라 큰 그림 지도 (/cs/ai/map). 화면은 모든 지도가 함께 쓰는 BigPictureMapPage입니다. */
export default function AiInferenceMapPage() {
  return <BigPictureMapPage map={AI_INFERENCE_MAP} />;
}
