import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LOOP_LEDGER_SHORT } from "./viz/loop.shorts";
import { LOOP_OVERVIEW_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → structure(2절). 숫자는 ../looped-depth-and-recursive-models.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 설정 파일에는 78층, 그런데 입력은 106번 지나간다</h2>
        <ShortExplainer spec={LOOP_OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            한 대형 공개 모델의 설정 파일을 열면 은닉층 수가 78로 적혀 있다. 그런데 같은 파일에 앞 묶음 26층, 가운데 묶음 28층, 뒤 묶음 24층과 가운데 묶음을 2번 돈다는 항목이 함께 있어서, 입력 하나가 실제로 지나는 층은 26 + 28×2 + 24 = 106번이다(공급자가 공개한 설정, 2026-12-25 확인).
          </p>
          <p className="leading-7">
            층을 106개 따로 쌓았다면 층마다 가중치가 있어야 하는데, 이 구조는 가운데 28층의 가중치를 두 번 쓴다. 저장하는 파라미터는 78층분이고 계산은 106층분이니, 메모리를 아끼는 대신 계산을 더 쓰는 거래다.
          </p>
          <p className="leading-7">
            층 하나가 어텐션과 피드포워드를 잔차로 잇는 구조는 <Link to="/cs/ai/transformer-architecture">Transformer 아키텍처</Link>에서, 전문가를 골라 쓰는 방식은 <Link to="/cs/ai/mixture-of-experts">Mixture-of-Experts</Link>에서 다뤘으니 여기서는 되풀이하지 않는다. 같은 설정 파일에 전문가 256개 중 토큰당 8개를 쓴다고 적혀 있다는 정도만 기억하면 된다.
          </p>
          <p className="leading-7">
            그런데 모델 카드는 이 구조를 두고 2조~3조 파라미터 모델에 견줄 지능이라고 쓰면서 어떤 벤치마크와 어떤 모델을 비교했는지는 적지 않았다. 그래서 구조가 하는 일은 설정 파일로 확인하고, 얼마나 똑똑해지는지는 따로 검증된 것만 가려서 읽는다.
          </p>
        </div>
        <ContentBoundary article="looped-depth-and-recursive-models" />
      </section>

      <section id="structure" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 앞 묶음, 되풀이 묶음, 뒤 묶음</h2>
        <ShortExplainer spec={LOOP_LEDGER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            설정 파일의 필드 이름은 앞 묶음(prelude), 되풀이 묶음(loop), 뒤 묶음(coda)이다. 이름으로 짐작하면 앞 묶음이 토큰을 표현으로 바꾸고 뒤 묶음이 출력으로 다듬겠지만, 카드에는 구조 그림만 있고 역할 설명이 없어서 어디까지가 설계 의도인지는 확인하지 못했다.
          </p>
          <p className="leading-7">
            되풀이는 이렇게 일어난다. 가운데 28층이 낸 은닉 상태(층 사이를 오가는 숫자 벡터)를 토큰으로 바꾸지 않고 그대로 같은 28층의 입력으로 다시 넣는다. 글자로 적어 내는 생각 사슬과 달리 중간 결과가 화면에도 청구서에도 나타나지 않는 계산이라는 점이 <Link to="/cs/ai/thinking-tokens-and-effort">생각 토큰</Link>과 다르다.
          </p>
          <p className="leading-7">
            층 가중치를 공유한다는 발상 자체는 새롭지 않다. BERT 계열의 ALBERT가 층을 공유해 파라미터를 줄였던 것이 <Link to="/cs/ai/bert-pretraining-objectives">BERT 사전학습 목표</Link> 글에 한 번 나온다. 달라진 것은 공유로 줄이는 데서 그치지 않고 같은 층을 몇 바퀴 돌지를 깊이를 늘리는 손잡이로 삼는다는 쪽이다.
          </p>
        </div>
      </section>
    </>
  );
}
