import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_3, SECTION_4, SECTION_8, SECTION_10 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../../world-systems/FlowRail";
import SourceApplication from "../../world-systems/SourceApplication";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import BalIndexViz from "./viz/BalIndexViz";
import CheckGatesViz from "./viz/CheckGatesViz";
import DeliverySequenceViz from "./viz/DeliverySequenceViz";
import ReadPrepOrderViz from "./viz/ReadPrepOrderViz";
import SlotDependencyViz from "./viz/SlotDependencyViz";
import TimeSplitViz from "./viz/TimeSplitViz";
export default function GlamsterdamBlockExecutionArticle() { const sidebar=useCodeSidebar(); return <><article className="space-y-14 [overflow-wrap:anywhere]">
<section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">1. 블록을 제안한 뒤 거래를 검사할 시간을 어떻게 확보할까?</h2>
      <ShortExplainer spec={SECTION_1} />
      <p>블록 하나를 검증하려면 제안자를 확인하고 거래 자료를 받아 실행 결과를 대조해야 한다. 이 일을 한꺼번에 처리하면 자료를 전파하고 거래를 실행할 시간이 빠듯하다. 거래에 필요한 상태를 미리 알면 저장소를 읽는 동안 실행에 필요한 다른 준비도 할 수 있다.</p><p>글램스터담(Glamsterdam)의 두 제안은 어떤 일을 언제 할지 나눈다. 하나는 블록 제작과 제안을 나누는 ePBS이고 다른 하나는 거래가 읽고 바꾼 값을 담는 블록 접근 목록이다.</p><p>원문이 기록한 EIP-7732(ePBS)와 EIP-7928(블록 접근 목록)의 검토 이력을 보자. 두 문서는 2026-10-06에 검토(Review)에서 최종 의견 수렴(Last Call)으로 넘어갔다. 표는 이의 제기 마감일을 2026-11-01로 명시한다. 2026-11-21에 다시 확인했을 때도 단계와 마감일 표시는 그대로였다. 최종 확정(Final)에 앞서 의견을 받는 날짜와 메인넷 적용일은 구분해야 한다.</p><p>업그레이드에 담을 변경을 정리한 EIP-7773은 원문 확인일인 2026-11-21에 Review였고 메인넷 활성화 칸은 비어 있었다. 2026-12-29에 열람한 표에서는 Last Call로 바뀌었고 마감은 2026-12-31이다. 메인넷 칸은 여전히 비어 있다. 아래 동작은 제안과 고정한 개발 명세를 기준으로 설명한다. 현재 메인넷에서 이미 쓰인다고 가정하지 않는다.</p><CitationBlock source="EIP-7773 · Glamsterdam" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-7773">7732와 7928을 포함한 예정 목록과 활성화 표다. 메인넷에 적용됐는지는 별도로 확인해야 한다.</CitationBlock>
<p data-stage-bridge="overview" className="text-sm text-muted-foreground">블록을 받아들이기까지 누가 무엇을 주고받을까?</p>
</section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">2. 제작과 제안, 도착 확인과 실행 검증을 나눈다</h2>
      <FlowRail title="두 거래가 들어간 블록의 전달과 검증" steps={[{actor:"내용 제작",movement:"거래를 골라 실행 자료와 약속을 만든다.",receives:"거래 내용·입찰"},{actor:"제안 선택",movement:"규칙에 맞는 약속을 블록에 넣는다.",receives:"합의가 다룰 블록"},{actor:"도착 확인",movement:"약속한 자료가 제때 보였는지 확인한다.",receives:"가용성에 관한 표"},{actor:"실행 검증",movement:"두 거래의 결과와 접근 기록을 대조한다.",receives:"유효한 상태 전이"}]} />
      <p>자료가 제때 도착해도 실행 결과가 맞는지는 따로 확인해야 한다. 역할을 나눈다고 필요한 검사가 줄지는 않는다. 잘못된 변경 목록도 빠르게 도착할 수 있기 때문이다.</p>
<p data-stage-bridge="black-box" className="text-sm text-muted-foreground">같은 블록에서 두 거래가 한 저장 칸을 차례로 바꾼다고 하자.</p>
</section>
<section id="case" data-teach-level="0" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">3. 100에서 10을 빼고 5를 더하면 95가 된다</h2>
      <ShortExplainer spec={SECTION_3} />
      <p>한 계약의 저장 칸 X에 100이 있다. 첫 거래 T1이 10을 빼서 90을 저장한다. 두 번째 거래 T2가 여기에 5를 더해 95를 쓴다. 같은 값을 차례로 읽고 쓰는 관계를 보여 주려는 가정이다. 수수료와 계정의 거래 순번(nonce), 다른 상태는 생략했다.</p><p>X의 기록에는 (거래 1, 90)과 (거래 2, 95)가 남는다. T2가 처음 값 100에 5를 더해 105를 제출하면 앞 거래의 결과를 놓친 셈이다. 필요한 중간값 90이 미리 주어지면 T2의 준비를 앞당길 수 있다.</p>
<p data-stage-bridge="case" className="text-sm text-muted-foreground">최종값에 이르기 전 어떤 기록이 필요할까?</p>
</section>
<section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">4. 최종값 95와 첫 거래 뒤의 90을 함께 전달한다</h2>
      <ShortExplainer spec={SECTION_4} />
      <div className="grid gap-4 md:grid-cols-3">{[["블록 직전","X=100","검증이 시작하는 상태"],["거래 1 뒤","X=90","100−10을 실행한 결과"],["거래 2 뒤","X=95","앞 결과 90에 5를 더함"]].map(([name,value,desc])=><div key={name} className="rounded-xl border p-5"><h3 className="font-semibold">{name}</h3><p className="my-3 text-2xl font-bold tabular-nums">{value}</p><p className="text-sm">{desc}</p></div>)}</div><p>그림에서 추적한 저장 칸은 하나다. 실제 블록의 접근 기록에는 주소와 저장 칸, 잔액과 nonce, 코드의 변화, 읽기만 한 항목도 들어간다. 실행 중에 접근하지 않은 항목이 목록에 들어갔는지도 확인한다.</p>
<p data-stage-bridge="picture" className="text-sm text-muted-foreground">읽을 위치만 먼저 알려 줘도 실행을 기다리는 시간이 달라질 수 있다.</p>
</section>
<section id="need" data-teach-level="2" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">5. 읽을 곳을 미리 알면 실행 전에 자료를 준비할 수 있다</h2>
      <ReadPrepOrderViz />
      <p>실행 중에 필요한 저장 칸을 처음 알게 되면 그 자리에서 디스크를 읽을 때까지 기다려야 한다. 접근할 위치와 거래별 결과를 미리 받으면 자료를 읽어 두고 여러 검증 작업을 준비할 수 있다. 목록에 적힌 90이 진짜 첫 거래의 결과인지는 여전히 확인해야 한다.</p><TimeSplitViz /><p>한편 블록을 제안하는 검증자가 많은 거래 자료를 받아 즉시 실행까지 마쳐야 하면 합의 투표 전에 쓸 수 있는 시간이 짧아진다. 내용을 만들고 공개하는 책임을 다른 쪽에 맡기면 시간 배분을 바꿀 수 있다. 대신 자료를 공개하지 않거나 늦게 보낼 때의 규칙도 필요하다.</p>
<p data-stage-bridge="need" className="text-sm text-muted-foreground">두 문제 중 하나는 실행 자료에, 다른 하나는 제작자와 제안자의 역할에 관한 문제다.</p>
</section>
<section id="names" data-teach-level="3" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">6. BAL은 실행 자료를 담고 ePBS는 제작과 제안의 규칙을 정한다</h2>
      <BalIndexViz />
      <p>블록 접근 목록(Block-Level Access List, BAL)은 실제로 읽거나 바꾼 상태와 각 거래 뒤의 값을 담는다. EIP-7928의 블록 접근 인덱스에서 거래 전 시스템 처리는 0, 거래는 1부터 n, 거래 뒤 시스템 처리는 n+1이다. 두 거래를 담은 예에서는 T1=1, T2=2이고 사후 처리가 3이다.</p><p>ePBS(EIP-7732)는 내용을 만드는 제작자(builder)와 합의 블록을 제안하는 제안자(proposer)의 관계를 프로토콜 안에서 정한다. 입찰(bid)은 특정 내용과 지급 조건에 서명한 약속이다. 실행 자료(payload)는 거래를 포함한 실제 내용이다. 위원회(PTC)는 정해진 시점에 그 자료가 공개됐는지 확인한다.</p><p>ePBS의 절차를 거쳤어도 BAL이 맞는지는 검증해야 한다. BAL을 확인해도 제작자의 지급 약속이 저절로 이행되지는 않는다.</p>
<p data-stage-bridge="names" className="text-sm text-muted-foreground">같은 블록에서 X가 100→90→95로 바뀌는 동안 두 절차가 어떻게 맞물릴까?</p>
</section>
<section id="mechanism" data-teach-level="4" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">7. 서명한 약속과 실제 내용, 접근 목록을 차례로 검사한다</h2>
      <DeliverySequenceViz />
      <p>제작자는 T1과 T2의 순서를 정하고 실행 결과와 X의 90, 95가 들어 있는 접근 목록을 만든다. 실행 블록의 해시, 시간 칸(slot), 부모 블록과 지급 조건을 입찰에 넣는다. 제안자가 조건에 맞는 입찰을 합의 블록에 담으면 제작자는 그에 맞는 실제 자료를 공개한다.</p><CheckGatesViz /><p>PTC는 자료를 제때 볼 수 있었는지와 자료의 가용성을 확인한다. X=95라는 결과는 누가 검사할까? 실행을 검증하는 쪽이 거래 순서와 이전 상태, 가스와 실제 접근을 확인하고 직접 계산한 목록의 해시를 블록에 적힌 값과 대조한다. 90 대신 89를 쓰거나 필요한 X를 빠뜨린 목록은 받아들일 수 없다.</p><p>개발 명세의 입찰 처리 과정에서는 제작자가 활동 중인지, 서명과 지급 여력, 시간 칸과 부모 블록이 조건에 맞는지 확인한다. 예를 들어 지급 조건 0.01 ETH는 10,000,000 Gwei다. 이 금액은 설명을 위한 가정으로 실제 입찰 시세를 나타내지 않는다. 지급 처리와 자료 공개가 따로 이루어지므로 공개 지연이나 누락에 관한 합의 규칙도 필요하다.</p><CitationBlock source="EIP-7732 · ePBS" citeKey={2} href="https://eips.ethereum.org/EIPS/eip-7732">제작과 제안의 분리, 자료 도착과 실행 검증을 서로 다른 시점에 확인하는 이유를 설명한다. 2026-11-21에 확인한 단계는 Last Call이고 표기된 마감은 2026-11-01이다.</CitationBlock>
<p data-stage-bridge="mechanism" className="text-sm text-muted-foreground">지급 조건을 확인하는 명세는 실행 자료를 어디에 담을까?</p>
</section>
<section id="source" data-teach-level="5" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">8. 개발 명세가 입찰과 실행 자료를 따로 담는 이유</h2>
      <ShortExplainer spec={SECTION_8} />
      <SourceApplication source="consensus-specs · process_execution_payload_bid" excerpt="assert can_builder_cover_bid(state, builder_index, amount)" application="0.01 ETH로 입찰했다고 가정하면 amount에 해당하는 10,000,000 Gwei를 감당할 수 있는지 확인한다. X가 100→90→95로 바뀌었는지는 거래를 실행해서 따로 검사한다." /><p>예시에는 consensus-specs의 커밋 889a389f9f95d2aba52aedf233217f370772dd3d에 담긴 Gloas 명세를 썼다. ExecutionPayloadBid에는 block_hash, slot, value처럼 입찰을 구성하는 필드가 있다. 실제 실행 자료는 ExecutionPayloadEnvelope에 담긴다. 같은 파일에서 process_execution_payload_bid가 약속을 검사하고 보류 중인 지급을 기록한다.</p><div className="flex flex-wrap gap-3"><CodeViewButton label="입찰과 실행 자료를 담는 구조" onClick={()=>sidebar.open("containers",codeRefs.containers)} /><CodeViewButton label="제작자·서명·지급 여력 검사" onClick={()=>sidebar.open("bid",codeRefs.bid)} /></div><p>개발 중인 명세는 같은 제안을 다루는 최신 EIP와도 세부 구조가 다를 수 있다. 버전마다 다른 필드를 한 배포 사양에 섞어 쓰면 안 된다. 여기서 본 코드는 메인넷 배포나 성능 측정의 근거로 쓸 수 없다.</p><CitationBlock source="Ethereum consensus-specs · pinned 889a389" citeKey={3} href="https://github.com/ethereum/consensus-specs/blob/889a389f9f95d2aba52aedf233217f370772dd3d/specs/gloas/beacon-chain.md">Gloas의 자료구조와 입찰 처리 원문이다. 개발 명세의 커밋과 라이선스를 함께 보존했다.</CitationBlock>
<p data-stage-bridge="source" className="text-sm text-muted-foreground">이제 실행 명세에서 접근 목록을 대조하는 부분을 보자.</p>
</section>
<section id="comparison" data-teach-level="6" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">9. 제출된 접근 목록을 실행 결과와 대조한다</h2>
      <SlotDependencyViz />
      <SourceApplication source="execution-specs · Amsterdam fork.py" excerpt={'raise InvalidBlock("Invalid block access list hash")'} application="X의 값이 90, 95로 바뀌면서 생긴 접근 목록의 해시를 블록 헤더에 적힌 목록 해시와 비교한다. 두 값이 다르면 이 줄에서 거절한다. 목록에 95가 적혀 있어도 T1과 T2의 실행을 검증해야 한다." /><p>execution-specs의 커밋 a87891f7e69eab1f903233c61c5514d8c94bd5d1은 블록 본문을 실행해서 목록을 만들고 해시를 대조한다. EIP-7928은 이 자료를 이용해 읽기, 거래 검증, 상태 갱신을 나눠 진행할 수 있다고 설명한다. 참조 명세가 처리 순서를 적은 것만으로 실제 클라이언트의 병렬 처리 속도까지 알 수는 없다.</p><div className="flex flex-wrap gap-3"><CodeViewButton label="실행 결과와 BAL 해시 대조" onClick={()=>sidebar.open("validate",codeRefs.validate)} /><CodeViewButton label="거래별 상태 변화 자료 구조" onClick={()=>sidebar.open("bal",codeRefs.bal)} /></div><p>만약 T2가 별도 칸 Y=50에 5를 더하면 저장 칸의 결과는 X=90, Y=55다. 두 칸에서는 독립적인 일을 찾기 쉽다. 원래 사례처럼 T2가 X=90을 읽는다면 먼저 T1의 중간값이 맞는지 확인해야 한다. 실제 거래에는 공통 수수료 수령 계정처럼 여기서 생략한 공유 상태도 있다.</p><CitationBlock source="Ethereum execution-specs · pinned a87891f" citeKey={4} href="https://github.com/ethereum/execution-specs/blob/a87891f7e69eab1f903233c61c5514d8c94bd5d1/src/ethereum/forks/amsterdam/fork.py">실행해 만든 목록의 해시를 블록 헤더의 값과 대조하는 참조 구현이다.</CitationBlock><CitationBlock source="EIP-7928 · Block-Level Access Lists" citeKey={5} href="https://eips.ethereum.org/EIPS/eip-7928">실제 접근과 상태 변화의 기록 방식, 번호와 검증 조건을 설명한다. 병렬 처리의 가능성을 다루며 성능은 직접 측정해야 한다.</CitationBlock>
<p data-stage-bridge="comparison" className="text-sm text-muted-foreground">준비를 나눌 수 있는 범위와 실제로 줄어든 시간은 각각 확인해야 한다.</p>
</section>
<section id="limits" data-teach-level="7" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">10. 두 거래를 나눠 실행하면 두 배 빨라질까?</h2>
      <ShortExplainer spec={SECTION_10} />
      <p>목록이 길면 전송하고 저장하고 검증하는 비용도 늘어난다. 실제로 읽지 않은 항목이 들어가면 준비 작업도 허비한다. 공유 상태가 많거나 디스크와 네트워크에서 오래 기다린다면 일을 나눠도 지연이 기대만큼 줄지 않을 수 있다. 두 거래로 나눴으니 두 배 빨라진다고 결론 내릴 근거는 없다.</p><p>제작자가 자료를 숨기거나 늦게 보내는 경우, 위원회의 구성과 네트워크 지연도 ePBS의 결과에 영향을 준다. 서명은 약속을 확인하는 자료다. 적시 도착과 실행의 유효성은 각각 검사한다. 실패 유형별로 적용할 가지 선택과 지급 규칙은 해당 버전의 전체 명세에서 확인해야 한다.</p><p>성능을 비교하려면 같은 장비와 클라이언트, 같은 블록 입력으로 준비와 전송, 실행, 검증에 걸린 시간을 나눠 측정한다. 활성화 단계는 <Link className="underline" to="/cs/blockchain/ethereum-future-roadmap">이더리움 로드맵 읽기</Link>에서, 게시 자료와 공급 설정은 <Link className="underline" to="/cs/blockchain/robinhood-chain-blob-demand">블롭 수요 계산</Link>에서 이어서 살핀다.</p>
<p data-stage-bridge="limits" className="text-sm text-muted-foreground">100→90→95가 맞는지와 0.01 ETH의 약속을 지켰는지까지 각각 확인해야 자료 전달과 실행 결과를 함께 평가할 수 있다.</p>
<ReviewPrompts questions={["T2가 X의 처음 값 100을 읽고 105를 제출하면 무엇을 놓쳤을까? (3·9절)", "PTC가 자료 도착을 확인했다면 X=95라는 계산도 검증됐을까? (7·9절)"]} />
</section>
</article><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{}} projectMetas={{"consensus-specs": {"id": "consensus-specs", "label": "합의 명세 · 889a389", "badgeClass": "border-sky-500 text-sky-700"}, "execution-specs": {"id": "execution-specs", "label": "실행 명세 · a87891f", "badgeClass": "border-emerald-500 text-emerald-700"}}} /></>; }
