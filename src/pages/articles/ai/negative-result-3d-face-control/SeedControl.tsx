import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import SeedBandViz from "./viz/SeedBandViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function SeedControl() {
  return (
    <section id="seed-control" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">제어 효과가 보일 때 시드 대조군으로 확인하는 법</h2>
        <SeedBandViz />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          제어 강도를 올릴수록 쌍 유사도가 한결같이 내려가면 진짜 레버를 찾은 것처럼 보인다. 그런데 프롬프트·시드·샘플러·단계 수를 고정한 채 맵만 바꾼 비교에는 검증되지 않은 가정이 하나 있다. 바로 시드를 고정했다는 점이다.
        </p>
        <p className="leading-7">
          고정은 재현성에는 맞지만 효과를 검증할 때는 함정이 된다. 바로 그 고정 때문에 형태가 유일하게 바뀐 변수처럼 보이므로, 난수만 바꿔도 같은 크기의 차이가 나는지를 따로 재야 한다.
        </p>
        <p className="leading-7">
          대조군은 반대 방향으로 만든다. 같은 제어 맵 하나를 고정하고 시드만 바꾼 묶음을 여러 개 만들어, 형태 N개를 바꾼 묶음과 같은 지표(쌍 평균 유사도, 변동 계수)로 비교한다.
        </p>
      </div>

      <CalculationWalkthrough
        title="계산 장부 · 형태 묶음과 시드 묶음을 비교하는 방법"
        question="형태 네 개를 바꾼 묶음의 쌍 평균 유사도가 0.40(가정)이고, 형태 하나에 시드만 네 개씩 바꾼 묶음들이 0.38(가정)과 0.35(가정)라면 형태 제어가 있다고 말할 수 있을까?"
        scope="설명용 가정이다. 쌍 평균 유사도는 낮을수록 서로 더 갈라졌다는 뜻이다."
        steps={[
          { label: "형태를 바꾼 묶음", expression: "0.40", result: "기준 값", reason: "제어가 듣는다면 이 값이 시드 묶음보다 뚜렷이 낮아야 한다." },
          { label: "시드만 바꾼 묶음 둘", expression: "0.38, 0.35", result: "형태 묶음과 차이 0.02, 0.05", reason: "시드 묶음 사이의 차이(0.03)와 비슷한 크기다." },
          { label: "판정", expression: "|형태 − 시드| ≤ 시드 묶음 사이 차이", result: "구분되지 않음", reason: "형태를 바꿔 얻은 변화가 난수로 얻는 변화와 같으면 형태 제어가 아니다." },
        ]}
        conclusion="형태 묶음이 시드 묶음의 변동 범위 밖으로 나가야 제어라고 쓸 수 있다. 시드 묶음을 여러 개 만들어 그 범위부터 구한다."
      />
      <div className={PROSE}>
        <p className="leading-7">
          깊이 신호의 출처도 같은 까닭으로 확인한다. 렌더 이미지에 깊이 추정기를 돌리면 추정기가 얼굴에 대해 의견을 가진 두 번째 모델이 되어, 측정하려는 누수를 스스로 만든다. 래스터라이저의 깊이 버퍼를 직접 꺼내고 윤곽도 깊이 불연속에서 뽑으면 이 경로가 막힌다.
        </p>
        <p className="leading-7">
          교란을 걷어낸 비교 설계는 <Link to="/cs/ai/generative-measurement-controls#style-coverage">계측기 검증</Link>에서 다루며, 여기서는 고정해 둔 변수 하나가 결론을 만드는 경우만 가져간다.
        </p>
      </div>
    </section>
  );
}
