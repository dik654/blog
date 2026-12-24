import Opening from "./feedforward-3d-reconstruction/Opening";
import Joint from "./feedforward-3d-reconstruction/Joint";
import Splats from "./feedforward-3d-reconstruction/Splats";
import Limits from "./feedforward-3d-reconstruction/Limits";

/**
 * 최적화 없이 한 번에: 점 지도, 깊이, 가우시안을 바로 낸다 (1권, scene-3d 장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 장면 데이터: ./feedforward-3d-reconstruction/viz/{pipeline,alternating,gaussian-head}.shorts.ts
 *   (spec id feedforward-pipeline, feedforward-alternating, feedforward-gaussian, 감사: node scripts/audit-short-explainer.mjs)
 * 3D 그림: ./feedforward-3d-reconstruction/viz/PointmapViz.tsx (Scene3DCanvas, 2D 대체 그림 포함). 점은 손으로 정한 값이며 모델 출력이 아니다.
 * 근거: 조사 노트(.ops-logs/scene-3d-reconstruction-research.md) 3.12~3.15절. 2026-12-24에 직접 연 것은 VGGT 논문 본문, VGGT 저장소 README, DUSt3R·π³·MapAnything·
 *   Depth Anything 3·Depth Anything V2·pixelSplat·SHARP 초록, Depth Anything V2 README다. 조사 노트와 달라진 값: Depth Anything 3의 VGGT 대비 이득이
 *   노트의 35.7%·23.6%에서 오늘 초록의 44.3%·25.1%로 바뀌어 초록 값을 썼다. pixelSplat 렌더 이득은 노트의 650배가 아니라 초록의 2.5자릿수(약 300배)로 썼다.
 * 코드·가중치·학습된 장면은 싣지 않았다(codebase 폴더 없음). VGGT는 원래 체크포인트 비상업, VGGT-1B-Commercial 상업 가능(군사 제외, README 확인).
 * 선행(대기): camera-geometry-triangulation 글의 등록 모듈이 아직 없어 개념 id를 쓰지 못하고 본문 링크만 건다.
 * 공유 숫자(설명용 가정이거나 논문 보고값):
 *   - 점 지도 한 칸: f=1000, 중심 (640, 360), 픽셀 (740, 320) → (0.5, −0.2, 5.0). B 픽셀 (540, 320) → X_B = −0.5, 상대 위치 1.0.
 *   - 쌍 수 N(N−1)/2: 10장 45, 32장 496, 100장 4,950, 20장 190.
 *   - VGGT 논문 표(AUC@30, RealEstate10K / CO3Dv2 / 시간): 고전 45.2 / 25.3 / 15초, DUSt3R 67.7 / 76.7 / 7초, MASt3R 76.4 / 81.8 / 9초, VGGT 85.3 / 88.2 / 0.2초, +조정 93.5 / 91.8 / 1.8초.
 *   - 시간·메모리(336×518, H100): 1장 0.04초 1.88GB, 10장 0.14초 3.63GB, 50장 1.04초 11.41GB, 100장 3.12초 21.15GB, 200장 8.75초 40.63GB. 888토큰/장(패치 14 가정).
 *   - 픽셀당 가우시안: 8장 × 512 × 512 = 2,097,152개, × 236바이트 ≈ 495MB(가우시안 스플래팅 글의 236바이트).
 */
export default function Feedforward3dReconstructionArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Joint />
      <Splats />
      <Limits />
    </div>
  );
}
