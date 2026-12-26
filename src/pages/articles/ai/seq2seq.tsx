import Overview from "./seq2seq/Overview";
import Encoder from "./seq2seq/Encoder";
import Decoder from "./seq2seq/Decoder";
import Training from "./seq2seq/Training";
import Limitations from "./seq2seq/Limitations";
import { CodeSidebar, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./seq2seq/codeRefs";
import { seq2seqTree } from "./seq2seq/fileTree";
import { RnnTrackLocator } from "./rnn/shared/RnnSeriesLocator";

export default function Seq2SeqArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <Overview />
      <RnnTrackLocator
        current="seq2seq"
        question="원문과 길이가 다른 번역문을 어떻게 한 토큰씩 쓸까?"
        fixture="인코더가 Thank you를 읽고 남긴 상태에서 디코더가 번역을 시작한다. 시작 기호(BOS 또는 SOS) 뒤에는 직전 정답이나 직접 고른 토큰을 입력한다."
        parentHref="/cs/ai/rnn-language-model#language-model"
        parentLabel="순환 상태로 다음 토큰의 확률을 구하는 언어 모델"
        secondaryHref="/cs/ai/lstm"
        secondaryLabel="인코더에서 디코더로 넘어가는 LSTM 상태"
      />
      <Encoder onCodeRef={sidebar.open} />
      <Decoder onCodeRef={sidebar.open} />
      <Training onCodeRef={sidebar.open} />
      <Limitations />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ "pytorch-tutorials": seq2seqTree }}
        projectMetas={{
          "pytorch-tutorials": {
            id: "pytorch-tutorials",
            label: "PyTorch tutorials · Python",
            badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
          },
        }}
      />
    </>
  );
}
