import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import PrefixCachingRadixAttentionViz from "./prefix-caching-radix-attention/viz/PrefixCachingRadixAttentionViz";
import CacheAwareOrderViz from "./prefix-caching-radix-attention/viz/CacheAwareOrderViz";
import PageGranularityHitViz from "./prefix-caching-radix-attention/viz/PageGranularityHitViz";
import PrefixMatchViz from "./prefix-caching-radix-attention/viz/PrefixMatchViz";
import RequestTraceViz from "./prefix-caching-radix-attention/viz/RequestTraceViz";
import HashChainViz from "./prefix-caching-radix-attention/viz/HashChainViz";
import FullHitBoundaryViz from "./prefix-caching-radix-attention/viz/FullHitBoundaryViz";
import EvictionLockViz from "./prefix-caching-radix-attention/viz/EvictionLockViz";
import FreeQueueViz from "./prefix-caching-radix-attention/viz/FreeQueueViz";
import LpmOrderViz from "./prefix-caching-radix-attention/viz/LpmOrderViz";
import SlotMappingViz from "./prefix-caching-radix-attention/viz/SlotMappingViz";
import HybridWindowViz from "./prefix-caching-radix-attention/viz/HybridWindowViz";
import PrefillBudgetViz from "./prefix-caching-radix-attention/viz/PrefillBudgetViz";
import CachePriceViz from "./prefix-caching-radix-attention/viz/CachePriceViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  PFX_ACCOUNT_SHORT,
  PFX_BLACKBOX_SHORT,
  PFX_BOUND_SHORT,
  PFX_CASCADE_SHORT,
  PFX_LIFETIME_SHORT,
  PFX_MATCH_SHORT,
  PFX_NAMES_SHORT,
  PFX_OVERVIEW_SHORT,
  PFX_SOURCE_SHORT,
  PFX_VALID_SHORT,
} from "./prefix-caching-radix-attention/viz/section-heads.shorts";
import { codeRefs } from "./prefix-caching-radix-attention/codeRefs";
import { prefixTrees } from "./prefix-caching-radix-attention/fileTree";
import {
  ServingEngineMapReturn,
  ServingEngineSeriesLocator,
} from "./shared/ServingEngineSeriesLocator";
export default function PrefixCachingRadixAttentionArticle() {const sidebar=useCodeSidebar();return <><ServingEngineSeriesLocator current="reuse" /><div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20"><span id="problem" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">1. 앞부분을 이미 읽었다면 어디서 이어 계산할까?</h2><ShortExplainer spec={PFX_OVERVIEW_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 안내문 뒤에 서로 다른 질문을 붙여 세 번 보낸다고 해 보자. 앞의 안내문을 매번 처음부터 읽으면 같은 계산이 되풀이되는데, 이전에 읽으며 만든 기록을 남겨 두면 다음 요청은 그 기록을 쓰고 달라진 뒷부분부터 계산할 수 있다.</p><p>그러려면 어디까지가 같은 앞부분인지 찾고 그 기록이 아직 남아 있는지 확인해야 하며, 새 요청이 읽는 동안 다른 요청이 그 자리를 덮어써서도 안 된다. 여덟 자리 입력 세 개를 놓고 찾기·공유·보호·반환을 차례로 따라가 보면 이 조건들이 어디서 걸리는지 드러난다.</p><p>재사용한 입력이 많다고 해서 응답이 빨랐다는 뜻은 아니다. 기록을 찾는 데도 비용이 들고 실행 순서도 끼어들기 때문이다. 그러니 생략한 계산의 자리 수와 실제로 보관한 자리 수부터 따로 세자.</p></div></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 번호로 찾고 저장 위치를 받는다</h2><ShortExplainer spec={PFX_BLACKBOX_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>입구로 들어오는 것은 새 입력의 번호 열이다. 찾는 부품이 이전 입력과 처음부터 연속으로 같은 부분을 골라 그 기록의 저장 위치를 돌려주면, 계산 담당자는 그 위치를 참고하며 새 뒷부분을 처리하고, 끝난 뒤에는 다음 요청이 찾아올 수 있게 새 기록도 등록한다.</p><p>입력 번호가 곧 중간 계산 기록인 것은 아니다. 번호가 5인 입력을 읽었다고 기록 안의 값도 5가 되지는 않는다. 번호는 같은 입력인지 찾는 데 쓰고, 저장 위치는 여러 층이 만든 실제 값을 찾아가는 데 쓴다.</p><p>모델과 입력을 해석하는 조건도 같다고 가정한다. 번호 열이 같아도 모델이 달라지면 그 기록을 바꿔 쓸 수 없고, 요청마다 다르게 넣은 추가 입력이 있다면 그것도 구별해야 한다. 공유할 수 있는 길이는 이 구별이 끝난 뒤에야 센다.</p><p>완성된 답변을 그대로 복사하는 기능도 아니다. 이전에 읽은 앞부분의 계산 기록을 넘겨받을 뿐, 지금 질문의 답은 다시 생성한다. 앞부분을 재사용하는 일과 그 뒤에 어떤 답을 고르는 일을 나눠 봐야 무엇을 저장해야 하는지가 보인다.</p></div></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 여덟 자리 중 앞 여섯 자리가 같을 때</h2><PrefixMatchViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>첫 요청 R1은 [1,2,3,4,5,6,7,8]이다. 처음에는 저장된 기록이 없어서 여덟 자리를 모두 계산하고 기록을 남긴다. 여기 숫자는 입력을 구별하려고 붙인 설명용 번호이며 실제 모델을 돌려 잰 측정값이 아니다. (가정)</p><p>다음에 오는 R2는 [1,2,3,4,5,6,9,10]으로, R1과 앞 여섯 자리가 같고 일곱째부터 다르다. 한 자리씩 재사용할 수 있다면 여섯 자리의 계산 기록은 가져오고 뒤의 두 자리만 새로 계산하면 된다.</p><p>R3 [1,2,3,4,5,6,11,12]도 같은 방법으로 여섯 자리를 재사용하고 두 자리만 보탠다. 세 입력 모두 여덟 자리이지만 뒤의 두 자리는 요청마다 다르다. 뒷부분만 우연히 같은 다른 요청은 앞 여섯 자리까지 같아야 한다는 조건을 대신하지 못한다.</p><p>첫 번호만 바꾼 [0,2,3,4,5,6,7,8]은 어떨까? 뒤의 일곱 번호는 R1과 같지만 처음부터 이어지는 같은 구간이 없다. 앞을 읽으며 생긴 기록은 뒤의 계산에도 영향을 주므로, 같은 번호가 뒤에 다시 나왔다는 것만으로는 그 위치의 기록을 가져올 수 없어서 처음부터 다시 계산한다. (가정)</p><p>어떤 요청을 장부에 넣느냐에 따라서도 결과가 달라진다. R2 하나만 보면 여덟 자리 중 여섯 자리를 재사용해 75%지만, 처음 준비한 R1까지 넣고 R3도 더하면 총 스물네 자리 중 열두 자리인 50%다. 처음의 계산을 빼고 반복 요청만 보고하면 같은 기능의 비율이 더 높아 보이는 셈이다. (가정)</p><p>세 요청은 순서대로 처리하고, 다음 요청이 오기 전에 앞 기록이 준비되어 있다고 둔다. 생성하며 보탠 기록은 이번 장부에서 빼며, 저장 공간은 중간에 지우지 않아도 될 만큼 넉넉하고 모든 요청이 같은 모델과 재사용 영역을 쓴다.</p><p>입력이 동시에 들어오면 이 시간 순서가 바뀐다. R1의 계산이 아직 끝나지 않았는데 R2의 번호가 같다는 이유만으로 준비된 기록이 있다고 볼 수는 없다. 앞으로 세는 여섯 자리의 재사용은 이미 계산해 둔 기록을 찾았다는 가정에서 나온 결과다.</p></div></section>

<section id="inside-tree" data-teach-level="1" className="scroll-mt-20"><span id="radix-tree" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">4. 공통 여섯 자리와 서로 다른 끝</h2><PrefixCachingRadixAttentionViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>R1 하나만 있을 때는 여덟 자리를 한 구간으로 적어 두면 된다. R2가 들어오면 그 구간을 공통 여섯 자리와 R1의 뒤 두 자리로 나누고, 공통 부분에서 R2의 뒤 두 자리로 가는 길을 하나 더 낸다.</p><p>그러면 공통 여섯 자리 한 벌과 서로 다른 끝 두 벌이 남는다. R1과 R2를 여덟 자리씩 따로 보관할 때의 16자리가 6+2+2=10자리로 줄고, R3까지 넣으면 6+2+2+2=12자리다.</p><p>찾는 구조를 둘로 나눴다고 이전 계산 값을 전부 복사할 필요는 없다. 앞 여섯 자리가 이미 있는 위치를 두 길이 함께 가리키면 그만이다. 입력 구간을 나타내는 작은 목록과 여러 층의 실제 계산 기록은 크기도 역할도 다르다.</p><p>R2가 새로 계산하는 두 자리도 앞 여섯 자리의 기록을 참고한다. 앞 기록을 재사용한다고 뒤 계산이 과거 입력을 안 보는 것은 아니며, 생략한 것은 같은 앞 위치의 기록을 다시 만드는 작업이다.</p></div></section>

<section id="why-split" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 누가 읽는지 모르면 안전하게 지울 수 없다</h2><ShortExplainer spec={PFX_LIFETIME_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>R3가 공통 여섯 자리를 쓰고 있는데 R1이 끝났다는 이유로 그 자리를 지우면 R3의 다음 계산이 틀어진다. 요청이 끝나는 때와 공유 기록의 수명이 같지 않으므로, 여러 요청이 같은 기록을 몇 번 함께 쓰고 있는지를 따로 알아야 한다.</p><p>그렇다고 아무도 안 쓰는 기록을 계속 두면 새 요청이 쓸 공간이 줄어든다. 뒤의 두 자리씩부터 지우면 공통 여섯 자리는 남길 수 있지만, 아직 사용 중인 경로는 이 순서에서도 지우지 못한다.</p><p>R3 경로의 여덟 자리가 사용 중이라면 R1과 R2에만 속한 네 자리만 돌려줄 수 있다. 새 요청이 다섯 자리를 달라고 해도 네 자리가 전부라면 모자란다고 알려야지, 보호된 자리를 억지로 내줘서 수량만 맞춰서는 안 된다. (가정)</p><p>이렇게 되면 찾는 부품만으로는 모자라고, 기록을 함께 가리키는 구조와 사용 중인 경로를 지키는 장치가 있어야 한다. 어떤 요청을 먼저 실행하느냐도 기록이 남아 있는 기간을 좌우한다. 역할마다 이름을 붙여 보자.</p></div></section>

<section id="names" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 공통 앞부분과 찾는 구조의 이름</h2><ShortExplainer spec={PFX_NAMES_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>입력의 공통 앞부분을 prefix라고 하고, 이전 계산에서 남은 K·V 기록을 보관해 같은 앞부분에 다시 쓰는 기능을 prefix cache라고 한다. 한 자리의 실제 KV 크기는 모델에 따라 다르다.</p><p>여러 입력이 공통 구간까지 같은 길을 따라가다가 달라지는 구간에서 갈라지는 구조가 radix tree다. 연결 하나에 입력 번호를 여러 개 담기 때문에 긴 공통 구간을 한꺼번에 나타낼 수 있고, 갈라지는 지점에는 구간의 위치 목록과 자식 경로를 둔다.</p><p>
            같은 앞 기록을 찾은 길이는 계산을 얼마나 생략할지 정하는 출발점일 뿐이다. 한 자리 단위로 보면 R2는 앞 6을 재사용하고 나머지 2를 계산하지만, 저장 묶음이 더 크거나 모델 조건이
            붙으면 비교해서 찾은 길이와 실제로 생략하는 길이가 달라지므로 두 값을 같은 말로 부르면 안 된다.
          </p></div></section>

<section id="request-trace" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. R2의 여섯 자리를 찾아 계산으로 넘기기</h2><RequestTraceViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>입력 번호는 이제부터 토큰 ID(token ID)라고 부르고, 같은 앞 기록을 재사용한 길이는 적중 길이(hit length)라고 부르자. R1의 기록이 남은 상태에서 R2가 들어오면 같은 재사용 영역의 시작점에서 두 번호 열을 비교한다. 1부터 6까지 같다가 7과 9에서 갈리니 공유 길이는 6이다.</p><p>
            그러면 기존 8자리 구간을 6과 2로 나누고 앞 6의 저장 위치 목록을 돌려준다. 쓰는 동안에는 이 경로를 보호하면서 R2의 9·10이 들어갈 새 위치를 확보하며, 계산이 끝나면
            그 두 위치를 공통 경로 뒤의 새 가지에 등록한다.
          </p><p>
            R3도 같은 앞 6을 찾아서, 요청이 모두 끝나면 공유 6과 끝 2 세 벌이 남는다. 이 상태에서 R3 경로를 다시 쓰려고 잠그면 공통 6과 R3의 2가 함께
            보호되는데, 뒤에서 볼 반환 사례가 바로 이 보호 상태에서 출발한다.
          </p></div></section>

<section id="radix-source" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 실제 코드가 여덟 자리에서 일치 구간을 찾고 경로를 나눈다</h2><ShortExplainer spec={PFX_SOURCE_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            갈라지는 지점의 객체를 node라고 부른다. SGLang commit 35f3c96의 radix_cache.py 637–661행에 있는 _match_prefix_helper는
            자식의 key와 요청을 비교하다가 일치 길이가 기존 구간보다 짧으면 _split_node를 호출한다. R1의 8과 R2의 6이 이 분기로 들어간다.
          </p><p>
            663–686행은 새 node에 key와 value의 앞 6을 담고 기존 자식에는 뒤 2를 남긴다. value는 실제 KV tensor가 아니라 저장 위치의 index
            목록이라서, 원문의 clone은 이 index 구간을 복사할 뿐 모든 층의 K·V를 새로 계산하거나 복사하는 명령이 아니다.
          </p><p>
            같은 파일의 원문 함수를 골라 CPU에서 실행하면 R1, R2, R3의 hit은 차례로 0, 6, 6이고 저장 구간의 합은 12다. 다만 검증할 때 index 목록과 allocator·이벤트를
            시험용 객체로 바꿨으므로, 실제 SGLang 서버나 GPU 모델을 돌린 성능 결과는 아니다.
          </p></div><CodeViewButton label="R2의 실제 prefix 탐색" onClick={() => sidebar.open("radix-match", codeRefs["radix-match"])} /><CodeViewButton label="8자리 구간을 6과 2로 나누는 원문" onClick={() => sidebar.open("radix-split", codeRefs["radix-split"])} /></section>

<section id="matching" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 기수 트리에서도 페이지와 재사용 범위를 확인한다</h2><ShortExplainer spec={PFX_MATCH_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>고정한 원문의 RadixKey는 token ID 말고도 extra_key와 cache_salt를 구별한다. 입력이 같아도 child key의 재사용 영역이 다르면 다른 경로에서 찾는다는 뜻이다. 문자열이 같아 보이는지보다 실제 token ID와 계산 조건이 맞는지를 먼저 따진다.</p><p>이 버전의 match가 언제나 token 하나씩 Python 반복문으로 비교하는 것은 아니다. 같은 구간을 넓혀 가며 비교한 뒤 달라진 구간을 좁혀 첫 차이를 찾는다. 결과를 page_size의 배수로 내리는 경로도 있어서, radix라는 이름만으로 한 자리 단위 hit이 보장되지는 않는다.</p><p>
            R1과 R2를 page_size=1로 비교하면 6이고, page_size=4로 바꾸면 같은 6이 4로 내려간다. 보통 token 모드와 EAGLE의 bigram 모드도 구별되므로
            여기서 한 단순 ID 열 계산을 모든 draft 모델에 그대로 옮기면 안 된다.
          </p></div><CodeViewButton label="실제 key 비교와 페이지 경계" onClick={() => sidebar.open("radix-key", codeRefs["radix-key"])} /></section>

<section id="block-hash" data-teach-level="5" className="scroll-mt-20"><span id="source-vllm-prefix-caching" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">10. 네 자리 묶음이면 R2는 앞 네 자리만 재사용한다</h2><HashChainViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>vLLM 쪽은 저장 block과 hash 단위를 모두 B=4로 둔 기본 비교 모형으로 보자. R1은 [1,2,3,4]와 [5,6,7,8]로, R2는 [1,2,3,4]와 [5,6,9,10]으로 나뉘어 첫 block의 키는 같고 둘째는 다르다. B=4는 설명용 가정이지 모든 GPU backend가 이 설정을 받는다는 뜻이 아니다.</p><p>v0.27.1 commit 6e448d0의 kv_cache_utils.py 596–624행은 앞 block의 hash, 현재 token tuple, extra_keys를 묶어 hash한다. 지금 네 자리가 같아도 앞 문맥의 hash가 다르면 다른 키다. LoRA·멀티모달·salt처럼 실제 추가 키가 어떻게 구성되는지는 호출 경로에서 확인해야 한다.</p><p>
            이 경로의 R2는 4를 hit하고 남은 4를 다시 계산한다. 그중 5·6은 R1과 번호가 같은데도 같은 full block이 아니어서 재사용되지 못했다. R3도 4를 hit하니
            총 재사용은 8이고, 저장은 공통 block 1개와 전용 block 3개를 합친 16자리다.
          </p><p>이 단순 모형의 범위도 못 박아 두자. 더 작은 hash 단위로 block 안쪽 경계를 찾는 partial-hit 경로가 따로 있다. 고정한 single_type_kv_cache_manager.py의 fine_grained 분기가 이를 맡는데, manager·group·정렬 조건과 공유 tail의 복사 수명까지 함께 봐야 한다.</p></div><PageGranularityHitViz /><CodeViewButton label="parent·token·추가 조건을 묶는 hash 원문" onClick={() => sidebar.open("hash-key", codeRefs["hash-key"])} /><CodeViewButton label="full block과 내부 hash 경계 조회" onClick={() => sidebar.open("block-hit", codeRefs["block-hit"])} /></section>

<section id="full-hit-boundary" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 입력 전체가 남아도 마지막 계산은 남을 수 있다</h2><FullHitBoundaryViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            R1의 여덟 자리가 전부 저장된 뒤에 똑같은 입력이 다시 온다고 해 보자. 저장된 것은 KV이므로, 다음 출력의 점수를 새로 구해야 하는 경로라면 마지막 입력 위치는 남겨서 계산한다.
            그래서 저장된 8과 재사용할 수 있는 7은 다른 수다. (가정)
          </p><p>
            SGLang schedule_batch.py 1715–1725행은 기본 상한을 input_len−1로 둔다. 일반 page 크기 1 모형이라면 7을 재사용하고 1을 계산하는데,
            logprob 같은 조건이 붙으면 상한이 더 줄 수 있다.
          </p><p>
            vLLM kv_cache_manager.py 252–263행도 num_tokens−1을 쓴다. 그런데 B=4·hash 단위 4인 경로는 7을 full block 4로 내리기 때문에
            마지막 4를 다시 계산하며, 원문 주석도 token 하나가 아니라 block 전체가 재계산될 수 있다고 밝혀 둔다.
          </p><p>그러니 단순한 내림식에는 요청 전체 길이에서 오는 상한도 넣어야 한다. partial hash 경계·speculative 조건·hybrid 상태를 켜면 허용 경계가 또 달라진다. 손실이 어떤 입력에서든 B−1 이하라는 한 문장으로는 이 full-hit 경계까지 덮을 수 없다.</p></div><CodeViewButton label="SGLang의 마지막 입력 상한" onClick={() => sidebar.open("sglang-last-token", codeRefs["sglang-last-token"])} /><CodeViewButton label="vLLM의 마지막 위치와 block 재계산" onClick={() => sidebar.open("vllm-last-token", codeRefs["vllm-last-token"])} /></section>

<section id="cache-accounting" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. 재사용 비율과 저장한 위치 수는 따로</h2><ShortExplainer spec={PFX_ACCOUNT_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            page 크기 1에서는 R1·R2·R3의 hit 합이 0+6+6=12이고 입력 합이 24라 재사용 비율이 50%다. B=4·hash 단위 4 모형은 0+4+4=8이어서 약
            33.33%에 그친다. 저장량은 앞에서 구한 대로 각각 12자리와 16자리다.
          </p><p>
            더 큰 사례도 같은 방식으로 셈한다. system 입력 2000과 공통 few-shot 500이 같고 질문 100만 서로 다른 요청 세 개라면 입력은 총 7800이고,
            page 크기 1의 hit 5000은 64.102564…%, B=16·hash 16의 hit 4992는 64%다. (가정)
          </p><p>
            큰 사례의 차이는 약 0.102564 percentage points다. 그렇다고 모든 입력에서 차이가 1% 안에 든다는 뜻은 아니어서, 작은 세 요청에서는 50%와 약
            33.33%로 약 16.67 percentage points나 벌어진다. 백분율 값끼리의 차이와 상대 변화율도 구별해야 한다.
          </p><p>
            네 번째 큰 요청이 system 2000까지만 같고 few-shot부터 다르다면, page 크기 1 구조는 2000에서 다시 갈라진다. B=16으로 봐도 2000은 125개 full
            block이라 이 구간에서는 경계 손실이 없다. 이 요청을 장부에 넣을 때는 분모도 함께 늘려 다시 계산해야 한다.
          </p></div><ExplainedFormula question={"같은 세 요청에서 재사용한 계산과 저장 공간은 어떻게 셀까?"} idea={"전체 입력 위치를 분모에 두고 실제로 재사용한 위치만 분자에 더한다. 저장 공간은 서로 다른 위치를 한 번씩만 센다."} formula={"H=\\frac{\\sum_r h_r}{\\sum_r L_r},\\qquad h_r=B\\left\\lfloor\\frac{\\min(m_r,L_r-1)}{B}\\right\\rfloor"} annotatedFormula={"\\begin{aligned}H&=\\frac{\\underbrace{\\sum_r h_r}_{\\text{실제 재사용 위치 합}}}{\\underbrace{\\sum_r L_r}_{\\text{전체 요청 입력 위치 합}}}\\\\h_r&=\\underbrace{B\\left\\lfloor\\frac{\\min(m_r,L_r-1)}{B}\\right\\rfloor}_{\\text{상한을 정한 뒤 full block 경계로 내림}}\\end{aligned}"} mobileFormula={String.raw`\begin{aligned}H&=\frac{\underbrace{\sum_r h_r}_{\text{실제 재사용 위치 합}}}{\underbrace{\sum_r L_r}_{\text{전체 요청 입력 위치 합}}}\\[13pt]h_r&=\underbrace{B\left\lfloor\frac{\min(m_r,L_r-1)}{B}\right\rfloor}_{\substack{\text{상한을 정한 뒤}\\[2pt]\text{full block 경계로 내림}}}\end{aligned}`} operations={[{"expression": "\\min(m_r,L_r-1)", "annotation": ["이미 저장된 일치 길이와", "마지막 계산을 남기는 상한 중 작은 값"]}, {"expression": "B\\lfloor x/B\\rfloor", "annotation": ["full block 모형에서는", "허용 경계까지 내린다"]}, {"expression": "\\sum h_r/\\sum L_r", "annotation": ["같은 구간의 실제 재사용 위치를", "전체 입력 위치 합으로 나눈다"]}]} terms={[{"symbol": "m_r", "name": "저장된 일치 길이", "description": "같은 계산 조건에서 연속 prefix가 저장된 길이"}, {"symbol": "L_r", "name": "입력 길이", "description": "이번 장부에 넣은 요청 r의 전체 입력 위치 수"}, {"symbol": "B", "name": "모형의 저장·hash 단위", "description": "여기서는 둘 다 4이며 모든 manager의 일반식은 아니다"}, {"symbol": "h_r", "name": "실제 hit 길이", "description": "상한과 경계를 적용해 이번에 생략한 입력 위치 수"}]} assumptions={["같은 full-attention 모델·namespace이고 기록이 실행 때까지 유효하다.", "block 단위와 hash 단위가 같고 마지막 logit 계산을 남기는 단순 경로다.", "생성 위치와 prefix를 읽는 attention 비용은 분자·분모에 넣지 않는다."]} interpretation={"page 크기 1 사례는 12/24=50%, B=4는 8/24=33.333…%다. 저장 위치는 각각 12와 16이며, 둘 다 실제 시간 절감률과는 다른 양이다."} /></section>

<section id="eviction" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">13. 사용 잠금이 있는 길은 반환 후보에서 빠진다</h2><EvictionLockViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            작은 사례의 세 요청이 모두 끝나 사용 잠금이 0이라고 하자. 끝 구간 q1·q2·q3는 2자리씩이고 오래된 순서도 그대로다. 3자리를 비우려면 q1과 q2를 지워
            4자리를 돌려주게 되는데, 구간 단위로 반환하기 때문에 정확히 3에서 멈출 수는 없고 그럴 필요도 없다. (가정)
          </p><p>
            이번에는 처음 상태로 돌아가 R3 경로를 잠가 보자. 공통 6과 q3의 2가 보호되어 q1·q2의 4만 반환할 수 있으니 5자리 요구는 채우지 못한다. 고정한 원문의 inc_lock_ref는
            참조가 0에서 처음 잠기는 구간의 길이를 evictable에서 빼고 protected에 더한다.
          </p><p>
            radix_cache.py 551–579행은 반환할 수 있는 leaf를 골라 실제 반환량을 쌓아 간다. 자식을 모두 잃고 잠금도 0인 부모는 후보가 된다. 이 버전은
            선택한 eviction_strategy를 따르므로, LRU 순서로 설명하려면 그 정책을 골랐다는 가정이 있어야 한다.
          </p><p>
            큰 예에서 q1·q2·q3가 100자리씩이고 250을 요구한다면, 셋 다 비어 있을 때는 300을 돌려주고 R3 경로가 보호되며 다른 후보가 없으면 200이 전부다. 네 번째 요청의
            unlocked 600자리까지 남아 있는 장면이라면 200에서 반드시 끝난다고 말할 수 없다.
          </p></div><CodeViewButton label="실제 leaf 반환과 경로 잠금" onClick={() => sidebar.open("radix-evict", codeRefs["radix-evict"])} /><div className="prose prose-neutral mt-8 max-w-none dark:prose-invert"><p>반환 후보가 곧 다시 쓰일 기록이면 이야기가 달라진다. 동시에 살아 있는 세션들의 앞부분을 합친 길이가 공간보다 크면, 한 세션의 다음 턴이 오기도 전에 그 앞부분이 오래된 순서로 밀려날 수밖에 없다. 15절의 X·Y 교대가 큰 규모로 벌어지는 셈인데, 이를 context thrashing이라고 부른다.</p><p>arXiv 2605.26297은 H100 한 장짜리 Qwen3.6-27B 서버에 Terminal-Bench 에이전트를 붙였다. 동시 15개일 때 prefix 적중률은 98.85%, 요청당 생성은 30.08토큰/s였는데, 20개로 늘리자 적중률이 16.78%, 생성이 16.96토큰/s로 떨어졌다. 다섯 세션을 더 받은 대가가 적중률 붕괴인 셈이다.</p><p>코딩 에이전트는 평소 적중률이 94~99%여서 이 붕괴가 고스란히 처리량 손실이 된다. GitHub Copilot 실서비스 분석도 턴 안에서는 평균 90%, 턴 경계에서는 55%라고 보고했다. 공간을 넘는 세션은 받지 않는 상한과 호스트 메모리 보관은 <a href="/cs/ai/agent-serving-slo-and-capacity">에이전트 서빙의 SLO와 용량</a>에서 다룬다.</p></div></section>

<section id="free-queue" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">14. vLLM의 참조 수와 빈 블록 대기열</h2><FreeQueueViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            vLLM은 tree를 두지 않는다. 요청이 끝나면 single_type_kv_cache_manager.py 519–527행이 block 목록을 역순으로 넘기므로, R2의 table=[5,9]라면 9를
            먼저 다룬다. 5는 다른 요청도 참조할 수 있어서 뒤에서 왔다는 순서만 보고 반환하지는 않는다.
          </p><p>
            block_pool.py의 touch는 ref가 0인 일반 block을 free queue에서 빼고 참조 수를 늘린다. free_blocks는 ref를 줄여 0이 된 후보를
            모으는데, 현재 원문은 hash 없는 block을 앞에, hash 있는 block을 뒤에 넣으므로 모든 block을 그냥 tail에 넣는다고 설명하면 정확하지 않다.
          </p><p>새 공간이 필요해 후보를 다시 쓸 때는 예전 hash가 새 내용에 hit하지 않게 해야 한다. 찾기 목록에서 빼는 일과 실제 공간을 덮어쓸 수 있게 되는 일도 구분한다. 참조와 복사의 수명을 자세히 보려면 같은 원문을 읽는 <a href="/cs/ai/vllm-paged-attention#block-pool">PagedAttention의 block pool</a>로 이어 가면 된다.</p></div><CodeViewButton label="뒤 block부터 반환하는 호출" onClick={() => sidebar.open("reverse-free", codeRefs["reverse-free"])} /><CodeViewButton label="touch와 hash 유무에 따른 queue 갱신" onClick={() => sidebar.open("free-queue", codeRefs["free-queue"])} /></section>

<section id="scheduling" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">15. 순서를 바꾸려면 실행 뒤의 기록을 다시 봐야 한다</h2><CacheAwareOrderViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            이번에는 앞 6이 서로 다른 X 계열과 Y 계열을 따로 두자. 요청마다 고유한 뒤 2를 붙여 8자리이고, 공간은 요청 하나의 8자리만 담으며 한 번에 1개씩 처리하고
            생성 기록은 뺀다. X1,Y1,X2,Y2,X3,Y3처럼 번갈아 실행하면 매번 앞 계열의 기록을 밀어내서 hit은 0이다. (가정)
          </p><p>
            X1,X2,X3,Y1,Y2,Y3 순서라면 각 계열의 둘째·셋째가 6을 재사용해 총 24/48=50%다. 한 계열 안에서는 오래된 끝 2만 지우면서 공유 6을 지킬 수
            있고, 계열이 바뀔 때는 이전 기록을 비운다.
          </p><p>위 그림은 같은 여섯 요청을 두 순서로 흘려 보내며 48자리 가운데 어느 칸을 다시 읽는지 센다.</p><p>
            처음에 모든 요청이 cold라면 지금의 hit 길이는 전부 0이라, 한 번 정렬한다고 X끼리 저절로 모이지는 않는다. X1이 끝난 뒤 그 기록을 반영해 다시 찾아야 X2·X3의
            hit이 6으로 바뀐다. 실행·등록·재조회라는 시간 순서가 있어야 묶을 수 있다.
          </p><p>
            2500+100짜리 큰 사례도 전체 2600을 담는 용량을 두면 같은 논리가 통해서, 묶은 순서의 hit은 10000/15600≈64.1026%다. cache가
            2500만 담는다면서 실행 중인 2600 전체가 어디에 놓이는지를 빼고 말하면 용량 가정이 빠진 것이다.
          </p></div></section>

<section id="schedule-source" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">16. 현재 LPM은 길이만으로 정렬할까?</h2><LpmOrderViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>SGLang의 schedule_policy.py 487–498행은 num_matched_prefix_tokens가 큰 요청을 앞세우되 temporary_deprioritized인 요청은 뒤로 미룬다. 같은 batch에서 공통 prefix를 두 번 계산하지 않도록, 아직 준비가 안 된 요청끼리의 공유도 검사한다.</p><p>
            원문 정렬 함수에 hit 6인 A, hit 6인 B, miss 0을 넣고 A만 임시 지연 집합에 넣으면 B, miss, A 순서가 나온다. 이 조건에서는 길이 6이 항상 0보다
            앞선다는 규칙조차 깨진다. 다만 이 검사는 요청 객체 대역을 써서 함수만 실행한 것이다.
          </p><p>
            340–353행은 LPM과 HRRN에서 대기 요청이 128을 넘으면 활성 정책을 FCFS로 바꾸므로, 129개면 그 경로로 들어간다. cache 비활성, 다른 정책,
            우선순위 설정도 따로 확인해야 해서, 논문의 이상화한 정책을 현재 엔진의 모든 실행 순서라고 설명할 수는 없다.
          </p></div><CodeViewButton label="임시 지연을 포함한 실제 LPM 정렬" onClick={() => sidebar.open("lpm-sort", codeRefs["lpm-sort"])} /><CodeViewButton label="대기 128과 129의 정책 경계" onClick={() => sidebar.open("lpm-fallback", codeRefs["lpm-fallback"])} /></section>

<section id="paper-sglang-radixattention" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">17. 모든 요청을 미리 알 때 논문의 정리 적용하기</h2><ShortExplainer spec={PFX_BOUND_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            SGLang 논문 v2의 Theorem 3.1은 모든 요청을 미리 알고 cache가 가장 긴 요청을 담는다는 조건을 둔다. 깊이 우선으로 한 하위 경로를 끝낸 뒤 다른 경로로
            넘어가면 각 구간을 한 번씩만 계산하는 재사용 상한에 닿는다는 정리다.
          </p><p>
            작은 R 세 개에서 서로 다른 구간은 6+2+2+2=12자리다. 전체 입력 24 중 최소 12자리는 계산해야 하니 이 모형의 hit 상한은 1−12/24=50%다.
            요청과 생성 길이를 미리 모르는 online 환경에서 지연이 최적이라는 증명은 아니다.
          </p><p>
            Appendix A.2 Algorithm 1은 기다리는 요청의 match를 찾아 정렬한 뒤 보호 참조를 올리며 가용 공간을 맞춘다. 같은 사례에 대 보면 R3 경로 8을 처음 보호할 때
            delta=−8이 되어 지울 수 있는 공간이 8 줄어든다. 현재 구현과 원문의 의사코드는 별개로 읽어야 한다.
          </p><p>
            논문이 말한 최대 6.4배 처리량은 KV reuse 말고도 병렬 실행·제약 출력 최적화를 함께 넣은 평가다. 당시 vLLM v0.2.5 등과 비교했고 7B를 A10G에서 돌린 것 외에 큰 모델과
            다른 장치도 다루고 있다. 보고한 hit 50~99%와 평균 상한의 96%도 그 workload에서 나온 결과다.
          </p></div><CitationBlock source="SGLang v2 · §3 Theorem 3.1, Appendix A.2 Algorithm 1, A.3 proof" citeKey={1} href="https://arxiv.org/html/2312.07104v2"><q>longest-shared-prefix-first</q></CitationBlock><ExplainedFormula question={"한 구간을 적어도 한 번은 계산해야 한다면 hit 상한은 얼마일까?"} idea={"공유 구간을 한 번씩만 세면 반드시 계산해야 하는 양이 나온다. 이 모형의 위치 수 장부일 뿐, 실제 FLOP이나 시간의 일반 하한은 아니다."} formula={"C\\geq\\sum_e |e|,\\qquad H=1-\\frac{C}{\\sum_r L_r}"} annotatedFormula={"\\begin{aligned}C&\\geq\\underbrace{\\sum_e|e|}_{\\text{서로 다른 구간 길이 합}}\\\\H&=1-\\underbrace{\\frac{C}{\\sum_r L_r}}_{\\text{전체 입력 중 계산한 비중}}\\end{aligned}"} operations={[{"expression": "\\sum_e|e|", "annotation": ["공통 6과 끝 2 세 개를", "한 번씩 합쳐 12를 얻는다"]}, {"expression": "1-C/\\sum_r L_r", "annotation": ["전체 24에서 필요 계산 12를 뺀 비중이", "50% 상한이다"]}]} terms={[{"symbol": "C", "name": "계산한 입력 위치 수", "description": "여기서는 비용이 같은 위치의 수로 센 모형 장부"}, {"symbol": "|e|", "name": "구간 길이", "description": "공유 부분은 여러 요청이 지나가도 한 번만 센다"}]} assumptions={["모든 요청을 미리 알고 가장 긴 요청을 cache에 담을 수 있다.", "생성 위치 변화·추가 재계산·시간 비용의 차이는 이 작은 장부에서 뺀다."]} interpretation={"R1 뒤에 R2·R3를 차례로 처리하면 12 위치를 계산하고 12를 재사용해 50% 상한에 닿는다. 온라인 지연이나 공정성까지 증명하는 것은 아니다."} /></section>

<section id="attention-metadata" data-teach-level="6" className="scroll-mt-20"><span id="slot-mapping" className="scroll-mt-20" /><span id="block-table-lookup" className="scroll-mt-20" /><span id="source-vllm-v1-attention" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">18. 찾은 기록과 새 기록의 주소를 커널에 전달한다</h2><SlotMappingViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>hit과 배정 위치를 확정하면 attention 계산에 넘겨야 하는데, 그 묶음이 attention metadata다. 고정한 버전의 CommonAttentionMetadata는 backend.py 412–438행에 있다. 예전 글이 가리켰던 utils.py는 이 타입을 가져다 쓰는 쪽이고 정의는 다른 곳에 있다.</p><p>
            B=4의 R2가 앞 4를 재사용하고 새 4를 계산한다고 하자. block table을 [5,9]로 배정하면 새 위치 4·5·6·7에 쓰는 slot mapping은
            [36,37,38,39]이고, 위치 6은 9×4+2=38이다. 저장돼 있던 0~3은 이번에 새로 쓰는 목록에 없다. (가정)
          </p><p>
            R2 하나라면 query 시작 경계는 [0,4], 전체 길이는 [8]로 놓는다. 새 query 4개는 기존 4와 새 4를 함께 보되 자기 뒤의 위치는 보지 않도록 causal
            조건을 건다. block table이 물리 block 9를 가리킨다고 해서 위치 6이 미래인 7까지 계산에 쓰는 것은 아니다.
          </p><p>
            B=16의 큰 R2도 마찬가지다. 2496개가 hit하면 위치 2496~2599의 104개를 새로 계산한다. 논리 block 156~162에 물리
            913,77,1204,42,618,350,991을 배정했다면 위치 2500은 913×16+4=14612다.
          </p><p>
            위치 2500의 query가 참고하는 과거는 0~2500이다. 단순한 full-attention 모형에서는 table 항목 0~156, 곧 157개 block에 걸치며 마지막
            block은 유효한 범위까지만 읽는다. 실제 kernel은 tile로 읽고 mask를 씌우므로 메모리 거래가 157회라는 뜻은 아니다.
          </p><p>새 query 시작 위치와 slot mapping은 batch나 진행 상태가 바뀌면 갱신하고, block table도 새 배정·반환·복사에 맞춰 고친다. graph 실행이나 padding이 있는 경우에는 num_actual_tokens라는 이름만 보고 padding이 전혀 없다고 판단하면 안 된다.</p></div><CodeViewButton label="실제 CommonAttentionMetadata 필드" onClick={() => sidebar.open("metadata", codeRefs["metadata"])} /></section>

<section id="kernel-and-hybrid" data-teach-level="6" className="scroll-mt-20"><span id="hybrid-manager" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">19. 공유 길이와 함께 백엔드와 그룹 조건도 확인한다</h2><ShortExplainer spec={PFX_CASCADE_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>여러 query가 같은 prefix를 읽는 비용을 줄이는 방법 가운데 하나가 cascade attention이며, FlashAttentionMetadata는 공통 부분과 각 suffix를 나눠 처리할 정보를 둔다. 하지만 같은 prefix가 있다고 이 경로가 저절로 선택되지는 않는다.</p><p>
            고정한 flash_attn.py 1537–1561행의 선택 함수는 공통 길이가 256보다 작거나 요청이 8개 미만이면 false를 돌려준다. 작은 R의 공통 4는 첫 조건에서,
            큰 사례의 2496도 요청이 3개뿐이라 두 번째 조건에서 떨어진다. 지원하지 않는 attention 변형과 context parallel 조건, 그다음의 비용 휴리스틱도 남아 있다.
          </p></div><HybridWindowViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            층마다 다른 기록을 보관하면 cache group마다 허용하는 hit 길이가 달라진다. 이를테면 B=16 full group에는 2496까지 남아 있는데 window 1024
            group에는 block 130이 없다고 하자. 필요한 다른 block이 남아 있고 특별한 draft 조건이 없으면 window 쪽은 2080으로 줄어든다. (가정)
          </p><p>
            이 window 모형은 ceil((1024−1)/16)=64개의 연속 block을 찾으며, 2080 경계에서는 block 66~129가 [1056,2080)을 덮는다.
            합의한 길이가 2080이 되면 full group도 130개 block으로 줄인다.
          </p><p>kv_cache_coordinator.py의 반복문은 길이가 줄어드는 동안 조건을 맞춘다. 다만 full group은 이미 찾은 결과를 잘라 쓰고, full과 다른 group 하나뿐인 단순 조합은 한 번에 끝내는 최적화가 있다. 그러니 매번 모든 group을 원점부터 새로 조회한다는 설명은 이 고정 코드와 다르다.</p></div><CodeViewButton label="cascade가 꺼지는 실제 조건" onClick={() => sidebar.open("cascade", codeRefs["cascade"])} /><CodeViewButton label="cache group 길이 합의와 단순 조합 최적화" onClick={() => sidebar.open("hybrid-hit", codeRefs["hybrid-hit"])} /></section>

<section id="fairness" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">20. 재사용 우선과 오래 기다린 요청의 충돌</h2><PrefillBudgetViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            새 prefill 위치 상한이 3200이고 chunk를 허용하지 않는 별도 모형을 보자. hit이 없는 3000자리 요청이 기다리는데, step마다 앞 2500을 hit하고
            새 100만 계산하면 되는 요청 8개가 먼저 뽑힌다. 800을 쓰고 남은 2400에는 3000자리 요청이 들어갈 수 없다. (가정)
          </p><p>
            FCFS로 3000자리 요청을 먼저 받으면 새 100짜리는 2개만 함께 들어가고 나머지 6개가 뒤로 밀린다. 이 산수에서는 step 시간을 재지 않았으니 수십 ms라는 말은
            붙일 수 없다. 계속 들어오는 요청과 선택 규칙에 따라 누가 기다리는지가 달라지는 예다.
          </p><p>
            chunked prefill이라면 3000을 쪼개 일부라도 진행할 수 있으므로 같은 starvation 결론을 그대로 적용하지 않는다. 현재 SGLang의 활성 정책 전환과
            우선순위도 확인해야 하며, 운영에서는 hit 비율만 볼 것이 아니라 요청별 대기와 첫 출력 목표를 함께 재야 한다.
          </p></div></section>

<section id="cache-pricing" data-teach-level="7" data-calculation-explained className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">21. 계산을 건너뛴 부분에 캐시 읽기 단가를 적용한다</h2><CachePriceViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>지금까지는 재사용을 계산 위치와 공간으로만 셌는데, API를 파는 쪽에서는 같은 재사용이 가격으로 드러난다. 앞 2,000 token은 같은 system prompt이고 꼬리 200 token만 다른 요청 10개를 생각해 보자. 재사용이 없으면 입력 위치 22,000개를 모두 prefill하지만, 첫 요청이 앞 2,000을 남기고 나머지 아홉이 그것을 hit하면 새로 계산하는 위치는 2,000 + 10 × 200 = 4,000개, 18%다.</p><p>Anthropic 문서는 5분 동안 남기는 cache의 쓰기 token을 기본 입력 단가의 1.25배, 1시간 쓰기를 2배, cache 읽기 token을 0.1배로 받는다고 적는다. OpenAI 문서도 GPT-5.6 이후 대부분의 모델에서 쓰기 1.25배와 읽기 0.1배를 적고, cache된 입력을 최대 95%까지 할인한다고 설명한다.</p></div><CalculationWalkthrough title="재사용의 계산 비율과 가격 비율" question="같은 10개 요청에서 계산은 18%로 줄었는데 가격은 몇 %일까?" scope="입력 token만 센다. 출력 token 단가와 cache가 TTL 안에 남는지는 넣지 않았고, 단가 배수는 Anthropic 5분 cache 기준이다." steps={[{label: "재사용 없는 입력", expression: "10 × (2,000 + 200)", result: "22,000 단가 단위", reason: "모든 요청이 앞부분부터 다시 계산하며 기본 단가를 낸다."}, {label: "첫 요청", expression: "2,000 × 1.25 + 200", result: "2,700", reason: "앞부분을 cache에 쓰는 요청이라 쓰기 할증이 붙는다."}, {label: "나머지 아홉", expression: "9 × (2,000 × 0.1 + 200)", result: "3,600", reason: "앞부분은 읽기 단가, 서로 다른 꼬리 200은 기본 단가다."}, {label: "비율", expression: "(2,700 + 3,600) ÷ 22,000", result: "29%", reason: "계산 위치 비율 18%보다 높은데, 읽기가 0이 아니고 쓰기에는 할증이 붙기 때문이다."}]} conclusion="새로 계산하는 위치는 18%로 줄지만 가격은 29%까지만 줄어든다." caveats={["2,000·200·10개는 설명용 가정이다.", "모델별 읽기 배수의 예외는 각 문서의 표에서 확인한다."]} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>두 문서 모두 왜 이 배수인지는 설명하지 않으므로, 아래 설명은 이 글에서 붙인 해석이다. (가정) 읽기 할인은 건너뛴 prefill 계산의 몫을 돌려준다. 그래도 읽기에 값이 남는 것은 새 꼬리 token이 저장된 앞부분 KV를 읽으며 attention을 계산해야 하고 그 KV를 둘 공간도 여전히 들기 때문일 것이다. 쓰기 할증은 그 KV를 TTL 동안 붙잡아 두는 공간 비용으로 볼 수 있는데, 1시간 쓰기가 5분 쓰기보다 비싼 것도 같은 방향이다.</p><p>쓰기가 1.25배라서, 한 번도 다시 읽히지 않는 앞부분은 0.25배를 손해 본다. 반면 한 번만 다시 읽혀도 1.25 + 0.1 = 1.35배가 되어 cache 없이 두 번 낸 2배보다 싸다. OpenAI 문서도 같은 1.35배 대 2배를 적는다. 다시 쓰일 앞부분에만 cache 표시를 붙이는 이유다.</p><p>이 할인은 같은 앞부분 요청이 그 KV를 가진 machine에 닿아야 받는다. OpenAI 문서가 같은 앞부분 요청이 분당 15건을 넘으면 다른 machine으로 넘칠 수 있다고 적는 까닭이다. 앞부분을 보고 machine을 고르는 선택기는 <a href="/cs/ai/onprem-k8s-inference-platform#two-level-scheduling">2단 scheduling</a>에서 다루며, 20절의 공정성 충돌은 가격과 상관없이 그대로 남는다.</p></div><div id="paper-cache-pricing" className="not-prose my-8 scroll-mt-24"><CitationBlock source="Anthropic · Prompt caching · Pricing (platform.claude.com, 2026-10-14 확인)" citeKey={2} href="https://platform.claude.com/docs/en/docs/build-with-claude/prompt-caching"><q>Cache read tokens are 0.1 times the base input tokens price</q> 같은 절은 5분 cache 쓰기를 1.25배, 1시간 쓰기를 2배로 적고, 모델별 예외는 표의 각주에 둔다.</CitationBlock><CitationBlock source="OpenAI API docs · Prompt caching (2026-10-14 확인)" citeKey={3} href="https://developers.openai.com/api/docs/guides/prompt-caching"><q>Cheaper input tokens: Pay the model’s reduced cached-input rate for reused tokens, discounted up to 95%.</q> GPT-5.6 이후 쓰기 1.25배·읽기 0.1배, 한 번 쓰고 한 번 읽으면 1.35배라는 비교, machine당 분당 15건을 넘으면 넘칠 수 있다는 설명이 같은 문서에 있다.</CitationBlock></div></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><span id="evidence" className="scroll-mt-20" /><h2 className="mb-6 text-2xl font-bold">22. 입력이 같아도 기록이 유효한지 함께 본다</h2><ShortExplainer spec={PFX_VALID_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>token ID가 같아도 모델·adapter·추가 입력·재사용 영역이 다르면 같은 KV라고 볼 수 없고, 찾아 둔 위치는 실제 실행 때까지 남아 있어야 한다. 다른 replica로 가는 요청의 예상 cache와 실제 local hit은 <a href="/cs/ai/disaggregated-prefill-decode-serving#routing-source">분리 서빙의 routing</a>에서 구분했다.</p><p>
            여기서 쓴 page 크기 1과 B=4는 작은 수치 모형이다. 공간 단위와 hash 단위가 다른 hybrid 경로, sliding window, draft 검증, 원격 cache, 복사
            중인 공유 tail에는 따로 조건이 붙는다. 모든 모델의 모든 cache가 이 세 요청의 단순한 tree와 같다고 주장하는 것은 아니다.
          </p><p>
            원문은 SGLang commit 35f3c96과 vLLM v0.27.1 commit 6e448d0으로 고정했다. 실제 함수 일부를 골라 CPU에서 실행할 때 index와
            allocator는 대역을 썼으며 전체 GPU engine이나 처리 시간은 검증하지 않았다. 성능은 source의 지원 조건과 실제 배포 설정을 맞춘 뒤에 비교해야 한다.
          </p><p>
            정확성을 확인할 때는 같은 요청의 입력과 hit 길이, 새 계산 범위, 저장 주소, 사용 잠금, 반환량을 이어 본다. 비용을 확인할 때는 여기에 검색 시간과 재계산·복사·대기 시간을 더한다.
            재사용률이 높아졌다는 것만으로 응답 지연과 공정성까지 좋아졌다고 결론 내려서는 안 된다.
          </p></div><ContentBoundary article="prefix-caching-radix-attention" /></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">23. 같은 입력에서 다음 경계 예상해 보기</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            R1과 R2는 앞 6이 같은데, page 크기를 4로 바꾸면 hit은 어디서 끊길까? (답: 9·10절) 여덟 자리가 전부 똑같고 마지막 점수를 다시 계산해야 한다면, 앞 질문과 같은 설명만으로는 왜 모자랄까?
            (답: 11절)
          </p><p>
            R3 경로 8이 보호되고 다른 끝 구간 둘이 2씩 남았다. 5자리를 비워 달라는 요청에 실제 원문은 몇 자리를 돌려줄 수 있을까? (답: 13절)
          </p><p>
            큰 사례의 세 요청이 2496을 공유한다면 고정한 FlashAttention backend의 cascade는 켜질까? (답: 19절)
          </p><p>같은 system prompt를 쓰는 요청이 하루에 한 번만 온다면 cache 쓰기 표시를 붙이는 쪽이 쌀까? (답: 21절)</p></div></section>
</div><ServingEngineMapReturn current="reuse" /><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={prefixTrees} projectMetas={{vllm:{id:"vllm",label:"vLLM v0.27.1 원문",badgeClass:"bg-blue-500/10 border-blue-500 text-blue-700"},sglang:{id:"sglang",label:"SGLang 고정 원문",badgeClass:"bg-blue-500/10 border-blue-500 text-blue-700"}}} /></>;}
