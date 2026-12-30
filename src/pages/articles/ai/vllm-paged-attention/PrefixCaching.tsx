import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CitationBlock } from "@/components/ui/citation";
import PrefixHashChainViz from "./viz/PrefixHashChainViz";
import PrefixScopeViz from "./viz/PrefixScopeViz";
import PrefixReuseCountViz from "./viz/PrefixReuseCountViz";
import ReplicaRoutingHitViz from "./viz/ReplicaRoutingHitViz";
import { PAPER_FLOW, BOUNDARY_FLOW } from "./viz/sections.shorts";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
const HASH_TERMS = [
  {
    symbol: "H_i",
    name: "i번째 block hash",
    description: "지금 token block까지의 prefix identity를 나타내는 cache key다.",
  },
  {
    symbol: "H_{i-1}",
    name: "Parent block hash",
    description: "바로 앞 full block까지의 prefix identity로, token 순서와 ancestry를 잇는다.",
  },
  {
    symbol: "x_i",
    name: "현재 block token IDs",
    description: "Tokenizer와 chat template를 거친 i번째 full block의 실제 token ID sequence다.",
  },
  {
    symbol: "e_i",
    name: "Extra identity",
    description: "LoRA ID·multimodal hash·cache salt처럼, token이 같아도 KV 계산을 달라지게 하는 조건이다.",
  },
] as const;

const HIT_TERMS = [
  {
    symbol: "n^{query}_q",
    name: "Query q의 조회 token 수",
    description: "새 request q가 cache에 물어본 prompt token 수다. vLLM은 query마다 이 값을 기록한다.",
  },
  {
    symbol: "n^{hit}_q",
    name: "Query q의 hit token 수",
    description: "사례의 full-block 경로에서 처음부터 연속으로 재사용한 token 수다.",
  },
  {
    symbol: "h_{tok}",
    name: "Token hit rate",
    description: "일정 구간의 hit token 합을 조회 token 합으로 나눈 값이다. vLLM log와 Prometheus counter가 쓰는 정의다.",
  },
  {
    symbol: "h_{req}",
    name: "Request hit rate",
    description: "한 token이라도 hit한 request의 비율이다. 절감량까지 말해 주지는 않는다.",
  },
] as const;

const SAVING_TERMS = [
  {
    symbol: "n_{prompt}",
    name: "Prompt token",
    description: "새 request가 원래 prefill해야 하는 전체 prompt 길이다.",
  },
  {
    symbol: "n_{hit}",
    name: "Cached full-block token",
    description: "Hash chain이 연속으로 일치해 prefill을 건너뛸 수 있는 prefix token 수다.",
  },
  {
    symbol: "n_{miss}",
    name: "새로 prefill할 token",
    description: "Prompt에서 cached prefix를 뺀 suffix token 수다.",
  },
] as const;


export default function PrefixCaching({ onCodeRef }: { onCodeRef: (key: string, ref: CodeRef) => void }) { return <div className="space-y-16"><section id="prefix-caching" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">13. 앞쪽 토큰 32개가 같으면 그 부분은 다시 계산하지 않는다</h2><PrefixHashChainViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>다시 길이 35인 A와 B를 보자. 이 절에서는 hash 단위와 physical block이 모두 16이고 앞의 32 token이 완전히 같다고 가정한다. A가 만든 P7·P2를 B가 hit해 touch하면 B는 남은 3 token만 새로 처리하고, 두 요청이 함께 살아 있으면 P7·P2의 참조 수는 2다. (가정)</p><p>지금 구간의 token만 같아서는 부족하다. 앞 문맥이 다르면 같은 token이라도 KV가 달라질 수 있어서 이전 구간의 hash를 현재 키에 넣고, LoRA나 이미지 같은 추가 조건도 실제 KV의 의미를 바꾼다면 구분해야 한다. 모델 자체의 다른 버전까지 이 함수가 알아서 모두 구분한다고 읽으면 안 된다.</p><p>kv_cache_utils.py 596–624행의 hash_block_tokens는 parent hash, token tuple, extra keys를 묶는다. 100–114행은 첫 parent에 쓸 NONE_HASH를 초기화하는데, 환경에 hash seed가 없으면 임의 byte를 쓴다. 모든 프로세스가 같은 고정 sentinel을 쓴다는 설명은 틀렸다.</p><p>v0.27.1 공식 문서에서 기본은 sha256이고, sha256_cbor는 다른 언어에서도 재현할 수 있는 직렬화 선택지다. 첫 hash에 넣는 cache salt는 재사용 영역을 나누는 데 쓴다. 문자열이 같아 보여도 template·특수 token·공백 때문에 token ID가 바뀌면 같은 키가 아닐 수 있다.</p></div><ExplainedFormula
        question="같은 token block이 다른 위치·다른 adapter의 KV와 섞이지 않게 cache key를 어떻게 만들까?"
        idea={
          <>
            현재 block token만 hash하지 않고 parent hash를 함께 넣어 앞선 전체 prefix의
            순서를 잇는다. token이 같아도 KV를 바꾸는 adapter·multimodal input·
            tenant salt 같은 identity는 key에 넣는다.
          </>
        }
        formula={String.raw`H_i=\operatorname{Hash}\!\left(H_{i-1},\;x_i,\;e_i\right)`}
        annotatedFormula={String.raw`H_i=\operatorname{Hash}\!\left(\underbrace{H_{i-1}}_{\text{앞 prefix 전체}},\;\underbrace{x_i}_{\text{이 block 16 token}},\;\underbrace{e_i}_{\text{adapter·image·salt}}\right)`} mobileFormula={String.raw`\begin{gathered}H_i\\[8pt]=\operatorname{Hash}\!\left(\begin{gathered}\underbrace{H_{i-1}}_{\text{앞 prefix 전체}},\\[8pt]\underbrace{x_i}_{\text{이 block 16 token}},\\[8pt]\underbrace{e_i}_{\text{adapter·image·salt}}\end{gathered}\right)\end{gathered}`}
        operations={[
          { expression: String.raw`\operatorname{Hash}\!\left(H_{i-1},\;x_i,\;e_i\right)`, annotation: ["parent hash를 넣으므로 같은 16 token이라도","앞 문맥이 다르면 key가 달라 hit가 아니다.","LoRA·image·tenant salt가 다르면 e_i로 갈라진다"] },
        ]}
        terms={HASH_TERMS}
        assumptions={[
          "같은 cache namespace 안에서 model·position·KV 계산 조건이 일치해야 한다. 아래 hash 함수가 model version까지 자동으로 모두 넣는다는 뜻은 아니다.",
          "v0.27.1 문서의 기본 hash는 sha256이다. hash 선택과 cache salt는 충돌·격리 조건을 함께 따져야 한다.",
          "사례는 hash 단위와 physical block이 모두 16인 full-block 경로다. 세분화한 partial-hit 경로에는 별도 CoW가 있다.",
        ]}
        interpretation="현재 block token이 같아도 parent hash가 다르면 앞 문맥이 다른 것이므로 hit가 아니다. LoRA나 image가 달라 KV가 바뀐다면 extras도 달라야 하고, 그렇지 않으면 잘못된 state를 재사용한다."
        title="Prefix block의 chained cache key"
      /><CodeViewButton label="hash 입력과 NONE_HASH 초기화 원문" onClick={() => onCodeRef("block-hash-chain", codeRefs["block-hash-chain"])}/><div id="full-block-boundary" className="prose prose-neutral max-w-none dark:prose-invert scroll-mt-20"><p>여기서는 문서의 full-block 기본 모형을 적용했다. 12절의 더 작은 hash 단위와 partial-hit CoW가 켜진 경로까지 “마지막 block은 언제나 다시 계산한다”고 넓혀 말할 수는 없으니, 공간 단위·hash 단위·manager 종류를 함께 확인해야 한다.</p></div><PrefixScopeViz /><ExplainedFormula
        question="Prefix hit가 나면 새 request가 실제로 prefill할 token은 몇 개 남을까?"
        idea={
          <>
            Prompt 전체에서 연속으로 hit한 full-block prefix를 뺀다. 이 절감은
            prompt prefill에만 해당하고, 새 답을 생성하는 계산까지 없애 주지는 않는다.
          </>
        }
        formula={String.raw`\begin{aligned}
n_{miss} &= n_{prompt}-n_{hit} \\
0 &\le n_{hit}\le n_{prompt}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
n_{miss} &= \underbrace{n_{prompt}-n_{hit}}_{\text{실제로 prefill할 token}} \\
0 &\le \underbrace{n_{hit}\le n_{prompt}}_{\text{hit는 prompt 길이를 못 넘음}}
\end{aligned}`}
        operations={[
          { expression: String.raw`n_{prompt}-n_{hit}`, annotation: ["prompt 길이에서 첫 block부터 연속으로 hit한","full-block prefix 길이를 뺀 만큼만 prefill한다.","35 token 중 32 token hit면 3 token만 남는다"] },
          { expression: String.raw`n_{hit}\le n_{prompt}`, annotation: ["hit 길이는 0(전부 miss)에서 prompt 전체 사이이고","중간 block만 같은 경우는 더하지 않는다.","prefill 절감일 뿐 decode 계산은 그대로다"] },
        ]}
        terms={SAVING_TERMS}
        assumptions={[
          "Hit block의 KV가 eviction되지 않았고, request가 scheduling될 때 touch와 reference count 갱신에 성공한다.",
          "n_hit은 첫 block부터 연속으로 일치한 prefix 길이이며, 중간 block만 같은 경우는 더하지 않는다.",
          "TTFT 절감은 token 수에 정확히 비례하지 않으므로 cached token histogram과 실제 prefill span을 함께 잰다.",
        ]}
        interpretation="35-token 입력에서 앞의 32 token을 재사용하면 3 token이 남는다. 일반적인 순차 생성에서는 prefill에서 첫 출력이 나올 수 있으니 출력 N개를 무조건 decode N회로 세지는 않는다."
        title="APC가 줄이는 prefill 범위"
      /></section><section id="prefix-sharing" data-teach-level="5" className="scroll-mt-20"><span id="prefix-operations" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">14. 생략한 계산과 아낀 공간은 따로 센다</h2><PrefixReuseCountViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>앞 32 token을 공유한 A와 B는 table 항목을 3개씩 가지지만 실제 공간은 4개이고, B는 35−32=3 token의 입력을 새로 처리한다. 공유로 아낀 공간과 건너뛴 입력 계산은 같은 사건에서 나오는 서로 다른 양이며, 출력 답 전체가 저장돼 있는 것은 아니다. (가정)</p></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>길이 1,000의 앞부분을 10개 요청이 재사용하는 더 큰 예에서는 62개 full block이 992 token을 담고, 요청마다 8-token tail block 하나를 갖는다. 모든 hit가 유효한 뒤 함께 실행한다면 공유 없이는 63×10=630개, 공유하면 62+10=72개다. 처음부터 동시에 들어와 아직 계산이 끝나지 않은 경우까지 이 수치가 보장되는 것은 아니다. (가정)</p><p>10개 요청이 35 token씩 조회하고 그중 9개가 32 token을 hit하면 조회는 350, hit는 288이다. Token hit 비율은 약 82.29%, 한 번이라도 hit한 요청의 비율은 90%인데, 앞의 것은 재사용한 token의 비중이고 어느 쪽도 실제 시간 절감률과 같지 않다. (가정)</p><p>1,200-token 입력 10개 중 9개가 992개를 hit하는 예를 계산하면 8,928/12,000=74.4%다. 요청 비율 90%와는 15.6%p, 상대적으로는 약 21.0% 차이가 난다. 이것을 25% 과대평가라고 쓰거나 prefill 시간이 정확히 74.4% 줄었다고 읽어서는 안 된다. (가정)</p></div><ExplainedFormula
        question="같은 traffic인데 request hit rate와 token hit rate는 왜 다르게 나올까?"
        idea={
          <>
            Token hit rate는 hit한 token 합을 조회 token 합으로 나누고, request
            hit rate는 한 token이라도 hit한 request 수를 센다. 앞의 것은 재사용 token의 비중이고 뒤의 것은 hit 길이를 반영하지 않는다. 시간 절감률은 두 값만으로 알 수 없다.
          </>
        }
        formula={String.raw`\begin{aligned}
h_{tok} &= \frac{\sum_{q\in Q} n^{hit}_q}{\sum_{q\in Q} n^{query}_q} \\
h_{req} &= \frac{\left|\{q\in Q : n^{hit}_q>0\}\right|}{|Q|}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
h_{tok} &= \frac{\overbrace{\sum_{q\in Q} n^{hit}_q}^{\text{재사용한 token 합}}}{\underbrace{\sum_{q\in Q} n^{query}_q}_{\text{조회한 token 합}}} \\
h_{req} &= \frac{\overbrace{\left|\{q\in Q : n^{hit}_q>0\}\right|}^{\text{한 token이라도 hit한 request}}}{\underbrace{|Q|}_{\text{전체 request}}}
\end{aligned}`}
        operations={[
          { expression: String.raw`\frac{\sum_{q\in Q} n^{hit}_q}{\sum_{q\in Q} n^{query}_q}`, annotation: ["구간 Q의 hit token 합을 조회 token 합으로 나눈","재사용 token 비중이다. 10 request × 35 token","중 9개가 32 token hit면 288/350≈82.29%"] },
          { expression: String.raw`\frac{\left|\{q\in Q : n^{hit}_q>0\}\right|}{|Q|}`, annotation: ["한 token이라도 hit한 request 수를 전체로 나눠","hit 길이를 반영하지 않는다. 같은 사례면 9/10=90%,","두 값 차이 7.71%p는 시간 절감률이 아니다"] },
        ]}
        terms={HIT_TERMS}
        assumptions={[
          "Q는 같은 기준으로 정한 조회 집합이다. 로그 창과 Prometheus 집계 창이 다르면 값도 다를 수 있다.",
          "여기서는 full-block 조회 사례만 센다. 다른 조회 경로는 실제 counter가 무엇을 기록하는지 확인해야 한다.",
          "Hit로 기록된 block이 실행 전에 evict되면 counter에는 hit로 남아도 실제 prefill 절감은 없을 수 있다.",
        ]}
        interpretation="10 request × 35 token 중 9 request가 32 token을 hit하면 h_tok=288/350≈82.29%, h_req=90%다. 두 값의 차이는 약 7.71%p이며 시간 절감률의 차이를 뜻하지는 않는다."
        title="Token hit rate와 request hit rate"
      /></section><section id="cache-locality" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">15. 반복 입력, 같은 저장소에 남아 있어야 한다</h2><ReplicaRoutingHitViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 입력이 다시 와도 다른 replica로 가거나 이전 block이 이미 재사용됐다면 hit는 나지 않는다. 같은 앞부분을 같은 복제본으로 보내면 재사용 기회가 늘 수 있지만, 요청이 한곳에 몰려 대기 시간이 길어질 수도 있다.</p></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>길이 35인 같은 입력 10개를 하나씩 처리하되, 복제본마다 첫 요청만 miss하고 그 뒤로는 캐시가 남는다고 하자. 복제본 1개면 9/10, 2개에 번갈아 보내면 8/10, 8개를 순환하면 2/10이 request hit다. 순서대로 캐시를 데운다는 가정에서 나온 결과라 동시에 들어온 요청이나 eviction이 있으면 달라진다. (가정)</p><p>시간이 지난 뒤 같은 복제본으로 오더라도 내용이 남았는지는 확인해야 한다. Free queue의 순서, hash 없는 block의 우선 사용, 중간 touch, 아직 살아 있는 참조가 결과를 바꾼다. 총 8,000개 pool에서 다른 요청이 누적 8,500개를 할당했다는 사실 하나로 특정 62개 prefix가 반드시 사라졌다고 증명할 수는 없다.</p><p>운영에서는 cached token 분포, 조회와 실행 시점, replica 경로, free 수량, 재할당·전송 기록, 첫 출력까지의 시간을 같은 요청 ID로 잇는다. Hit 길이 histogram 하나만 보고 routing 문제인지 eviction 문제인지 확정하지는 않는다.</p></div></section><section id="paper-pagedattention" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">16. 원 논문의 범위와 지금 구현</h2><ShortExplainer spec={PAPER_FLOW} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>PagedAttention 원 논문의 §4는 흩어진 block을 잇는 표와 그 표를 읽는 attention 계산을 함께 설명하고, §4.4는 parallel sampling과 beam search에서 공유 관계를 유지하는 방법을 다룬다. 이 글의 P7·P2·P9와 두 갈래의 tail은 그 구조를 작게 만든 예다.</p><p>논문은 당시 프로파일에서 유효 token state가 KV 공간의 20.4–38.2%를 차지했다고 보고했고, 남는 예약·내부·외부 낭비를 줄이는 것이 출발점이었다. 논문의 Alpaca 조건 parallel sampling block 절감 6.1–9.8%, ShareGPT 조건 16.2–30.5%, Alpaca 조건 beam search 37.6–55.2%와 ShareGPT 44.3–66.3%도 저자들의 해당 설정 측정값이다. 지금의 장비와 부하에 그대로 보장되는 값으로 옮기면 안 된다.</p><p>코드 패널은 vLLM v0.27.1 commit 6e448d0ea9bf3d88d898b65449ca6dc2aec170ac의 전체 파일이며, 원문을 줄이거나 번역 주석으로 바꿔 넣지 않았다. 논문 당시의 알고리즘, 공식 설명의 단순화, 이 commit의 추가 경로는 구분해서 읽어야 한다.</p></div><div id="paper-pagedattention-original" className="mt-8 scroll-mt-20"><CitationBlock source="PagedAttention — §4 memory management" citeKey={1} href="https://arxiv.org/abs/2309.06180"><q>non-contiguous</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>사례의 P7·P2·P9가 연속 번호일 필요 없이 table로 이어지는 대목이다. 표를 바꾸면 실제 계산기도 같은 위치를 읽어야 하므로 메모리 관리와 kernel의 주소 규약은 함께 맞아야 한다.</p></div></div><div id="paper-radixattention" className="mt-8 scroll-mt-20"><CitationBlock source="SGLang — §3.1 RadixAttention" citeKey={1} href="https://papers.nips.cc/paper_files/paper/2024/file/724be4472168f31ba1c9ac630f15dec8-Paper-Conference.pdf"><q>longest-shared-prefix-first</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>SGLang 논문은 공통 prefix를 radix tree 경로에 모으고, 긴 공유 prefix를 우선하는 요청 선택까지 함께 다룬다. A와 B의 앞 32 token을 찾는다는 목적은 같지만 vLLM의 chained hash와 같은 자료 구조는 아니다. 논문의 offline 최적성은 cache 용량 같은 전제를 둔 정리라서 모든 online traffic의 지연 최적성을 보장하지 않는다.</p></div></div></section><section id="memory-kernel-boundary" data-teach-level="7" className="scroll-mt-20"><span id="block-invariants" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">17. 주소가 맞아도 내용과 수명이 틀리면 실패한다</h2><ShortExplainer spec={BOUNDARY_FLOW} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Manager는 어떤 block을 누가 보유하는지와 hash lookup·할당·반환을 관리하고, kernel은 block table과 tensor 배치 규약으로 K·V를 찾아 attention을 계산한다. 주소 형태가 맞아도 읽기 전에 재사용되거나 복사가 끝나지 않았으면 결과가 틀린다. 수명은 kernel 정확도와 상관없다는 설명은 옳지 않다.</p><p>그래서 아직 읽거나 복사할 일반 block은 free 후보로 돌려 덮어쓰지 않아야 하고, 새 내용으로 재사용한 block에는 예전 hash가 hit하지 않게 해야 한다. 여기에 table의 논리 순서와 유효 길이, 실제 KV 내용과 실행 순서까지 맞아야 세 가지 조건이 모두 지켜진다.</p><p>앞의 slot 식은 token 단위의 단순 모형이어서 여러 group, lookahead, 다른 dtype, 분산 전송, 후보 검증을 켜면 필요한 byte와 추가 참조를 다시 계산해야 한다. Prefix hit가 늘어도 검색·복사 비용이나 대기가 커지면 첫 출력 시간은 오히려 나빠질 수 있으니 실제 실행 구간을 함께 잰다.</p></div></section><section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">18. 같은 사례로 다음 값을 예상해 보자</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>A가 35 token이고 table=[P7,P2,P9]일 때 위치 37을 읽어도 될까? 길이가 38이 된 뒤에는 어디서 읽을까? (답: 7절)</p><p>A의 길이가 38에서 49로 늘고 마지막 공간은 A 전용이다. B=16일 때 추가 block은 몇 개일까? 공유 tail의 partial hit라면 왜 같은 식만으로는 모자랄까? (답: 11절)</p><p>A와 B가 P7을 공유하다가 A가 끝났다. P7의 hash를 지우는 동작과 그 공간을 다른 내용으로 덮어쓰는 동작은 무엇이 다를까? (답: 9절)</p></div></section></div>; }
