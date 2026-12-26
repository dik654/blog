import Opening from "./gaussian-splatting/Opening";
import Render from "./gaussian-splatting/Render";
import Training from "./gaussian-splatting/Training";
import Limits from "./gaussian-splatting/Limits";

/**
 * 3D 가우시안 스플래팅: 조각을 던져 붙여 실시간으로 (1권, scene-3d 장)
 *
 * 쇼츠형 설명(ShortExplainer)을 먼저 보이고, 문단은 이유와 한계만 쓴다. 계산은 CalculationWalkthrough로 푼다.
 * 절 머리 그림(h2 바로 아래): overview, piece, composite, tiles, density, numbers, limits, license는 ShortExplainer, shape·project는 3D 그림(ShapeViz, ProjectViz).
 * 장면 데이터: ./gaussian-splatting/viz/{overview,piece,composite,frame,density,numbers,limits,license}.shorts.ts (spec id gaussian-*, 감사: node scripts/audit-short-explainer.mjs)
 * 3D 그림: ./gaussian-splatting/viz/{ShapeViz,ProjectViz,OrderViz}.tsx (Scene3DCanvas, 2D 대체 그림 포함). 학습한 장면이 아니라 손으로 정한 설명용 조각이다.
 * 근거: 조사 노트(.ops-logs/scene-3d-reconstruction-research.md) 3.10절. 2026-12-24에 직접 연 것은 원 논문 초록·HTML 본문(표 1, 밀도 조절 설정, 한계, 타일 정렬)과
 *   원 구현·gsplat의 LICENSE 파일이다. 원 구현은 비상업 라이선스라 코드와 학습된 장면 파일은 싣지 않았다(codebase 폴더 없음).
 * 선행(대기): nerf-volume-rendering, camera-geometry-triangulation 글이 아직 없거나 등록 전이라 개념 id는 쓰지 않고 본문 링크만 건다.
 * 공유 숫자(설명용 가정이거나 논문 보고값):
 *   - 조각 하나 3 + 3 + 4 + 1 + 48 = 59개, 59 × 4 = 236바이트, 300만 개 = 708,000,000 ≈ 700MB(논문 보고 734MB).
 *   - 화면 퍼짐 f·σ/Z: f=1000, Z=5, σ=(0.30, 0.10) → 60 × 20px. α = 0.8 × exp(−0.5) = 0.49.
 *   - 세 조각 합성 α 0.5, 0.6, 0.9 → (0.50, 0.30, 0.18), 남은 빛 0.02. 순서를 파랑·빨강·초록으로 바꾸면 (0.05, 0.03, 0.90).
 *   - 1920×1080 = 120 × 68 = 8,160 타일, 평균 4칸이면 키 1,200만 개(가정).
 *   - 논문 표(Mip-NeRF 360): 3만 스텝 PSNR 27.21 · 41분 33초 · 134 FPS · 734MB, Mip-NeRF 360 27.69 · 48시간 · 0.06 FPS · 8.6MB. 약 69배, 2,200배, 85배.
 */
export default function GaussianSplattingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Render />
      <Training />
      <Limits />
    </div>
  );
}
