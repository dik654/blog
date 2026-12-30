import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import ExpertUnionReadViz from "./viz/ExpertUnionReadViz";

const BANDWIDTH_TERMS = [
  { symbol: "P_{total}", name: "total parameter", description: "checkpoint 전체가 저장하는 parameter 수" },
  { symbol: "P_{active}", name: "active parameter", description: "token 하나가 실제로 지나는 shared+top-k expert parameter 수" },
  { symbol: "B", name: "원소당 byte", description: "BF16 2byte, FP8 1byte처럼 하나로 맞춘 dtype 폭" },
] as const;

const TP_BANDWIDTH_TERMS = [
  { symbol: "P_{active}b", name: "token당 weight byte", description: "batch 1 decode에서 token 하나가 읽는 weight byte다. 층마다 dtype이 다르면 부분별로 따로 더한다." },
  { symbol: "TP", name: "tensor parallel degree", description: "같은 층의 weight를 나눠 가진 GPU 수다. 각 GPU는 자기 몫만 읽는다." },
  { symbol: "BW_{GPU}", name: "GPU 한 장의 memory 대역폭", description: "HBM이나 GDDR에서 초당 읽는 byte다. RTX PRO 6000 Server Edition은 1,597 GB/s다." },
  { symbol: "t_{token}", name: "token 하나의 decode 시간", description: "weight를 한 번 다 읽는 시간이 이 값의 하한이 된다." },
] as const;

const UNION_TERMS = [
  { symbol: "E", name: "routed expert 수", description: "MoE 층 하나의 routed expert 개수다. Kimi K2.5는 384다." },
  { symbol: "k", name: "token당 선택 수", description: "router가 token마다 고르는 expert 수다. Kimi K2.5는 8이다." },
  { symbol: "B_{batch}", name: "한 step의 token 수", description: "decode 한 step에서 함께 처리하는 sequence 수" },
  { symbol: "N_{read}", name: "읽는 expert 수", description: "그 step에서 token이 하나라도 고른 expert 수의 기대값" },
] as const;

export default function MoeVramServingTradeoff() {
  return (
    <section id="moe-vram-serving-tradeoff" className="scroll-mt-20 space-y-7">
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h2>MoE에서 배치 크기가 1을 넘으면 어떤 가중치를 읽을까?</h2>
      </div>
      <ExpertUnionReadViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          decode 한 step이 다시 읽는 weight byte는 dense면 total parameter에 비례한다. MoE는 요청이 하나뿐일 때 router가 고른 active parameter에 비례하므로, active가 작을수록 read량이 줄어 단일 스트림 decode가 가벼워진다.
        </p>
        <p className="leading-8">
          하지만 여러 요청을 한 step에 묶으면 token마다 고른 expert가 달라, 그 층이 읽어야 할 expert가 합집합만큼 늘어난다. 먼저 batch 1의 장부를 세고 그다음에 batch를 키워 보자.
        </p>
      </div>

      <ExplainedFormula
        question="요청 하나를 처리할 때 MoE가 토큰 하나를 만들려면 가중치를 얼마나 읽을까?"
        idea={<>모든 매개변수를 쓰는 밀집 모델은 매 단계에 전체 가중치를 읽는다고 가정한다. MoE는 라우터가 선택한 경로와 공통으로 쓰는 부분의 가중치를 읽는다. 두 모델이 가중치 하나에 같은 바이트 수를 쓸 때를 비교한다.</>}
        formula={String.raw`\begin{aligned}\text{bytes}_{dense}&=P_{total}B\\ \text{bytes}_{moe,1}&=P_{active}B\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}\text{bytes}_{dense}&=\underbrace{P_{total}}_{\text{dense는 전체 parameter}}\times B\\ \text{bytes}_{moe,1}&=\underbrace{P_{active}}_{\text{batch 1이면 선택된 path만}}\times B\end{aligned}`} mobileFormula={String.raw`\begin{aligned}\text{bytes}_{dense}&=\underbrace{P_{total}}_{\substack{\text{밀집 모델의}\\[2pt]\text{모든 매개변수}}}\times B\\ \text{bytes}_{moe,1}&=\underbrace{P_{active}}_{\substack{\text{배치 1에서는}\\[2pt]\text{선택한 경로만}}}\times B\end{aligned}`}
        operations={[
          { expression: String.raw`P_{total}\times B`, annotation: ["Dense는 token마다", "전체 parameter를 다시 읽는다"] },
          { expression: String.raw`P_{active}\times B`, annotation: ["요청이 하나인 MoE는 router가 고른", "expert path만 다시 읽는다"] },
        ]}
        terms={BANDWIDTH_TERMS}
        assumptions={[
          "router·communication byte와 KV cache 읽기는 뺀 순수 weight read traffic이다.",
          "상주(storage)에는 여전히 P_total×B가 필요하며 이 식은 read traffic만 다룬다.",
          "batch가 2 이상이면 MoE 쪽 식은 아래의 합집합 식으로 바뀐다.",
        ]}
        interpretation="80B total·약 3B active MoE를 BF16으로 두면 batch 1의 decode 한 step은 약 3B×2byte=6GB를 읽는다. 같은 dtype의 80B dense라면 80B×2byte=160GB를 읽어야 해서 약 27배 차이가 난다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          GPU 여러 장이 이 byte를 나눠 읽으면 한 장의 몫은 TP degree만큼 줄어든다. 그 몫을 GPU 한 장의 memory 대역폭으로 나누면 token 하나를 내는 최소 시간이 나오고, 그 역수가 단일 스트림 속도의 상한이 된다.
        </p>
      </div>

      <ExplainedFormula
        question="가중치를 여러 GPU에 나누면 토큰 하나를 만드는 시간은 어디까지 줄어들까?"
        idea={<>텐서 병렬화(TP)를 적용하면 각 GPU는 자기 몫의 가중치를 동시에 읽는다. 한 요청의 토큰 하나를 만들려면 가장 느린 GPU가 자기 몫을 다 읽을 때까지 기다려야 한다.</>}
        formula={String.raw`\text{bytes}_{GPU}=\frac{P_{active}b}{TP},\qquad t_{token}\ge\frac{\text{bytes}_{GPU}}{BW_{GPU}}`}
        annotatedFormula={String.raw`\underbrace{\text{bytes}_{GPU}}_{\text{한 장이 읽는 몫}}=\frac{\underbrace{P_{active}b}_{\text{token당 weight byte}}}{\underbrace{TP}_{\text{나눠 가진 장수}}},\qquad \underbrace{t_{token}}_{\text{token 하나의 시간}}\ge\frac{\text{bytes}_{GPU}}{\underbrace{BW_{GPU}}_{\text{한 장의 대역폭}}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{\text{bytes}_{GPU}}_{\text{한 장이 읽는 몫}}=\frac{\underbrace{P_{active}b}_{\substack{\text{토큰당 가중치}\\[2pt]\text{바이트 수}}}}{\underbrace{TP}_{\text{나눠 가진 장수}}},\\[17pt]\underbrace{t_{token}}_{\text{토큰당 시간}}\ge\frac{\text{bytes}_{GPU}}{\underbrace{BW_{GPU}}_{\text{한 장의 대역폭}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{P_{active}b}{TP}`, annotation: ["token당 weight byte를 TP로 나누면", "GPU 한 장이 읽는 몫이다"] },
          { expression: String.raw`\frac{\text{bytes}_{GPU}}{BW_{GPU}}`, annotation: ["그 몫을 한 장의 대역폭으로 나누면", "token 하나의 최소 시간이다"] },
          { expression: String.raw`1/t_{token}`, annotation: ["최소 시간의 역수가", "단일 스트림 초당 token의 상한이다"] },
        ]}
        terms={TP_BANDWIDTH_TERMS}
        assumptions={[
          "TP rank 사이의 all-reduce 시간은 빠져 있어 실제 속도는 이 상한보다 낮다.",
          "KV cache 읽기도 빠져 있는데, 긴 context에서는 KV 읽기가 weight 읽기만큼 커질 수 있다.",
        ]}
        interpretation="Kimi K2.5를 RTX PRO 6000 8장에 TP8로 나눠 올린다고 하자. 토큰 하나를 만들 때 읽는 가중치를 약 32GB로 잡으면 한 장이 약 4GB를 읽는다. 대역폭 1,597GB/s를 모두 쓸 때 약 2.5ms가 걸리므로 속도 상한은 약 400 tok/s다. 현장에서 측정한 65~101 tok/s는 이 상한의 약 16~25%다."
      />

      <CalculationWalkthrough
        title="Kimi K2.5 · 8×RTX PRO 6000 · TP8 · batch 1"
        question="token 하나를 낼 때 GPU 한 장은 몇 byte를 읽고, 그 읽기만으로 정해지는 속도 상한은 얼마일까?"
        scope="weight 읽기만 센다. KV cache 읽기와 TP 통신은 빼고 대역폭은 사양값을 그대로 쓴다."
        steps={[
          {
            label: "routed expert 몫",
            expression: "60 MoE층, 층마다 8 expert, expert마다 7168×2048 행렬 3개",
            result: "약 21B parameter → INT4와 scale 약 12GB (계산)",
            reason: "config.json의 MoE 60층과 expert 폭 2048로 센다. INT4는 parameter당 0.5byte이고 group 32개마다 BF16 scale이 붙는다.",
          },
          {
            label: "BF16으로 남는 몫",
            expression: "attention, shared expert, dense 1층, lm_head",
            result: "약 20GB (추정)",
            reason: "K2.5 체크포인트는 routed expert만 INT4이고 나머지는 BF16이다. active 32B에서 routed 몫과 embedding을 뺀 크기로 어림했다.",
          },
          {
            label: "token당 weight 읽기",
            expression: "12GB + 20GB",
            result: "약 32GB (추정)",
            reason: "batch 1이면 token마다 이 byte를 한 번씩 다시 읽는다. 전체 595GB 체크포인트의 약 5%다.",
          },
          {
            label: "GPU 한 장의 몫",
            expression: "32GB ÷ TP 8",
            result: "약 4GB",
            reason: "expert와 attention 행렬을 TP rank가 나눠 가지므로 장마다 8분의 1만 읽는다.",
          },
          {
            label: "읽기 시간과 상한",
            expression: "4GB ÷ 1,597GB/s",
            result: "약 2.5ms → 약 400 tok/s (추정)",
            reason: "Server Edition의 사양 대역폭이다. 실제 유효 대역폭은 이보다 낮다.",
          },
          {
            label: "현장 실측과 비교",
            expression: "rtx6kpro 커뮤니티 위키, 단일 batch",
            result: "65~101 tok/s (현장 경험)",
            reason: "실측 범위의 가장 빠른 값도 상한의 4분의 1 정도다. 다음 글에서는 층마다 TP 동기화가 몇 번 일어나는지 세어 본다.",
          },
        ]}
        conclusion="저장 공간은 전체 매개변수 1T를 기준으로 잡는다. 한 번에 한 토큰씩 만들 때 읽는 가중치는 활성 매개변수 약 32B에 해당한다. 가중치만 읽는다고 추정한 상한은 실측의 약 4~6배다. 차이를 설명하려면 PCIe를 통한 동기화와 KV 캐시를 읽는 시간도 따져야 한다."
        caveats={[
          "현장 경험 수치는 vLLM·SGLang 설정, P2P, KV dtype, DCP 여부에 따라 2~3배 갈린다.",
          "MLA KV는 TP로 나뉘지 않고 rank마다 복제되므로 긴 context의 KV 읽기는 ÷TP가 되지 않는다.",
        ]}
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          마지막에 적은 주의점은 아키텍처에 따라 달라진다. GQA의 KV head는 TP rank로 나뉘지만 MLA의 압축 KV는 head가 하나라 rank마다 통째로 복제된다. 그 차이와 decode context parallel은{" "} <Link to="/cs/ai/mla-kv-replication-and-decode-context-parallel">MLA KV 복제 글</Link>에 있다.
        </p>
        <p className="leading-8">
          이제 batch를 키워 보자. token 16개가 한 step에 들어오면 저마다 8개를 고르고, 겹치지 않은 선택만큼 그 층이 읽는 expert가 늘어난다. 384개 중 8개를 균등하게 고른다고 두면 어떤 expert가 한 번도 안 뽑힐 확률은 (1−8/384)^B이다.
        </p>
      </div>

      <ExplainedFormula
        question="토큰 B개를 한꺼번에 처리할 때 MoE 층에서 평균 몇 개의 전문가를 읽을까?"
        idea={<>각 토큰이 전문가 E개 중 k개를 균등하게 고른다고 하자. 특정 전문가 하나가 뽑히지 않을 확률은 1−k/E다. 토큰끼리 독립적으로 고른다면 이 전문가가 B번 모두 뽑히지 않을 확률은 (1−k/E)의 B제곱이다. 이 값을 1에서 빼고 E를 곱하면 한 번이라도 뽑힌 전문가 수의 기댓값이 나온다.</>}
        formula={String.raw`N_{read}(B_{batch})=E\left(1-\left(1-\frac{k}{E}\right)^{B_{batch}}\right)`}
        annotatedFormula={String.raw`\underbrace{N_{read}}_{\text{읽는 전문가 수의 기댓값}}=\underbrace{E}_{\text{전문가 후보 수}}\Bigl(1-\underbrace{\left(1-\frac{k}{E}\right)^{B_{batch}}}_{\substack{\text{어느 토큰도 이 전문가를}\\[2pt]\text{고르지 않을 확률}}}\Bigr)`} mobileFormula={String.raw`\begin{gathered}\underbrace{N_{read}}_{\text{읽는 전문가 수의 기댓값}}\\[5pt]=\underbrace{E}_{\text{전문가 후보 수}}\\[7pt]{}\times\Bigl(1-\underbrace{\left(1-\frac{k}{E}\right)^{B_{batch}}}_{\substack{\text{어느 토큰도}\\[2pt]\text{이 전문가를}\\[2pt]\text{안 고를 확률}}}\Bigr)\end{gathered}`}
        operations={[
          { expression: String.raw`1-\frac{k}{E}`, annotation: ["token 하나가 이 expert를", "고르지 않을 확률"] },
          { expression: String.raw`\left(1-\frac{k}{E}\right)^{B_{batch}}`, annotation: ["B개 token이 모두", "고르지 않을 확률"] },
          { expression: String.raw`E\left(1-\cdots\right)`, annotation: ["1에서 빼고 expert 수를 곱하면", "읽는 expert 수의 기대값이다"] },
        ]}
        terms={UNION_TERMS}
        assumptions={[
          "token마다 routing이 독립이고 균등하다고 가정한다. 실제 router는 쏠림이 있어 합집합이 이 값보다 조금 작다.",
          "shared expert와 attention weight는 batch와 상관없이 step마다 한 번 읽는다.",
        ]}
        interpretation="Kimi K2.5(E=384, k=8)에서 B=16이면 약 110개(29%), 64면 약 284개(74%), 128이면 약 358개(93%)다(계산). 동시 요청이 수십 개를 넘으면 step마다 거의 전체 expert weight를 읽는 셈이다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          그러니 &quot;1T MoE가 32B처럼 decode한다&quot;는 말은 단일 스트림 지연에서만 맞는다. 동시성이 높아지면 step당 읽기는 거의 1T 쪽이 되고, 다만 그 읽기를 B개 token이 나눠 낸다. 결국 처리량은 전체 weight 읽기와 expert 행렬곱(GEMM)이 얼마나 꽉 차느냐로 정해진다.
        </p>
        <p className="leading-8">
          dense model에는 이런 전환이 없어 batch와 무관하게 step마다 전체를 읽고, batch가 커질수록 token당 몫만 줄어든다. MoE는 batch 1에서 dense보다 훨씬 가볍게 출발했다가 batch가 커지면 dense와 같은 장부로 모인다.
        </p>
        <p className="leading-8">
          그래서 consumer·workstation GPU에서는 active/total 비율만으로 모자라고, 요청을 몇 개 동시에 받을지까지 정해야 병목이 보인다. expert를 GPU에 나누는{" "} <Link to="/cs/ai/expert-parallelism-moe-systems#limits">expert parallelism</Link>이 큰 batch에서만 이득인 까닭도 여기에 있다.
        </p>
      </div>

      <TermBreakdown
        title="capacity와 bandwidth가 갈리는 지점을 나눠 본다"
        items={[
          {
            term: "Dense vs MoE serving tradeoff",
            description: "known floor가 같아도 decode read량은 total 기준이냐 active 기준이냐로 갈린다.",
            example: "27.781B dense는 step마다 전체를 읽고, 80B/3B MoE는 batch 1에서 active path만 읽는다.",
            boundary: "active 수가 작아도 total 상주 요구는 줄지 않고, batch가 크면 read량도 total 쪽으로 간다.",
          },
          {
            term: "Consumer/workstation GPU serving",
            description: "24~48GiB급 카드에서는 capacity와 bandwidth 중 무엇이 먼저 막히는지를 정한다.",
            example: "Mixed FP8 28.75GiB dense는 한 장에 들어가고 bandwidth와도 맞는다.",
            boundary: "80B total MoE는 active 읽기가 가벼워도 총용량이 한 장을 넘기 쉽다.",
          },
          {
            term: "Batch와 expert 합집합",
            description: "동시 요청이 늘면 한 층이 읽는 expert가 E·(1−(1−k/E)^B)로 늘어난다.",
            example: "K2.5에서 B=64면 384개 중 약 284개를 step마다 읽는다(계산).",
            boundary: "단일 스트림 지연은 active 기준, 고동시성 처리량은 total 기준으로 센다.",
          },
        ]}
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          이 비율 자체는{" "}
          <Link to="/cs/ai/moe-routing-and-load-balancing#sparsity">MoE sparsity ratio 글</Link>이 정의하고, 이 글은 그 비율이 decode read bytes로 어떻게 옮겨지는지만 더한다. capacity가 모자라면 앞 절의 2-way 구성과 offloading도 함께 따져야 한다.
        </p>
        <p className="leading-8">
          TP 동기화 횟수는{" "}
          <Link to="/cs/ai/tensor-and-pipeline-parallel-inference#decode-impact">TP·PP 통신 글</Link>이, dense·GQA·MLA·hybrid 구조별 장부 비교는{" "}
          <Link to="/cs/ai/serving-architecture-matrix">서빙 아키텍처 매트릭스</Link>가 이어서 센다.
        </p>
      </div>
    </section>
  );
}
