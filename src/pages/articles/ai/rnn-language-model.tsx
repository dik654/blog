import ShortExplainer from "@/components/viz/ShortExplainer";
import LanguageModel from "./rnn/LanguageModel";
import { RLM_SHIFT } from "./rnn-language-model/viz/shift.shorts";
import { RnnTrackLocator } from "./rnn/shared/RnnSeriesLocator";

export default function RNNLanguageModelArticle() {
  return (
    <article className="space-y-14">
      <RnnTrackLocator current="language-model" question="지금까지의 상태로 다음 토큰 후보마다 확률을 어떻게 구할까?" fixture="[BOS, 나, 간다, EOS]에서 한 칸씩 어긋난 입력과 정답 세 쌍을 만든다. 은닉 상태에서 로짓과 확률을 구한 뒤 음의 로그 우도(NLL)와 퍼플렉시티를 계산한다." parentHref="/cs/ai/rnn#overview" parentLabel="직전 입력까지의 문맥을 은닉 상태로 압축하는 RNN" secondaryHref="/cs/ai/cross-entropy#cross-entropy" secondaryLabel="정답 확률을 음의 로그 우도(NLL)로 바꾸는 과정" />
      <section id="overview" className="scroll-mt-20 space-y-4">
        <p className="text-sm font-semibold text-primary">Prediction contract first</p>
        <h2 className="text-3xl font-bold tracking-tight">
          정답을 한 칸씩 옮겨 다음 토큰을 예측하는 문제를 만든다
        </h2>
        <ShortExplainer spec={RLM_SHIFT} />
        <p className="text-lg leading-8 text-foreground/90">
          perplexity 숫자를 읽기 전에 그 숫자가 어디서 오는지부터 따라가야 한다. 입력
          token과 정답 token을 왜 한 칸 어긋나게 놓는지, hidden state가 어떤 모양의
          logits가 되는지를 차례로 보면, 끝에서 NLL과 perplexity가 각각 무엇을 재는지
          드러난다.
        </p>
      </section>
      <LanguageModel />
    </article>
  );
}
