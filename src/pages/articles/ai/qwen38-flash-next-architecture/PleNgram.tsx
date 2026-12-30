import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import PleNgramViz from "./viz/PleNgramViz";
import DilatedConvStateViz from "./viz/DilatedConvStateViz";

export default function PleNgram({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) {
  return (
    <section id="ple-ngram" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">한 층에만 붙은 n-그램 임베딩 표의 크기는 51B다</h2>
      <PleNgramViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          Flash-Next는 2번 층 하나에서만 직전 토큰 조합을 따로 조회한다. 현재 토큰과 직전 한두 토큰을 해시해
          전용 임베딩 표에서 16개 행을 읽고, 그 값을 지금 stream 상태로 게이팅해 더한다. 표 하나가 512억 개
          파라미터라 backbone 125B에 맞먹는 크기다.
        </p>

        <p className="leading-7">
          같은 단어라도 앞에 무엇이 왔는지에 따라 달라지는 부분은 토큰 임베딩만으로 담기 어렵다. 그 구분을
          attention이 배우게 두는 대신 조합 자체에 전용 벡터를 주는 방식이 Per-Layer Embedding이고, 이름 그대로
          특정 층에만 붙는다.
        </p>

        <p className="leading-7">
          조회 키는 해시로 만든다. 직전 토큰들의 id에 seed로 정해진 곱수를 곱한 뒤 XOR로 섞고, head마다 다른
          소수로 나눈 나머지를 행 번호로 쓴다. 2,000만보다 큰 소수 16개를 골라 쓰니 head 하나가 약 2천만 행을
          갖고, 16개를 합치면 3억 2천만 행이다.
        </p>

        <p className="leading-7">
          행 하나의 폭은 2,560을 16으로 나눈 160차원이다. 3억 2천만에 160을 곱하면 512억 개, BF16으로 담으면
          95.4 GiB가 된다. 공식 카드가 backbone과 따로 51B라고 적은 숫자가 바로 이 표다.
        </p>
      </div>

      <div className="not-prose mt-6 flex flex-wrap items-center gap-2">
        <CodeViewButton onClick={() => onCodeRef("ngram-embedding", codeRefs["ngram-embedding"])} />
        <span className="text-xs text-muted-foreground">해시와 조회를 수행하는 NGramEmbedding.forward</span>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          눈여겨볼 것은 토큰 하나가 이 표에서 읽는 양이다. 표가 95 GiB라도 실제로 필요한 것은 16개 행, 곧
          160차원짜리 벡터 16개뿐이고 나머지는 그 토큰과 무관하다. 그래서 표를 GPU에 올리지 않고 호스트 메모리에
          두었다가 필요한 행만 가져오는 배치가 가능하다.
        </p>

        <p className="leading-7">
          조회한 값을 그대로 더하지는 않는다. 현재 stream 상태를 질의로, n-gram 임베딩을 키와 값으로 보고
          갈래마다 게이트를 계산한 뒤 통과시킨다. 어휘 조합 신호가 문맥과 무관하게 늘 같은 세기로 들어오는 것을
          막으려는 것이다.
        </p>
      </div>

      <DilatedConvStateViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          마지막에는 확장 depthwise convolution이 국소 문맥을 더한다. 커널 4에 확장 간격 3이므로 상태 길이는
          9 토큰이고, 이 값은 요청마다 따로 보관해야 한다. n-gram 조회용 직전 토큰 2개까지 합치면 이 층 하나가
          요청당 두 종류의 짧은 상태를 더 만든다.
        </p>
      </div>

      <div className="not-prose mt-6 flex flex-wrap items-center gap-2">
        <CodeViewButton onClick={() => onCodeRef("ple-layer", codeRefs["ple-layer"])} />
        <span className="text-xs text-muted-foreground">게이팅과 확장 convolution을 수행하는 PLELayer.forward</span>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="해시 충돌은 왜 문제 삼지 않을까?"
          preview="서로 다른 조합이 같은 행을 가리키는 일은 실제로 일어난다. 대신 head를 16개 두어 한 번의 충돌이 전체 신호를 지배하지 않게 만든다."
        >
          <p className="leading-7">
            가능한 3-gram 조합은 어휘 248,320개를 세 번 곱한 수라 2천만 행에 다 넣을 수 없다. 나머지 연산이
            서로 다른 조합을 같은 행으로 보내는 일은 설계에 이미 들어 있다.
          </p>
          <p className="leading-7">
            충돌의 영향은 독립된 해시를 여러 개 써서 누른다. head마다 소수와 곱수가 다르니 두 조합이 16개
            head에서 동시에 충돌할 확률은 매우 낮고, 한 head에서 섞인 신호는 나머지 head가 구분해 준다.
          </p>
          <p className="leading-7">
            한계도 분명하다. 이 구조는 충돌 확률을 줄일 뿐 없애지 못하며, 어떤 조합이 실제로 섞였는지는
            체크포인트 없이 알 수 없다. 또 n-gram 문맥은 문장 경계에서 끊기는데, 구현이 문서 끝 토큰을 만나면 그
            이전을 잇지 않도록 shift를 막아 두었기 때문이다.
          </p>
        </ProgressiveDetail>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          config는 이 층을 아무 데나 붙이지 못하게 막는다. PLE는 선형 attention 층에만 허용되고, 문장 경계를
          판정할 종료 토큰 id가 반드시 있어야 하며, 지정한 층 번호는 1부터 세어 층 수 안에 있어야 한다. 공개
          체크포인트는 그중 2번 한 곳만 지정했는데, 왜 한 곳인지는 설명이 공개돼 있지 않다.
        </p>
      </div>
    </section>
  );
}
