import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCENE_JOURNEY_SHORT } from "./viz/journey.shorts";
import { OVERVIEW_HEAD_SHORT, LOSTDEPTH_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview → lost-depth → four-moves. 숫자는 ../scene-3d-big-picture.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 폰으로 방을 한 바퀴 찍으면 무슨 일이 일어날까</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            폰으로 방을 천천히 한 바퀴 돌며 사진 120장을 찍었다고 해 보자(설명용 가정). 서비스에 올리면 얼마 뒤 방을 마우스로 돌려 보는 화면이 나오는데, 올린 쪽에서는 한 번의 업로드여도 그 사이에는 서로 다른 일이 네 번 일어난다.
          </p>
          <p className="leading-7">
            그래서 그 네 번의 일을 순서대로 따라가고, 같은 방을 저장하는 방식이 왜 여섯 종류인지, 세대가 바뀔 때마다 무엇이 달라졌는지를 지도로 그린다. 장 전체의 첫 글이라 선행 글은 필요 없다.
          </p>
          <p className="leading-7">
            이 장에서 말하는 복원은 찍은 곳을 3D로 되살리는 일이다. 찍지 않은 곳을 그럴듯하게 지어내는 생성은 6절에서 경계만 긋고 따로 다룬다. 두 일은 결과가 비슷해 보여서 구별하지 않으면 제품을 평가할 수 없다.
          </p>
        </div>
        <ContentBoundary article="scene-3d-big-picture" />
      </section>

      <section id="lost-depth" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 사진에서 사라진 것은 하나, 카메라에서 점까지의 거리</h2>
        <ShortExplainer spec={LOSTDEPTH_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            사진은 3차원 장면을 평면에 눌러 놓은 것이라 각 픽셀에 색은 있어도 거리는 없다. 1m 앞의 작은 컵과 10m 앞의 큰 항아리가 같은 자리를 채울 수 있기 때문이다.
          </p>
          <p className="leading-7">
            그래도 같은 곳을 다른 자리에서 찍은 사진이 여러 장 있으면 거리를 되찾을 수 있다. 같은 점이 사진마다 다른 위치에 찍히는 정도(시차)가 거리에 반비례하고, 두 광선이 만나는 곳이 그 점이기 때문이다.
          </p>
          <p className="leading-7">
            이 장의 모든 방법은 이 원리 하나에서 출발하며, 거리를 구하는 길만 서로 다르다. 식과 숫자는 다음 글 <Link to="/cs/ai/camera-geometry-triangulation">카메라가 버린 것과 되찾는 법</Link>이 손으로 따라가며 보인다.
          </p>
        </div>
      </section>

      <section id="four-moves" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 네 번의 일: 카메라 자리 찾기, 장면 채우기, 저장하기, 다시 그리기</h2>
        <ShortExplainer spec={SCENE_JOURNEY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            업로드한 120장은 먼저 사진 사이의 대응점이 찾아지고, 그 대응점에서 카메라가 각각 어디에 있었는지(포즈)와 장면의 성긴 점이 풀린다. 이것이 카메라 자리 찾기다.
          </p>
          <p className="leading-7">
            다음은 장면 채우기다. 성긴 점만으로는 방이 되지 않으므로 사진과 포즈를 재료로 빈 곳을 채우는 표현을 학습하고, 그 결과가 파일로 저장된다. 마지막으로 뷰어가 새 시점을 요청할 때마다 저장된 장면에서 화면 한 장을 그린다.
          </p>
          <p className="leading-7">
            위 그림은 이 흐름을 여섯 장면으로 보인다. 120장은 가정이고, 학습 41분과 파일 734MB는 가우시안 방식의 논문이 큰 장면 하나에서 보고한 값이다(저자 평가, 한 장의 GPU).
          </p>
          <p className="leading-7">
            그림에서 기억할 것은 둘이다. 학습은 장면마다 한 번이고 렌더는 시점마다 한 번이므로, 사용자가 뷰어에서 돌릴 때 드는 비용은 렌더의 몫이다. 그리고 카메라 자리 찾기가 틀리면 뒤의 모든 일이 틀린다.
          </p>
        </div>
      </section>
    </>
  );
}
