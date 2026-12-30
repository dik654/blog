import ShortExplainer from "@/components/viz/ShortExplainer";
import { KV_REUSE_SHORT, KV_INOUT_SHORT, KV_LIFE_SHORT, KV_NOQ_SHORT } from "./kv-cache-fundamentals/viz/flow-intro.shorts";
import { KV_NAMES_SHORT, KV_LAYOUT_SHORT, KV_REPEAT_SHORT, KV_CAT_SHORT } from "./kv-cache-fundamentals/viz/flow-code.shorts";
import { KV_MQA_SHORT, KV_GQA_SHORT, KV_CHECK_SHORT } from "./kv-cache-fundamentals/viz/flow-papers.shorts";
import FactorStructureViz from "@/components/articles/factor-structure-viz";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./kv-cache-fundamentals/codeRefs";
import { kvCacheFundamentalsTree, kvCacheFundamentalsVllmTree } from "./kv-cache-fundamentals/fileTree";
import { SHAPE_TERMS, BYTE_TERMS } from "./kv-cache-fundamentals/formulaTerms";
import KVCacheLifecycleViz from "./kv-cache-fundamentals/viz/KVCacheLifecycleViz";
import KvHeadSharingViz from "./kv-cache-fundamentals/viz/KvHeadSharingViz";
import MlaAbsorbViz from "./kv-cache-fundamentals/viz/MlaAbsorbViz";
import TpKvPlacementViz from "./kv-cache-fundamentals/viz/TpKvPlacementViz";
import KvLayerCountViz from "./kv-cache-fundamentals/viz/KvLayerCountViz";
import KvRetentionCurveViz from "./kv-cache-fundamentals/viz/KvRetentionCurveViz";
import GemmaRetentionAreaViz from "./kv-cache-fundamentals/viz/GemmaRetentionAreaViz";
import GemmaKvPathViz from "./kv-cache-fundamentals/viz/GemmaKvPathViz";
import LatentStorageViz from "./kv-cache-fundamentals/viz/LatentStorageViz";
import RecordByteTraceViz from "./kv-cache-fundamentals/viz/RecordByteTraceViz";
import AttentionReadViz from "./kv-cache-fundamentals/viz/AttentionReadViz";
import PositionKeyPathViz from "./kv-cache-fundamentals/viz/PositionKeyPathViz";
import CapacityBandwidthViz from "./kv-cache-fundamentals/viz/CapacityBandwidthViz";
import DcpCapacitySpeedViz from "./kv-cache-fundamentals/viz/DcpCapacitySpeedViz";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { Link } from "react-router-dom";
import {
  KVCacheSeriesLocator,
  KVCacheSeriesMapReturn,
} from "./shared/KVCacheSeriesLocator";

export default function Article() {
  const sidebar = useCodeSidebar();
  return <><KVCacheSeriesLocator current="fundamentals" /><div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 남겨 둔 계산 결과로 답변을 이어 쓴다</h2><ShortExplainer spec={KV_REUSE_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>문장을 한 조각씩 이어 쓰는 모델은 앞 문장을 계속 참고하는데, 이미 읽은 부분을 매번 처음부터 계산하면 같은 일이 되풀이된다. 그래서 앞에서 만든 계산 결과를 남겨 두었다가 새 위치를 처리할 때 다시 쓴다.</p><p>얼마나 쌓일지는 문장 길이만으로 정해지지 않고 무엇을 몇 벌 남기느냐에도 달려 있다. 작은 저장 배열 하나가 늘어나고 읽히는 과정을 먼저 따라가 본 뒤, 같은 수를 실제 구현과 모델 설정에서 세어 보자.</p></div></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 새 위치 하나와 과거 기록이 들어온다</h2><ShortExplainer spec={KV_INOUT_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>입력은 지금 처리할 위치 하나와 이미 계산해 둔 과거 기록이다. 현재 위치에서 조회용 숫자와 저장할 숫자를 만든 다음 새 기록을 과거 뒤에 붙이고, 그 전체를 참고해 현재 위치의 출력을 계산한다.</p><p>출력은 두 갈래다. 다음 층으로 넘길 계산 결과가 하나이고, 다음 실행에도 남길 저장 기록이 다른 하나다. 모델이 마지막 층까지 계산해 새 문장 조각을 고르면 그 조각이 다음 실행의 입력이 된다. 다만 방금 고른 조각의 저장 결과는 아직 생기지 않았다는 점을 기억해 두자.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>현재 위치의 숫자를 만든다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>새 기록을 과거 뒤에 붙인다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>현재 질문으로 기록을 읽는다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>기록은 남기고 다음 위치로 간다</span></li></ol></section>

<section id="small-case" data-calculation-explained data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 기록 48byte에 한 위치를 더하면</h2><KVCacheLifecycleViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>모델의 층 하나가 이미 위치 3개를 처리했다고 해 보자. 위치마다 기록이 두 묶음 있고, 한 묶음에는 찾는 데 쓰는 숫자 2개와 합칠 내용 숫자 2개가 들어 있으며 숫자 하나는 2byte다. 모든 숫자는 설명용 가정이다. (가정)</p><p>지금 남아 있는 양은 3위치 × 위치마다 2묶음 × 묶음마다 K·V 2종류 × 종류마다 숫자 2개 × 숫자마다 2byte = 48byte다. 네 번째 위치를 처리하면 같은 모양의 16byte가 붙어 64byte가 되는데, 이 3→4위치와 48→64byte는 뒤에서도 그대로 쓴다.</p><p>한편 현재 위치에는 조회 관점이 4개 있고 관점마다 숫자 2개로 표현한다. 그래서 현재 조회용 Q는 4개 head × head마다 숫자 2개 × 숫자마다 2byte = 16byte인데, 이 실행에서만 필요하다. 과거 기록에 더해진 16byte와 크기만 같고 역할은 다르다.</p></div></section>

<section id="inside-cache" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 질문과 기록은 수명이 다르다</h2><ShortExplainer spec={KV_LIFE_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>현재 질문은 어느 과거 위치를 얼마나 참고할지 정하는 데 쓴다. 남겨 두는 기록은 앞쪽이 그 질문과 비교할 숫자이고 뒤쪽이 비율에 따라 합칠 내용이다. 주소로 검색해 문장 원문을 꺼내 오는 사전과는 다른 물건이다.</p><p>조회 관점 4개가 기록 묶음 2개를 나눠 읽을 수도 있다. 앞의 두 관점은 묶음 0을, 나머지 두 관점은 묶음 1을 읽는다. 같은 기록을 보더라도 질문 숫자가 다르면 읽는 비율이 달라질 수 있다.</p></div></section>

<section id="why-cache" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 과거 질문까지 남길 필요는 없을까?</h2><ShortExplainer spec={KV_NOQ_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>어떤 위치가 자기와 앞선 위치만 참고하는 모델이라면 뒤에 새 위치를 붙여도 과거 위치의 계산 결과는 그대로다. 모델 가중치와 앞부분·위치 조건까지 같으면 이미 만든 기록을 다시 계산할 까닭이 없다.</p><p>다음 위치의 질문은 새 입력에서 만들어진다. 끝난 과거 출력을 과거 질문으로 다시 만들 일이 없으니 과거 질문까지 남길 필요는 없다. 다만 입력 전체를 한꺼번에 처리하거나 뒤쪽까지 함께 참고하는 모델은 이 실행 조건과 구별해야 한다.</p></div></section>

<section id="kv-shape" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 조회와 기록에 붙는 이름 Q·K·V</h2><ShortExplainer spec={KV_NAMES_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>현재 조회용 벡터를 Query(Q), 비교할 기록을 Key(K), 비율에 따라 합칠 내용을 Value(V)라고 부른다. 여기서 벡터란 숫자 2개를 나란히 둔 것이고, 이전에 계산한 K와 V를 남겨 둔 저장 공간이 KV cache다.</p><p>이 숫자들은 각 층이 입력에서 계산해 낸 결과라서, 문장 조각의 식별 번호인 token ID도 아니고 모든 요청이 함께 쓰는 모델 가중치도 아니다. 아래 표에서 앞서 본 역할에 이름을 잇는다.</p></div><TermBreakdown title="역할을 먼저 보고 이름을 붙이면" items={[{"term": "Token", "description": "모델이 처리하도록 문장을 나눈 단위다. 이 사례는 이미 처리한 3위치 뒤에 한 위치를 더한다.", "boundary": "token 하나가 늘 단어 하나나 글자 하나인 것은 아니다."}, {"term": "Head", "description": "같은 입력을 따로 학습한 변환으로 들여다보는 통로다. 현재 Q head는 4개, 저장할 KV head는 2개다.", "boundary": "Q head 수와 KV head 수는 따로 센다."}, {"term": "Head dimension", "description": "통로 하나가 한 위치를 표현할 때 쓰는 숫자 개수이며 이 사례에서는 2다.", "boundary": "전체 모델의 폭이나 head 개수와는 다른 축이다."}, {"term": "KV cache", "description": "이전 위치에서 계산한 K와 V를 다음 실행에 다시 쓰려고 남겨 두는 상태다.", "boundary": "가중치나 입력 원문과는 다르며 요청·위치·모델 조건이 맞아야 다시 쓸 수 있다."}, {"term": "Decode", "description": "출력을 이어 쓰려고 새 위치를 처리하는 단계다. 이 글에서는 한 번에 한 위치씩 처리한다.", "boundary": "입력 여러 위치를 한꺼번에 계산하는 prefill에서는 현재 Q의 위치 축도 여러 칸이 된다."}]} /></section>

<section id="request-trace" data-calculation-explained data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. 새 K·V를 붙인 다음 네 위치를 읽는다</h2><RecordByteTraceViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>이름을 붙였으니 3절의 실행을 숫자 칸 단위로 다시 따라가 보자. 새 위치 하나를 처리하는 동안 byte는 어디에 생기고, 그중 무엇이 다음 실행까지 남을까?</p><p>실행 전의 K와 V는 각각 3위치 × 위치마다 KV head 2개 × head마다 숫자 2개 = 숫자 12개다. 숫자마다 2byte라 K가 24byte, V도 24byte다.</p><p>현재 위치에서는 Q 8개, K 4개, V 4개의 숫자를 만든다. 새 K와 V를 붙이면 저장은 각각 숫자 16개, 32byte가 되어 합계 64byte다. (가정)</p><p>순서도 중요하다. 새 K와 V를 먼저 붙이기 때문에 현재 Q는 과거 3위치에 더해 방금 붙인 자기 위치까지 읽는다. 현재 Q의 16byte는 이번 조회에만 쓰고 다음 실행용 KV에는 남기지 않는다. 다음 위치를 처리할 때도 같은 방식으로 KV가 다시 16byte 늘어난다.</p><p>그러니 한 실행 동안 메모리에 함께 있는 양과 다음 실행으로 넘어가는 양은 같지 않다. 읽는 동안에는 K/V 64byte와 Q 16byte를 합쳐 80byte가 있지만 넘어가는 것은 64byte다. 이 80byte는 세 배열만 더한 값이고, 점수와 출력을 담는 다른 일시 배열은 넣지 않았다.</p><p>3절 장면의 기록 묶음은 계속 2개다. 조회 관점이 4개라고 해서 저장한 두 묶음이 네 묶음으로 바뀌지는 않는다. 계산할 때 펼친 모양은 뒤에서 실제 코드로 따로 확인한다.</p></div></section>

<section id="attention-read" data-calculation-explained data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 네 기록에서 출력 (2.5, 5)가 나온다</h2><AttentionReadViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>저장해 둔 네 줄을 어떻게 읽으면 출력 하나가 될까? 첫 Q head 하나만 골라 끝까지 계산해 보자.</p><p>첫 Q head의 질문은 (1,0)으로 둔다. 이 head가 읽는 K는 위치 순서대로 (0,1), (0,2), (0,3), (0,4)이고 V는 (1,2), (2,4), (3,6), (4,8)인데, 다른 KV head의 값은 이 계산에 들어오지 않는다. (가정)</p><p>먼저 질문과 각 K를 같은 자리끼리 곱해 더한다. 세 번째 위치라면 1×0 + 0×3 = 0이고, 네 점수가 모두 0이다. 폭에 따른 1/√2를 곱해도 0 그대로다.</p><p>점수를 양수로 바꿔 합이 1인 비율로 만드는 softmax에 같은 점수 네 개를 넣으면 비율은 각각 1/4이 된다. 어느 위치가 더 중요한지 가리지 못했으니 똑같이 나눠 읽는 셈이다.</p><p>이 비율로 V를 합치면 첫 성분은 (1+2+3+4)/4=2.5, 둘째 성분은 (2+4+6+8)/4=5이고, 이것이 현재 head의 출력이다. 다음 token 번호를 바로 고른 결과는 아니며 나머지 head와 층의 계산이 이어진다.</p><p>비율이 늘 1/4인 것은 아니다. 질문을 (0,1)로 바꾸면 점수가 c에 비례해 1/√2·2/√2·3/√2·4/√2가 되고 비율은 약 0.065·0.131·0.266·0.539로 뒤쪽 위치에 몰려, 출력이 약 (3.28, 6.56)이 된다. 같은 기록도 질문에 따라 다르게 읽히는데, K는 이 비율을 정하는 데만 쓰이고 출력에 더해지는 값은 V다. (가정)</p></div></section>

<section id="kv-shape-sharing" data-calculation-explained data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. Q 4개에 기록은 4·2·1벌</h2><KvHeadSharingViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Q head마다 KV head를 따로 두는 MHA라면 3위치 × KV head 4개 × K·V 2종류 × head마다 숫자 2개 × 숫자마다 2byte = 96byte다. 지금처럼 Q head 둘이 KV head 하나를 함께 쓰는 GQA는 48byte, Q head 넷이 KV head 하나를 모두 함께 쓰는 MQA는 24byte가 된다.</p><p>Q 4개는 세 경우 모두 그대로 남는다. GQA의 묶음 크기는 4/2=2라서 Q head 0·1은 KV head 0을, Q head 2·3은 KV head 1을 읽는다. MQA는 기록을 가장 적게 남기지만 표현을 공유하므로 품질이 같다고 보장할 수는 없다.</p><p>이 비교는 head 수만 바꾸고 위치 수·폭·숫자당 byte는 고정한 것이다. 실제로는 모델을 바꾸면 학습과 다른 구조까지 함께 달라진다. 이제 지금의 GQA 사례를 배열 축과 코드로 옮겨 보자.</p></div></section>

<section id="shape-layout" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 현재 Q와 저장 K/V는 길이가 다르다</h2><ShortExplainer spec={KV_LAYOUT_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>버전을 고정한 Transformers의 Mixtral 구현은 Q·K·V를 만든 뒤 head 축을 앞으로 옮긴다. 요청이 1개일 때 현재 Q의 모양은 (1,4,1,2)다.</p><p>갱신한 K와 V는 각각 (1,2,4,2) 모양이며, 네 숫자는 차례로 요청 수, head 수, 위치 수, head 폭이다.</p><p>원문의 forward L310~318은 현재 Q·K·V를 변환한 뒤 cache.update를 호출한다. 사례의 새 K/V (1,2,1,2)가 저장돼 있던 (1,2,3,2) 뒤에 붙어 길이가 4가 된다. 아래 식은 읽기 편하게 요청 축을 빼고 위치 축을 앞에 둔 논리적 모양이다.</p></div><CodeViewButton label="원문: 현재 Q/K/V와 cache.update" onClick={() => sidebar.navigate("current-projection", codeRefs["current-projection"])} /><ExplainedFormula
        question="GQA는 attention의 Q 계산을 그대로 두고도 어떻게 KV cache를 줄일까?"
        idea={
          <>
            token마다 Q·K·V가 모두 생기지만 decode가 끝난 뒤에도 남는 것은 K와 V다. 그래서 Q head 수는 그대로 두고 여러 Q head가 같은 K/V head를 읽게 만들면, 현재를 조회하는 관점은 여럿인 채로 과거 기록의 사본 수만 줄일 수 있다.
          </>
        }
        formula={String.raw`\begin{aligned}
Q &\in \mathbb{R}^{T_q \times H_Q \times D_{head}} \\
K,V &\in \mathbb{R}^{T_{KV} \times H_{KV} \times D_{head}}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}Q&\in\mathbb R^{\underbrace{T_q}_{\text{현재 위치}}\times\underbrace{H_Q}_{\text{질문 관점}}\times\underbrace{D_{head}}_{\text{head 폭}}}\\[4pt]K,V&\in\mathbb R^{\underbrace{T_{KV}}_{\text{저장 위치}}\times\underbrace{H_{KV}}_{\text{공유 보관함}}\times\underbrace{D_{head}}_{\text{head 폭}}}\end{aligned}`}
        operations={[
          {
            expression: String.raw`T_q\times H_Q\times D_{head}`,
            annotation: ["현재 조회에 필요한", "token·query-head·head-width 축을 만듦"],
          },
          {
            expression: String.raw`T_{KV}\times H_{KV}\times D_{head}`,
            annotation: ["과거 기록은 더 적은 KV heads로", "여러 Query가 공유하도록 저장"],
          },
          {
            expression: String.raw`H_Q/H_{KV}`,
            annotation: ["Query head 수를 KV head 수로 나눠", "보관함 하나를 공유할 Query 수를 계산"],
          },
        ]}
        terms={SHAPE_TERMS}
        assumptions={[
          "한 요청의 논리적 모양이다. Batch 축을 빼고 위치·head·폭 순서로 썼으며, 실제 원문의 저장 순서는 batch·head·위치·폭이다.",
          "현재 한 위치를 계산하는 decode에서는 T_q=1이고, 저장된 K/V는 새 위치까지 합쳐 T_KV=4다. 두 위치 축은 일반적으로 길이가 다르다.",
          "이 식은 tensor의 모양만 나타내며, 실제 memory에는 dtype·alignment·block metadata가 더 필요하다.",
        ]}
        interpretation="MHA는 H_Q=H_KV, GQA는 1<H_KV<H_Q, MQA는 H_KV=1이다. Cache의 head 축은 H_Q가 아니라 H_KV라서, 저장 길이와 D_head가 같을 때 H_KV를 8에서 2로 줄이면 K/V 원소 수도 4분의 1이 된다."
        title="Q와 K/V shape의 각 축"
      /></section>

<section id="source-repeat-kv" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. repeat_kv가 헤드를 0·0·1·1로 짝짓는다</h2><ShortExplainer spec={KV_REPEAT_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Transformers v5.15.0의 repeat_kv에 (1,2,4,2)와 n_rep=2를 넣어 보자. L252의 expand가 중간 축을 넣어 (1,2,2,4,2)로 보고, L253의 reshape가 (1,4,4,2)로 만든다. 계산용 head 순서는 0·0·1·1이 된다.</p><p>이 함수가 돌려준 배열은 eager_attention_forward가 점수를 계산할 때 쓴다. cache.update에 저장한 K/V를 네 head로 다시 저장하는 코드가 아니므로, 다음 실행까지 남는 사례의 KV는 여전히 64byte다.</p><p>expand 자체는 기존 저장 공간을 바라보는 view지만, 뒤이은 reshape는 배치된 모양에 따라 복사할 수 있어서 함수 전체가 늘 복사 없이 돈다고 말할 수는 없다. 다른 attention backend는 네 벌 배열을 아예 만들지 않고 공유 head를 직접 읽기도 한다.</p></div><CodeViewButton label="원문: repeat_kv 전체 함수" onClick={() => sidebar.navigate("repeat-kv-heads", codeRefs["repeat-kv-heads"])} /><CodeViewButton label="원문: 펼친 K/V로 점수와 출력 계산" onClick={() => sidebar.navigate("eager-read", codeRefs["eager-read"])} /><div id="expand-doc" className="mt-8 scroll-mt-20"><CitationBlock source="PyTorch 2.14 · expand / reshape" citeKey={1} href="https://docs.pytorch.org/docs/2.14/generated/torch.reshape.html"><q>Otherwise, it will be a copy.</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>PyTorch reshape 문서가 밝힌 조건이다. 펼친 뒤 축을 합칠 때도 이 조건을 확인해야 하므로, 지금 사례의 일시 배열 용량을 무조건 0으로 셀 수는 없다.</p></div></div></section>

<section id="source-cache-update" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. DynamicLayer는 위치 축에 새 기록을 잇는다</h2><ShortExplainer spec={KV_CAT_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 버전의 DynamicLayer.update는 L144~145에서 torch.cat으로 기존 keys에 새 key_states를, 기존 values에 새 value_states를 잇는다. dim=-2는 head 폭 바로 앞에 있는 위치 축이고, 사례의 길이 3에 새 길이 1이 더해져 4가 된다.</p><p>이 경로는 torch.cat으로 새 결과 텐서를 만드는 방식이다. 저장 용량이 48→64byte가 된다는 계산이 물리 주소는 그대로 두고 16byte만 쓰는 구현이라는 뜻은 아니므로, 실제 복사량과 순간 최대 사용량은 따로 봐야 한다.</p><p>Mixtral의 eager 경로는 갱신한 K/V를 받아 Q와 K를 곱하고 softmax를 거쳐 V의 가중합을 낸다. dropout이 적용되지 않는 평가 모드에서 8절의 값을 넣으면 점수 0 네 개와 출력 (2.5,5)가 같은 순서로 나온다.</p></div><CodeViewButton label="원문: DynamicLayer.update의 두 torch.cat" onClick={() => sidebar.navigate("dynamic-update", codeRefs["dynamic-update"])} /><div id="source-read-order" className="mt-8 scroll-mt-20"><CitationBlock source="Transformers v5.15.0 · eager_attention_forward" citeKey={1} href="https://github.com/huggingface/transformers/blob/5eddc12edfaf8cafde8c9bae4ccb12f8a139b4f9/src/transformers/models/mixtral/modeling_mixtral.py#L269-L275"><q>attn_output = torch.matmul(attn_weights, value_states)</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>weight가 모두 1/4인 행에 네 V를 곱하면 (2.5,5)가 나온다. 여기서는 위치 변환을 끝낸 K가 위 숫자라고 가정했으며 GPU 성능을 잰 결과는 아니다.</p></div></div></section>

<section id="paper-mqa" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">13. MQA 논문은 K/V의 헤드 축을 없앤다</h2><ShortExplainer spec={KV_MQA_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Multi-Query Attention 논문은 §2.4에서 새 K/V를 과거 기록에 붙여 가는 점진적 계산을 다루고, §3에서 그 기록과 K/V 변환의 여러 head 축을 없애되 Q의 여러 head는 남긴다. 우리 사례에서 KV head를 2에서 1로 바꾸면 저장은 48→24byte가 된다.</p><p>논문이 풀려는 문제는 매 실행마다 과거 기록을 읽어 오는 비용이다. batch가 작고 기록이 길면 저장 장치와 계산 장치 사이의 전송이 오래 걸릴 수 있다. 다만 속도와 품질 결과는 해당 학습·작업·장비 조건에서 얻은 증거이고, 모든 decode가 전송에 지배된다는 법칙은 아니다.</p></div><div id="mqa-original" className="mt-8 scroll-mt-20"><CitationBlock source="MQA v1 · Abstract / §3" citeKey={1} href="https://arxiv.org/html/1911.02150v1#S3"><q>the keys and values are shared across all of the different attention &quot;heads&quot;</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            Q head 넷이 KV head 하나를 함께 쓰면 3위치×1head×2종류×폭 2×2byte=24byte다. 원문의 head 축 제거를 작은 사례에 적용해 본 계산이다.
          </p></div></div></section>

<section id="paper-gqa" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">14. GQA 논문은 평균에서 다시 학습한다</h2><ShortExplainer spec={KV_GQA_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>GQA 논문의 §2.2는 여러 Q head를 그보다 적은 수의 묶음으로 나눈다. 기존 MHA를 바꿀 때는 같은 묶음의 K/V 변환 가중치를 평균낸 다음 추가로 학습한다. 4개를 2개로 줄이는 사례라면 0·1과 2·3의 가중치를 각각 평균내 두 KV head의 출발점으로 삼는다.</p><p>평균을 내는 대상은 이미 계산해 둔 요청의 KV 배열이 아니라 모델의 변환 가중치다. 두 가중치가 2와 4라면 시작값은 평균 3이지만 그 변환을 쓴 품질은 다시 평가해야 하며, cache 절반을 그냥 버리는 절차가 아니다. (가정)</p><p>논문은 T5 계열에서 원래 학습 step의 5%를 더 학습하는 조건을 썼다. Table 1의 XXL 비교는 샘플당·TPU 칩당 시간과 평균 점수를 MHA 1.51초·47.2, GQA-8 0.28초·47.1로 보고한다. 8 TPU v4에서 모델별로 가능한 batch를 설정한 결과이며, 우리 4-head 사례를 잰 값은 아니다.</p></div><div id="gqa-original" className="mt-8 scroll-mt-20"><CitationBlock source="GQA v3 §2.2" citeKey={1} href="https://arxiv.org/html/2305.13245v3#S2.SS2"><q>mean-pooling all the original heads within that group.</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>4→2 묶음의 출발점을 만드는 연산이다. 저장량이 96→48byte가 되는 것은 이 사례의 모양 계산이고, 품질이 유지되는지는 원문의 추가 학습과 평가 범위 안에서 판단해야 한다.</p></div></div></section>

<section id="kv-shape-formula" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">15. 모든 층을 더하면 토큰당 몇 바이트일까?</h2><FactorStructureViz
  eyebrow="token 하나가 남기는 KV"
  title="층마다 K와 V의 8개 head를 남기니 네 축이 모두 저장량에 들어간다"
  description="묶음 하나가 layer, KV head, head 안의 숫자, K·V 두 벌과 원소 byte 가운데 한 축이다. Q head 32개는 저장 축에 넣지 않는다."
  factors={[
    {label:"KV layer",value:"32",detail:"저장 모양이 같은 층의 수다.",marks:8},
    {label:"layer마다 KV head",value:"8",detail:"Q head 32가 아니라 저장하는 head의 수다.",marks:8,accent:true},
    {label:"head 폭",value:"128",detail:"4096÷Q head 32로 구한다.",marks:8},
    {label:"K·V와 dtype",value:"2벌 × 2B",detail:"K와 V를 각각 BF16으로 둔다.",marks:4},
  ]}
  equation="32 layer × 8 KV head × 128원소 × 2벌 × 2B"
  result="131,072B = 128KiB/token"
  note="논리적인 tensor payload다. block metadata, 정렬, allocator 여유와 tensor parallel 배치는 빠져 있다."
/><div className="prose prose-neutral max-w-none dark:prose-invert"><p>지금 사례는 한 층이 새 위치 하나에 16byte를 남긴다. 구조가 같은 층이 32개라면 32×16=512byte다. 모든 층이 같으면 층 수를 곱하면 되지만, 층마다 head 수나 폭이 다르면 층별 byte를 더해야 한다.</p><p>Llama 3 논문 Table 3의 8B는 32층, 모델 폭 4096, Q head 32, KV head 8이고 head 폭은 4096/32=128이다. cache를 원소당 2byte인 BF16으로 가정하면 32×8×128×2×2=131072byte, 즉 128KiB다.</p><p>나머지 조건을 그대로 두고 KV head도 32개인 MHA를 가정하면 524288byte, 곧 512KiB로 네 배가 된다. 모델 전체의 논리적 기록 크기를 비교한 것이며, 지금 GPU 한 장에 이만큼이 그대로 배정됐다는 관측은 아니다.</p></div>
<ExplainedFormula
        question="토큰 하나를 더 저장하면 KV 캐시에 메모리가 몇 바이트 더 필요할까?"
        idea={
          <>
            한 층에서 헤드 수와 헤드당 원소 수를 곱한다. 여기에 저장할 텐서 수(K와 V 두 개)와 원소당 바이트 수를 곱한다. KV를 저장하는 모든 층의 모양이 같다면 마지막에 그 층 수를 곱한다.
          </>
        }
        formula={String.raw`\begin{aligned}
E_{KV} &= H_{KV}D_{head} \\
B_{token} &= L_{KV}E_{KV}N_{tensor}b_{dtype}
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}E_{KV}&=\underbrace{H_{KV}}_{\text{KV heads}}\underbrace{D_{head}}_{\text{head 폭}}\\[4pt]A_{store}&=\underbrace{N_{tensor}}_{\text{K·V 수}}\underbrace{b_{dtype}}_{\text{원소 byte}}\\[4pt]B_{token}&=\underbrace{L_{KV}}_{\text{KV layers}}\underbrace{E_{KV}}_{\text{layer당 폭}}\underbrace{A_{store}}_{\text{저장 byte 계수}}\end{aligned}`} mobileFormula={String.raw`\begin{aligned}E_{KV}&=\underbrace{H_{KV}}_{\text{헤드 수}}\;\underbrace{D_{head}}_{\text{헤드 폭}}\\[4pt]A_{store}&=\underbrace{N_{tensor}}_{\text{K·V 수}}\;\underbrace{b_{dtype}}_{\text{원소당 바이트}}\\[4pt]B_{token}&=\underbrace{L_{KV}}_{\text{KV 층 수}}\;\underbrace{E_{KV}}_{\text{층별 폭}}\\[5pt]&\quad{}\times\underbrace{A_{store}}_{\substack{\text{저장 바이트}\\[2pt]\text{계수}}}\end{aligned}`}
        operations={[
          {
            expression: String.raw`H_{KV}D_{head}`,
            annotation: ["token 하나가 layer 하나에 남길", "K 또는 V의 원소 수를 계산"],
          },
          {
            expression: String.raw`N_{tensor}b_{dtype}`,
            annotation: ["K·V tensor 개수와 dtype byte를 곱해", "한 원소 폭을 실제 bytes로 변환"],
          },
          {
            expression: String.raw`L_{KV}E_{KV}N_{tensor}b_{dtype}`,
            annotation: ["각 KV layer의 기록 크기를 더해", "token 하나의 총 memory 증가량을 계산"],
          },
        ]}
        terms={BYTE_TERMS}
        assumptions={[
          "모델 전체의 논리 용량이며 모든 층의 K/V 수·폭·dtype이 같은 경우다. GPU 한 장의 물리 할당량은 아니다.",
          "모든 위치를 보존한다고 보고 마지막 block의 빈칸·정렬·scale·allocator metadata는 뺐다. 실제 window 보존 길이는 따로 넣어야 한다.",
          "Layer마다 KV head 수나 head_dim이 다르면 한 번에 곱하지 않고 layer별 byte를 더한다.",
        ]}
        interpretation="세어야 하는 것은 Q head 수나 전체 hidden size가 아니라 cache에 실제로 남는 KV head의 수와 폭이다. KV 예산이 같으면 보관할 수 있는 token 수는 이 값이 작아지는 만큼 반비례로 늘어난다."
        title="KV cache 식의 항이 맡는 일"
      /><div id="llama-table" className="mt-8 scroll-mt-20"><CitationBlock source="The Llama 3 Herd v3 · §3.2 Table 3" citeKey={1} href="https://arxiv.org/html/2407.21783v3#S3.SS2"><q>32 · 4096 · 32 · 8</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Table 3의 8B 열에서 층 수·모델 폭·Q head·KV head를 읽어 128KiB를 유도했다. cache를 BF16으로 둔 것은 본문의 계산 가정이다.</p></div></div></section>

<section id="model-configs" data-calculation-explained data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">16. 설정 파일에서 KV를 남기는 층 세기</h2><KvLayerCountViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>15절의 곱셈을 실제 모델에 옮기려면 층 수부터 정해야 한다. 64층 모델이라면 64를 그대로 곱해도 될까?</p><p>2026-10-04에 확인한 Qwen3.6-27B의 고정 config는 64층 가운데 full attention이 16개, linear attention이 48개인 구성이다. 그림에서 채운 칸인 full attention층은 15절처럼 위치마다 K와 V를 쌓으므로 곱셈에 들어간다. 빈 칸인 linear attention층은 위치마다 기록을 쌓는 대신 요청마다 크기가 정해진 반복 상태를 쓰니 이 곱셈에서 빠진다.</p><p>이제 Qwen의 token 하나를 셀 수 있다. Full attention 16층 × 층마다 KV head 4개 × head마다 값 256개 × K·V 2종류 × BF16 값마다 2byte = token당 65,536byte, 곧 64KiB다. 64층을 그대로 곱했다면 네 배인 256KiB가 나왔을 것이다.</p><p>그렇다고 빠진 48층의 메모리가 0이라는 뜻은 아니다. 그 상태가 토큰당 attention KV 계산에 들어 있지 않을 뿐이고, config의 mamba_ssm_dtype도 float32로 따로 지정돼 있다. attention cache를 BF16으로 가정했다고 모든 내부 상태가 2byte가 되는 것은 아니다.</p><p>Muse Glimmer는 층을 세는 방식이 다르다. 고정 config의 52층이 모두 KV head 2개에 폭 128이고, 그중 39층은 길이 2048의 window를, 13층은 전체 문맥을 본다.</p><p>보는 범위가 달라도 모두 K와 V를 남기고 층 모양이 같으니, 모든 위치를 보존한다고 근사하면 52층을 한 번에 곱할 수 있다. 52층 × 층마다 KV head 2개 × head마다 값 128개 × K·V 2종류 × 값마다 2byte = token당 53,248byte, 곧 52KiB로 Qwen attention 몫의 81.25%다.</p><p>층은 Muse가 세 배 넘게 많은데 결과는 더 작다. 한 층이 위치마다 남기는 양이 Qwen은 4×256×2×2=4,096byte인데 Muse는 2×128×2×2=1,024byte로 4분의 1이기 때문이다.</p></div><CalculationWalkthrough
 title="token 하나의 KV를 차례로 센다"
 question="두 모델은 token 하나를 처리할 때 attention KV를 몇 byte 남길까?"
 scope="모델 전체의 논리 용량이다. BF16 cache를 가정하고 모든 위치를 남긴다고 근사했다."
 steps={[
  {label:"Qwen에서 곱할 층",expression:"64층 − linear 48층",result:"16층",reason:"linear attention층은 위치마다 K와 V를 쌓지 않으니 뺀다."},
  {label:"Qwen의 값 개수",expression:"16층 × head 4개 × 값 256개",result:"16,384개",reason:"K 한 벌이 token 하나에 남기는 숫자 수다."},
  {label:"Qwen의 byte",expression:"16,384개 × K·V 2종류 × 2byte",result:"65,536byte = 64KiB",reason:"K와 V가 따로 있고 값마다 2byte다."},
  {label:"Muse의 값 개수",expression:"52층 × head 2개 × 값 128개",result:"13,312개",reason:"52층 모두 K와 V를 남기고 모양이 같다."},
  {label:"Muse의 byte",expression:"13,312개 × K·V 2종류 × 2byte",result:"53,248byte = 52KiB",reason:"window 층도 아직 줄이지 않고 둔 근사다."},
  {label:"둘의 비율",expression:"52KiB ÷ 64KiB",result:"81.25%",reason:"분자와 분모 모두 attention KV만 센다."},
 ]}
 conclusion="Qwen의 attention 몫은 token당 64KiB이고, 모든 위치를 남긴다고 본 Muse는 52KiB다."
 caveats={["Qwen linear 48층의 반복 상태는 뺐다.","block 빈칸·정렬·allocator 여유와 GPU별 분할은 넣지 않았다."]}
/><div className="prose prose-neutral max-w-none dark:prose-invert"><p>token 하나의 크기는 구했지만 Muse의 52KiB에는 모든 위치를 보존한다는 근사가 남아 있다. window 층이 정말 오래된 기록을 지운다면, 문맥이 길어질수록 이 곱셈은 얼마나 어긋날까?</p></div><KvRetentionCurveViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Muse는 층 하나가 위치마다 1,024byte, 곧 1KiB를 남긴다. 오래된 local 기록을 실제로 회수한다면 길이가 2048을 넘긴 뒤로 39층의 보존량은 더 늘지 않는다. 39층 × 층마다 1KiB × 2,048위치 = 79,872KiB, 곧 78MiB에서 멈추고, 그 뒤에는 전체 문맥을 보는 13층만 token당 13KiB씩 늘어난다. (가정)</p><p>8,192 token에서 비교해 보자. 13층의 13KiB × 8,192위치 = 104MiB에 멈춘 78MiB를 더하면 182MiB인데, 52KiB × 8,192위치로 곱한 416MiB와는 두 배 넘게 차이가 난다. 그러니 52KiB를 임의의 긴 문맥에 곱한 값을 실제 할당량이라고 단정해서는 안 된다.</p><p>2048 안쪽에서는 두 계산이 같아서 짧은 문맥은 52KiB로 어림하면 된다. 81.25%라는 비율도 이 구간에서만 유지되며, 회수를 가정하면 2048을 넘긴 뒤로 Qwen attention 몫에 대한 비율이 계속 내려간다. 지금까지는 한 모델 안에서 층 모양이 같았지만 다음 절의 모델은 층 종류마다 모양까지 다르다.</p></div><CodeViewButton label="고정 config: 16 full + 48 linear" onClick={() => sidebar.navigate("qwen-config", codeRefs["qwen-config"])} /><CodeViewButton label="고정 config: 39 sliding + 13 full" onClick={() => sidebar.navigate("muse-config", codeRefs["muse-config"])} /></section>

<section id="kv-shape-runtime" data-calculation-explained data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">17. Gemma는 층 종류마다 폭이 다르다</h2><GemmaRetentionAreaViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>층마다 head 수와 폭, 남기는 길이까지 다르면 곱셈 한 번으로는 셀 수 없다. 층 종류별로 어떻게 나눠 세고, 한 번에 곱한 값과는 얼마나 달라질까?</p><p>Gemma 4 31B의 고정 text config는 60층 가운데 local 50층에 KV head 16·폭 256·window 1024를, global 10층에 KV head 4·폭 512를 둔다. 그림의 첫 장면처럼 local층은 좁고 높으며 global층은 넓고 낮다. 60층 × 층마다 KV head 16개 × head마다 값 256개로 한꺼번에 쓰면 local 모양을 global층에까지 복제한 대용 계산이 된다.</p><p>층 모양을 byte로 옮기면 위치 하나의 높이가 나온다. Local층 하나는 16×256×2×2=16,384byte, 곧 16KiB라 50층이면 800KiB이고, Global층 하나는 4×512×2×2=8,192byte, 곧 8KiB라 10층이면 80KiB다. 그림 세로축의 800과 80이 이 값이며, 남긴 위치 수를 곱한 넓이가 곧 용량이다.</p><p>4096위치를 처리했고 local은 정확히 1024위치까지 보존한다고 가정하자. BF16 local cache는 50층 × head 16개 × 값 256개 × K·V 2종류 × 2byte × 1,024위치로 800MiB다. Global cache는 10층 × head 4개 × 값 512개 × K·V 2종류 × 2byte × 4,096위치로 320MiB이고, local과 합치면 1,120MiB다. (가정)</p><p>위치당 높이는 local이 열 배인데 전체 용량은 2.5배에 그친다. Local이 남기는 폭이 4분의 1이어서다.</p></div><CalculationWalkthrough
 title="두 층 종류를 따로 센다"
 question="4096위치를 처리한 Gemma의 KV는 얼마이며 uniform 대용 계산과는 얼마나 다를까?"
 scope="BF16 cache의 논리 용량이다. local은 정확히 1024위치까지 남긴다고 가정한다."
 steps={[
  {label:"local의 위치당 크기",expression:"50층 × 16 × 256 × 2 × 2byte",result:"800KiB",reason:"층 수·head·값·K·V 종류·값당 byte 순서다."},
  {label:"local 전체",expression:"800KiB × 1,024위치",result:"800MiB",reason:"window 안의 위치만 남긴다."},
  {label:"global의 위치당 크기",expression:"10층 × 4 × 512 × 2 × 2byte",result:"80KiB",reason:"head는 적고 폭은 local의 두 배다."},
  {label:"global 전체",expression:"80KiB × 4,096위치",result:"320MiB",reason:"전체 문맥을 보니 모든 위치를 남긴다."},
  {label:"층별 합계",expression:"800MiB + 320MiB",result:"1,120MiB",reason:"모양이 다른 두 조각을 더한다."},
  {label:"uniform 대용 계산",expression:"60층 × 16KiB × 4,096위치",result:"3,840MiB",reason:"모든 층을 local 모양으로 세고 모든 위치를 남긴다."},
  {label:"모양만 바로잡기",expression:"(800 + 80)KiB × 4,096위치",result:"3,520MiB",reason:"global층의 폭을 바로잡아 320MiB가 줄었다."},
  {label:"보존 길이까지 반영",expression:"3,520MiB − 800KiB × 3,072위치",result:"1,120MiB",reason:"local이 남기지 않는 3,072위치에서 2,400MiB가 줄었다."},
 ]}
 conclusion="층별 계산은 1,120MiB로 대용 계산 3,840MiB의 29.2%다. 줄어든 2,720MiB 가운데 2,400MiB는 local의 보존 길이에서 나온다."
 caveats={["실제 엔진의 block 배정·padding·회수 시점은 측정하지 않았다.","GPU별 분할과 allocator 여유는 넣지 않았다."]}
/><div className="prose prose-neutral max-w-none dark:prose-invert"><p>계산표의 마지막 두 줄이 이 절의 핵심이다. 층 모양을 바로잡아 줄어드는 양은 320MiB뿐이고 2,400MiB는 보존 길이에서 나오니, 이 조건에서 대용 계산과의 차이를 크게 벌리는 것은 폭보다 window다. 다만 1120MiB는 층별 폭과 보존 길이를 반영한 논리 용량이며 실제 엔진의 block 배정·padding·회수 시점을 잰 값은 아니다.</p><p>Global층의 ×2에는 확인할 것이 하나 더 있다. config의 attention_k_eq_v=true를 보면 K와 V가 같으니 한 벌만 저장한다고 읽기 쉽다.</p></div><GemmaKvPathViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>하지만 config의 attention_k_eq_v=true가 곧 저장 텐서가 하나라는 뜻은 아니다. 실제 구현은 global층에서 raw key 변환을 value의 출발값으로도 쓰지만, K에는 별도 정규화와 위치 회전을, V에는 V 자체의 정규화를 적용한 뒤 두 값을 cache.update에 넘긴다. 같은 값을 두 번 저장하는 것도 아니고, 출발만 같을 뿐 도착한 K와 V는 서로 다른 값이다.</p><p>그래서 global 계산에는 K·V 2종류를 그대로 두었고, 320MiB는 K 160MiB와 V 160MiB를 합친 값이다. 함께 쓰는 것은 변환 가중치라서 V 쪽 가중치는 줄어도 위치마다 쌓이는 cache까지 함께 줄지는 않는다. 여기까지는 head 수와 길이를 바꾸는 방법이었고, 다음 절에서는 기록을 적는 형태 자체를 바꾼다.</p></div><CodeViewButton label="고정 config: 두 종류의 head와 window" onClick={() => sidebar.navigate("gemma-config", codeRefs["gemma-config"])} /><CodeViewButton label="원문: K/V가 함께 시작하는 조건" onClick={() => sidebar.navigate("gemma-shared-projection", codeRefs["gemma-shared-projection"])} /><CodeViewButton label="원문: 달라진 K/V를 둘 다 cache에 전달" onClick={() => sidebar.navigate("gemma-cache-write", codeRefs["gemma-cache-write"])} /></section>

<section id="cache-representation-design" data-calculation-explained data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">18. 기록을 더 작은 공통 숫자로 적으면</h2><LatentStorageViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>지금까지는 숫자 개수를 정해 두고 몇 벌 남길지를 줄였다. 그런데 위치마다 적어 둔 네 숫자가 사실 숫자 하나에서 나온다면 넷을 다 적어야 할까?</p><p>8절의 첫 head로 돌아가 보자. K가 (0,1), (0,2), (0,3), (0,4)이고 V가 (1,2), (2,4), (3,6), (4,8)이라 네 위치에 숫자 16개가 있다.</p><p>표를 세로로 읽으면 규칙이 보인다. 이 head는 K=(0,c), V=(c,2c)로 적을 수 있고, c가 1·2·3·4면 8절의 네 K/V가 그대로 나오는 셈이다. 위치마다 네 숫자를 따로 저장하는 대신 c 하나만 남겨도 해당 K/V를 표현할 수 있게 일부러 정한 사례다. (가정)</p><p>되살리는 방법은 곱셈 한 번이다. 세 번째 위치라면 c=3에 K 쪽 열벡터 (0,1)을 곱해 (0,3)을, V 쪽 열벡터 (1,2)를 곱해 (3,6)을 얻는다. 열벡터 두 개는 위치마다 저장하지 않고 모든 위치가 함께 쓰는 변환이라, 저장은 숫자 16개 × 2byte = 32byte에서 숫자 4개 × 2byte = 8byte로 줄어든다. 7절의 64byte 가운데 이 head의 몫이 32byte였다.</p><p>이렇게 큰 표현을 만들어 내는 작은 공통 벡터를 latent라고 한다. MLA는 학습으로 얻은 낮은 차원의 표현을 쓰는데, DeepSeek-V2 §2.1.2의 식 (9)가 입력을 작은 c로 만들고 식 (10)과 (11)이 c에서 K와 V를 만드는 선형 변환이다.</p><p>앞의 GQA가 같은 기록을 나눠 읽을 head의 수를 바꿨다면, 여기서는 저장하는 표현 자체를 바꾼다.</p><p>그림의 마지막 장면처럼, 임의의 K/V 네 숫자를 언제나 숫자 하나로 손실 없이 줄일 수 있다는 주장은 아니다. K의 첫 칸은 c×0이라 K=(1,0) 같은 기록은 어떤 c로도 만들지 못한다. (가정) 모델이 어떤 표현을 학습했느냐가 전제이며, 8byte에는 위치 회전용 기록도 아직 들어 있지 않다.</p><p>저장이 줄어드는 것은 확인했으니 다음은 읽는 쪽이다. 읽을 때마다 K와 V를 전부 되살려야 한다면 계산 비용이 그대로 남는다.</p></div><div id="mla-original" className="mt-8 scroll-mt-20"><CitationBlock source="DeepSeek-V2 v5 · §2.1.2, equations (9)–(11)" citeKey={1} href="https://arxiv.org/html/2405.04434v5#S2.SS1.SSS2"><q>cₜᴷⱽ = Wᴰᴷⱽhₜ</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>사례의 cₜ=1·2·3·4에 K 쪽 열벡터 (0,1)과 V 쪽 열벡터 (1,2)를 넣으면 앞의 네 K/V가 만들어진다. 표기는 원문의 KV latent 경로를 읽기 쉽게 옮긴 것이다.</p></div></div></section>

<section id="mla-vs-gqa" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">19. MLA는 K/V를 다 펼치지 않고 읽는다</h2><MlaAbsorbViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>질문 q=(1,0)과 K=(0,c)를 내적하면 점수가 모두 0이다. K를 먼저 만들지 않고 K 변환의 전치를 q에 곱해 두어도 변환된 질문이 0이라, c와 바로 비교해 같은 점수가 나온다. 두 방식 모두 아직 위치 회전은 넣지 않은 계산이다.</p><p>V도 위치마다 펼친 뒤 더할 필요가 없다. 비율 1/4로 latent 1·2·3·4를 먼저 평균내면 2.5이고, 여기에 V 변환 (1,2)를 적용하면 (2.5,5)가 된다. 8절과 출력은 같고 계산 순서만 다르다.</p><p>DeepSeek-V2는 식 (11) 뒤에서 K의 상향 변환은 query 변환에, V의 상향 변환은 output 변환에 흡수할 수 있다고 설명한다. 그러니 MLA가 모든 과거 K/V를 매번 복원해야 한다고 일반화할 수는 없다. 다만 실제 query·출력 계산과 사용하는 kernel의 비용은 남는다.</p></div><ExplainedFormula title="곱하는 순서를 바꾸면 latent를 바로 읽는다"
 question="과거의 K와 V를 모두 펼치지 않고도 같은 출력을 계산할 수 있을까?"
 idea="행렬을 곱하는 순서는 유지한 채 괄호를 옮긴다. K를 복원하는 행렬은 전치해 현재 질문에 먼저 곱한다. V를 복원하는 행렬은 잠재값을 가중치에 따라 합친 뒤 한 번만 곱한다."
 formula={String.raw`q^\top(W_Kc_t)=(W_K^\top q)^\top c_t,\qquad \sum_t a_t(W_Vc_t)=W_V\left(\sum_t a_tc_t\right)`}
 annotatedFormula={String.raw`\underbrace{(W_K^\top q)^\top}_{\text{변환한 질문의 전치}}\;\underbrace{c_t}_{\text{저장한 잠재값}},\qquad \underbrace{W_V}_{\text{출력 변환}}\;\underbrace{\left(\sum_t a_tc_t\right)}_{\text{먼저 합친 잠재값}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{(W_K^\top q)^\top}_{\text{변환한 질문의 전치}}\;\underbrace{c_t}_{\text{저장한 잠재값}},\\[12pt]\underbrace{W_V}_{\text{출력 변환}}\;\underbrace{\left(\sum_t a_tc_t\right)}_{\text{먼저 합친 잠재값}}\end{gathered}`}
 operations={[{expression:String.raw`W_K^\top q`,annotation:["K 복원 행렬을 현재 질문에 옮기면","이 사례의 변환 질문은 0이 된다."]},{expression:String.raw`\sum_t a_tc_t`,annotation:["비율 1/4로 1·2·3·4를 합치면","2.5가 된다."]},{expression:String.raw`W_V(2.5)`,annotation:["합친 값에 (1,2)를 한 번 적용하면","원래 출력 (2.5,5)를 얻는다."]}]}
 terms={[{symbol:"q",name:"현재 질문",description:"본 사례의 첫 Q head 벡터 (1,0)이다."},{symbol:"c_t",name:"위치별 latent",description:"K와 V를 만드는 작은 공통 표현이며 여기서는 1·2·3·4다."},{symbol:"W_K",name:"K를 만드는 행렬",description:"본문의 W_UK 역할이며 이 사례에서는 열벡터 (0,1)이다."},{symbol:"W_V",name:"V를 만드는 행렬",description:"본문의 W_UV 역할이며 이 사례에서는 열벡터 (1,2)다."},{symbol:"a_t",name:"읽을 비율",description:"점수로 정한 attention weight이며 이 사례에서는 모두 1/4이다."}]}
 assumptions={["위치마다 같은 선형 W_K·W_V를 쓰며, 이 식에는 위치 회전을 넣지 않았다.","임의의 K/V가 숫자 하나로 압축된다는 주장이 아니다. 이 사례는 처음부터 해당 행렬로 만들 수 있게 정했다.","실제 MLA의 위치 관련 key는 별도 경로를 탄다. 출력·query 변환과 kernel의 실제 비용은 남는다."]}
 interpretation="원문 식 (9)~(11)의 선형 경로에 사례를 적용한 결과다. 모든 과거 위치의 전체 K/V를 매번 복원해야 한다는 결론은 나오지 않는다." /><div id="mla-absorption" className="mt-8 scroll-mt-20"><CitationBlock source="DeepSeek-V2 v5 · after equation (11)" citeKey={1} href="https://arxiv.org/html/2405.04434v5#S2.SS1.SSS2"><q>can be absorbed</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>원문이 설명한 행렬 흡수를 같은 작은 사례에서 풀어 쓴 것이다. 이렇게 재배치한다고 모든 입력의 attention 연산량이 GQA와 같아진다는 뜻은 아니다.</p></div></div></section>

<section id="position-key" data-calculation-explained data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">20. 위치 회전용 기록이 따로 남는 까닭</h2><PositionKeyPathViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>19절의 계산에는 위치 정보가 없었다. 실제 attention은 내용뿐 아니라 위치 차이도 구별해야 하는데, 여기에 위치를 넣고도 K 변환을 질문 쪽으로 옮길 수 있을까?</p><p>벡터를 위치에 따라 돌리는 RoPE를 앞의 K 경로에 그대로 섞으면 위치마다 다른 회전 행렬이 끼어든다. 행렬 곱은 일반적으로 순서를 바꿀 수 없어서, 한 번 정한 query 변환에 전부 흡수하기가 어려워진다.</p><p>그림의 작은 숫자가 이 문제를 보여 준다. K 변환 (0,1)을 위치마다 0도, 90도, 180도, 270도 돌리면 (0,1), (-1,0), (0,-1), (1,0)이 되고, 질문 (1,0)과 곱한 값은 0, -1, 0, 1이다. 19절에서는 c 앞에 곱할 값이 0 하나였지만 이제는 위치마다 달라 값 하나로 미리 계산해 둘 수 없다. (가정)</p><p>DeepSeek-V2 §2.1.3은 위치 회전용 key를 내용 latent와 나눈 경로에 둔다. 내용 쪽은 19절처럼 흡수하고 회전이 필요한 쪽만 따로 계산하는 구조다. 대신 저장할 숫자가 늘어서, Table 1의 MLA cache 원소 수는 층마다 latent 폭 dc와 별도 위치 key 폭 dR을 더한 (dc+dR)L이 된다. c만 세는 계산보다 크다.</p><p>우리 toy에서 latent 폭 1에 더해 위치 key 숫자 1개를 따로 둔다면, 한 위치에 (1+1)×2=4byte, 네 위치에 16byte다. 위치 key를 뺀 8byte와는 구별해야 한다. 실제 DeepSeek의 폭이나 성능이 아니라 식을 적용해 본 예다. (가정)</p><p>정리하면 작은 표현의 실제 크기는 내용 latent만으로는 셀 수 없다. 18절의 8byte는 위치 key를 뺀 값이고, 21절에서 층마다 512개가 아니라 576개를 세는 까닭도 같다.</p></div><div id="mla-position" className="mt-8 scroll-mt-20"><CitationBlock source="DeepSeek-V2 v5 · §2.1.3 and Table 1" citeKey={1} href="https://arxiv.org/html/2405.04434v5#S2.SS1.SSS3"><q>Decoupled Rotary Position Embedding</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>내용 latent와 위치 key를 분리하는 원문 경로다. 추가로 저장하는 항까지 넣어야 작은 표현이 실제로 차지하는 용량을 비교할 수 있다.</p></div></div></section>

<section id="parallel-budget" data-calculation-explained data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">21. GPU 한 장의 몫과 모델 전체의 양</h2><TpKvPlacementViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>tensor parallel처럼 여러 GPU가 head를 나눠 가지면 GPU 한 장이 맡은 KV head를 세야 한다. KV head보다 GPU가 많아 일부 head를 복제하는 구현이라면 전체 byte를 GPU 수로 그냥 나눠서는 틀린다. 층을 나누는 pipeline parallel에서는 맡은 층 수를 센다.</p>
<p>vLLM의 GQA attention은 KV head 수가 TP 크기 이상이면 head를 나누고, 그보다 적으면 같은 head를 여러 rank에 복제한다. 16절의 Qwen3.6-27B full attention층은 KV head가 4개라서 TP4까지는 rank마다 다른 head를 들지만, TP8에서는 두 rank가 같은 head를 함께 든다.</p>
<p>MLA는 나눌 head가 처음부터 하나다. 19절의 흡수를 거치면 모든 query head가 latent 512개와 위치 key 64개, 합쳐 576개 숫자를 KV head 하나처럼 함께 읽는다. vLLM도 MLA 층의 cache를 KV head 1개, 폭 576으로 등록한다.</p>
<p>그래서 TP rank마다 같은 latent 기록이 통째로 복제된다. GPU를 8장 쓰면 가중치는 8로 나뉘지만, MLA KV를 몇 token 담을 수 있는지는 GPU 한 장의 남은 공간이 정한다.</p><p>Kimi K2.5와 DeepSeek-V3 계열은 61층이다. BF16 cache라면 토큰당 61층 × 576개 × 2byte = 70,272byte, 약 68.6KiB다. 20만 token 요청 하나면 약 14GB인데, 이 14GB가 rank마다 똑같이 놓인다. (계산)</p></div>
<CalculationWalkthrough
 title="MLA KV를 rank 단위로 센다"
 question="Kimi K2.5 요청 하나의 20만 token KV는 GPU 한 장에 얼마나 놓일까?"
 scope="BF16 latent cache, 61층, TP8, DCP 없음. block padding과 FP8 scale은 넣지 않은 논리 용량이다."
 steps={[
  {label:"층마다 남기는 폭",expression:"512 + 64",result:"576개",reason:"내용 latent와 분리된 위치 key를 함께 저장한다(20절)."},
  {label:"모든 층에 더하기",expression:"61 × 576",result:"35,136개",reason:"61층이 모두 MLA라서 같은 폭을 층 수만큼 되풀이한다."},
  {label:"byte로 바꾸기",expression:"35,136 × 2byte",result:"70,272byte ≈ 68.6KiB",reason:"BF16 숫자 하나가 2byte다."},
  {label:"요청 길이 곱하기",expression:"70,272byte × 200,000",result:"약 14.1GB",reason:"KV는 token을 처리할 때마다 한 줄씩 늘어난다."},
  {label:"GPU 한 장의 몫",expression:"KV head 1개 → 8로 나눌 수 없음",result:"장마다 약 14.1GB",reason:"GQA처럼 head 축으로 나눌 수 없어 8장이 같은 14.1GB를 든다."},
 ]}
 conclusion="TP8로 가중치를 8분의 1로 나눠도 MLA KV는 장마다 약 14.1GB다. 8장을 합친 공간이 아니라 한 장에 남은 공간과 비교해야 한다."
 caveats={["FP8 KV는 숫자당 1byte라 절반이 되지만 scale과 정렬 공간이 붙을 수 있다.","decode context parallel을 켜면 token 축으로 나뉘어 이 결론이 바뀐다."]}
/>
<DcpCapacitySpeedViz />
<div className="prose prose-neutral max-w-none dark:prose-invert"><p>8×RTX PRO 6000에서 Kimi K2.5를 돌린 커뮤니티 기록(rtx6kpro 위키, 현장 경험)도 같은 모양이다. BF16 KV에 DCP 없이 잡히는 용량이 약 19만 token이라 200K 요청 하나도 다 담지 못한다(19만 ÷ 20만 = 0.95개).</p>
<p>FP8 KV로 바꾸면 DCP 없이 약 44.9만 token이 된다. 같은 FP8 KV에 DCP 8을 켜고 gpu-util을 0.93으로 두면 3,621,504 token으로, 200K 문맥 에이전트 약 18개를 동시에 담는 크기다. (계산) 다만 DCP와 gpu-util이 함께 바뀐 비교라서 늘어난 양 전부를 DCP만의 몫으로 읽지는 않는다.</p>
<p>여기서 gpu-util은 vLLM의 <code>--gpu-memory-utilization</code>을 줄여 쓴 말로, GPU 메모리 가운데 vLLM이 쓸 수 있는 상한 비율이다. 이 예산에서 가중치와 계산 중 최대 사용량을 뺀 나머지가 KV 자리라서, 값을 올리면 token을 더 담는 대신 예상 밖의 메모리 사용을 받아 줄 여유가 줄어든다. 계산식과 숫자 예는 <Link to="/cs/ai/inference-runtime-anatomy#memory-plan">추론 런타임 글의 메모리 계획 절</Link>에서 볼 수 있다.</p>
<p>DCP(decode context parallel)는 같은 latent를 든 rank들이 token 축을 나눠 갖게 하는 설정이다. rank마다 자기 몫의 token으로 부분 attention을 계산하고 층마다 그 결과를 합친다. 부분 결과를 합치는 원리는 <Link to="/cs/ai/tensor-and-pipeline-parallel-inference#sequence-context-parallel">context parallel</Link>과 같다.</p>
<p>대가도 있다. 같은 위키에서 단일 요청 속도는 BF16 DCP1의 90 tok/s에서 FP8 DCP8의 65 tok/s로 내려간다. FP8 DCP1이 79 tok/s이니 DCP만의 몫은 79→65다. 거꾸로 DCP 없이 150K 문맥에서는 6~7 tok/s까지 무너졌다는 보고가 있다.</p>
<p>vLLM에는 DCP를 켰을 때 출력이 어긋나는 drift 버그(vllm#41623)가 2026-11-03 기준으로 열려 있다. 위키 수치도 디스코드 대화를 정리한 것이라 장비 조건이 일부 빠져 있다. rank별 배치와 용량 계산 전체는 <Link to="/cs/ai/mla-kv-replication-and-decode-context-parallel">MLA KV 복제와 decode context parallel 글</Link>에서 이어 간다.</p>
<p>구조마다 답이 다르다. GQA는 head 축으로 나뉘지만 MLA는 token 축으로 나눠야 복제가 사라진다. Qwen3.6의 linear attention층은 요청마다 고정 크기 state를 두고, vLLM은 그 state를 value head 축으로 나눈다(<Link to="/cs/ai/qwen36-hybrid-runtime#hybrid-runtime">hybrid runtime 글</Link>). sliding window층에서는 창 길이가 보존량의 상한이 된다.</p>
<p>가중치를 작은 숫자로 저장하는 weight quantization은 먼저 차지하는 고정 용량을 줄여 KV에 남길 예산을 바꾼다. KV의 원소당 byte를 정하는 것은 따로 있는 cache dtype이다. 설정 이름이 같아도 scale·정렬 공간이 더 드는지 확인해야 한다.</p><p>이 글의 48·64byte와 모델별 계산은 분할과 padding이 없는 논리 용량이므로, 실제 장비에서는 rank별 KV spec과 block 수를 확인해야 한다. 예산이 같으면 토큰당 저장량이 작을수록 담을 수 있는 token이 늘지만, 마지막 block의 빈칸까지 공짜가 되지는 않는다.</p></div><CodeViewButton label="vLLM: KV head가 TP보다 적으면 복제" onClick={() => sidebar.navigate("vllm-gqa-tp-replicate", codeRefs["vllm-gqa-tp-replicate"])} /><CodeViewButton label="vLLM: MLA cache는 KV head 1개·폭 576" onClick={() => sidebar.navigate("vllm-mla-single-kv-head", codeRefs["vllm-mla-single-kv-head"])} /></section>

<section id="capacity-bandwidth" data-calculation-explained data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">22. 저장이 4분의 1이면 시간도 그럴까?</h2><CapacityBandwidthViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>KV를 4분의 1로 줄이면 실행도 네 배 빨라질까? 줄어드는 것이 공간인지 전송인지부터 갈라 보자.</p><p>고정된 공간에 기록을 더 많이 담는 것이 capacity saving이다. 같은 기록이 100MB에서 25MB로 줄면 100MB 공간에 네 벌이 들어가니 이쪽은 정말 4배다. 한 실행이 메모리에서 가져오는 byte를 줄이는 것은 bandwidth saving이다.</p><p>전송에는 다른 항이 함께 들어 있다. 한 실행이 가중치 100MB와 KV 100MB를 읽는다고 하자. KV만 25MB로 줄이면 총전송은 200→125MB, 비율은 0.625다. 같은 유효 대역폭에서 전송 시간만 지배한다는 조건을 더해도 전체 시간의 예상 비율은 0.25가 아니라 0.625다. (가정)</p><p>0.25가 되려면 분모와 분자에 가중치가 없어야 한다. 게다가 실제 시간에는 기록뿐 아니라 가중치 읽기·계산·GPU 사이 통신·실행 준비까지 들어간다. KV와 무관한 시간이 더 있으면 비율은 0.625보다 1에 더 가까워진다.</p><p>GQA의 작은 head 축과 MLA의 작은 표현은 저장 비용과 읽기 비용을 바꿀 수 있다. 어느 쪽이 얼마나 빠른지는 실제 읽은 byte·연산 경로·batch·문맥 길이를 함께 재야 알 수 있고, 저장 byte를 줄였다는 것만으로 일정한 배수의 속도가 보장되지는 않는다.</p></div></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">23. 다시 써도 되는지, 실제로 얼마인지</h2><ShortExplainer spec={KV_CHECK_SHORT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>과거 KV는 같은 모델과 앞부분·위치 조건에서 만든 계산 상태다. 중간 입력이 달라지거나 위치 처리 조건이 바뀌었다면 기존 기록을 그대로 써도 되는지 다시 확인해야 한다. 여러 갈래 생성이나 추측 실행에서는 기록의 소유와 확정 범위까지 관리해야 한다.</p><p>모든 층을 같은 head 수로 곱해도 되는지, local 기록을 실제로 회수하는지, 공통 변환을 쓴 K/V의 최종 텐서까지 같은지도 확인할 거리다. 작은 배열에서 익힌 저장 수명과 byte 계산을 실제 코드의 write 지점까지 따라가는 까닭이 여기에 있다.</p></div><ContentBoundary article="kv-cache-fundamentals" /></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">24. 값을 바꾸면 어떻게 될까</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Q head가 4개라서 eager 계산용 K/V를 4head로 펼쳤다. 다음 실행까지 남는 cache도 128byte로 바뀔까? (답: 11절)</p><p>K=(0,c), V=(c,2c)인 네 기록을 c=1·2·3·4로 저장했다. 출력 (2.5,5)를 얻으려면 K/V를 모두 먼저 복원해야 할까? (답: 19절)</p><p>가중치 100MB와 KV 100MB 중 KV만 25MB로 줄였다. 대역폭이 같다고 실행 전체가 네 배 빨라진다고 말할 수 있을까? (답: 22절)</p></div></section>
<KVCacheSeriesMapReturn current="fundamentals" />
</div><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{transformers:kvCacheFundamentalsTree,vllm:kvCacheFundamentalsVllmTree}} projectMetas={{transformers:{id:"transformers",label:"Transformers v5.15.0 · 고정 모델 config",badgeClass:"bg-yellow-500/10 border-yellow-500 text-yellow-700"},vllm:{id:"vllm",label:"vLLM main 4c45411 · 2026-11-03",badgeClass:"bg-sky-500/10 border-sky-500 text-sky-700"}}} /></>;
}
