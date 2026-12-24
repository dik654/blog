import Overview from "./roi-resolution-identity-budget/Overview";
import TokenBudget from "./roi-resolution-identity-budget/TokenBudget";
import DenoiseWindow from "./roi-resolution-identity-budget/DenoiseWindow";
import RoiCrop from "./roi-resolution-identity-budget/RoiCrop";
import UpscaleKnownAnswer from "./roi-resolution-identity-budget/UpscaleKnownAnswer";
import ResolutionGate from "./roi-resolution-identity-budget/ResolutionGate";
import {
  GenerativeControlLocator,
  GenerativeControlMapReturn,
} from "./shared/GenerativeControlLocator";

/**
 * 같은 편집이 얼굴 크기에 따라 성공하고 실패합니다
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 계산은 CalculationWalkthrough로 푼다. 장면 데이터: ./roi-resolution-identity-budget/viz/roi.shorts.ts
 * 공유 숫자(모두 설명용 가정): 축소 배율 f=8, 패치 p=2, 얼굴 96픽셀→토큰 6²=36, 잘라 키운 320픽셀→20²=400(약 11배).
 *   모델 예산 100만 픽셀에 400만 픽셀 크롭이면 한 변 0.5배, 얼굴 320→160. 노이즈 비율 0.25·0.40은 계산 예시.
 * 근거(2026-12-24 초록 페이지를 열어 확인): arXiv 2112.10752(LDM), 2212.09748(DiT), 2108.01073(SDEdit), 2307.01952(SDXL), 1711.06077(Perception-Distortion).
 * 이 글은 실험 보고가 아니라 실험 설계와 문헌 정리다. 측정값은 싣지 않는다.
 */
export default function RoiResolutionIdentityBudgetArticle() {
  return (
    <div className="space-y-16">
      <GenerativeControlLocator current="resolution" />
      <Overview />
      <TokenBudget />
      <DenoiseWindow />
      <RoiCrop />
      <UpscaleKnownAnswer />
      <ResolutionGate />
      <GenerativeControlMapReturn current="resolution" />
    </div>
  );
}
