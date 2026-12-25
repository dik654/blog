import { Link } from "react-router-dom";
import BrokenCurveViz from "./viz/BrokenCurveViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function BrokenNotDifferent() {
  return (
    <section id="broken-not-different" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">낮은 유사도가 다른 사람인지 망가진 이미지인지 가르는 법</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          제어 강도를 끝까지 올리면 유사도가 가장 낮아지는 것은 거의 당연합니다. 조건이 모델의 사전을 누르면 이미지가 무너지고, 무너진 이미지는 어떤 얼굴과도 닮지 않기 때문입니다.
        </p>
        <p className="leading-7">
          그래서 얼굴 유사도를 계산하기 전에 얼굴 검출이 성공했는지를 먼저 세야 합니다. 유사도는 검출된 이미지에서만 나오므로 검출 실패는 낮은 유사도로 둔갑하거나 표에서 조용히 빠집니다. 둘 다 결론을 왜곡합니다.
        </p>
        <p className="leading-7">
          보고에는 강도별 검출 성공률을 유사도 옆에 적고, 검출된 이미지만 유사도에 넣었다는 것을 밝힙니다. 사용 가능한 구간은 검출 성공률이 충분히 높은 곳까지로 미리 정해 두고, 그 구간 밖의 최적점은 후보에서 뺍니다.
        </p>
        <p className="leading-7">
          검출이 성공한 이미지도 눈으로 몇 장은 봅니다. 머리가 공 모양이거나 눈 자리에 안경 같은 무늬가 생기는 식으로, 모델이 깊이 실루엣을 문자 그대로 받아들인 결과는 숫자 하나로 잡히지 않습니다.
        </p>
        <p className="leading-7">
          이 구분이 없으면 지표가 좋아지는 방향으로 설정을 계속 밀게 됩니다. 낮은 유사도를 성공 신호로 읽는 한 결과가 무너지는 쪽이 항상 이깁니다.
        </p>
      </div>
      <BrokenCurveViz />
      <div className={PROSE}>
        <p className="leading-7">
          살아남는 신호도 있는지 확인합니다. 시드 묶음의 범위를 벗어나는 지점이 극단적 형태 하나뿐이라면 이 경로는 아주 큰 차이만 전달합니다. 서로 다른 인물을 여럿 만들려는 목적에는 미묘한 차이를 전달해야 하는데, 이 경로는 그 해상도와 반대 쪽에 있습니다.
        </p>
        <p className="leading-7">
          검출 실패와 낮은 유사도를 구분해 읽는 법은 <Link to="/cs/ai/generative-measurement-controls#identity-metric">계측기 검증</Link>이 다룹니다. 이 절은 그 구분이 없을 때 사용 불가 구간이 최적점으로 뽑히는 경로를 보여 줍니다.
        </p>
      </div>
    </section>
  );
}
