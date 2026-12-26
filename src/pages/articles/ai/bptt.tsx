import BPTT from "./rnn/BPTT";
import { RnnTrackLocator } from "./rnn/shared/RnnSeriesLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SHARED_STEPS } from "./bptt/viz/steps.shorts";

export default function BPTTArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-4">
        <h2 className="text-3xl font-bold tracking-tight">1. 세 번 쓴 가중치를 몇 번 고칠까?</h2>
        <ShortExplainer spec={SHARED_STEPS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>앞 글에서는 같은 계산을 세 번 되풀이해 입력을 읽었다. 이번에는 마지막에 틀린 답을 내놓았다고 해 보자. 마지막 계산만 고치면 될까? 첫 번째 계산에 들어간 가중치를 조금만 바꿔도 두 번째 계산이 받는 값부터 달라진다.</p>
          <p>각 시점에서 가중치 하나가 전체 손실에 미친 영향을 기울기로 재면 2, −1, 3이 나온다고 가정하자. 세 시점에 모두 같은 가중치를 썼으므로 2−1+3=4를 구한 뒤 그 가중치를 한 번 고친다. 4는 기울기다. 얼마를 옮길지는 학습률과 갱신 규칙으로 정한다.</p>
          <p>이제 2, −1, 3을 어떻게 구하는지 살펴보자. 먼 과거의 신호가 사라지거나 커지는 이유를 알아야 기울기의 크기를 제한할 때와 미분을 멈출 때를 구별할 수 있다.</p>
        </div>
      </section>
      <RnnTrackLocator
        current="bptt"
        question="마지막 오차가 앞에서 쓴 가중치까지 어떻게 전달될까?"
        fixture="세 시점의 기여분을 거꾸로 더해 4를 얻는다. 이어서 매번 0.5를 곱할 때 기울기가 얼마나 줄어드는지 본다."
        parentHref="/cs/ai/rnn#architecture" parentLabel="같은 가중치를 세 시점에 쓰는 계산"
        secondaryHref="/cs/ai/backprop-optimization" secondaryLabel="계산 순서를 거슬러 기울기를 구하는 역전파"
      />
      <BPTT />
    </article>
  );
}
