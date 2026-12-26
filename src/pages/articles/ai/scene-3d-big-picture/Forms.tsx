import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCENE_FORMS_SHORT } from "./viz/forms.shorts";
import RepresentationScene from "./viz/RepresentationScene";
import { GENERATIONS_HEAD_SHORT, INVENT_HEAD_SHORT, MAP_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: six-forms → four-generations → invent-vs-record → chapter-map. 숫자는 ../scene-3d-big-picture.tsx 머리 주석. */
export default function Forms() {
  return (
    <>
      <section id="six-forms" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 3D 모델이라는 말이 가리키는 여섯 가지 저장 방식</h2>
        <ShortExplainer spec={SCENE_FORMS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            같은 장면을 어떻게 저장하느냐에 따라 할 수 있는 일이 갈린다. 점 구름은 점의 위치와 색 목록, 메시는 꼭짓점과 삼각형과 텍스처 그림, 복셀은 공간을 정육면체 칸으로 나눠 칸마다 값 하나, 거리 함수는 한 점에서 가장 가까운 표면까지의 거리를 저장한다.
          </p>
          <p className="leading-7">
            나머지 둘은 모양이 아니라 보이는 색을 저장한다. 방사장(NeRF)은 점과 방향을 넣으면 밀도와 색을 내는 함수이고, 가우시안 덩어리는 위치와 모양과 불투명도와 색을 가진 반투명 타원체 수백만 개다.
          </p>
          <p className="leading-7">
            앞의 넷은 기하를 저장하고 색은 덧붙이며, 뒤의 둘은 어느 방향에서 보면 어떤 색이 보이는지를 저장하고 모양은 부산물로 따라온다. 치수 재기와 충돌 시뮬레이션에는 앞쪽이, 부동산 둘러보기에는 뒤쪽이 맞는다.
          </p>
          <p className="leading-7">
            그래서 제품이 3D로 만들어 준다고 할 때 첫 질문은 어느 쪽을 내놓느냐다. 위 그림은 여섯 방식이 적어 두는 것과 잘하는 일, 못하는 일을 한 장씩 보인다.
          </p>
          <p className="leading-7">
            아래 3D 그림은 같은 작은 방을 점 구름, 메시, 가우시안으로 바꿔 보여 준다. 가로로 끌어 돌려 보면 점 구름은 점 사이가 비고, 메시는 면이 서고, 가우시안은 가장자리가 번진다.
          </p>
        </div>
        <RepresentationScene />
      </section>

      <section id="four-generations" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 네 세대: 기하로 푼다, 함수로 학습한다, 조각으로 학습한다, 한 번에 예측한다</h2>
        <ShortExplainer spec={GENERATIONS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째 세대는 기하로 푼다. 특징점을 맞추고 삼각측량과 최적화로 포즈와 점을 풀고, 점을 촘촘하게 만들어 메시로 감싸는 고전적인 파이프라인(SfM, MVS)이며, 뒤의 세대도 포즈를 구하는 데 여전히 쓴다.
          </p>
          <p className="leading-7">
            둘째 세대 NeRF는 장면을 신경망 함수로 저장하고, 렌더한 그림이 사진과 같아지도록 학습한다. 논문이 보고한 값은 한 장면에 V100 한 장으로 1~2일 학습, 한 장 렌더에 약 30초, 저장 약 5MB다(저자 평가).
          </p>
          <p className="leading-7">
            셋째 세대 가우시안 스플래팅은 같은 학습을 수백만 개의 반투명 타원체로 한다. 논문은 같은 큰 장면 데이터셋에서 Mip-NeRF 360 방식이 48시간, 0.06 FPS, 8.6MB(원 논문 값을 가져온 것)이고 자기 방식은 41분, 134 FPS, 734MB라고 보고했다(A6000 한 장, 저자 평가).
          </p>
          <p className="leading-7">
            읽는 법은 이렇다. 학습과 렌더가 빨라진 대가로 파일이 커졌고, 두 방식의 화질 점수(PSNR 27.69 대 27.21)는 같은 표에서 비슷하지만 앞의 값은 다른 GPU와 다른 논문에서 가져온 수치라 조건이 같지 않다.
          </p>
          <p className="leading-7">
            넷째 세대는 대량의 3D 데이터로 미리 학습한 큰 신경망이 사진 몇 장을 받아 한 번의 순전파로 카메라와 3D 점을 내놓는 방식이다. VGGT 논문은 입력이 한 장에서 수백 장이고 출력이 카메라 값, 점 지도, 깊이 지도, 3D 점 궤적이며 1초 안에 복원한다고 주장한다(저자 주장, 조건은 초록에 없음).
          </p>
          <p className="leading-7">
            네 세대는 바꿔 쓰는 관계가 아니라 쌓이는 관계다. 앞 세대가 포즈와 평가 기준을 대 주고 뒤 세대가 속도와 시점의 자유를 가져오는 식이어서, 어느 것이 최신인지가 아니라 입력 사진 수, 기다릴 시간, 필요한 출력 형식으로 고른다.
          </p>
        </div>
      </section>

      <section id="invent-vs-record" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 찍지 않은 곳은 비워 두거나 지어낸다</h2>
        <ShortExplainer spec={INVENT_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            복원은 찍은 곳까지만 3D가 된다. 의자 뒤나 문 밖처럼 사진에 없는 곳은 구멍으로 남거나 흐려지며, 이것이 복원 방식의 정직한 한계다.
          </p>
          <p className="leading-7">
            최근 제품 일부는 이 구멍을 확산 모델로 메우거나 아예 사진 없이 처음부터 만든다. 한 월드 생성 서비스는 2025-11-12 발표 글에서 글, 이미지, 영상, 거친 3D 배치를 입력으로 받아 가우시안, 메시, 영상으로 내보낸다고 밝혔다(제작사 주장, 이후 변경은 확인하지 못함).
          </p>
          <p className="leading-7">
            두 결과는 같은 뷰어에서 비슷하게 보인다. 그래서 질문은 이 칸이 찍힌 것인가 지어진 것인가가 되고, 치수 재기나 점검 같은 일에서는 지어진 칸을 믿을 수 없다.
          </p>
          <p className="leading-7">
            월드 모델과의 경계는 <Link to="/cs/ai/modern-image-model-stack#world-model-boundary">이미지 모델 지형도의 월드 모델 절</Link>이 긋는다. 이 장은 찍은 곳을 되살리는 쪽을 먼저 끝까지 다룬다.
          </p>
        </div>
      </section>

      <section id="chapter-map" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 이 장의 지도: 어느 글이 어느 칸을 맡을까</h2>
        <ShortExplainer spec={MAP_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지도는 본문에서 칸마다 설명을 끝낸 뒤 참조하는 용도다. 이 글 다음에 읽을 글은 카메라 글이고, 그 뒤로 이어지는 순서는 아래 표와 같다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">칸</th>
                <th className="py-2 pr-3">묻는 것</th>
                <th className="py-2">글</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="py-2 pr-3">카메라와 깊이</td><td className="pr-3">사진에서 무엇이 사라지고 어떻게 되찾나</td><td><Link className="underline" to="/cs/ai/camera-geometry-triangulation">카메라와 삼각측량</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">기하로 풀기</td><td className="pr-3">포즈와 점을 영상만으로 어떻게 푸나</td><td>고전 파이프라인의 한계와 조합은 <Link className="underline" to="/cs/ai/feedforward-3d-reconstruction">피드포워드 복원</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">함수로 학습</td><td className="pr-3">장면을 망에 넣고 렌더로 비교하면</td><td><Link className="underline" to="/cs/ai/nerf-volume-rendering">NeRF</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">조각으로 학습</td><td className="pr-3">수백만 개 타원체를 화면에 던지면</td><td><Link className="underline" to="/cs/ai/gaussian-splatting">가우시안 스플래팅</Link></td></tr>
              <tr className="border-b"><td className="py-2 pr-3">한 번에 예측</td><td className="pr-3">순전파 한 번으로 카메라와 점을 내면</td><td><Link className="underline" to="/cs/ai/feedforward-3d-reconstruction">피드포워드 복원</Link></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
