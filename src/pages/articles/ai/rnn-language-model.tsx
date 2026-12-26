import ShortExplainer from "@/components/viz/ShortExplainer";
import LanguageModel from "./rnn/LanguageModel";
import { RLM_SHIFT } from "./rnn-language-model/viz/shift.shorts";
import { RnnTrackLocator } from "./rnn/shared/RnnSeriesLocator";

export default function RNNLanguageModelArticle() {
  return (
    <article className="space-y-14">
      <RnnTrackLocator current="language-model" question="현재까지의 state를 다음 token 전체의 확률로 어떻게 바꿀까?" fixture="[BOS, 나, 간다, EOS] 한 문장을 shifted pair 세 개로 만든 뒤 hidden state→logit→probability→NLL→perplexity를 한 경로로 따라간다." parentHref="/cs/ai/rnn#overview" parentLabel="직전 입력까지를 hidden state로 압축하는 RNN" secondaryHref="/cs/ai/cross-entropy#cross-entropy" secondaryLabel="정답 probability를 NLL로 바꾸는 과정" />
      <section id="overview" className="scroll-mt-20 space-y-4">
        <p className="text-sm font-semibold text-primary">Prediction contract first</p>
        <h2 className="text-3xl font-bold tracking-tight">
          Token 한 칸 이동에서 다음-token 확률까지 쌓는다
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
