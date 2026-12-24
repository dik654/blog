import Opening from "./nerf-volume-rendering/Opening";
import Training from "./nerf-volume-rendering/Training";
import Limits from "./nerf-volume-rendering/Limits";

/**
 * NeRF: 장면을 함수로 저장하고 광선으로 읽는다 (1권, 3D 복원 장의 셋째 글)
 *
 * 쇼츠형 설명 둘(viz/ray.shorts.ts, viz/train.shorts.ts)과 3D 그림 둘(viz/NerfScenes.tsx, 2D 대체 그림 포함)이 본문을 받친다.
 * 근거: NeRF 논문(arXiv 2003.08934, HTML 판을 이 글 작성 중 열어 확인)과 Google Research 글(2023-06-14). 코드는 싣지 않는다(라이선스 확인이 필요한 구현을 인용하지 않음).
 * 공유 숫자: 표본 깊이 2.25/2.75/3.25/3.75m, σ 0/0.4/3.0/5.0, δ=0.5m → α 0/0.181/0.777/0.918, T 1/1/0.819/0.183, 가중치 0/0.181/0.636/0.168,
 *   픽셀 색 (0.63, 0.25, 0.23), 깊이 평균 3.24m(모두 설명용 가정의 손계산). 논문 보고값: 광선 4096개, 표본 64+128(질의 256번), L=10·4(60·24차원),
 *   PSNR 31.01 / 24.88 / 22.26, 실사 26.50 / 24.13, 제거 실험 28.77·27.66·30.06, 학습 1~2일(V100), 렌더 약 30초, 5MB.
 * 이 글이 정본인 것: 볼륨 렌더링 알파 합성 식(뒤 글은 링크로 받는다).
 */
export default function NerfVolumeRenderingArticle() {
  return (
    <div className="space-y-16">
      <Opening />
      <Training />
      <Limits />
    </div>
  );
}
