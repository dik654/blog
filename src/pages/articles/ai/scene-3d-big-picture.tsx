import Opening from "./scene-3d-big-picture/Opening";
import Forms from "./scene-3d-big-picture/Forms";
import Limits from "./scene-3d-big-picture/Limits";

/**
 * 큰 그림: 사진이 3D 장면이 되기까지 (1권, 3D 복원 장의 첫 글)
 *
 * 쇼츠형 설명 둘(viz/journey.shorts.ts, viz/forms.shorts.ts)과 절 머리 그림 다섯(viz/sectionHeads.shorts.ts), 3D 그림 하나(viz/RepresentationScene.tsx, 2D 대체 그림 포함)가 본문을 받친다.
 * 모든 본문 절의 h2 바로 아래에 그 절의 흐름 그림이 온다(3절은 journey, 4절은 forms).
 * 근거: 3D 복원 조사 노트(.ops-logs/scene-3d-reconstruction-research.md) 3.3·3.7·3.10절의 구조와, 이 글 작성 중 직접 연 논문 초록·표
 *   (NeRF, 3D Gaussian Splatting Table 1, VGGT 초록, Marble 발표 글 2025-11-12). 코드는 싣지 않는다.
 * 공유 숫자: 사진 120장(설명용 가정). 논문 보고값(저자 평가): NeRF 1~2일·약 30초·약 5MB(V100), 가우시안 41분 33초·134 FPS·734MB·PSNR 27.21(A6000),
 *   Mip-NeRF 360 방식 48시간·0.06 FPS·8.6MB·PSNR 27.69(원 논문 값을 가져온 것, 다른 GPU).
 * 이 글이 정본인 것: 여섯 저장 방식의 비교, 네 세대 구분, 복원 대 생성의 경계, 장 지도. 알파 합성 식은 nerf-volume-rendering, 투영·삼각측량은 camera-geometry-triangulation이 정본이다.
 */
export default function SceneThreeDBigPictureArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Forms />
      <Limits />
    </div>
  );
}
