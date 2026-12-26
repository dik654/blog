import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import RnnLstmViz from "./viz/RnnLstmViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DZ_RNN_LSTM } from "./viz/section-flows.shorts";
import BpttProductViz from "./viz/BpttProductViz";
import StateBoundaryViz from "./viz/StateBoundaryViz";

export default function RnnVsLstm({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);
  return (
    <section id="rnn-vs-lstm" data-teach-level="0" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">RNN과 LSTM은 장기 상태가 흐르는 길이 다르다</h2>
      <div className="not-prose my-8"><ShortExplainer spec={DZ_RNN_LSTM} /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          기본 RNN은 현재 입력과 이전 hidden state를 합쳐 tanh에 넣고 다음 상태를 만든다. 시간을 따라 같은 변환을 되풀이하므로 backpropagation through time(BPTT)에서는 Jacobian이 계속 곱해지고, 그 크기에 따라 gradient가 사라지거나 커질 수 있다.
        </p>
        <p>
          LSTM은 hidden state와 따로 cell state를 두고 forget·input·output gate가 기억을 남기고 쓰고 내보내는 일을 나눠 맡는다. cell state의 덧셈 경로는 기본 RNN보다 gradient가 오래 흐르기 쉬운 통로다. 그렇다고 긴 시퀀스 문제를 저절로 다 풀지는 않으니 초기화, clipping, sequence length도 함께 본다.
        </p>
      </div>
      <div className="not-prose my-8"><BpttProductViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>파라미터 수보다 상태 수명이 먼저</h3>
      </div>
      <div className="not-prose my-8"><StateBoundaryViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          두 레이어 모두 상태를 다음 호출까지 들고 가지만, 독립된 시퀀스 사이에서는 반드시 초기화한다. 긴 시퀀스를 구간별로 학습한다면 값은 넘기되 이전 계산 그래프와의 연결을 끊는 detach 경계가 필요하다. 이 경계를 빠뜨리면 의도치 않게 전체 이력이 남아 메모리가 계속 늘어난다.
        </p>
      </div>
      <div className="not-prose my-8"><RnnLstmViz onOpenCode={open} /></div>
    </section>
  );
}
