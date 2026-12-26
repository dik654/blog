import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROTATION_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: rotation → sources → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="rotation" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 회전을 숫자 아홉 개 또는 네 개로 적는 두 길</h2>
        <ShortExplainer spec={ROTATION_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            회전을 3×3 행렬 R로 적으면 숫자가 아홉 개인데 자유도는 셋뿐이다. 열마다 길이가 1이어야 하고 서로 직각이어야 한다는 조건이 여섯 개 걸려 있어서, 값을 마음대로 고치면 회전이 아닌 것이 된다.
          </p>
          <p className="leading-7">
            쿼터니언은 같은 회전을 숫자 네 개 (w, x, y, z)로 적고 길이가 1이어야 한다는 조건 하나만 남는다. 축 a를 중심으로 φ만큼 돌리는 회전은 (cos φ/2, a·sin φ/2)다.
          </p>
          <p className="leading-7">
            예로 위쪽 축(0, 1, 0)을 중심으로 90도 돌리면 쿼터니언은 (0.7071, 0, 0.7071, 0)이고 행렬은 [[0, 0, 1], [0, 1, 0], [−1, 0, 0]]이다. 이 행렬이 점 (1, 0, 0)을 (0, 0, −1)로 보낸다.
          </p>
          <p className="leading-7">
            뒤 글에서 가우시안 하나의 방향을 숫자 네 개로 적을 때 쓰는 표기가 이것이다. 지금은 회전이 자유도 셋이고 행렬과 쿼터니언이 같은 회전을 다르게 적는 방식이라는 것만 기억하면 된다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 글의 식과 숫자는 모두 위에서 직접 계산한 것이고 설명용 가정(f = 1000px, B = 0.2m)이다. 투영식, 시차 식, 에피폴라 제약, 쿼터니언 표기는 컴퓨터 비전 교과서의 표준 내용을 정리한 것이며 이 글을 쓰며 특정 논문을 인용하지 않았다.
          </p>
          <p className="leading-7">
            확인하지 못한 것이 있다. 렌즈 왜곡 모델과 기본 행렬을 추정하는 방법, 포즈를 영상만으로 구하는 파이프라인은 이 글에서 다루지 않았고 뒤 글의 몫으로 남겼다. 3D 그림의 간격과 오차 각은 보이게 키운 값이어서 본문 숫자와 비례하지 않는다.
          </p>
          <p className="leading-7">
            로봇 쪽에서 이 식을 어떻게 쓰는지는 <Link to="/cs/ai/vla-embodiment-gap#pixel-to-3d">VLA 글의 픽셀에서 3D로</Link>가 이어받는다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 카메라로 (0.5, −0.2, 5)m와 (0.25, −0.1, 2.5)m를 찍으면 픽셀이 같을까? (답: X/Z와 Y/Z가 같아 같은 픽셀 (740, 320)이다, 3절)
          </p>
          <p className="leading-7">
            간격 B = 0.4m인 카메라 쌍에서 시차가 20px이면 깊이는 얼마일까? (답: 1000 × 0.4 ÷ 20 = 20m, 5절)
          </p>
          <p className="leading-7">
            같은 1px 오차가 10m 점과 20m 점에서 낳는 깊이 오차의 비율은 어떻게 될까? (답: 제곱에 비례하므로 1 대 4, 6절)
          </p>
          <p className="leading-7">
            한 자리에 서서 몸만 돌리며 찍은 사진으로 깊이를 구할 수 있을까? (답: 카메라 중심이 안 움직여 B = 0이고 시차도 0이라 구할 수 없다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
