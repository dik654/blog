import ShortExplainer from "@/components/viz/ShortExplainer";
import { STEREO_SHORT } from "./viz/stereo.shorts";
import { SCALE_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import EpipolarScene from "./viz/EpipolarScene";
import { BaselineScene } from "./viz/TriangulationScene";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: parallax → error → epipolar → scale. 숫자는 ../camera-geometry-triangulation.tsx 머리 주석. 절마다 h2 바로 아래에 절 머리 그림이 먼저 온다. */
export default function Parallax() {
  return (
    <>
      <section id="parallax" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 카메라를 옆으로 옮기면 가까운 것이 더 많이 움직인다</h2>
        <ShortExplainer spec={STEREO_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            기차 창밖을 보면 가까운 전봇대는 휙 지나가고 먼 산은 거의 제자리다. 같은 이동에 화면에서 움직이는 양(시차)이 거리에 반비례하기 때문이고, 이 반비례가 사라진 깊이를 되찾는 단서다.
          </p>
          <p className="leading-7">
            나란한 두 카메라가 같은 방향을 보고 B = 0.2m 떨어져 있다고 하자(설명용 가정, f = 1000px). 어떤 점이 왼쪽 사진에서 x = 690, 오른쪽 사진에서 x = 650에 찍혔으면 시차 d = 40px이고 깊이는 Z = f·B/d = 1000 × 0.2 ÷ 40 = 5m다.
          </p>
          <p className="leading-7">
            이 식은 위의 투영식에서 바로 나온다. 왼쪽 카메라의 u = f·X/Z + cx와 오른쪽 카메라의 u′ = f·(X − B)/Z + cx를 빼면 X와 cx가 지워지고 f·B/Z만 남아, 같은 점의 두 픽셀 차이가 곧 d다.
          </p>
          <p className="leading-7">
            이 방식이 되려면 세 요소가 필요하다. 같은 점의 두 픽셀(대응점), 두 카메라의 상대 위치와 방향(포즈), 그리고 그 결과인 3D 점이다. 셋 중 둘을 알면 나머지가 나오는데, 폰으로 찍은 사진 묶음에는 셋 모두 없다.
          </p>
          <p className="leading-7">
            이 닭과 달걀 문제를 어떻게 푸는지는 이 글의 범위 밖이고, 대응점을 먼저 영상만으로 구한 뒤 포즈와 점을 함께 푸는 고전적인 방법과 그 뒤의 방법들이 장의 나머지 글이다. 여기서는 포즈를 안다고 두고 깊이가 얼마나 믿을 만한지만 본다.
          </p>
        </div>
      </section>

      <section id="error" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 깊이 오차는 거리의 제곱으로 커지고 카메라 간격이 넓을수록 줄어든다</h2>
        <BaselineScene />
        <div className={PROSE}>
          <p className="leading-7">
            매칭이 1픽셀 틀리면 어떻게 되는지 같은 식에 넣어 보자. d가 39가 되면 Z = 200 ÷ 39 = 5.128m라서 5m 점이 13cm 어긋난다. 먼 점은 사정이 다른데, d = 4px(Z = 50m)가 d = 3px로 틀리면 Z = 66.7m가 되어 17m나 틀린다.
          </p>
          <p className="leading-7">
            Z = f·B/d에서 시차 d가 줄면 깊이 Z는 늘어난다. d로 미분하고 변화량의 크기만 비교하면 |δZ| ≈ Z²/(f·B) · |δd|다. 5m에서는 25 ÷ 200 = 0.125m로 위 13cm와 가깝고, 50m에서는 12.5m로 직접 계산한 약 17m보다 작게 나온다. 먼 곳에서는 선형 근사가 거칠어지기 때문이다.
          </p>
          <p className="leading-7">
            읽을 곳은 둘이다. 하나는 Z의 제곱에 비례하는 오차여서 두 배 먼 점은 오차가 네 배가 되고, 다른 하나는 분모의 B여서 간격을 넓히면 줄어든다. 위 3D 그림은 같은 각도 오차가 간격에 따라 깊이 범위로 얼마나 번지는지 보인다.
          </p>
          <p className="leading-7">
            그림의 간격과 오차 각은 보이도록 키운 값이다. 간격이 깊이의 4분의 1일 때 오차 범위가 짧고, 4분의 1로 줄이면 광선이 거의 나란해져 같은 각도 오차에도 범위가 4배 넘게 늘어난다.
          </p>
          <p className="leading-7">
            촬영 요령 하나가 여기서 나온다. 제자리에서 몸만 돌려 찍으면 카메라 중심이 움직이지 않아 B = 0이고 시차도 0이라 깊이를 되찾을 수 없다. 걸음을 옮겨 가며 찍어야 하는 이유는 이 식에 있다.
          </p>
        </div>
      </section>

      <section id="epipolar" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 대응점은 아무 데나 있지 않고 한 직선 위에만 있다</h2>
        <EpipolarScene />
        <div className={PROSE}>
          <p className="leading-7">
            왼쪽 사진의 픽셀 하나는 광선 하나이고, 그 광선을 오른쪽 카메라로 찍으면 오른쪽 사진 위의 직선 하나가 된다. 대응하는 픽셀은 반드시 그 직선(에피폴라 선) 위에 있다.
          </p>
          <p className="leading-7">
            위 숫자 예처럼 두 카메라가 나란하면 이 직선은 같은 높이의 가로줄이다. 영상이 1280×720이면 아무 데나 찾을 때 후보가 921,600개이고 줄 위에서만 찾으면 1,280개이므로 탐색이 720분의 1로 줄어든다.
          </p>
          <p className="leading-7">
            카메라가 나란하지 않은 일반적인 경우에도 두 사진 사이의 이 관계를 3×3 행렬 하나(기본 행렬)가 담는다. 대응점 후보가 이 관계를 만족하는지로 잘못된 짝을 걸러 내는 데 쓰이고, 이어지는 파이프라인 글이 이를 이어받는다.
          </p>
        </div>
      </section>

      <section id="scale" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 사진만으로는 장면의 크기를 알 수 없다</h2>
        <ShortExplainer spec={SCALE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            위 숫자에서 간격을 두 배(B = 0.4m)로, 점을 두 배 먼 곳(Z = 10m)으로 옮겨 보면 시차는 d = 1000 × 0.4 ÷ 10 = 40px로 그대로다. 장면과 카메라 이동을 함께 키우면 모든 사진이 똑같이 나온다.
          </p>
          <p className="leading-7">
            그래서 사진 묶음에서 복원한 결과는 모양은 맞아도 단위가 없다. 정해지지 않는 것은 자유도로 크기 1, 회전 3, 이동 3, 모두 일곱 개이므로 실제 치수는 길이를 아는 물체나 센서 값을 밖에서 넣어야 한다.
          </p>
        </div>
      </section>
    </>
  );
}
