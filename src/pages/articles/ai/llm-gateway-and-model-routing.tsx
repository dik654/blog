import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GW_FALLBACK, GW_UNIFIED } from "./llm-gateway-and-model-routing/viz/section-flows.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import LlmGatewayAndModelRoutingViz from "./llm-gateway-and-model-routing/viz/LlmGatewayAndModelRoutingViz";
import RouterFilterViz from "./llm-gateway-and-model-routing/viz/RouterFilterViz";
import CascadeCostViz from "./llm-gateway-and-model-routing/viz/CascadeCostViz";
import {
  LlmOperationsPathLocator,
  LlmOperationsPathMapReturn,
} from "./shared/LlmOperationsPathLocator";

/**
 * LLM gateway: unified API·routing 정책·cascade·fallback
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function LlmGatewayAndModelRoutingArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmOperationsPathLocator current="routing" />
      <section id="problem" data-teach-level="big-picture" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          확신도 0.42라 상위 model로 넘어가고, timeout이 난 뒤에는 fallback이 답한다
        </h2>
        <LlmGatewayAndModelRoutingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Gateway에 요청 하나가 들어왔다. Router는 저비용 model부터 부르는데, 응답 확신도가 0.42로 채택 threshold 0.70에 못 미쳐 그 답을 버리고 상위 model로 넘어간다. 상위 model은 답의 품질을 따지기도 전에 timeout으로 실패하고, 결국 다른 provider가 같은 요청을 처리한다.
          </p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>0.42가 threshold 0.70보다 낮은데도 저비용 model의 답을 채택할까?</li>
            <li>상위 model로 처음 넘어가는 까닭은 낮은 확신도라는 품질 신호일까?</li>
            <li>상위 model이 timeout된 뒤 provider를 바꾸는 것도 cascade라고 부를까?</li>
          </ol>
          <p>
            답은 <strong>아니요, 예, 아니요</strong>다. 확신도가 낮아 더 강한 model로 넘어가면 cascade escalation이고, 실행이 실패해 대체 provider로 넘어가면 fallback이다. 겉모습은 둘 다 “다음 model 호출”이지만 시작하는 신호가 다르다.
          </p>
        </div>
        <ContentBoundary article="llm-gateway-and-model-routing" />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            LLM gateway는 provider마다 다른 API 형식과 인증을 interface 하나 뒤에 숨기고, router는 능력·비용·지연·정책에 맞는 endpoint를 고른다.{" "} deadline과 retry budget은 <Link to="/cs/ai/llm-serving-ops#litellm-gateway">LLM 서빙 운영</Link> 글의 몫이고, 여기서는 후보를 고르는 일과 cascade·fallback의 구분을 다룬다.
          </p>
        </div>
      </section>

      <section id="gateway-unified-api" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Gateway는 provider마다 다른 API를 interface 하나 뒤에 숨긴다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={GW_UNIFIED} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            애플리케이션과 여러 LLM provider 사이에서 요청을 받아 알맞은 model endpoint로 보내는 중개 계층이 LLM gateway다. 여기서 model endpoint는 요청을 실제로 처리하는 provider의 구체적인 API 주소와 인증 정보를 말한다.
          </p>
          <p>
            Provider abstraction은 OpenAI, Anthropic, Bedrock처럼 요청·응답 schema가 제각각인 provider를 같은 코드로 부르게 감추는 설계다. 이 abstraction이 애플리케이션 쪽에 내놓는 결과물, 곧 함수 호출 형식 하나로 여러 provider를 부르게 만든 interface를 unified model API라고 한다.
          </p>
          <p>
            LiteLLM은 100개 이상의 provider를 OpenAI와 같은 요청·응답 형식으로 부르게 해 주고, OpenRouter는 API endpoint 하나 뒤에서 수백 개 model을 자동으로 routing한다. 어느 쪽이든 provider가 바뀌어도 애플리케이션 코드는 그대로다.
          </p>
          <p>
            <Link to="/cs/ai/llm-serving-ops#litellm-gateway">LLM 서빙 운영</Link> 글의 gateway 절은 이 unified API 위에서 호환성 계약, deadline 소유, retry budget을 다루는 운영 정책이라, 여기서 말하는 API 통일과는 층이 다르다.
          </p>
        </div>
        <TermBreakdown
          title="Gateway가 통일하는 네 요소"
          description="같은 요청이 provider마다 다른 API로 갈라지지 않게 감추는 계층이다."
          items={[
            { term: "LLM Gateway", description: "애플리케이션과 여러 LLM provider 사이에서 요청을 받아 알맞은 model endpoint로 보내는 중개 계층.", example: "LiteLLM Proxy, OpenRouter가 이 역할을 하는 대표적인 구현이다.", boundary: "Gateway만 있다고 어느 model을 고를지의 기준(routing 정책)까지 정해지지는 않는다." },
            { term: "Model Endpoint", description: "요청을 실제로 처리하는 provider의 구체적인 API 주소와 인증 정보.", example: "같은 model alias 뒤에 Azure OpenAI endpoint와 원래 OpenAI endpoint를 함께 등록할 수 있다.", boundary: "Endpoint를 여러 개 등록해 두어도 어느 것을 고를지까지 정해지는 것은 아니다." },
            { term: "Provider Abstraction", description: "요청·응답 schema가 서로 다른 provider를 같은 코드로 부를 수 있게 감추는 설계.", example: "OpenAI, Anthropic, Bedrock의 서로 다른 함수 시그니처를 하나의 completion() 호출로 통일.", boundary: "Schema가 같아진다고 model의 실제 동작(context 길이, tool 지원 여부)까지 같아지지는 않는다." },
            { term: "Unified Model API", description: "Provider abstraction이 애플리케이션에 보여 주는 결과물로, interface 하나로 여러 provider를 부르는 API다.", example: "LiteLLM의 completion() 하나로 100개 이상의 provider를 호출.", boundary: "Interface가 하나여도 provider별 요금·속도·정책 차이는 애플리케이션이 따로 챙겨야 한다." },
          ]}
        />
      </section>

      <section id="routing-policy-taxonomy" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Router는 부하·지연·비용·능력·정책 가운데 무엇을 보고 고를까
        </h2>
        <RouterFilterViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Unified API 뒤에 등록된 model endpoint 후보 가운데 하나를 실제로 고르는 구성 요소가 model router이고, 이렇게 고르는 행위를 request routing이라 부른다. 기준은 다섯 가지다.
          </p>
          <p>
            Load-based routing은 endpoint마다 지금 처리 중인 요청 수나 큐 길이를 보고 가장 한가한 곳에 보낸다. 최근 응답 시간을 추적해 가장 빨리 답한 endpoint를 고르는 것은 latency-aware routing이다.
          </p>
          <p>
            Cost-aware routing은 model·provider별 토큰 단가를 비교해 가장 싼 후보를 고르고, capability-aware routing은 요청에 필요한 context 길이나 tool 지원을 갖춘 후보만 남긴다. Tenant별 예산이나 data region 같은 조직 규칙으로 후보를 좁히는 것은 policy-based routing이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            다섯 기준은 서로 배타적이지 않아서 실무에서는 여러 개를 겹쳐 쓴다.{" "} <Link to="/cs/ai/llm-serving-ops#litellm-gateway">LLM 서빙 운영</Link> 글의 capability-first model routing은 capability-aware routing으로 먼저 후보를 거른 뒤 나머지 기준으로 순위를 매기는 조합의 사례다.
          </p>
        </div>
        <TermBreakdown
          title="무엇을 기준으로 고르는가로 나눈 다섯 routing 정책"
          items={[
            { term: "Request Routing", description: "Unified API 뒤의 model endpoint 후보 가운데 하나를 실제로 고르는 행위.", example: "같은 model alias 뒤에 provider가 3개 있으면 그중 하나로 요청을 보낸다.", boundary: "무엇을 기준으로 고를지는 아래 다섯 정책 중 어느 것을 쓰느냐에 달렸다." },
            { term: "Load-Based Routing", description: "Endpoint마다 처리 중인 요청 수·큐 길이를 보고 가장 한가한 곳을 고르는 정책.", example: "Endpoint A에 대기 2건, B에 대기 15건이면 A로 보낸다.", boundary: "가장 한가한 endpoint가 가장 비싸거나 필요한 기능을 못 할 수도 있다." },
            { term: "Latency-Aware Routing", description: "최근 응답 시간을 추적해 가장 빨리 응답한 endpoint를 고르는 정책.", example: "최근 10건의 평균 응답 시간이 A는 400ms, B는 900ms이면 A를 먼저 쓴다.", boundary: "잠깐 빨랐던 endpoint가 다음 요청에서도 빠르다는 보장은 없다." },
            { term: "Cost-Aware Routing", description: "Model·provider별 토큰 단가를 비교해 가장 싼 후보를 고르는 정책.", example: "같은 요청에 provider A는 1M output token당 10달러, B는 3달러면 B를 먼저 쓴다.", boundary: "가장 싼 후보가 이번 요청에 필요한 context 길이를 지원하지 못할 수 있다." },
            { term: "Capability-Aware Routing", description: "요청이 필요로 하는 context 길이·tool 지원 같은 능력 조건을 갖춘 후보만 남기는 정책.", example: "128K context가 필요한 요청에서 32K만 지원하는 endpoint를 후보에서 제외.", boundary: "능력 조건으로 거를 뿐이라 남은 후보 중 무엇을 고를지는 다른 기준을 함께 써야 정해진다." },
            { term: "Policy-Based Routing", description: "Tenant별 예산·data region 같은 조직 규칙으로 후보를 좁히는 정책.", example: "EU 고객 요청은 EU 리전 endpoint로만 제한.", boundary: "조직 규칙은 성능·비용과 상관없이 먼저 적용되므로 다른 기준보다 앞서 걸러야 한다." },
            { term: "Model Router", description: "위 기준을 하나 이상 적용해 model endpoint 하나를 최종으로 고르는 구성 요소.", example: "capability로 먼저 거르고 남은 후보를 cost로 정렬하는 router 하나.", boundary: "Router가 정책을 잘못 조합하면(예: cost만 보고 capability를 안 봄) 요청을 아예 수행할 수 없는 후보를 고를 수 있다." },
          ]}
        />
      </section>

      <section id="model-cascade" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Cascade는 확신이 낮을 때만 더 비싼 model로 넘어간다
        </h2>
        <CascadeCostViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Cascaded inference는 싸고 빠른 model부터 차례로 시도하다가 결과를 충분히 믿기 어려우면 더 크고 비싼 model로 넘어가는 추론 방식이다. 이렇게 순서를 정해 둔 model 목록이 model cascade다.
          </p>
          <p>
            Confidence-based escalation은 model의 응답마다 확신도를 매겨 미리 정한 기준보다 낮을 때만 다음 model로 넘어가는 판단 규칙이다. 확신도가 충분하면 싼 model의 응답을 그대로 쓰고 상위 model은 아예 부르지 않는다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            모든 요청에 가장 비싼 model을 쓰는 것과 가장 싼 model만 쓰는 것 사이의 절충이다. 쉬운 요청은 싼 model이 이미 확신 있게 답하니 비싼 호출을 건너뛰고, 어려운 요청만 비싼 model로 올라간다.
          </p>
        </div>
        <ExplainedFormula
          question="Cascade는 싼 model을 언제까지 믿고 언제 다음 model로 넘어갈까?"
          idea="단계마다 응답에 확신도를 매겨 threshold보다 낮으면 다음 단계로 넘어가고, 넘어갈 때마다 그 단계의 비용이 더 든다고 본다."
          formula={String.raw`\text{stage } i \text{ 채택} \iff \mathrm{conf}(y_i)\ge\theta_i \ \text{ or } \ i=L,\quad C=\sum_{i=1}^{k}c_i`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{\text{stage } i \text{ 채택} \iff \mathrm{conf}(y_i)\ge\theta_i \ \text{ or } \ i=L}_{\text{확신도가 기준을 넘거나 마지막 단계면 멈춤}},\\[8pt] \underbrace{C=\sum_{i=1}^{k}c_i}_{\text{실제로 호출한 단계까지의 비용 합}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\underbrace{\begin{gathered}\text{stage } i \text{ 채택}\\[8pt]\iff \mathrm{conf}(y_i)\ge\theta_i\\[8pt]\ \text{ or } \ i=L\end{gathered}}_{\substack{\text{확신도가 기준을 넘거나}\\[2pt]\text{마지막 단계면 멈춤}}},\\[8pt]\underbrace{C=\sum_{i=1}^{k}c_i}_{\substack{\text{실제로 호출한 단계까지의}\\[2pt]\text{비용 합}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\mathrm{conf}(y_i)\ge\theta_i`, annotation: ["단계 i model의 응답 확신도가", "그 단계의 threshold 이상인지 비교한다."] },
            { expression: String.raw`i=L`, annotation: ["더 넘어갈 다음 model이 없는", "마지막 단계인지 확인한다."] },
            { expression: String.raw`\sum_{i=1}^{k}c_i`, annotation: ["실제로 호출한 1단계부터 k단계까지의", "비용만 더한다(넘어가지 않은 단계는 뺀다)."] },
          ]}
          terms={[
            { symbol: "y_i", name: "단계 i 응답", description: "cascade의 i번째 model이 만든 응답." },
            { symbol: "\\mathrm{conf}(y_i)", name: "확신도", description: "그 응답을 얼마나 믿을 수 있는지 매긴 점수." },
            { symbol: "\\theta_i", name: "단계별 threshold", description: "그 단계에서 응답을 채택하는 최소 확신도." },
            { symbol: "L", name: "cascade 길이", description: "순서대로 준비한 model 단계의 총 개수." },
            { symbol: "k", name: "실제 호출 단계 수", description: "이번 요청이 실제로 멈춘 단계까지의 번호." },
            { symbol: "c_i", name: "단계 i 비용", description: "단계 i의 model을 한 번 호출하는 비용." },
          ]}
          assumptions={[
            "확신도 점수(conf)가 실제 정답률과 상관이 있다고 가정한다. 상관이 약하면 escalation 판단부터 부정확해진다.",
            "단계가 뒤로 갈수록 비용이 크거나 같다고 가정한다(그래야 '싼 model 먼저'라는 순서에 뜻이 생긴다).",
          ]}
          interpretation="쉬운 요청 다수가 1단계에서 높은 확신도로 멈추면 전체 평균 비용은 마지막 단계 비용보다 훨씬 낮아진다. FrugalGPT는 이런 cascade 구성으로 GPT-4를 단독으로 쓸 때보다 비용을 최대 98%까지 줄이면서 비슷한 정확도를 유지하거나, 같은 비용으로 정확도를 더 높일 수 있다고 보고한다. 다만 확신도 추정이 틀리면 쉬운 요청이 상위 단계로 잘못 넘어가거나 어려운 요청이 낮은 단계에서 잘못 멈출 수 있다."
        />
        <div id="paper-frugalgpt" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Chen, Zaharia, Zou · FrugalGPT: How to Use Large Language Models While Reducing Cost and Improving Performance (arXiv, 2023)"
            citeKey={1}
            href="https://arxiv.org/abs/2305.05176"
          >
            LLM API의 가격 차이가 최대 두 자릿수에 이른다는 문제에서 출발해, prompt adaptation·LLM approximation과 함께 LLM cascade를 비용 절감 전략으로 내놓는다. 어떤 model 조합을 어떤 질의에 쓸지 학습해 GPT-4 단독과 비슷한 성능을 최대 98% 낮은 비용으로 내거나 같은 비용에서 정확도를 최대 4% 개선할 수 있다고 보고한다. 다만 논문이 공개한 자료에는 confidence 임계값을 정확히 어떻게 정하는지 구체적인 알고리즘까지는 상세히 나오지 않고, 보고한 비용·정확도 수치는 논문이 실험한 질의 집합과 model 조합에 한정된 자기보고 결과다.
          </CitationBlock>
        </div>
      </section>

      <section id="fallback-model" data-teach-level="failure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Fallback은 확신이 아니라 실패에 반응해 다른 model로 넘어간다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={GW_FALLBACK} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            원래 고른 model이 실패했을 때 대신 요청을 처리하는 대체 후보가 fallback model이다. Cascade는 확신도라는 품질 신호를 보고 다음 단계를 미리 정해 두지만, fallback은 timeout·rate limit·5xx 같은 실패 신호가 실제로 났을 때만 움직인다.
          </p>
          <p>
            대체 후보가 같은 provider의 다른 model이 아니라 아예 다른 provider라면 provider fallback이라 한다. Provider A가 장애로 응답하지 못할 때, 같은 unified API 뒤에 등록해 둔 provider B로 같은 요청을 다시 보내는 식이다.
          </p>
          <p>
            <Link to="/cs/ai/llm-serving-ops#litellm-gateway">LLM 서빙 운영</Link> 글의 deadline-owned retry budget은 이 fallback을 몇 번까지, 남은 시간 얼마 안에서 허용할지를 정하는 운영 규칙이다. fallback이라는 개념은 여기서 다루고, 안전하게 실행하는 예산 관리는 그 글이 맡는다.
          </p>
        </div>
        <AlgorithmBlock
          title="확신도 기반 cascade와 실패 기반 fallback을 함께 쓰는 절차"
          input={["요청", "cascade 목록[stage 1..L]", "각 stage의 threshold", "provider fallback 목록"]}
          steps={[
            { code: "for stage in cascade:", note: "싼 model부터 차례로 시도한다." },
            { code: "    try: y ← call(stage.model, request)", note: "이 단계의 model을 실제로 호출한다." },
            { code: "    except (timeout, rate_limit, 5xx):", note: "확신도와 무관한 실행 실패가 나면" },
            { code: "        y ← call(fallback_provider, request); break", note: "cascade를 벗어나 곧바로 provider fallback으로 바꾼다." },
            { code: "    if confidence(y) >= stage.threshold: return y", note: "확신도가 기준을 넘으면 여기서 멈추고 결과를 돌려준다." },
            { code: "return y  # 마지막 stage까지 못 넘으면 마지막 응답 사용", note: "더 넘어갈 stage가 없으면 마지막 결과를 그대로 쓴다." },
          ]}
          output="충분히 확신 있는 응답, 또는 fallback provider의 응답"
        />
        <TermBreakdown
          title="Cascade·fallback이 반응하는 신호의 차이"
          description="두 절차 모두 '다른 model로 넘어간다'는 점은 같지만 반응하는 것이 다르다."
          items={[
            { term: "Fallback Model", description: "원래 고른 model이 실패했을 때 대신 요청을 처리하는 대체 후보.", example: "주 model이 rate limit에 걸리면 같은 provider의 다른 model로 재시도.", boundary: "확신도가 낮다는 이유만으로는 fallback이 켜지지 않는다. 실행 자체가 실패해야 켜진다." },
            { term: "Provider Fallback", description: "실패한 model 대신 같은 provider가 아니라 다른 provider로 넘어가는 fallback.", example: "OpenAI가 장애면 같은 unified API 뒤의 Anthropic model로 전환.", boundary: "다른 provider는 응답 형식이 같아도 실제 동작(정책·데이터 처리 위치)은 다를 수 있다." },
          ]}
        />
      </section>
      <LlmOperationsPathMapReturn current="routing" />
    </div>
  );
}
