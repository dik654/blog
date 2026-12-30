import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import GateViz from "./viz/GateViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GATE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function BudgetGate() {
  return (
    <section id="budget-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">어느 항이 넘치는지부터 가린다</h2>
      <ShortExplainer spec={GATE_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          메모리가 부족하면 가중치만으로도 장치가 가득 차는지부터 확인한다. 가중치만으로 한도를 넘는다면
          배치를 1로 줄여도 해결되지 않는다.
        </p>

        <p className="leading-7">
          모델을 올린 직후의 사용량과 학습 한 스텝 중 최대 사용량을 비교한다. 스텝이 끝난 뒤에는 일부 중간값이
          이미 사라질 수 있다. 증가분에는 학습 대상 항과 활성값, 작업 공간이 섞여 있으므로 두 숫자만으로는
          원인을 확정할 수 없다. 앞 절에서 계산한 학습 대상 항과 배치 크기를 바꿨을 때의 차이를 함께 본다.
        </p>

        <p className="leading-7">
          가중치가 크면 출력을 미리 계산해 부품을 내리거나 가중치를 양자화한다. 활성값이 크면 중간값을 다시
          계산하는 기울기 체크포인팅을 쓰거나 배치와 해상도를 줄인다. 전체 미세조정에서 학습 대상 항이 크면
          어댑터만 학습하는 방식으로 바꿀 수 있다.
        </p>
      </div>

      <GateViz />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          마지막으로 이 계산의 한계를 적어 둔다. 여기서 센 것은 텐서 크기의 합이고, 실제 사용량은
          메모리 할당기의 단편화와 통신 버퍼, 커널 작업 공간 때문에 더 크다. 그래서 계산값은 "여기에는 절대
          안 들어간다"를 판정하는 하한으로 쓰고, 들어갈지 여부는 실제로 한 스텝 돌려 확인해야 한다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="영상 모델에서 달라지는 부분"
          preview="프레임이 많으면 중간값이 늘어나고, 시간축 모듈과 추가 인코더 때문에 가중치도 늘어난다."
        >
          <p className="leading-7">
            영상 한 편은 여러 프레임으로 이루어진다. 프레임마다 같은 크기의 중간값을 저장하면 그만큼 메모리도
            프레임 수에 비례해 늘어난다. 이미지에서 쓰던 배치 크기를 그대로 쓰면 한도를 넘을 수 있다. 클립 길이를 줄이거나 프레임을 나눠
            처리하는 구성이 필요하다.
          </p>
          <p className="leading-7">
            부품도 늘어난다. 시간축을 다루는 모듈이 denoiser에 더해지고, 구성에 따라 별도의 영상 인코더가
            붙는다. 첫 번째 항을 셀 때 이 부품들을 빠뜨리지 않아야 한다.
          </p>
          <p className="leading-7">
            사전계산은 영상에서 이득이 더 크다. 프레임마다 인코딩이 필요하므로 매 스텝 비용이 크고, 미리
            계산해 두면 그 비용과 상주 메모리가 함께 사라진다. 대가는 프레임 수만큼 늘어나는 저장량이다.
            영상 LoRA의 학습 대상 범위는{" "}
            <Link to="/cs/ai/image-video-lora-architecture#video-scope">이미지·영상 LoRA 구조</Link>에서 따로 다룬다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
