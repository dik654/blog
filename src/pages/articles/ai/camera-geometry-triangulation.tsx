import Opening from "./camera-geometry-triangulation/Opening";
import Parallax from "./camera-geometry-triangulation/Parallax";
import Limits from "./camera-geometry-triangulation/Limits";

/**
 * 카메라가 버린 것과 되찾는 법: 투영·시차·삼각측량 (1권, 3D 복원 장의 둘째 글)
 *
 * 쇼츠형 설명 둘(viz/depth.shorts.ts, viz/stereo.shorts.ts)과 3D 그림 둘(viz/TriangulationScene.tsx, 2D 대체 그림 포함)이 본문을 받친다.
 * 근거: 표준 컴퓨터 비전 내용(핀홀 투영, 평행 스테레오, 에피폴라 제약, 쿼터니언)을 직접 계산으로 확인했고 특정 논문을 인용하지 않는다.
 * 공유 숫자(모두 설명용 가정): f=1000px, 영상 1280×720(중심 640, 360), 점 (0.5, -0.2, 5)m → 픽셀 (740, 320), 간격 B=0.2m, 시차 40px → 5m,
 *   d=39 → 5.128m, d=4 → 3 일 때 50m → 66.7m, 오차 근사 δZ ≈ Z²/(f·B)·δd.
 * 이 글이 정본인 것: 투영식과 역투영(vla-embodiment-gap §pixel-to-3d가 링크로 받는다), 삼각측량과 시차-깊이 식, 축척 모호성의 원리.
 */
export default function CameraGeometryTriangulationArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Parallax />
      <Limits />
    </div>
  );
}
