import FactorStructureViz from "@/components/articles/factor-structure-viz";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import PaperReading from "./research-audit-sources/PaperReading";
import { codeRefs, fileTrees, projectMetas } from "./research-audit-sources/codeRefs";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EP_CONTRACT_HEAD, EP_LIMITS_HEAD, EP_LOAD_HEAD, EP_NAMES_HEAD, EP_NEED_HEAD, EP_SOURCE_HEAD } from "./expert-parallelism-moe-systems/viz/heads.shorts";
import ExpertRouteCaseViz from "./expert-parallelism-moe-systems/viz/ExpertRouteCaseViz";
import ExpertParallelismMoeSystemsViz from "./expert-parallelism-moe-systems/viz/ExpertParallelismMoeSystemsViz";
import DispatchLayoutViz from "./expert-parallelism-moe-systems/viz/DispatchLayoutViz";
import OverlapTimelineViz from "./expert-parallelism-moe-systems/viz/OverlapTimelineViz";
import NodeVisitViz from "./expert-parallelism-moe-systems/viz/NodeVisitViz";
import {
  ParallelExecutionMapReturn,
  ParallelExecutionSeriesLocator,
} from "./shared/ParallelExecutionSeriesLocator";

export default function Article(){
  const sidebar=useCodeSidebar();
  return <div className="space-y-16">
    <ParallelExecutionSeriesLocator current="experts" />
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1 · 선택한 계산기가 다른 GPU에 있으면 입력을 옮겨야 한다</h2>
      <ExpertParallelismMoeSystemsViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">64개 expert를 GPU 8개에 8개씩 나눠 놓았다고 해 보자. GPU 0의 token 37이 expert 13과 42를 고르면, 두 expert가 있는 GPU 1과 5로 값을 보냈다가 결과를 돌려받아 합쳐야 한다.</p>
        <p className="leading-8">Expert 수를 늘려 모델의 저장 능력을 키워도 이 왕복이 계산보다 오래 걸리면 기다림만 커진다. token 37의 이동에서 출발해, 같은 경로를 2048개로 늘렸을 때의 바이트와 부하 쏠림, 최신 DeepEP API까지 따라가 보자.</p>
        <h3>그림을 보기 전에 결과를 먼저 예상해 보자</h3>
        <ol>
          <li>Expert 13과 42가 원격 GPU에 있어도 token 37의 hidden vector는 한 번만 보내면 될까?</li>
          <li>폭 4096의 FP16 입력과 같은 폭의 결과를 두 expert와 왕복하면 payload는 32KiB일까?</li>
          <li>평균 전송량이 같으면 hot expert가 생겨도 layer 완료 시간은 같을까?</li>
        </ol>
        <p>
          <strong>예</strong>라고 답할 것은 둘째뿐이다. 두 목적지에 8KiB씩 보내고 같은 크기로
          돌려받기 때문인데, 실제 완료 시간은 평균 byte만이 아니라 가장 늦은
          GPU에도 달려 있다.
        </p>
      </div>
      <ContentBoundary article="expert-parallelism-moe-systems" />
      <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">작업과 목적지가 정해졌으니, 입출력과 완료 조건부터 확인하자.</p>
    </section>
    <section id="black-box" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2 · 입력과 전문가 번호, 가중치를 받아 결합한 결과를 돌려준다</h2>
      <ShortExplainer spec={EP_CONTRACT_HEAD} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">입력은 token마다의 hidden vector와 top-k expert 번호, 결합 가중치이고, 출력은 고른 expert들이 계산한 결과의 가중합이다. 장치 배치를 바꾸기 전과 후를 비교하려면 expert weight와 routing이 그대로여야 한다.</p>
        <p className="leading-8">여기서는 은닉 차원 4096, FP16, 상위 2개 선택을 가정한다. 전문가 내부의 계산과 라우터 학습은 <Link to="/cs/ai/mixture-of-experts">MoE 구조</Link>와 <Link to="/cs/ai/moe-routing-and-load-balancing">라우팅과 부하 분산</Link>에서 다룬다. 여기서는 배정이 끝난 토큰이 장치 사이를 어떻게 오가는지 살핀다.</p>
      </div>

      <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">결과의 계약을 정했으니 이제 token 하나의 바이트를 셀 차례다.</p>
    </section>
    <section id="case" data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3 · 토큰 37의 입력 8192바이트를 두 곳에 각각 보낸다</h2>
      <ExpertRouteCaseViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">4096개 값 × 2B = 8192B, 곧 8KiB다. Expert 13과 42가 서로 다른 GPU에 있으니 token 37의 입력은 8KiB씩 모두 16KiB가 움직이고, 결과 폭이 같다면 돌아오는 값도 합계 16KiB다.</p>
        <p className="leading-8">가령 결합 가중치가 0.25와 0.75라면 같은 출력 좌표에서 0.25×y₁₃+0.75×y₄₂를 구해야 하니, 두 결과가 모두 도착하기 전에는 결합이 끝나지 않는다. 이 token의 왕복 32KiB는 header·routing metadata를 뺀 유효 데이터다.</p>
      </div>
<NumericPath title="token 37의 왕복" steps={[{"label": "GPU 0", "value": "8KiB 입력", "detail": "expert 13·42를 선택"}, {"label": "Dispatch", "value": "GPU 1과 5로 각각 전송", "detail": "논리 payload 합계 16KiB"}, {"label": "Expert 계산", "value": "각각 8KiB 출력", "detail": "weight가 있는 장치에서 계산"}, {"label": "Combine", "value": "GPU 0에서 가중합", "detail": "둘의 완료를 확인한 뒤 결합"}]} />
      <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">token 하나에 왕복 둘이 필요하다는 것까지 셌다. 다음은 장치 사이의 순서다.</p>
    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4 · 입력을 보내고 결과를 원래 위치로 돌려놓는다</h2>
      <DispatchLayoutViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">GPU g에 expert 8g부터 8g+7까지 두면 expert 번호를 8로 나눈 몫이 목적 GPU다. 13은 1, 42는 5가 된다. Dispatch는 목적지별로 입력을 모으고, 도착한 입력을 expert별 연속 구간으로 놓는다.</p>
        <p className="leading-8">각 expert가 자기 구간을 계산하면 combine이 결과를 원래 token 위치로 돌려보낸다. 입력 순서를 섞었다면 원래 위치를 되찾을 metadata가 있어야 하며, 잘못된 handle을 재사용하면 바이트 수가 맞아도 다른 token의 결과가 합쳐질 수 있다.</p>
      </div>
      <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">값과 함께 돌아갈 위치도 옮겨야 한다. 그렇다면 이 비용은 왜 생길까?</p>
    </section>
    <section id="need" data-teach-level="2" className="scroll-mt-20">
      <span id="problem" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">5 · 가중치를 나눠 절약한 메모리와 토큰 이동량을 함께 계산한다</h2>
      <ShortExplainer spec={EP_NEED_HEAD} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">폭 4096, 중간 폭 11008인 expert의 행렬 3개를 FP16으로 저장하면 약 258MiB이고, 64개면 16.125GiB라 8개 GPU에 나누면 장당 2.016GiB쯤 된다. 다만 이 계산은 expert weight만 센 것이어서 attention과 runtime 공간은 따로다.</p>
        <p className="leading-8">weight를 모두 복제하는 대신 입력을 움직이면 저장 부담은 줄지만, 고른 expert가 원격에 있을 때마다 통신이 생긴다. 같은 GPU나 node의 expert로 제한하면 이동이 줄어드는 대신 router의 선택 자유와 품질, 부하 쏠림까지 바뀐다.</p>
      </div>

      <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">저장을 아낀 대가가 입력 이동이었다. 이제 병렬화의 역할을 이름으로 나눠 보자.</p>
    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <span id="sharding" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">6 · 전문가 병렬화는 전문가를 여러 장치에 나눠 배치한다</h2>
      <ShortExplainer spec={EP_NAMES_HEAD} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">expert를 장치에 나눠 놓는 방식이 expert parallelism이다. Expert 하나가 너무 크면 그 안의 행렬을 tensor parallel로 다시 나눌 수 있고, data parallel은 다른 입력을 처리하는 복제 실행의 축이다. 실제 배치는 이 축들을 섞으므로 EP와 DP 숫자를 무조건 곱해 GPU 수로 읽어서는 안 된다.</p>
        <p className="leading-8">목적지마다 다른 입력을 보내는 교환은 all-to-all이라 부른다. MoE의 실제 payload는 routing에 따라 크기가 달라지고, 라이브러리가 이를 고정 collective 한 번으로만 구현해야 하는 것도 아니다. 물리 전송은 expert 배치와 node 연결 방식이 정한다.</p>
      </div>

      <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">배치와 교환에 이름이 붙었으니, 같은 token 경로를 2048개로 늘려 계산해 보자.</p>
    </section>
    <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
      <span id="all-to-all" className="scroll-mt-20" />
      <span id="bottleneck" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">7 · 평균 바이트와 가장 늦은 GPU를 함께 본다</h2>
      <ShortExplainer spec={EP_LOAD_HEAD} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">GPU마다 2048개 token을 처리하면 dispatch의 논리 payload는 2048×2×4096×2B=32MiB이고 combine까지 64MiB다. 균등 배정에서 1/8이 로컬이라고 가정하면 remote 왕복의 기대값은 56MiB인데, 이 값은 실제 routing count와 node별 전송 공유로 검증해야 한다.</p>
        <p className="leading-8">56MiB를 가정한 유효 단방향 50GB/s로 나누면 1.174ms이고, 450GB/s라면 약 0.130ms다. 양방향 합산 peak를 단방향 수치 자리에 넣어서는 안 된다. FP8(1byte) dispatch와 BF16(2byte) combine처럼 바이트가 다른 경우도 있어서 scale·metadata까지 따로 세야 한다.</p>
        <p className="leading-8">균형이면 GPU 하나가 expert 입력 4096개를 받는다. 세 행렬의 연산은 입력 하나당 6×4096×11008 FLOP이라 합계가 약 1.108TFLOP이고, 가정한 유효 600TFLOP/s로는 약 1.847ms가 걸린다. 가장 바쁜 GPU가 1.75배를 받으면 그 계산만 약 3.232ms로 늘어난다.</p>
      </div>
      <OverlapTimelineViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">한 token의 dispatch→계산→combine은 순서가 정해진 의존 관계다. 여러 chunk의 다른 단계를 겹치면 처리량은 좋아질 수 있지만 통신도 SM과 메모리 자원을 쓰므로, 두 시간의 max는 이상적인 겹침의 하한일 뿐 실제 layer 완료 시간을 보장하지 않는다.</p>
      </div>
<FactorStructureViz
  eyebrow="2048개 token의 왕복"
  title="token 수·두 목적지·hidden 폭·원소 byte를 곱하면 이동량이 보인다"
  description="작은 칸은 각 축이 반복된다는 뜻이다. 실제 2048개와 4096개 칸은 화면 폭에 맞춰 줄여 그렸으며 정확한 수는 오른쪽에 적었다."
  factors={[
    {label:"GPU 한 장의 token",value:"2048",detail:"이 token 묶음 전체를 보낸다.",marks:8},
    {label:"token마다 목적지",value:"2 experts",detail:"top-2라 입력 복사본이 두 개다.",marks:2},
    {label:"입력 한 벌의 숫자",value:"4096",detail:"expert 하나가 받을 hidden 폭이다.",marks:8},
    {label:"숫자 하나",value:"2 B",detail:"FP16 한 원소의 논리 크기다.",marks:2,accent:true},
  ]}
  equation="2048 token × 2 expert × 4096원소 × 2B = 32MiB dispatch"
  result="왕복 64MiB · 균형이면 입력 4096개/GPU"
  note="GPU 8개에 균등하다는 가정에서 로컬 1/8을 빼면 원격 왕복 기대값은 56MiB다. 실제 routing이 쏠리면 가장 바쁜 GPU의 입력 칸이 늘어난다."
/>

<ExplainedFormula question={"8개 GPU 중 한 장이 이 layer에서 보내는 바이트는 얼마인가?"} idea={"token마다 expert 입력 top-k개를 만들어 보내고 계산 뒤 같은 폭의 결과를 받는다. 로컬 복사본은 외부 link 전송량에서 뺀다."} formula={"B_{logical}=2mkdb,\\qquad E[B_{remote}]=2mkdb(1-1/G)"} annotatedFormula={"B_{logical}=\\underbrace{2}_{\\text{보내기와 되돌리기}}\\underbrace{m k}_{\\text{expert 입력 수}}\\underbrace{d b}_{\\text{입력 하나의 바이트}}"} mobileFormula={String.raw`\begin{gathered}B_{logical}=\\[8pt]\underbrace{2}_{\substack{\text{보내기와}\\[2pt]\text{되돌리기}}}\;\underbrace{m k}_{\substack{\text{expert}\\[2pt]\text{입력 수}}}\;\underbrace{d b}_{\substack{\text{입력 하나의}\\[2pt]\text{바이트}}}\end{gathered}`} operations={[{"expression": "mk", "annotation": ["2048개 token마다 expert 두 개를 배정한다."]}, {"expression": "db", "annotation": ["hidden 4096개 × 원소당 2B = 8192B다."]}, {"expression": "1-1/G", "annotation": ["균등 배정을 가정하고 8개 중 다른 GPU 7개의 몫만 센다."]}]} terms={[{"symbol": "m,k", "name": "token과 선택 수", "description": "GPU당 2048개이며 top-2다."}, {"symbol": "d,b", "name": "폭과 저장 단위", "description": "4096개와 FP16 2바이트다."}, {"symbol": "G", "name": "GPU 수", "description": "expert 8개씩을 가진 GPU 8개다."}]} assumptions={["균등 routing을 가정한 기대값이다.", "서로 다른 expert에 보내는 논리 복사본 기준이라 node별 전송 공유·압축·padding·metadata는 따로다."]} interpretation={"논리 왕복 64MiB, 기대 remote 왕복 56MiB다. 가정한 유효 50GB/s로 나누면 약 1.174ms이고, 고정 지연과 경합은 여기에 더 붙는다."} />
<AlgorithmBlock title={"한 token의 두 목적지를 보존해 결과를 합친다 (의사코드)"} input={["token 37의 x: FP16 원소 4096개=8KiB", "expert=[13,42], weight=[.25,.75], expert당 GPU=floor(expert/8)"]} steps={[{"code": "for (e, w) in [(13,.25), (42,.75)]: dispatch(token=37, expert=e, payload=x)", "note": "GPU 1과 GPU 5에 같은 입력을 보내되 expert 식별자도 함께 남긴다."}, {"code": "on destination GPU: y_e = expert_FFN[e](x)", "note": "목적 GPU 안에서도 고른 expert의 weight를 써야 한다."}, {"code": "return_to_origin(token=37, expert=e, payload=y_e)", "note": "돌아온 결과를 원래 token에 잇는다."}, {"code": "wait until both y_13 and y_42 arrive; y = .25*y_13 + .75*y_42", "note": "한 경로가 늦으면 결합도 늦게 끝난다."}]} output={"폭 4096인 결과 y. 두 입력과 두 반환의 논리 payload는 32KiB이며 metadata는 뺀 값이다."} />
      <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">평균 전송량과 끝을 늦추는 부하는 따로 봐야 한다. 다음은 실제 API가 정하는 수신 개수의 계약이다.</p>
    </section>
    <section id="source" data-teach-level="5" className="scroll-mt-20">
      <span id="evidence" className="scroll-mt-20" />
      <span id="paper-deepep" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">8 · EPBuffer는 배정 결과와 유효 수신 범위를 함께 전달한다</h2>
      <ShortExplainer spec={EP_SOURCE_HEAD} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">2026-09-30 commit 93eb6eb의 DeepEP V2.5는 학습·prefill·decode에 공통 EPBuffer의 dispatch/combine API를 내놓는다. do_cpu_sync=True면 CPU에서 정확한 수신 개수를 얻고, False면 정해 둔 용량 안에서 GPU의 유효 수신 범위를 기준으로 계산해야 한다.</p>
        <p className="leading-8">token 37의 새 top-2가 [13,42]에서 [14,42]로 바뀌면 목적 GPU가 같아도 expert별 구간은 달라지므로, decode라는 이유만으로 옛 routing handle을 재사용할 수는 없다. 원문을 열어 topk_idx·handle·count가 실제 입력과 출력에서 어떻게 이어지는지 확인해 보자.</p>
      </div>
<CodeViewButton label="공식 소스 · EPBuffer.dispatch" onClick={() => sidebar.open("dispatch", codeRefs.dispatch)} /><SourceApplication source={"DeepEP V2.5의 handle 계약"} excerpt={"A new routing decision needs a fresh dispatch"} application={"token 37의 expert가 13에서 14로 바뀌면 목적 GPU가 같아도 새 배정으로 dispatch해야 한다."} /><CitationBlock source={"DeepEP V2.5의 handle 계약"} citeKey={2} href={"https://github.com/deepseek-ai/DeepEP/blob/93eb6eb238127e96c6d7a4a625a6dad158348509/README.md"}>2026-10-04에 고정한 공식 원문이다.</CitationBlock><PaperReading id="paper-deepep-current" title={"DeepEP V2.5 · 93eb6eb"} href={"https://github.com/deepseek-ai/DeepEP/blob/93eb6eb238127e96c6d7a4a625a6dad158348509/README.md"} problem={"크기와 지연 조건이 다른 MoE 교환"} idea={"공통 EPBuffer, count·완료·통신 자원 계약"} assumption={"모든 rank의 공통 용량과 지원 topology·dependency version"} experiment={"이 글에서는 공식 API와 README를 대조했으며 GPU benchmark는 수행하지 않음"} boundary={"V1의 normal/low-latency API와 zero-SM 설명을 이 commit에 일반화하지 않는다."} />
      <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">바이트 배열의 유효 범위를 코드로 확인했으니, 이전 버전·routing 제한과 견줘 보자.</p>
    </section>
    <section id="comparison" data-teach-level="6" className="scroll-mt-20">
      <span id="locality" className="scroll-mt-20" />
      <span id="paper-gshard" className="scroll-mt-20" />
      <span id="paper-switch" className="scroll-mt-20" />
      <span id="paper-deepspeed-moe" className="scroll-mt-20" />
      <span id="paper-deepseek-v3" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">9 · 전송을 공유할 때와 전문가를 복제할 때 달라지는 비용</h2>
      <NodeVisitViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">8개 node에 top-8을 독립 균등 배정한다고 단순화하면 방문 node의 기대 개수는 8×(1−(7/8)⁸)≈5.251이다. 같은 node의 expert들이 입력 하나를 나눠 쓸 수 있다면 node 사이 입력 복사 수가 expert 수 8보다 적어질 수 있다. 선택을 node 4개 이내로 묶으면 이 상한도 줄지만, 품질이 같은지는 따로 검증해야 한다.</p>
        <p className="leading-8">뜨거운 expert를 복제하면 입력을 다른 GPU로 나눠 보낼 수 있으나, weight 메모리와 복제 계획, 학습 때의 weight·gradient 일치 비용이 따라붙는다. capacity를 넘긴 token을 버리는 방식은 계산 대상 자체를 바꾸므로 같은 뜻의 최적화가 아니다. Factor 2라는 숫자만 보고 실제 buffer 절반이 늘 padding이라고 단정할 수도 없다.</p>
        <p className="leading-8">최신 V2.5 README는 EP dispatch/combine에 SM이 필요하며 zero-SM RDMA EP는 지원하지 않는다고 못 박는다. 1.847ms 계산과 통신을 겹치는 설계에서도 통신에 떼어 준 SM이 계산 자원을 깎는지 확인해야 한다. 실제 시간을 정하는 것은 새 이름이 아니라 이 자원 분배다.</p>
      </div>
      <span id="all2all-backends" className="scroll-mt-20" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">교환 라이브러리를 고르기 전에 GPU 사이 연결부터 본다. DeepEP README는 node 안 통신에 NVLink를 쓴다고 적었고, 메인테이너는 issue #216에서 low-latency mode는 아니지만 normal mode에는 NVLink가 필수라고 답했다.</p>
        <p className="leading-8">NVLink 없이 PCIe로만 이어진 8장 서버에서 DeepEP 초기화가 peer access 오류로 실패한다는 보고(#584)도 아직 열려 있다. 그래서 RTX PRO 6000 같은 PCIe node에서는 DeepEP normal mode가 선택지에서 먼저 빠진다.</p>
        <p className="leading-8">vLLM v0.32.0의 다른 backend도 형편이 비슷해서, pplx나 naive를 지정하면 경고를 남기고 allgather_reducescatter로 바꿔 버린다. 이 기본 backend는 어떤 EP·DP 조합에서도 돌지만 token hidden state를 모든 rank에 모으기 때문에 traffic이 DP 크기에 비례해 늘어난다.</p>
        <p className="leading-8">여러 node에 expert를 펼치는 wide-EP의 기준 가이드인 llm-d v1.0.0은 H200과 B200 클러스터에서 deepep_v2와 all-to-all RDMA 조합만 검증했다. PCIe와 RoCE로 된 node에서 node 간 wide-EP를 돌린 공개 사례는 성공도 실패도 찾지 못했다.</p>
      </div>
      <TermBreakdown
        title="vLLM v0.32.0 EP all2all backend와 연결 조건"
        description="2026-11-03에 vLLM 문서·코드와 DeepEP issue를 대조한 상태다. 하드웨어에서 직접 돌려 본 결과는 아니다."
        items={[
          { term: "deepep_high_throughput · deepep_v2 (normal)", description: "prefill과 대량 decode용 grouped GEMM 경로다.", example: "llm-d wide-EP 가이드는 32×H200(InfiniBand, GKE RoCE)에서 검증했다.", boundary: "node 안 NVLink가 필수다(DeepEP #216). PCIe 8장에서 init이 실패한다는 보고(#584)가 열려 있다." },
          { term: "deepep_low_latency", description: "decode용 CUDA graph 경로이며 NVSHMEM과 IBGDA를 쓴다.", example: "H800 PCIe에서 돌기는 했지만 allgather보다 느렸다는 보고가 있다(#462).", boundary: "RTX PRO 6000(SM120)에서 동작했다는 보고는 찾지 못했다." },
          { term: "pplx · naive", description: "vLLM에서 제거된 backend다. 지정하면 경고를 낸 뒤 allgather_reducescatter로 바뀐다.", example: "pplx-kernels 자체도 deprecated이며 4090·5090 PCIe에서 실패했다는 보고가 있다.", boundary: "옛 설정 예제를 그대로 쓰면 다른 backend로 돌고 있을 수 있다." },
          { term: "allgather_reducescatter (기본)", description: "NCCL all-gather와 reduce-scatter로 교환한다.", example: "문서 표현으로는 어떤 EP+DP 구성에서도 동작한다.", boundary: "hidden state를 모든 rank에 모으므로 traffic이 DP 크기에 비례한다. node 사이로 넓히면 이 항이 커진다." },
          { term: "flashinfer_nvlink · moonep", description: "multi-node NVLink(MNNVL) 시스템용 교환이다.", example: "GB200 NVL72 같은 rack 급 NVLink 도메인이 전제다.", boundary: "PCIe node에서는 쓸 수 없다." },
        ]}
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">그래서 PCIe node에서 EP와 DP는 node 안의 비교 실험으로만 두고, node를 늘릴 때는 node마다 독립 replica를 두는 것이 현재의 기본값이다. 배치 절차는 <Link to="/cs/ai/parallelism-strategy-and-placement#procedure">parallelism 배치 절차</Link>에 있다.</p>
      </div>
      <div id="paper-deepep-nvlink" className="not-prose my-8 scroll-mt-24">
        <CitationBlock source={"deepseek-ai/DeepEP issue #216 · #584"} citeKey={3} href={"https://github.com/deepseek-ai/DeepEP/issues/216"}>메인테이너 답변 원문은 &quot;For low-latency mode, it is not mandatory. For normal mode, NVLink is a must&quot;다. #584(2026-02-20 등록, 2026-11-03 OPEN 확인)는 부분 CUDA peer access에서 deep_ep.cpp:200 초기화가 실패한다는 보고다.</CitationBlock>
      </div>
<SourceApplication source={"DeepEP V2.5의 통신 자원 경계"} excerpt={"zero-SM RDMA EP is not supported"} application={"통신이 SM을 0개 쓴다고 놓고 600TFLOP/s 계산 상한을 그대로 겹쳐서는 안 된다."} /><CitationBlock source={"DeepEP V2.5의 통신 자원 경계"} citeKey={2} href={"https://github.com/deepseek-ai/DeepEP/blob/93eb6eb238127e96c6d7a4a625a6dad158348509/README.md"}>2026-10-04에 고정한 공식 원문이다.</CitationBlock><PaperReading id="paper-deepseek-reading" title={"DeepSeek-V3 Technical Report"} href={"https://arxiv.org/abs/2412.19437"} problem={"MoE routing과 대규모 교환 비용"} idea={"node 제한 routing과 부하 균형·통신 계산 겹침"} assumption={"해당 모델의 topology·expert 배치와 workload"} experiment={"보고서의 학습·추론 구성에 대한 저자 측정"} boundary={"이 글의 64 expert·8GPU 수치는 설명용이며 V3의 실제 제품 구성을 옮긴 것이 아니다."} />
      <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">제한·복제·겹침이 바꾸는 것은 서로 달랐다. 남은 일은 측정 조건을 고정하는 것이다.</p>
    </section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">10 · 디코딩할 토큰이 적어도 고정 지연은 남는다</h2>
      <ShortExplainer spec={EP_LIMITS_HEAD} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">2048개를 32개 token으로 줄이면 논리 dispatch는 512KiB가 된다. 전송량과 expert 계산은 줄어도 count 교환·launch·동기화의 고정 비용은 같은 비율로 줄지 않는다. 배치가 64분의 1로 줄었다는 사실만으로는 메모리가 병목인지 알 수 없다. 각 단계에 걸린 시간을 따로 확인해야 한다.</p>
        <p className="leading-8">측정 기록에는 모델·routing 분포·dtype·padding과 GPU·node·NIC, 단방향 유효 대역폭, 라이브러리 commit, 평균·p99 완료시간을 남긴다. 평균 균형이 좋아도 순간 hot expert가 꼬리를 늦출 수 있다. 이어서 <Link to="/cs/gpu/gpu-collective-network">집단 통신을 설명한 글</Link>과 <Link to="/cs/ai/serving-benchmark-methodology">추론 서비스의 성능 측정 방법</Link>을 살펴볼 수 있다.</p>
        <p className="leading-8">거꾸로 EP가 이득을 내는 조건도 batch에서 나온다. 동시 요청이 늘면 한 layer가 읽는 expert가 합집합으로 늘고 expert마다 들어오는 token도 늘어 expert 행렬곱(GEMM)이 찬다. batch가 작으면 expert마다 token이 몇 개뿐이라 교환의 고정 비용만 남는다.</p>
        <p className="leading-8">공개 수치가 그 운영점을 보여 준다. vLLM 블로그의 wide-EP는 H200 한 장당 출력 약 2,200 tok/s였는데 차트 조건이 EP rank당 동시 요청 256개였으니, 요청 하나로 나누면 약 8.6 tok/s다(계산).</p>
        <p className="leading-8">GPU당 처리량 헤드라인은 이처럼 요청당 한 자릿수 속도에서 나오곤 한다. 요청당 속도에 서비스 목표(SLO)를 건 서빙이라면 그 운영점이 SLO 안에 있는지부터 확인하자. batch와 expert 합집합의 계산은 <Link to="/cs/ai/model-vram-budgeting#moe-vram-serving-tradeoff">MoE decode read 장부</Link>에 있다.</p>
        <p className="leading-8">예측해 보자. token 37의 두 expert를 모두 GPU 0으로 옮기면 무엇이 사라질까? 그 token의 원격 왕복은 줄지만 weight 저장과 expert 계산, 결합은 그대로 남는다. 3절에서 센 바이트의 경계로 답할 수 있다.</p>
      </div>

      <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">바이트와 routing의 의미, 자원 경합, 완료 시간까지 함께 확인해야 추적이 끝난다.</p>
    </section>
    <ReviewPrompts questions={["token 37의 두 expert를 모두 로컬로 옮기면 어떤 비용이 사라질까? (답: 3절)", "평균 payload가 같아도 한 GPU의 쏠림이 시간을 늘리는 이유는 무엇일까? (답: 7절)", "같은 목적 GPU라도 routing handle을 다시 만들어야 하는 경우는 언제일까? (답: 8절)"]} />
    <ParallelExecutionMapReturn current="experts" />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={projectMetas} />
  </div>;
}
