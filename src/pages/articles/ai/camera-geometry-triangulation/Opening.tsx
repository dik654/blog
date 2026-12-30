import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DEPTH_LOST_SHORT } from "./viz/depth.shorts";
import { OVERVIEW_HEAD_SHORT, INTRINSICS_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import { SameRayScene } from "./viz/TriangulationScene";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → pinhole → same-ray → intrinsics. 숫자는 ../camera-geometry-triangulation.tsx 머리 주석. 절마다 h2 바로 아래에 절 머리 그림이 먼저 온다. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 사진 한 장으로 책상 폭을 재 달라는 요청에 왜 답할 수 없을까</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            방 사진 한 장을 주고 사진 속 책상의 폭이 몇 센티미터인지 맞혀 보라고 하면 사람은 대충 짐작하지만 계산으로는 답이 나오지 않는다. 사진에서 책상 폭은 픽셀 수로만 남아 있기 때문이다.
          </p>
          <p className="leading-7">
            1m 앞의 작은 컵과 10m 앞의 큰 항아리가 사진에서 같은 크기로 보일 수 있다. 카메라가 3차원 점을 2차원 픽셀로 보낼 때 카메라에서 얼마나 먼지를 나타내는 숫자(깊이)가 결과에서 빠지기 때문이다.
          </p>
          <p className="leading-7">
            깊이가 정확히 어떤 식으로 빠지는지 보고, 사진을 한 장 더 찍으면 어떻게 되살아나는지 숫자로 따라가 보자. 3D 복원 장의 나머지 글이 모두 이 식을 쓴다. 장 전체의 지도는 <Link to="/cs/ai/scene-3d-big-picture">큰 그림 글</Link>에 있다.
          </p>
          <p className="leading-7">
            읽기 전에 벡터와 행렬의 곱셈이 필요하다. <Link to="/cs/ai/math-vectors-inner-products">벡터와 내적</Link>과 <Link to="/cs/ai/math-matrices-svd">행렬과 SVD</Link> 글을 먼저 읽었다면 충분하고, 나머지는 본문에서 풀어 쓴다.
          </p>
        </div>
        <ContentBoundary article="camera-geometry-triangulation" />
      </section>

      <section id="pinhole" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 바늘구멍 카메라의 투영은 Z로 나누는 한 줄이다</h2>
        <ShortExplainer spec={DEPTH_LOST_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            렌즈를 바늘구멍으로 단순화하면 카메라 좌표계의 점 (X, Y, Z)가 픽셀로 가는 길은 u = f·X/Z + cx, v = f·Y/Z + cy 두 줄이다. f는 픽셀 단위의 초점 거리이고 (cx, cy)는 영상 중심이다.
          </p>
          <p className="leading-7">
            숫자를 넣어 보자(설명용 가정). f = 1000px이고 영상이 1280×720이면 중심은 (640, 360)이다. 점 (0.5, −0.2, 5)m는 u = 1000 × 0.5 ÷ 5 + 640 = 740, v = 1000 × (−0.2) ÷ 5 + 360 = 320에 찍힌다.
          </p>
          <p className="leading-7">
            위 그림은 이 계산을 네 장면으로 보인다. 마지막 장면의 역방향 식은 로봇 글 <Link to="/cs/ai/vla-embodiment-gap#pixel-to-3d">픽셀에서 3D로</Link>에서 쓰는 식과 같고, 이 글이 그 식의 출처다.
          </p>
          <p className="leading-7">
            역방향은 깊이를 따로 알 때만 된다. 픽셀 (740, 320)과 깊이 5m가 함께 있으면 X = (740 − 640) ÷ 1000 × 5 = 0.5로 되돌릴 수 있지만, 깊이가 없으면 되돌릴 수 없다.
          </p>
        </div>
      </section>

      <section id="same-ray" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 같은 광선 위의 점은 모두 같은 픽셀에 찍힌다</h2>
        <SameRayScene />
        <div className={PROSE}>
          <p className="leading-7">
            두 번째 점 (1.0, −0.4, 10)m는 X, Y, Z가 모두 첫 점의 두 배다. X/Z와 Y/Z가 그대로라서 같은 픽셀 (740, 320)에 찍히고, 이 비율이 같은 모든 점이 카메라 중심에서 뻗는 반직선 하나(광선) 위에 놓인다.
          </p>
          <p className="leading-7">
            그래서 픽셀 하나가 알려 주는 것은 점이 아니라 광선이다. 이 광선 위에서 두 배 멀리 있는 점도 같은 픽셀에 찍힌다. 물체 전체의 크기와 카메라까지의 거리를 모두 두 배로 늘리면 사진에서 차지하는 크기가 그대로다. 사진만으로는 작은 물체가 가까이 있는지 큰 물체가 멀리 있는지 가리기 어렵다.
          </p>
          <p className="leading-7">
            위 3D 그림에서 가로로 끌어 돌려 보면 5m의 작은 공과 10m의 큰 공이 한 직선 위에 있고, 영상 평면에는 점 하나만 찍히는 것이 보인다. 3D 그림이 열리지 않으면 위에서 내려다본 평면 그림이 대신 나온다.
          </p>
        </div>
      </section>

      <section id="intrinsics" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 카메라의 내부 값 K와 포즈의 여섯 자유도</h2>
        <ShortExplainer spec={INTRINSICS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            픽셀을 만드는 식에는 두 종류의 숫자가 들어 있다. 카메라와 렌즈가 정하는 내부 값 중 f, cx, cy를 3×3 행렬 K로 묶는다. 렌즈 왜곡 계수도 내부 값이지만 이 행렬에는 들어가지 않는다. 줌을 바꾸면 f도 달라진다.
          </p>
          <p className="leading-7">
            위 숫자로 K = [[1000, 0, 640], [0, 1000, 360], [0, 0, 1]]이고, K에 (X, Y, Z)를 곱하면 (1000X + 640Z, 1000Y + 360Z, Z)가 나온다. 마지막 값 Z로 앞의 둘을 나누면 같은 픽셀이 나오고, 사진 묶음 하나는 보통 K를 공유한다.
          </p>
          <p className="leading-7">
            나머지는 카메라가 세계 어디에 어느 쪽을 향해 있느냐다. 위치 3개와 회전 3개(자유도 기준)로 모두 여섯 개이며 사진마다 다르고, 이것을 외부 값 또는 포즈라 부른다. 복원의 절반은 이 포즈를 알아내는 일이다.
          </p>
          <p className="leading-7">
            좌표계는 넷을 거친다. 세계 좌표의 점 p_w가 p_c = R·p_w + t로 카메라 좌표가 되고, Z로 나눈 (X/Z, Y/Z)가 영상 평면 좌표이며, K가 이를 픽셀로 바꾼다. 여기서 R은 회전, t는 이동이다.
          </p>
          <p className="leading-7">
            작은 예를 보자. 카메라가 세계 좌표 (1, 0, 0)에 있고 회전 없이 +Z를 본다면 R은 단위 행렬이고 t = (−1, 0, 0)이다. 세계의 점 (1.5, −0.2, 5)는 카메라 좌표 (0.5, −0.2, 5)가 되어 다시 픽셀 (740, 320)에 찍힌다.
          </p>
        </div>
      </section>
    </>
  );
}
