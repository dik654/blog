import ShortExplainer from "@/components/viz/ShortExplainer";
import { LC_FRESH, LC_HITRATE } from "./llm-application-caching/viz/section-flows.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import CacheKeySlotViz from "./llm-application-caching/viz/CacheKeySlotViz";
import CacheSkipMapViz from "./llm-application-caching/viz/CacheSkipMapViz";
import LlmApplicationCachingViz from "./llm-application-caching/viz/LlmApplicationCachingViz";
import LookupBranchViz from "./llm-application-caching/viz/LookupBranchViz";
import ThresholdConeViz from "./llm-application-caching/viz/ThresholdConeViz";
import TtlTimelineViz from "./llm-application-caching/viz/TtlTimelineViz";
import WarmLruViz from "./llm-application-caching/viz/WarmLruViz";
import {
  LlmOperationsPathLocator,
  LlmOperationsPathMapReturn,
} from "./shared/LlmOperationsPathLocator";

/**
 * LLM 애플리케이션 캐시: exact-match·semantic·retrieval·tool result·staleness
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function LlmApplicationCachingArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmOperationsPathLocator current="caching" />
      <section id="problem" data-teach-level="big-picture" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          문장이 달라도 유사도가 0.97이면 검색과 LLM 호출을 건너뛴다
        </h2>
        <LlmApplicationCachingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Cache에는 “환불 기간은 며칠인가요?”라는 요청과 그 답이 이미 저장돼 있다. 새로 들어온 요청은 “언제까지 환불할 수 있나요?”이고, cache key는 prompt·model·생성 options를 함께 담으며 semantic hit threshold는 0.95다.
          </p>
          <p>
            두 문자열이 다르니 exact-match에서는 miss다. 그런데 두 embedding의 cosine similarity가 0.97이라 semantic cache에서는 hit이 되고, 저장해 둔 답을 돌려주면서 retrieval과 LLM 호출을 모두 건너뛴다.
          </p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>표현은 달라도 뜻이 비슷하니 exact-match cache에서도 hit일까?</li>
            <li>유사도 0.97이 threshold 0.95 이상이므로 semantic cache는 hit일까?</li>
            <li>Semantic hit 뒤에도 retrieval을 돌려 문서를 다시 찾을까?</li>
          </ol>
          <p>
            답은 <strong>아니요, 예, 아니요</strong>다. Exact match와 semantic match는 똑같이 “hit”이라고 부르지만 판정 규칙이 다르다. Semantic hit이 확정되면 뒤의 비싼 단계는 실행하지 않는다.
          </p>
        </div>
        <ContentBoundary article="llm-application-caching" />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Application cache는 무엇을 저장하느냐에 따라 exact-match, semantic, retrieval, embedding, tool result cache로 나뉜다. <Link to="/cs/ai/vllm-paged-attention#prefix-caching">vLLM prefix caching</Link>처럼 GPU runtime 안의 KV를 다시 쓰는 장치와 달리, 여기서 다루는 캐시는 애플리케이션 코드가 LLM 호출·검색·도구 실행을 건너뛰게 만든다.
          </p>
        </div>
      </section>

      <section id="cache-taxonomy" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Application cache는 무엇을 다시 쓰느냐로 다섯 가지다
        </h2>
        <CacheSkipMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            LLM 애플리케이션이 되풀이되는 요청과 비싼 계산을 다시 하지 않으려고 두는 저장소를 통틀어 application cache라고 부른다. 그 아래의 exact-match, semantic, retrieval, embedding, tool result 다섯 종류는 “무엇을 캐싱하는가”라는 축 하나로 갈린다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Exact-match cache는 요청 문자열이 완전히 같을 때만 저장한 응답을 돌려주고, semantic cache는 문자열이 달라도 뜻이 비슷하면 hit으로 친다. 둘 다 “LLM 호출 자체를 건너뛴다”는 점에서 같은 층이지만 판정 기준이 다르다.
          </p>
          <p>
            Retrieval cache는 vector DB나 검색 엔진에 보낸 조회의 결과 문서 목록을, embedding cache는 텍스트를 embedding vector로 바꾼 계산 결과를 저장한다. 둘 다 LLM 호출보다 앞 단계를 건너뛰므로 retrieval-augmented generation 파이프라인의 앞부분에 놓인다.
          </p>
          <p>
            Tool result cache는 외부 API·함수 호출의 결과를 저장한다. 같은 좌표의 날씨를 두 번 물으면 두 번째에는 API를 다시 부르지 않고 저장한 응답을 돌려주는 식이다. 이 캐시만은 LLM 바깥의 부수 효과(side effect)가 있는지까지 확인해야 한다.
          </p>
        </div>
        <TermBreakdown
          title="무엇을 캐싱하는가로 나눈 다섯 종류"
          description="이름은 똑같이 '캐시'여도 저장하는 대상과 hit을 판정하는 기준이 다르다."
          items={[
            {
              term: "Application Cache",
              description: "LLM 애플리케이션이 반복 요청과 비싼 계산을 다시 하지 않으려고 두는 저장소 전체를 가리키는 상위 이름.",
              example: "요청-응답을 저장하는 exact-match cache부터 도구 호출 결과를 저장하는 tool result cache까지 모두 여기에 든다.",
              boundary: "이름만으로는 어떤 재사용인지 알 수 없어서 아래 다섯 종류로 좁혀 봐야 한다.",
            },
            {
              term: "Exact-Match Cache",
              description: "요청 문자열(또는 정규화한 요청)이 완전히 같을 때만 저장한 응답을 돌려주는 캐시.",
              example: "같은 system prompt에 같은 user 질문이 토씨 하나까지 같아야 hit이다.",
              boundary: "질문을 한 글자만 바꿔도 miss라서, 자연어처럼 표현이 제각각인 입력에서는 hit rate가 낮다.",
            },
            {
              term: "Semantic Cache",
              description: "요청을 embedding으로 바꿔 저장된 요청들과 similarity를 비교하고, 문자열이 달라도 뜻이 비슷하면 hit으로 치는 캐시.",
              example: "GPTCache는 이 방식으로 “프랑스의 수도는?”과 “프랑스 수도가 어디야?”를 같은 hit으로 묶을 수 있다.",
              boundary: "Similarity 판정이 틀리면 다른 질문에 엉뚱한 답을 캐시에서 꺼내 줄 위험이 있다(다음 절).",
            },
            {
              term: "Retrieval Cache",
              description: "검색 질의 하나에 vector DB·검색 엔진이 돌려준 문서 목록 자체를 저장하는 캐시.",
              example: "같은 질의로 top-5 문서를 다시 검색하지 않고 저장한 목록을 그대로 쓴다.",
              boundary: "문서 목록이 knowledge base의 최신 갱신을 따라가지 못하면 낡은 정보를 계속 돌려줄 수 있다.",
            },
            {
              term: "Embedding Cache",
              description: "텍스트를 embedding vector로 바꾸는 계산 결과를 저장하는 캐시.",
              example: "같은 문서 chunk를 여러 파이프라인이 거듭 embedding할 때 계산은 한 번만 한다.",
              boundary: "Embedding model 자체가 바뀌면 저장한 vector가 새 model의 공간과 맞지 않으므로 무효화해야 한다.",
            },
            {
              term: "Tool Result Cache",
              description: "외부 API·함수 호출의 결과를 저장하는 캐시로, 부수 효과(side effect)가 있는지까지 확인해야 하는 유일한 종류다.",
              example: "같은 주문 번호로 배송 조회 API를 거듭 부르지 않고 저장한 결과를 돌려준다.",
              boundary: "결제·주문처럼 부수 효과가 있는 호출은 결과를 캐싱했더라도 다음 호출까지 캐시로 대신해서는 안 된다.",
            },
          ]}
        />
      </section>

      <section id="semantic-threshold" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Threshold를 낮추면 hit과 함께 오답도 늘어난다
        </h2>
        <ThresholdConeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Semantic cache에서 hit을 인정하는 기준선이 threshold다. 새 요청의 embedding과 저장된 요청의 embedding 사이 similarity 점수가 이 값 이상이어야 hit인데, cosine similarity를 쓴다면 보통 0과 1 사이의 값이라 0.95 이상만 hit으로 받는 식이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Threshold를 낮추면 비슷하다고 인정되는 요청이 늘어 hit rate가 오르지만, 뜻이 실제로 다른 질문까지 hit으로 묶일 위험도 커진다. “서울 인구는?”과 “서울 면적은?”은 문장 구조가 비슷해 similarity가 높게 나올 수 있어도 정답은 전혀 다르다.
          </p>
          <p>
            거꾸로 threshold를 너무 높이면 뜻이 같은 질문도 miss가 되어 semantic cache가 exact-match cache와 다를 바 없어진다. 그래서 threshold는 hit rate와 오답률 사이에서 애플리케이션마다 다시 맞춰야 하는 값이다.
          </p>
        </div>
        <ExplainedFormula
          question="새 요청의 embedding이 저장된 요청과 얼마나 가까워야 semantic cache hit으로 인정할까?"
          idea="두 embedding vector의 cosine similarity를 계산해 미리 정한 threshold 이상이면 hit, 아니면 miss로 판정한다."
          formula={String.raw`\mathrm{sim}(q,c)=\dfrac{\vec q\cdot\vec c}{\lVert\vec q\rVert\,\lVert\vec c\rVert},\quad \text{hit} \iff \mathrm{sim}(q,c)\ge\tau`}
          annotatedFormula={String.raw`\mathrm{sim}(q,c)=\underbrace{\dfrac{\vec q\cdot\vec c}{\lVert\vec q\rVert\,\lVert\vec c\rVert}}_{\text{두 embedding 사이 각도 기반 유사도}},\quad \underbrace{\text{hit} \iff \mathrm{sim}(q,c)\ge\tau}_{\text{threshold 비교}}`} mobileFormula={String.raw`\begin{gathered}\mathrm{sim}(q,c)=\underbrace{\dfrac{\vec q\cdot\vec c}{\lVert\vec q\rVert\,\lVert\vec c\rVert}}_{\substack{\text{두 embedding 사이}\\[2pt]\text{각도 기반 유사도}}},\\[8pt]\underbrace{\text{hit} \iff \mathrm{sim}(q,c)\ge\tau}_{\text{threshold 비교}}\end{gathered}`}
          operations={[
            { expression: String.raw`\vec q\cdot\vec c`, annotation: ["새 요청 embedding과 저장된 요청 embedding의", "내적으로 방향이 얼마나 겹치는지 본다."] },
            { expression: String.raw`\lVert\vec q\rVert\,\lVert\vec c\rVert`, annotation: ["두 vector의 크기를 곱해 내적을", "-1~1 범위(보통 0과 1 사이)의 각도 유사도로 정규화한다."] },
            { expression: String.raw`\mathrm{sim}(q,c)\ge\tau`, annotation: ["정규화한 유사도가", "미리 정한 threshold τ 이상인지 비교한다."] },
          ]}
          terms={[
            { symbol: "q", name: "새 요청", description: "지금 들어온 요청을 embedding vector로 바꾼 값." },
            { symbol: "c", name: "저장된 요청", description: "cache에 이미 저장된 과거 요청의 embedding vector." },
            { symbol: "\\tau", name: "Semantic cache threshold", description: "hit으로 인정하는 최소 유사도 값(예: 0.95)." },
          ]}
          assumptions={[
            "Cosine similarity가 의미의 비슷함을 잘 대표한다고 가정한다. Embedding model이 바뀌면 같은 threshold도 뜻이 달라질 수 있다.",
            "질문 하나의 정답이 하나라고 가정한다. 문맥에 따라 정답이 달라지는 질문은 threshold를 아무리 높여도 오답 위험이 남는다.",
          ]}
          interpretation="Threshold를 0.99에서 0.90으로 낮추면 hit rate는 오르지만, 표현은 비슷하고 의도가 다른 질문(“인구는?” vs “면적은?”)에까지 같은 답을 줄 위험도 함께 커진다. 그래서 정답이 하나로 정해진 FAQ류 질의에는 낮은 threshold를, 수치·조건이 자주 바뀌는 질의에는 높은 threshold를 쓴다."
        />
        <div id="paper-gptcache" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Zilliz · GPTCache (공식 문서)"
            citeKey={1}
            href="https://github.com/zilliztech/GPTCache"
          >
            전통적인 캐시는 새 질의와 저장된 질의의 exact match만 보지만, 여기서는 embedding 알고리즘으로 질의를 vector로 바꾸고 vector store에서 similarity search를 해 문자열이 달라도 비슷한 질의를 hit으로 처리한다고 설명한다. 성능 지표는 hit ratio(전체 요청 중 캐시가 응답한 비율)와 recall(캐시가 응답했어야 할 요청 중 실제로 응답한 비율)을 구분한다. Threshold는 <code>similarity_threshold</code> 설정값으로 조정할 수 있다고 밝히지만 모든 도메인에 맞는 고정값은 내놓지 않으며, false positive·false negative가 생길 수 있다고 명시한다.
          </CitationBlock>
        </div>
      </section>

      <section id="cache-key-ttl-staleness" data-teach-level="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Cache key에서 조건이 빠지면 남의 조건의 응답이, TTL이 길면 낡은 응답이 돌아온다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={LC_FRESH} /></div>
        <CacheKeySlotViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            저장한 값을 다시 찾아올 때 쓰는 식별자가 cache key다. Exact-match cache라면 요청 문자열에 model, temperature 같은 생성 옵션까지 묶어 key로 삼는다. 옵션이 하나라도 key에서 빠지면 다른 조건의 응답을 같은 값이라며 돌려주는 오류가 난다.
          </p>
          <p>
            저장한 값을 더는 쓰지 못하게 지우거나 무효로 표시하는 일이 cache invalidation이다. 보통 두 방식을 함께 쓰는데, 원본 데이터가 바뀌면 명시적으로 지우고, 일정 시간이 지나면 TTL(time to live)에 걸려 저절로 무효가 되게 한다.
          </p>
        </div>
        <TtlTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            TTL은 값이 유효하다고 보는 최대 시간이다. 짧게 잡으면 낡은 값을 돌려줄 위험, 곧 cache staleness는 줄지만 그만큼 miss가 자주 나 hit rate도 내려간다. 길게 잡으면 hit rate는 오르고 staleness 위험도 커진다.
          </p>
          <p>
            환율처럼 자주 바뀌는 값을 담는 tool result cache는 TTL을 몇 분 단위로 짧게 잡아야 한다. 반면 회사 소개처럼 거의 안 바뀌는 문서를 담는 retrieval cache는 며칠 단위로 길게 잡아도 staleness 위험이 크지 않다.
          </p>
        </div>
        <LookupBranchViz />
        <AlgorithmBlock
          title="요청 하나가 cache key 생성부터 hit/miss 처리까지 지나는 절차"
          input={["incoming request", "exact-match store", "semantic store(threshold τ)", "TTL 설정"]}
          steps={[
            { code: "key ← hash(prompt, model, options)  # cache key 생성", note: "요청을 재현하는 데 필요한 조건을 모두 key에 넣는다." },
            { code: "if exact_store.has(key) and not expired(key): return exact_store[key]", note: "Exact-match lookup — TTL이 지나지 않았을 때만 hit이다." },
            { code: "q ← embed(prompt)", note: "Exact-match가 miss면 semantic lookup에 쓸 embedding을 만든다." },
            { code: "c ← nearest(semantic_store, q)", note: "저장된 요청 가운데 가장 가까운 후보를 찾는다." },
            { code: "if c and sim(q, c) ≥ τ and not expired(c): return semantic_store[c]", note: "Threshold와 TTL을 둘 다 통과해야 semantic hit이다." },
            { code: "result ← execute(request)  # 둘 다 miss면 실제로 실행", note: "LLM 호출·검색·도구 실행 가운데 해당하는 작업을 한다." },
            { code: "exact_store[key] ← result; semantic_store[q] ← result  # TTL과 함께 저장", note: "다음번 같은 요청이나 비슷한 요청이 hit할 수 있게 저장한다." },
          ]}
          output="요청에 대한 응답(hit 또는 새로 실행한 결과)과, 갱신된 캐시 상태"
        />
        <TermBreakdown
          title="Key·무효화·수명을 나누는 세 개념과 그 위험"
          items={[
            { term: "Cache Key", description: "요청을 재현하는 조건(문자열·model·옵션)을 하나로 묶어 저장과 조회에 쓰는 식별자.", example: "prompt 해시 + model 이름 + temperature 값을 이어 붙인 문자열.", boundary: "Key에서 조건을 빠뜨리면 다른 조건의 결과를 같은 값인 양 잘못 돌려준다." },
            { term: "Cache Invalidation", description: "원본이 바뀌었을 때 저장한 값을 지우거나 무효로 표시하는 절차.", example: "문서가 갱신되면 그 문서를 참조한 retrieval cache 항목을 곧바로 지운다.", boundary: "무효화를 빠뜨리면 원본이 바뀌어도 캐시는 옛 값을 계속 돌려준다." },
            { term: "Time to Live (TTL)", description: "저장한 값이 유효하다고 보는 최대 시간이며, 지나면 저절로 무효가 된다.", example: "환율 조회 결과는 TTL 5분, 회사 소개 문서는 TTL 3일.", boundary: "TTL만으로는 수명이 끝나기 전에 원본이 바뀌는 경우까지 막지 못하므로 명시적 invalidation과 함께 쓴다." },
            { term: "Cache Staleness", description: "캐시가 원본의 최신 상태와 어긋난 낡은 값을 돌려줄 위험.", example: "가격이 인상됐는데 TTL이 남아 있어 옛 가격을 계속 응답.", boundary: "Staleness를 없애겠다고 TTL을 0에 가깝게 줄이면 캐시를 안 쓰는 것과 사실상 같아진다." },
          ]}
        />
      </section>

      <section id="hit-miss-rate" data-teach-level="evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Hit rate는 hit과 miss를 합한 전체에서 hit이 차지하는 비율이다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={LC_HITRATE} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            저장한 값을 찾아 그대로 돌려줬으면 cache hit, 못 찾아 계산을 다시 했으면 cache miss다. Cache hit rate는 일정 기간의 두 경우를 합한 전체 조회에서 hit이 차지하는 비율이다.
          </p>
          <p>
            하루 10,000건 가운데 6,200건이 hit, 3,800건이 miss였다면 hit rate는 62%다. 이 숫자는 threshold·TTL·warming(다음 절) 설정을 바꿀 때마다 함께 움직이므로, 캐시 설정을 조정했으면 반드시 다시 재야 한다.
          </p>
          <p>
            <Link to="/cs/ai/vllm-paged-attention#prefix-operations"> vLLM paged attention </Link>{" "} 글의 prefix cache hit rate는 같은 꼴의 식을 GPU 안 KV block 재사용에 적용한 특수한 경우다. 그 지표는 token 단위로 세고, 여기서 말한 hit rate는 요청 단위로 센다.
          </p>
        </div>
        <ExplainedFormula
          question="일정 기간 동안 캐시가 실제로 얼마나 자주 도움이 됐는지를 숫자 하나로 어떻게 볼까?"
          idea="같은 기간의 hit 수와 miss 수를 더해 전체 조회 수를 만들고, 그중 hit의 비율을 계산한다."
          formula={String.raw`R_{\mathrm{hit}}=\dfrac{N_{\mathrm{hit}}}{N_{\mathrm{hit}}+N_{\mathrm{miss}}}`}
          annotatedFormula={String.raw`R_{\mathrm{hit}}=\dfrac{\overbrace{N_{\mathrm{hit}}}^{\text{저장된 값을 그대로 돌려준 횟수}}}{\underbrace{N_{\mathrm{hit}}+N_{\mathrm{miss}}}_{\text{같은 기간의 전체 조회 수}}}`} mobileFormula={String.raw`R_{\mathrm{hit}}=\dfrac{\overbrace{N_{\mathrm{hit}}}^{\substack{\text{저장된 값을}\\[2pt]\text{그대로 돌려준 횟수}}}}{\underbrace{N_{\mathrm{hit}}+N_{\mathrm{miss}}}_{\text{같은 기간의 전체 조회 수}}}`}
          operations={[
            { expression: String.raw`N_{\mathrm{hit}}+N_{\mathrm{miss}}`, annotation: ["같은 기간의 hit 수와 miss 수를 더해", "전체 조회 수를 만든다."] },
            { expression: String.raw`\dfrac{N_{\mathrm{hit}}}{N_{\mathrm{hit}}+N_{\mathrm{miss}}}`, annotation: ["hit 수를 전체 조회 수로 나눠", "hit이 차지하는 비율을 얻는다."] },
          ]}
          terms={[
            { symbol: "N_{\\mathrm{hit}}", name: "Cache Hit 수", description: "저장한 값을 찾아 그대로 돌려준 조회 횟수." },
            { symbol: "N_{\\mathrm{miss}}", name: "Cache Miss 수", description: "저장한 값을 찾지 못해 계산을 다시 실행한 조회 횟수." },
            { symbol: "R_{\\mathrm{hit}}", name: "Cache Hit Rate", description: "전체 조회 가운데 hit의 비율." },
          ]}
          assumptions={[
            "Hit과 miss를 같은 시간 창(예: 하루, 한 시간)에서 집계한다고 가정한다.",
            "여러 캐시 종류(exact-match·semantic·retrieval)를 합쳐 셀 수도, 따로 셀 수도 있으며 어느 쪽인지 밝혀야 비교할 수 있다.",
          ]}
          interpretation="Hit rate 62%는 “요청 100건 가운데 62건은 계산 없이 응답했다”는 뜻이다. Threshold를 낮추거나 TTL을 늘리면 이 숫자는 오르지만 앞 절들에서 본 오답률·staleness 위험도 함께 오르므로, hit rate 하나만 보고 설정을 판단해서는 안 된다."
        />
        <ProgressiveDetail
          title="실제 서비스의 hit rate는 왜 캐시 종류마다 크게 다를까"
          preview="Exact-match cache의 hit rate는 보통 한 자릿수~수십 %대에 머물지만, FAQ성 질의가 많은 서비스의 semantic cache는 그보다 훨씬 높게 나올 수 있다."
        >
          <p>
            일반 채팅형 요청은 문장이 매번 달라 exact-match hit rate가 낮게 나오기 쉽고, 같은 질문 유형이 되풀이되는 고객 지원 FAQ 서비스는 semantic cache의 hit rate가 훨씬 높게 나올 수 있다. 이 차이는 캐시 설정 탓이 아니라 요청 분포 자체에서 오므로, hit rate 목표는 캐시 종류에 더해 실제 트래픽 패턴을 보고 정해야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="warming-eviction" data-teach-level="failure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Warming은 채우는 시점을, LRU는 비우는 순서를 정한다
        </h2>
        <WarmLruViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            트래픽이 몰리기 전에 자주 나올 만한 요청을 먼저 실행해 결과를 캐시에 넣어 두는 일이 cache warming이다. 배포 직후처럼 캐시가 비어 있으면 처음 몇 분은 모든 요청이 miss가 되는데, 자주 묻는 질문 목록을 미리 돌려 두면 이 구간을 줄일 수 있다.
          </p>
          <p>
            캐시가 가득 찼을 때 무엇부터 지울지는 eviction 정책이 정한다. 그중 LRU(least recently used)는 가장 오랫동안 조회되지 않은 항목부터 지우는 방식으로, “최근에 쓰인 항목은 곧 다시 쓰일 가능성이 높다”는 가정에 기댄다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Warming은 캐시를 채우는 출발점을, LRU는 캐시가 넘칠 때 비우는 순서를 정하니 둘은 방향이 반대다. Warming으로 채운 항목도 오래 조회되지 않으면 LRU가 그대로 밀어낼 수 있다.
          </p>
        </div>
        <TermBreakdown
          title="채우는 절차와 비우는 정책"
          items={[
            { term: "Cache Warming", description: "실제 트래픽이 오기 전에 예상 요청의 결과를 미리 캐시에 채워 두는 절차.", example: "배포 직후 자주 묻는 질문 100개를 미리 실행해 캐시에 채워 둔다.", boundary: "예상이 틀리면 warming에 쓴 계산이 한 번도 hit하지 못할 수 있다." },
            { term: "LRU", description: "캐시가 가득 찼을 때 가장 오랫동안 조회되지 않은 항목부터 지우는 eviction 정책.", example: "용량 1,000건인 캐시에 1,001번째 항목이 들어오면 가장 오래 안 쓰인 항목을 지운다.", boundary: "가끔 쓰이지만 반드시 남아야 하는 항목(예: 드문 안전 규칙 응답)도 LRU 기준으로는 먼저 밀려날 수 있다." },
          ]}
        />
        <div id="paper-belady" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Belady · A Study of Replacement Algorithms for a Virtual-Storage Computer (IBM Systems Journal, 1966)"
            citeKey={2}
            href="https://doi.org/10.1147/sj.52.0078"
          >
            캐시(당시 논문에서는 virtual storage의 page)가 가득 찼을 때 무엇을 내보낼지 정하는 여러 replacement 알고리즘을 비교한다. 미래의 참조를 완벽히 아는 이상적인 최적 알고리즘(뒤에 Belady's algorithm으로 불림)도 함께 내놓아 LRU 같은 실용 알고리즘의 성능을 재는 기준선으로 삼는다. 이 알고리즘은 미래를 알아야 하므로 실제 시스템에는 쓸 수 없다는 한계를 논문 스스로 밝힌다.
          </CitationBlock>
        </div>
      </section>
      <LlmOperationsPathMapReturn current="caching" />
    </div>
  );
}
