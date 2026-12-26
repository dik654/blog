import { Link } from "react-router-dom";
import BrokenCurveViz from "./viz/BrokenCurveViz";

const PROSE = "prose prose-neutral max-w-none dark:prose-invert";

export default function BrokenNotDifferent() {
  return (
    <section id="broken-not-different" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">낮은 유사도가 다른 사람인지 망가진 이미지인지 가르는 법</h2>
        <BrokenCurveViz />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          제어 강도를 끝까지 올리면 유사도가 가장 낮아지는 것은 거의 당연하다. 조건이 모델의 사전을 누르면 이미지가 무너지고, 무너진 이미지는 어떤 얼굴과도 닮지 않기 때문이다.
        </p>
        <p className="leading-7">
          그래서 얼굴 유사도를 계산하기 전에 얼굴 검출이 성공했는지부터 세야 한다. 유사도는 검출된 이미지에서만 나오므로, 검출 실패는 낮은 유사도로 둔갑하거나 표에서 소리 없이 빠진다. 둘 다 결론을 왜곡한다.
        </p>
        <p className="leading-7">
          보고할 때는 강도별 검출 성공률을 유사도 옆에 적고, 검출된 이미지만 유사도에 넣었다는 것을 밝힌다. 사용 가능한 구간은 검출 성공률이 충분히 높은 곳까지로 미리 정해 두고, 그 구간 밖의 최적점은 후보에서 뺀다.
        </p>
        <p className="leading-7">
          검출에 성공한 이미지도 몇 장은 눈으로 본다. 머리가 공 모양이 되거나 눈 자리에 안경 같은 무늬가 생기는 식으로 모델이 깊이 실루엣을 문자 그대로 받아들인 결과는 숫자 하나에 잡히지 않는다.
        </p>
        <p className="leading-7">
          이 구분이 없으면 지표가 좋아지는 쪽으로 설정을 계속 밀게 된다. 낮은 유사도를 성공 신호로 읽는 한 결과가 무너지는 쪽이 늘 이긴다.
        </p>
      </div>
      <div className={PROSE}>
        <p className="leading-7">
          살아남는 신호가 있는지도 확인한다. 시드 묶음의 범위를 벗어나는 지점이 극단적인 형태 하나뿐이라면 이 경로는 아주 큰 차이만 전달한다. 서로 다른 인물을 여럿 만들려면 미묘한 차이를 전달해야 하는데, 이 경로는 그런 해상도와는 반대편에 있다.
        </p>
        <p className="leading-7">
          검출 실패와 낮은 유사도를 구분해 읽는 법은 <Link to="/cs/ai/generative-measurement-controls#identity-metric">계측기 검증</Link>에서 다룬다. 이 절은 그 구분이 없을 때 사용 불가 구간이 최적점으로 뽑히는 경로를 보여 준다.
        </p>
      </div>
    </section>
  );
}
