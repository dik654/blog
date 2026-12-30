import Overview from "./tokenizer/Overview";
import BPE from "./tokenizer/BPE";
import WordPiece from "./tokenizer/WordPiece";
import SentencePiece from "./tokenizer/SentencePiece";
import Comparison from "./tokenizer/Comparison";
import { NlpFoundationLocator, NlpMapReturn } from "./shared/NlpFoundationLocator";

export default function TokenizerArticle() {
  return (
    <div>
      <NlpFoundationLocator
        current="tokenizer"
        question="화면의 글자는 어떻게 모델이 읽는 번호가 될까? 토크나이저와 모델을 왜 함께 관리할까?"
        fixture="‘Ａ각!’을 NFKC로 정규화하고 구두점을 분리한다. 어휘표에서 번호를 찾고 BOS와 EOS를 붙이면 [1,10,20,30,2]가 된다."
        parentHref="/cs/ai/text-unicode-encoding"
        parentLabel="문자와 유니코드 번호, UTF-8 바이트의 관계"
        secondaryHref="/cs/ai/neural-network"
        secondaryLabel="벡터를 층 계산에 넣는 신경망 기초"
      />
      <Overview />
      <BPE />
      <WordPiece />
      <SentencePiece />
      <Comparison />
      <NlpMapReturn
        title="Tokenizer는 문자열 분할기 하나가 아니라, 정규화부터 embedding row까지 이어지는 versioned input contract다."
        detail="고정된 token sequence를 corpus에서 함께 나타난 횟수로 세면 분포 의미론으로, sequence 계산에 넣으면 RNN과 Transformer로 이어진다."
        nextHref="/cs/ai/distributional-semantics"
        nextLabel="분포 의미론으로 이어가기"
      />
    </div>
  );
}
