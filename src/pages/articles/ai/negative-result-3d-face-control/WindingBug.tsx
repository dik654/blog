import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import WindingNormalViz from "./viz/WindingNormalViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function WindingBug() {
  return (
    <section id="winding-bug" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">렌더가 밋밋할 때 진폭을 키우기 전에 감김 순서와 법선을 확인하는 법</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          눈두덩과 코를 만든 메쉬를 렌더했는데 매끈한 덩어리만 나온다고 해 봅시다. 변형 진폭을 키우는 것이 첫 반응이지만, 같은 조정을 두 번 하고도 그대로면 세 번째로 넘어가지 말고 재는 쪽으로 바꿔야 합니다.
        </p>
        <p className="leading-7">
          잴 것은 두 가지입니다. 형태가 실제로 있는지(예: 중심선의 최대 깊이와 옆면 깊이의 차)와 그 면이 카메라를 향하는지입니다. 앞의 값이 충분한데 뒤의 값이 0이면 모양이 아니라 면의 방향이 문제입니다.
        </p>
        <p className="leading-7">
          래스터라이저는 보통 정점이 화면에서 반시계로 감기는 삼각형을 앞면으로 보고 뒷면은 버립니다(Khronos의 면 컬링 문서에 있는 기본 규칙이지만 이 글에서는 문서를 열지 못해 확인하지 못했습니다). 감김 순서가 뒤집힌 메쉬는 앞면이 사라지고 안쪽 면이 그려집니다.
        </p>
        <p className="leading-7">
          방향은 삼각형 한 개로 계산됩니다. 정점 a, b, c에서 법선은 n = (b − a) × (c − a)이고, 카메라를 향한다는 것은 n과 면에서 카메라로 향하는 벡터 v의 내적이 양수라는 뜻입니다.
        </p>
      </div>
      <WindingNormalViz />

      <CalculationWalkthrough
        title="계산 장부 · 삼각형 하나의 법선이 카메라를 향하는가"
        question="a = (0,0,0), b = (1,0,0), c = (0,1,0)이고 카메라가 +z 쪽에 있을 때, 정점 순서 a-b-c와 a-c-b의 법선은 각각 어디를 향하나요?"
        scope="설명용 가정입니다. 카메라 방향 v = (0,0,1)(가정), 오른손 좌표계."
        steps={[
          { label: "a-b-c의 법선", expression: "(1,0,0) × (0,1,0)", result: "(0,0,1)", reason: "두 변의 외적입니다." },
          { label: "a-b-c의 내적", expression: "(0,0,1) · (0,0,1)", result: "+1", reason: "양수이므로 카메라를 향한 앞면입니다." },
          { label: "a-c-b로 뒤집으면", expression: "(0,1,0) × (1,0,0)", result: "(0,0,−1)", reason: "순서를 바꾸면 부호만 반대가 됩니다." },
          { label: "뒤집힌 순서의 내적", expression: "(0,0,−1) · (0,0,1)", result: "−1", reason: "음수이므로 뒷면이고 컬링되어 사라집니다." },
        ]}
        conclusion="앞쪽에 있는 면 수천 개(가정) 가운데 내적이 양수인 면이 0개이면 감김 순서가 뒤집힌 것이고, 정점 순서의 두 인덱스를 맞바꾸면 됩니다."
        caveats={["좌표계(오른손/왼손)와 카메라 방향 규약에 따라 부호 기준이 반대일 수 있어, 알려진 앞면 하나로 먼저 부호를 확인합니다."]}
      />
      <div className={PROSE}>
        <p className="leading-7">
          이 점검은 한 번 고치고 끝내지 않고 이전 단계의 메쉬에도 돌려야 합니다. 부품을 조립한 메쉬는 뒷면 실루엣이 우연히 얼굴처럼 보여서 같은 버그가 있어도 정상으로 보일 수 있습니다.
        </p>
        <p className="leading-7">
          눈으로 그럴듯하다는 것은 정상이라는 증거가 아닙니다. 답을 아는 입력(알려진 앞면)을 계측에 통과시키는 절차는 <Link to="/cs/ai/generative-measurement-controls#overview">계측기 검증</Link>이 다루고, 여기서는 그 절차가 렌더링에도 적용된다는 점만 가져갑니다.
        </p>
      </div>
    </section>
  );
}
