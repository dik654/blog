import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_3, SECTION_4, SECTION_8, SECTION_9 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import FlowRail from "../../world-systems/FlowRail";
import SourceApplication from "../../world-systems/SourceApplication";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import ClientSplitViz from "./viz/ClientSplitViz";
import EvidenceTraceViz from "./viz/EvidenceTraceViz";
import SpecGapViz from "./viz/SpecGapViz";
import TwoAxisStatusViz from "./viz/TwoAxisStatusViz";
export default function ModernEthereumFutureRoadmapArticle() { return <article className="space-y-14">
<section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">1. 새 규칙은 언제부터 내 거래에 적용될까?</h2>
      <ShortExplainer spec={SECTION_1} />
      <p>지갑에 새 기능이 생겼다는 소식을 들었다. 오늘 내 거래에도 이 규칙을 쓸 수 있을까? 이더리움에서는 연구와 표준 제안, 여러 구현의 시험을 거쳐 특정 네트워크에서 새 규칙을 적용한다. 로드맵에서 기능의 이름을 찾았다면 어느 단계까지 왔는지 살펴야 한다.</p><p>예시의 기준일은 2026-10-04다. 당시 글램스터담(Glamsterdam)은 개발과 시험을 진행 중이었고 헤고타(Hegotá)는 다음 업그레이드로 계획돼 있었다. 날짜가 없는 칸은 미확정으로 두고 같은 날의 자료끼리 비교한다. 그 뒤의 변경은 따로 표시했다.</p>
<p data-stage-bridge="overview" className="text-sm text-muted-foreground">제안이 실제 거래 규칙이 되기까지 누가 어떤 증거를 남길까?</p>
</section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">2. 연구자와 구현자, 운영자가 남기는 자료를 구분한다</h2>
      <FlowRail title="아이디어가 실제 규칙이 되는 과정" steps={[{actor:"제안하는 사람",movement:"문제와 바꿀 규칙을 적는다.",receives:"검토 가능한 제안"},{actor:"구현·시험하는 사람",movement:"서로 다른 프로그램이 같은 결과를 내는지 확인한다.",receives:"시험 결과와 릴리스"},{actor:"네트워크 운영자",movement:"조건을 만족하는 시점부터 새 규칙을 적용한다.",receives:"실제 활성화된 체인"}]} />
      <p>문서의 검토 단계와 네트워크가 실행하는 규칙은 따로 확인한다. 연구 결과가 좋아도 클라이언트들이 서로 다른 답을 낼 수 있다. 프로그램을 배포하더라도 메인넷에서 새 규칙을 적용할 시각은 미정일 수 있다.</p>
<p data-stage-bridge="black-box" className="text-sm text-muted-foreground">운영자가 테스트넷 전환을 준비하는 날로 돌아가 보자.</p>
</section>
<section id="case" data-teach-level="0" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">3. 10월 4일에 10월 6일 시험 일정을 읽었다면</h2>
      <ShortExplainer spec={SECTION_3} />
      <p>2026-10-04에 운영자가 글램스터담의 제안 목록을 모은 EIP-7773을 읽었다고 가정한다. 원문에 기록된 세폴리아(Sepolia) 일정은 에포크(epoch) 353024, 타임스탬프 1791294816이다. 시각으로 바꾸면 2026-10-06 13:53:36 UTC로 이틀 뒤다. 당시 후디(Hoodi)와 메인넷의 활성화 칸은 비어 있었다.</p><p>이 일정으로 운영자는 세폴리아의 규칙 전환을 준비할 수 있다. 테스트넷 시험일만 보고 메인넷을 쓰는 고객에게 같은 날부터 새 기능을 지원한다고 안내할 수는 없다.</p><CitationBlock source="EIP-7773 · Glamsterdam" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-7773">2026-10-04에 기록한 문서 단계는 Review다. 당시 표에는 세폴리아 일정이 있었고 후디와 메인넷 칸은 비어 있었다.</CitationBlock>
<p data-stage-bridge="case" className="text-sm text-muted-foreground">어떤 차이가 있는지 네트워크와 날짜를 함께 적어 보자.</p>
</section>
<section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">4. 문서와 네트워크의 상태를 한 행에 적는다</h2>
      <ShortExplainer spec={SECTION_4} />
      <div className="overflow-x-auto"><table className="w-full table-fixed text-xs leading-5 [overflow-wrap:anywhere] sm:text-sm"><caption className="mb-3 text-left">2026-10-04의 기록이다. 당시 예정된 날짜와 적용 완료를 구분한다.</caption><thead><tr><th className="px-1.5 py-3 sm:px-3 text-left">대상</th><th className="px-1.5 py-3 sm:px-3 text-left">원문 상태</th><th className="px-1.5 py-3 sm:px-3 text-left">실행에 관한 증거</th></tr></thead><tbody>{[["Glamsterdam · EIP-7773","Review","Sepolia 10월 6일 예정, 메인넷 날짜 없음"],["ePBS 7732 · BAL 7928","Review / Glamsterdam SFI","해당 업그레이드에 넣으려는 합의"],["Hegotá · EIP-8081","Draft","활성화 표 비어 있음"],["FOCIL 7805 · Frame 8141","Hegotá SFI","예정 목록이며 적용 완료 아님"],["선택적 실행 증명 8025","Hegotá PFI","제안됐으며 SFI와 구분"]].map(r=><tr key={r[0]} className="border-t">{r.map(c=><td key={c} className="px-1.5 py-3 sm:px-3 align-top">{c}</td>)}</tr>)}</tbody></table></div><p>당시 ethereum.org의 글램스터담 소개에는 초안(Draft)이라는 표현이 남아 있었지만 EIP 원문은 검토(Review) 단계였다. 두 자료가 다르면 확인한 날짜와 차이를 적고 EIP 원문의 상태를 인용한다.</p>
<p data-stage-bridge="picture" className="text-sm text-muted-foreground">한 테스트넷에서 새 규칙이 작동해도 지갑에서 그 결과를 읽을 수 있을까?</p>
</section>
<section id="need" data-teach-level="2" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">5. 시험에 성공하면 서비스도 준비됐을까?</h2>
      <ClientSplitViz />
      <p>같은 거래를 한 클라이언트가 받아들이고 다른 클라이언트가 거절하면 체인이 갈라질 수 있다. 모두 같은 블록을 받아들여도 지갑과 탐색기, 인덱서가 새 형식을 지원하지 않으면 사용자는 결과를 읽지 못한다. 출시 전에 규칙과 도구를 모두 확인하는 이유다.</p><p>10월 4일의 운영자는 테스트넷용 버전과 설정, 활성화 조건을 맞춘다. 전환 전후의 규칙으로 같은 거래를 실행할 시험 자료도 준비한다. 실패하면 로그와 재현에 쓴 입력을 보존해 원인을 좁힌다.</p>
<p data-stage-bridge="need" className="text-sm text-muted-foreground">문서를 검토하는 과정과 실제 업그레이드를 준비하는 과정에는 따로 이름이 붙는다.</p>
</section>
<section id="names" data-teach-level="3" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">6. 문서의 Review와 업그레이드의 SFI는 함께 쓸 수 있다</h2>
      <TwoAxisStatusViz />
      <p>이더리움 개선 제안(EIP)의 문서 단계에는 초안(Draft), 검토(Review), 최종 의견 수렴(Last Call), 최종 확정(Final)이 있다.</p><p>한편 특정 업그레이드에서 다루는 과정은 포함 제안(Proposed for Inclusion, PFI), 포함 검토(Considered for Inclusion, CFI), 포함 예정(Scheduled for Inclusion, SFI), 적용 완료(Included)로 나눈다. 한 점수로 합치면 두 질문의 차이가 사라진다.</p><p>SFI는 포함할 의지가 크고 준비 조건을 갖췄다는 뜻이다. 시험에서 문제가 발견되면 빠질 수도 있다. Included는 실제로 활성화한 경우에 쓴다. 따라서 검토 중인 Review 문서가 SFI 목록에 들어갈 수 있다. Final인 일반 문서도 모든 네트워크에 적용됐는지까지 말해 주지는 않는다.</p><CitationBlock source="EIP-7723 · Network upgrade inclusion stages" citeKey={2} href="https://eips.ethereum.org/EIPS/eip-7723">당시 문서 단계는 Last Call이었다. EIP 문서의 검토 단계와 특정 업그레이드에 포함되는 단계를 구분한다.</CitationBlock>
<p data-stage-bridge="names" className="text-sm text-muted-foreground">운영자는 두 단계를 확인한 다음 네트워크별로 전환 전후의 기록을 대조한다.</p>
</section>
<section id="mechanism" data-teach-level="4" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">7. 제안부터 활성화 전후의 블록까지 대조한다</h2>
      <EvidenceTraceViz />
      <p>먼저 EIP-7773에서 세폴리아와 메인넷 행을 나눈다. 시험용 실행 클라이언트와 합의 클라이언트의 조합을 두 벌 준비하되 실행 클라이언트는 서로 다른 구현을 쓴다. 각 조합의 배포 버전과 포크 설정을 고정한 뒤 세폴리아에서 활성화 직전과 직후의 거래와 블록을 기록한다. 두 실행 클라이언트가 같은 상태와 블록을 받아들이는지 대조하는 데 쓴다.</p><p>10월 6일이 지났더라도 실제 블록의 시각과 포크 적용 여부를 확인해야 한다. 서비스 로그에서 블록 재조직, 동기화 상태와 장애를 살핀다. 메인넷에도 같은 검사가 필요하다. 10월 4일에는 메인넷의 일정과 배포 버전, 적용 이후의 관측 기록이 아직 없었다.</p><p>글램스터담의 ePBS는 블록 제작과 검증 시점에, BAL은 실행에 쓰는 자료에 영향을 준다. 앞서 <Link className="underline" to="/cs/blockchain/glamsterdam-block-execution">글램스터담 블록 실행</Link>에서 두 거래를 처리하는 구조와 코드를 봤다. 여기서 확인하는 것은 각 기능이 어느 네트워크에 적용됐는지다.</p>
<p data-stage-bridge="mechanism" className="text-sm text-muted-foreground">표에서 적용을 뜻하는 단어는 무엇일까?</p>
</section>
<section id="source" data-teach-level="5" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">8. 실제로 활성화한 네트워크를 확인한다</h2>
      <ShortExplainer spec={SECTION_8} />
      <SourceApplication source="EIP-7723 · Included" excerpt="the EIPs have been activated as part of the network upgrade" application="10월 4일에 세폴리아의 10월 6일 일정표만 읽었다면 아직 activated라는 조건을 확인하지 못했다. 메인넷 행도 비어 있다. 실제로 활성화한 기록을 얻은 네트워크에서만 Included라고 적는다." /><p>EIP-7773의 예정(Scheduled) 목록에 7732와 7928이 있으면 두 기능을 시험할 이유가 생긴다. 메인넷에 적용됐다고 적으려면 메인넷의 활성화 조건과 실제 적용 기록이 더 필요하다. 같은 문서의 EIP-8070은 네트워크 통신(Networking) 항목에 따로 있으므로 핵심 규칙(Core) 목록과 구별해 읽는다.</p><CitationBlock source="EIP-7773 · Scheduled EIPs and activation" citeKey={3} href="https://eips.ethereum.org/EIPS/eip-7773">예정 목록을 활성화 표와 함께 읽어 실제로 적용된 네트워크를 확인한다.</CitationBlock>
<p>2026-12-29에 다시 읽은 표에서는 EIP-7773이 Last Call이고 마감은 2026-12-31이다. 후디 행에도 에포크 143616과 2026-12-15 19:12:24 UTC가 적혔다. 메인넷 일정은 여전히 미정이다. 이 표로는 예정일만 확인할 수 있다.</p>
<p data-stage-bridge="source" className="text-sm text-muted-foreground">후속 업그레이드의 예정 목록도 시험과 검토를 거치는 동안 달라질 수 있다.</p>
</section>
<section id="comparison" data-teach-level="6" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">9. Hegotá의 예정 목록은 어떻게 바뀌었을까?</h2>
      <ShortExplainer spec={SECTION_9} />
      <SourceApplication source="EIP-8081 · front matter" excerpt="Draft" application="10월 4일의 헤고타 문서는 Draft이고 활성화 표는 비어 있었다. 그날의 기록에서 FOCIL 7805와 프레임 거래 8141은 SFI, 선택적 실행 증명 8025는 PFI였다. 준비할 범위는 서로 달라도 메인넷 지원이 확인된 단계는 없었다." /><p>헤고타 소개에 실린 2027년 2분기는 예상 일정이다. 양자 대비와 증명에 기반한 검증, 간결한 실행 명세는 더 긴 연구 계획과도 맞닿아 있다. 기능 이름을 들으면 제안 문서, 구현, 시험, 네트워크 활성화 기록부터 각각 확인하자. 그러면 장기 전망과 지금 지원하는 기능을 구분할 수 있다.</p><div id="pq-surfaces" className="scroll-mt-20"><p>양자 대비에 관한 기록은 합의 서명과 계정 서명, 데이터 커밋먼트와 응용 증명의 네 영역으로 나눈다. 서명 하나를 바꿔도 나머지 영역의 전환 여부는 각각 확인해야 한다. 계정 전환의 범위는 <Link className="underline" to="/cs/blockchain/pq-account">양자 대비 계정</Link>에서 다룬다.</p></div><div id="proving-execution" className="scroll-mt-20"><p>8025처럼 실행 증명을 도입하자는 제안과 특정 증명 시스템이나 가상 머신의 실험 결과도 구분한다. 한 실험에서 속도가 빨랐다는 사실만으로 프로토콜의 최종 선택을 알 수는 없다. 관련 용어는 <Link className="underline" to="/cs/crypto/binary-field-proving">이진체 증명</Link>에서 살펴볼 수 있다.</p></div><CitationBlock source="EIP-8081 · Hegotá" citeKey={4} href="https://eips.ethereum.org/EIPS/eip-8081">원문 확인 당시에는 Draft였고 SFI, CFI, PFI 목록이 따로 있었다. 활성화 표는 비어 있었다.</CitationBlock><CitationBlock source="Ethereum · Hegotá roadmap" citeKey={5} href="https://ethereum.org/roadmap/hegota/">2027년 2분기는 예상 일정이다. 확인일 이후에도 바뀔 수 있다.</CitationBlock>
<p>2026-12-29에 열람한 EIP-8081에서 8141은 여전히 포함 예정이고 7805와 8025는 이번 업그레이드에서 제외(Declined for Inclusion)됐다. 문서 단계는 Draft이고 활성화 표는 비어 있다. 앞 표는 10월 4일에 무엇을 알 수 있었는지 보여 주는 당시의 기록이다.</p>
<p data-stage-bridge="comparison" className="text-sm text-muted-foreground">어떤 내용을 확인했다고 말할 때는 그 근거가 성립하는 조건까지 붙여야 한다.</p>
</section>
<section id="formal-simplification" data-teach-level="7" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">10. 검사할 조건에서 네트워크를 빠뜨리면 생기는 일</h2>
      <SpecGapViz />
      <p>명세가 간결하면 구현과 시험에서 다룰 조건을 줄일 수 있다. 형식 검증에서는 정한 가정 아래 어떤 성질이 유지되는지 기계적으로 확인한다. 사람이나 AI가 만든 증명 후보는 모두 검사기의 검증 대상이다. 그 뒤에도 명세가 원하는 기능과 일치하는지 따로 검토한다.</p><p>운영자가 “10월 6일 이후에는 모두 새 규칙”이라고 적었다고 하자. 이 문장대로 빈틈없이 검사해도 메인넷과 세폴리아의 차이를 놓친다. 실제로 확인하려는 조건에 네트워크와 버전, 활성화 기준을 넣어야 한다. 성능을 비교하려면 장비와 입력, 설정, 반복 횟수와 측정 결과도 필요하다.</p><p>Lean Consensus 로드맵에는 형식 검증이 연구 목표로 제시돼 있다. 이더리움 전체에서 검증을 마쳤다고 판단하려면 논문과 코드에서 실제로 확인한 범위와 남은 가정을 살펴야 한다. 여기서 다룬 기록도 확인일 이후에 적용이 완료됐는지까지 보장하지 않는다.</p><CitationBlock source="Lean Consensus R&D Progress" citeKey={6} href="https://leanroadmap.org/">형식 검증의 연구 목표와 개별 작업 범위를 확인할 수 있다. 전체 시스템의 증명이 끝났다는 근거로 쓸 수는 없다.</CitationBlock>
<p data-stage-bridge="formal-simplification" className="text-sm text-muted-foreground">네트워크와 시점, 관측 자료를 함께 적으면 오늘 지원할 기능과 다음 시험을 준비할 기능을 구분할 수 있다.</p>
<ReviewPrompts questions={["10월 4일에 세폴리아의 10월 6일 일정만 읽고 메인넷 지원을 선언할 수 있을까? (3·7절)", "Review와 SFI를 한 제안에 함께 쓸 수 있는 이유는 무엇일까? (6절)"]} />
</section>
</article>; }
