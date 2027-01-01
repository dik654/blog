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
        fixture="‘Ａ각!’을 NFKC로 정규화한다. 이 예에서는 ‘A’와 ‘각’ 사이, 느낌표 앞에서 나눈다. 세 조각에 10, 20, 30을 붙인다. 시작 번호 1(BOS)을 맨 앞에, 끝 번호 2(EOS)를 맨 뒤에 넣으면 [1,10,20,30,2]가 된다."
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
        title="토크나이저는 문자열을 정규화하고 조각마다 번호를 붙인다. 모델은 그 번호로 임베딩 표의 행을 읽는다. 그래서 둘의 버전을 함께 관리한다."
        detail="같은 토큰 열을 두 가지 방식으로 살펴볼 수 있다. 말뭉치에서 어떤 토큰들이 함께 나타나는지 세면 분포 의미론으로 이어진다. 토큰의 순서와 문맥을 모델이 어떻게 처리하는지 보려면 RNN과 Transformer를 살펴본다."
        nextHref="/cs/ai/distributional-semantics"
        nextLabel="분포 의미론으로 이어가기"
      />
    </div>
  );
}
