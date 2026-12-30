import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FEEDFORWARD_PIPELINE_SHORT } from "./viz/pipeline.shorts";
import { PAIRS_HEAD_SHORT, POINTMAP_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import PointmapViz from "./viz/PointmapViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(고전 파이프라인의 취약함) → pointmap(출력 형식 바꾸기, 손계산) → pairs(쌍과 후처리). 숫자는 ../feedforward-3d-reconstruction.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 방 사진 세 장이 거의 겹치지 않으면 같은 점을 찾기 어렵다</h2>
        <ShortExplainer spec={FEEDFORWARD_PIPELINE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            방을 찍은 사진이 세 장뿐이고 서로 겹치는 부분이 적다고 해 보자. 사진에서 3D를 만드는 전통적인 길은 여기서 막힌다.
          </p>
          <p className="leading-7">
            읽기 전에 <Link to="/cs/ai/camera-geometry-triangulation">카메라 글</Link>의 두 장면을 떠올리면 좋다. 사진은 3D를 평면에 눌러 놓은 것이라 깊이가 빠져 있고, 같은 점이 여러 사진에 찍히면 삼각측량으로 그 깊이를 되찾는다는 내용이다.
          </p>
          <p className="leading-7">
            고전 파이프라인은 네 공정이 이어진 사슬이다. 사진 사이의 같은 점을 찾고(특징 매칭), 그 짝으로 카메라 자리를 풀고(포즈 추정), 3D 점을 만들고(삼각측량), 전체 오차를 줄인다(번들 조정). 앞 공정이 틀리면 틀린 값이 뒤로 번지고, 매칭이 아예 안 되면 시작조차 못 한다.
          </p>
          <p className="leading-7">
            이 사슬을 상자 하나로 바꾸려는 흐름이 2023년부터 이어졌다. 3D 정답이 있는 대량의 데이터로 미리 학습한 트랜스포머가 사진 몇 장을 받아 카메라와 3D 점을 한 번의 순전파로 내는 방식이다. 장면마다 최적화하던 일을 학습 때 미리 해 두는 셈이다.
          </p>
          <p className="leading-7">
            그림의 마지막 장면이 이 글 주장의 한계선이다. 학습된 모델이 고전 기하를 대체한 것이 아니라, 고전 최적화에 좋은 초깃값을 아주 빨리 주는 부품이 되었다는 것이다. 이 수치는 뒤 절에서 같이 본다.
          </p>
          <p className="leading-7">
            읽는 순서를 보면, 먼저 출력 형식을 바꾼 아이디어(점 지도)를 보고, 그것을 여러 장으로 넓히는 구조와 그 비용, 한 장짜리 깊이 추정을 거쳐 마지막에 가우시안을 바로 내는 계열로 간다. 가우시안은 <Link to="/cs/ai/gaussian-splatting">가우시안 스플래팅 글</Link>의 표현이므로, 그 글을 먼저 읽어 두면 흐름이 이어진다.
          </p>
        </div>
        <ContentBoundary article="feedforward-3d-reconstruction" />
      </section>

      <section id="pointmap" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 출력 형식을 바꾼다: 픽셀마다 3D 좌표 세 개</h2>
        <ShortExplainer spec={POINTMAP_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 흐름의 출발점은 DUSt3R라는 방법의 선택 하나였다. 깊이 지도(픽셀마다 거리 하나) 대신 점 지도(pointmap, 픽셀마다 3D 좌표 세 개)를 낸다는 것이다. 논문은 문제를 점 지도의 회귀로 바꿔 표준 투영 카메라 모델의 단단한 제약을 풀었다고 설명한다(2026-12-24 초록 확인).
          </p>
          <p className="leading-7">
            사진 두 장을 넣으면 점 지도 두 장이 나오고 둘 다 첫째 사진의 카메라 좌표로 적힌다고 설명된다(초록 밖의 세부라 이 글이 직접 확인하지는 못했다). 둘째 사진의 점 지도가 첫째 카메라 기준이라는 사실이 곧 두 카메라의 상대 위치를 품고 있어서, 포즈를 따로 풀지 않아도 된다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 점 지도 한 칸에서 읽는 것"
          question="사진 A의 픽셀 (740, 320)의 점 지도 값이 (0.5, −0.2, 5.0)이고, 같은 점이 사진 B의 픽셀 (540, 320)에 찍혔을 때 무엇을 알 수 있을까?"
          scope="설명용 가정이다. 두 카메라는 같은 내부 값을 갖고(초점 거리 f 픽셀, 사진 중심 (640, 360)) 같은 방향을 본다. B는 A에서 가로로만 이동했다. 두 점 지도 모두 A의 카메라 좌표로 적는다. 모델 출력이 아니라 손으로 정한 값이다."
          steps={[
            {
              label: "깊이",
              expression: "점 지도 값의 셋째 성분 Z",
              result: "5.0",
              reason: "깊이 지도가 하던 일은 점 지도의 Z 성분으로 그대로 읽힌다.",
            },
            {
              label: "초점 거리 역산",
              expression: "f = (740 − 640) × 5.0 / 0.5",
              result: "1000",
              reason: "투영식 u − cx = f·X/Z를 f에 대해 풀었다. 픽셀 수만 개가 같은 f를 가리키므로 f가 정해진다.",
            },
            {
              label: "B가 본 같은 점",
              expression: "X_B = (540 − 640) × 5.0 / 1000",
              result: "−0.5",
              reason: "B의 카메라 좌표에서 같은 점은 가로 −0.5, 깊이 5.0이어야 맞다.",
            },
            {
              label: "상대 위치",
              expression: "X_A − X_B = 0.5 − (−0.5)",
              result: "1.0",
              reason: "같은 점이 A 기준 +0.5, B 기준 −0.5이므로 B가 A보다 오른쪽으로 1.0 단위 옮겨 있다.",
            },
          ]}
          conclusion="점 지도 한 칸과 A의 픽셀에서 깊이 5.0과 초점 거리 1000을 구한다. B에 찍힌 픽셀까지 대조하면 B가 A의 오른쪽으로 1.0 단위 떨어져 있음을 알 수 있다."
          caveats={[
            "회전이 없다고 둔 단순한 예다. 회전이 있으면 두 점 사이의 강체 변환(회전과 이동)을 풀어야 한다.",
            "실제 점 지도는 축척이 정규화되어 있어 1.0이 몇 미터인지는 알 수 없고 비율만 나온다.",
          ]}
        />
        <PointmapViz />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 둘째 장면이 필요성을 보인다. 사진마다 자기 카메라를 원점으로 점을 적으면 같은 상자가 1m 어긋난 곳에 놓여 포갤 수 없고, 셋째 장면처럼 한 좌표계로 적어야 두 점 구름이 맞물린다.
          </p>
          <p className="leading-7">
            망은 점 지도 옆에 신뢰도 지도도 낸다. 가려진 곳이나 하늘처럼 점의 값을 믿기 어려운 픽셀을 걸러 내려는 것이고, 넷째 장면이 그 모습이다. 신뢰도와 점 지도를 같이 학습시키는 식의 세부는 이 글이 직접 열지 못한 부분이다.
          </p>
        </div>
      </section>

      <section id="pairs" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 두 장짜리 망을 여러 장에 쓰면 쌍을 맞추는 비용이 든다</h2>
        <ShortExplainer spec={PAIRS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            DUSt3R는 기본적으로 사진 두 장을 푸는 방법이다. 논문에 따르면 사진이 둘을 넘을 때는 쌍별 결과를 한 기준 좌표에 놓는 전역 정렬 전략을 쓴다(초록 확인). 쌍마다 점 지도를 구한 뒤 서로 어긋나는 회전·이동·축척을 맞추는 후처리다.
          </p>
          <p className="leading-7">
            이 방식의 비용은 쌍의 수에서 나온다. 사진 N장의 모든 쌍은 N(N−1)/2개라서 10장이면 45쌍, 32장이면 496쌍, 100장이면 4,950쌍이 된다. 사진이 늘수록 망을 돌릴 횟수가 제곱으로 늘고 정렬해야 할 변수도 함께 늘어난다.
          </p>
          <p className="leading-7">
            그렇다면 사진을 쌍으로 쪼개 나중에 맞추지 말고, 처음부터 전부 한꺼번에 넣어 모든 사진의 점 지도와 카메라를 같이 내면 안 될까? 다음 절의 구조가 그 답이다.
          </p>
        </div>
      </section>
    </>
  );
}
