import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOSS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function LossFunction() {
  return (
    <div className="mt-16">
      <section id="loss-function" data-teach-level="3" className="space-y-6">
        <h2 className="text-2xl font-bold">7. 오차를 어떻게 정하느냐가 돌아올 신호의 뜻과 크기를 정한다</h2>
        <ShortExplainer spec={LOSS_HEAD_SHORT} />
        <p className="leading-8">이번 target은 둘째 선택지의 one-hot 벡터 (0,1)이다. 이 선택지에 배정한 확률을 p정답이라 하면 오차는 −ln(p정답)이다. 확률 1/3은 오차 ln3≈1.098612, 확률 0.8은 −ln0.8≈0.223144이다 (가정). 자연로그로 센다.</p>
        <p className="leading-8">이 categorical cross-entropy 규칙은 서로 배타적인 선택지의 분포와 맞는다. 연속 값을 맞추는 과제나 여러 독립적인 0/1 정답은 다른 출력 의미와 가정을 쓰므로, 과제 이름만 보고 같은 공식을 붙이지 않는다.</p>
        <p className="leading-8">단일 scalar에서 시작하면 dL/dL=1이라는 출발값으로 전체 미분을 연결할 수 있다. 여러 출력을 그대로 미분하려면 어떤 출력 조합을 원하는지 별도의 출발 벡터를 지정해야 한다. Scalar loss로 정한 것은 그 선택을 하나의 목적에 모은 경우다.</p>
        <p className="leading-8">확률의 정보량과 분포를 비교할 때의 전제는 <Link to="/cs/ai/cross-entropy">Cross-entropy 기준 글</Link>에서 다룬다. 여기서는 지금 정한 손실이 같은 X와 W에 보내는 미분을 추적한다.</p>
      </section>
    </div>
  );
}
