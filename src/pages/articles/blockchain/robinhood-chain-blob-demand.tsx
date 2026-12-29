import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_4, SECTION_5, SECTION_6, SECTION_8 } from "./robinhood-chain-blob-demand/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import FlowRail from "../world-systems/FlowRail";
import SourceApplication from "../world-systems/SourceApplication";
import ReviewPrompts from "../world-systems/ReviewPrompts";
import { codeRefs } from "./robinhood-chain-blob-demand/codeRefs";
import BlobSlotsViz from "./robinhood-chain-blob-demand/viz/BlobSlotsViz";
import ExcessCarryViz from "./robinhood-chain-blob-demand/viz/ExcessCarryViz";
import GrowthPathViz from "./robinhood-chain-blob-demand/viz/GrowthPathViz";
import SparseAreaViz from "./robinhood-chain-blob-demand/viz/SparseAreaViz";
export default function RobinhoodChainBlobDemandArticle(){
 const sidebar=useCodeSidebar();
 return <><article className="space-y-14">
<section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">1. 블롭 사용량이 늘면 어떤 체인이 얼마나 더 썼을까?</h2>
      <ShortExplainer spec={SECTION_1} />
      <p>롤업은 여러 거래를 큰 자료 묶음인 블롭(blob)에 담아 이더리움에 올린다. 다른 롤업과 같은 공간을 나눠 쓰기 때문에 전체 블롭 수와 특정 체인이 올린 수를 따로 봐야 한다. 한 체인의 사용자가 늘어도 거래를 얼마나 압축하고 얼마 동안 모으느냐에 따라 게시량은 달라진다.</p>
<p>로빈후드 체인(Robinhood Chain)의 공식 문서에는 2026-10-18에 확인한 메인넷과 이더리움 블롭 사용 방식이 나온다. 그 문서만으로 최근 이더리움 전체 사용량이 늘어난 원인을 로빈후드로 좁힐 수는 없다. 가상의 네 블록으로 확인할 수 있는 것부터 살펴보자.</p>
<p data-stage-bridge="overview" className="text-sm text-muted-foreground">같은 기간에 얼마나 담을 수 있었고 누가 얼마나 올렸는지 어떤 기록으로 알 수 있을까?</p></section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">2. 자료를 올린 쪽과 블록에 담은 쪽의 기록</h2>
      <FlowRail title="자료가 게시되고 집계되는 역할" steps={[{actor:"얼마를 게시하나",movement:"거래를 묶어 데이터를 올린다.",receives:"게시 요청"},{actor:"얼마를 담았나",movement:"허용량 안에서 블록을 만든다.",receives:"블록별 개수"},{actor:"누구의 자료인가",movement:"같은 기간의 게시자를 분류한다.",receives:"전체와 기여분"}]} />
      <p>롤업은 여러 거래를 묶어 게시를 요청한다. 블록을 만드는 참여자는 허용량과 비용 조건에 따라 요청을 골라 담는다. 분석자는 블록별 개수를 더한 뒤 게시자별로 나눈다. 어느 체인이 얼마나 기여했는지 설명하려면 실제 거래에서 이 두 기록을 다시 찾을 수 있어야 한다.</p>

<p data-stage-bridge="black-box" className="text-sm text-muted-foreground">이제 연속한 네 블록을 골라 전체 개수와 한 게시자의 몫을 세어 보자.</p></section>
<section id="case" data-teach-level="0" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">3. 첫 블록에 18개가 들어가도 네 블록 평균은 10개다</h2>
      <BlobSlotsViz />
      <p>각 블록에 블롭이 18·10·6·6개씩 들어갔다고 하자. 총 40개를 4로 나누면 평균은 10개다. 블록당 목표량이 14개, 최대량이 21개인 설정에서 첫 블록의 18개는 목표를 넘지만 상한에는 못 미친다. 이 글에서 블록별 사용량은 모두 가정한 값이다.</p>
<p>가상의 롤업 A가 같은 네 블록에 14·2·2·2개씩 게시하면 총 20개로 전체 40개의 50%를 차지한다. 첫 블록만 보면 14/18로 약 77.8%다. 기간을 바꾸면 분모와 분자도 바뀐다. 50%와 첫 블록의 비중을 섞어 쓰면 안 된다.</p>
<p data-stage-bridge="case" className="text-sm text-muted-foreground">최고치 18개와 평균 10개, A의 비중 50%가 같은 기록에서 나왔는지 표로 검산해 보자.</p></section>
<section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">4. 같은 네 블록에서 A의 몫을 센다</h2>
      <ShortExplainer spec={SECTION_4} />
      <p>각 행에서 A와 나머지의 개수를 더하면 해당 블록의 전체 개수가 나와야 한다. 네 블록의 합계 40개를 분모로 두고 A의 합계를 나눈다. 첫 블록의 비율을 그대로 쓰면 이 기간에 A가 올린 몫을 과장하게 된다.</p>
<div className="overflow-x-auto"><table className="w-full text-xs sm:text-sm"><caption className="mb-3 text-left">(가정) 전체 40개 중 A 20개, 목표는 블록당 14</caption><thead><tr><th className="p-1 sm:p-3 text-left">블록</th><th className="p-1 sm:p-3">전체</th><th className="p-1 sm:p-3">A</th><th className="p-1 sm:p-3">나머지</th></tr></thead><tbody>{[[1,18,14,4],[2,10,2,8],[3,6,2,4],[4,6,2,4]].map(row=><tr key={row[0]} className="border-t">{row.map((n,j)=><td key={j} className="p-1 sm:p-3 text-center">{n}</td>)}</tr>)}</tbody></table></div>
<p data-stage-bridge="picture" className="text-sm text-muted-foreground">그렇다면 첫 블록의 18개가 다음 블록에도 부담으로 남을까?</p></section>
<section id="need" data-teach-level="2" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">5. 한 번 목표를 넘긴 뒤에 확인할 것</h2>
      <ShortExplainer spec={SECTION_5} />
      <p>18개 다음에 10개가 들었다면 둘째 블록은 목표보다 4개 적게 썼다. 목표를 빼는 일반 계산에서는 첫 블록의 초과분 4개를 둘째 블록에서 상쇄한다. 네 블록의 평균 10개도 목표 14개보다 작다. 이 사례에서 계속 공급이 부족했다고 보기는 어렵다. 실제 비용이 떨어지는지는 실행 비용에 연동한 하한 조건까지 봐야 한다.</p>
<p>한 롤업의 거래 수가 늘어도 압축을 잘하거나 자료를 더 오래 모으면 블롭 수는 같은 비율로 늘지 않을 수 있다. 주소에 붙인 설명이 틀리거나 여러 체인이 게시자를 공유한다면 어떨까? 브랜드 이름과 전체 그래프만으로 기여분 50%를 확인하기 어렵다.</p>
<p data-stage-bridge="need" className="text-sm text-muted-foreground">비용에 미치는 영향을 살피려면 프로토콜에 정해진 값과 기간을 골라 계산한 값을 구분해야 한다.</p></section>
<section id="target-vs-average" data-teach-level="3" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">6. 목표와 상한은 설정값이고 평균은 집계값이다</h2>
      <ShortExplainer spec={SECTION_6} />
      <p>목표(target)는 비용을 조정할 때 기준으로 삼는 양이고 상한(max)은 한 블록에 담을 수 있는 최대량이다. 평균은 한 기간에 쓴 전체 개수를 그 기간의 블록 수로 나눈 값이다. 목표 14와 상한 21은 프로토콜 설정이고 평균 10은 가정한 사용량에서 나왔다.</p>
<p>초과 블롭 가스(excess blob gas)는 앞선 사용량의 영향을 다음 블록에 넘기는 값이다. 실제 단위는 가스(gas)다. 블롭 하나가 쓰는 가스가 일정하므로 여기서는 블롭 개수로 환산한다. 실제 가격을 계산하는 정수 함수는 EIP-4844를 따른다.</p>
<p>BPO는 블롭 관련 설정값만 별도 일정으로 바꾸는 포크다. 반면 Sparse Blobpool은 대기 중인 자료를 모든 노드가 전부 받느라 드는 전송 비용을 줄이자는 네트워크 제안이다. 한쪽은 공급량을 정하고 다른 쪽은 자료를 보내는 방식을 바꾼다.</p>
<p><Link className="underline" to="/cs/blockchain/eip4844-blob-fee">초과 블롭 가스와 실제 비용 함수</Link>에서 가격 계산을 더 살펴볼 수 있다.</p>
<p data-stage-bridge="target-vs-average" className="text-sm text-muted-foreground">18·10·6·6개를 차례로 담았을 때 다음 블록에 넘기는 값은 어떻게 바뀔까?</p></section>
<section id="robinhood-chain-concentration" data-teach-level="4" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">7. 같은 18개에서 초과분이 4나 6으로 갈리는 이유</h2>
      <ExcessCarryViz />
      <p>초과분은 0에서 시작하고 실행 비용에 따른 하한 규칙이 작동하지 않는다고 하자. 첫 18개 뒤에는 max(0,0+18−14)=4다. 다음 10개 뒤에는 max(0,4+10−14)=0이 되고 6개와 6개 뒤에도 0이다.</p><p>여기서 4는 초과량을 개수로 환산한 값이다. 실제 블롭 기본 수수료는 가스 단위의 정수 함수와 활성 포크의 조정 계수(update fraction)로 계산한다. 수수료가 곧바로 4배가 되는 것은 아니다.</p>
<p>EIP-7918에서는 이전 초과분과 사용량을 더한 값이 목표에 못 미치면 먼저 0을 돌려준다. 그 이상이면 부모 블록의 실행 기본 수수료로 정한 하한과 블롭 한 개의 기본 수수료를 비교한다.</p><p>하한 쪽이 더 크다면 같은 첫 18개에서도 환산 초과분은 18×(21−14)/21=6이다. 사용량 18·10·6·6만으로 다음 값을 확정할 수 있을까? 부모 블록의 실행과 블롭 기본 수수료, 그때 적용한 규칙도 있어야 한다.</p>
<CitationBlock source="EIP-7918 · Blob base fee bounded by execution cost" citeKey={6} href="https://eips.ethereum.org/EIPS/eip-7918">확정된 명세의 calc_excess_blob_gas에서 목표를 빼는 경우와 실행 비용에 연동한 하한이 작동하는 경우를 대조했다.</CitationBlock>
<p>실제 집계에서는 체인 ID, 시작과 끝 블록의 번호와 해시, 시각과 체인 재구성 처리 기준을 고정한다. 블록마다 블롭 거래의 버전 해시 수를 더한다. 공식 배포 정보와 게시 주소, 수신함(inbox) 경로로 롤업을 구분하고 미분류 자료도 분모에 남긴다. A의 20개와 나머지 20개를 더해 전체 40개와 맞는지 본 뒤 비율을 계산한다.</p>
<p>로빈후드 공식 연결 문서는 메인넷 4663과 테스트넷 46630을 구별하고 자료를 게시하는 수단으로 이더리움 블롭을 명시한다. 이 문서에서는 가정한 20개나 과거 3일 평균을 확인할 수 없다. 예전 글에 적힌 평균 6.4와 특정 체인이 증가를 이끌었다는 설명은 계산을 재현할 질의와 블록 범위가 없어 관측 결과에서 제외했다.</p>
<CitationBlock source="Robinhood Chain · Connecting" citeKey={1} href="https://docs.robinhood.com/chain/connecting/">2026-10-18에 확인한 네트워크와 자료 게시 방식이 나온다. 체인별 기여 비율은 따로 집계해야 한다.</CitationBlock>
<p data-stage-bridge="robinhood-chain-concentration" className="text-sm text-muted-foreground">그러면 비용을 계산할 때 쓴 목표 14는 어느 설정에서 나왔을까?</p></section>
<section id="source" data-teach-level="5" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">8. 메인넷 일정에서 BPO2 설정을 찾는다</h2>
      <ShortExplainer spec={SECTION_8} />
      <p>go-ethereum의 커밋 <code className="break-all">c9a2bc73c847319a8faa57de59e42c0efc420682</code>에서 메인넷 설정을 보면 BPO2 적용 시각 1767747671이 BPO2 설정과 연결된다. 목표 14, 상한 21, 조정 계수 11684671을 한 묶음으로 읽는다. 시작 시각은 2026-01-07 01:01:11 UTC다. 그 뒤의 블록을 읽을 때는 후속 설정의 활성화 여부도 확인한다.</p>
<p>같은 파일에 BPO3와 BPO4 기본값도 있다. 이 버전의 MainnetChainConfig에 BPO3 활성화 시각과 설정이 연결돼 있을까? 메인넷 일정에는 BPO2까지만 연결돼 있다.</p>
<SourceApplication source="go-ethereum · DefaultBPO2BlobConfig" excerpt="Target:         14," application="18개는 목표 14보다 4개 많고 상한 21보다 3개 적다. 원문은 두 설정값을 다른 줄에 적었다. 평균 10개는 이 설정을 적용한 예시에서 따로 계산했다." />
<div className="flex flex-wrap gap-3"><CodeViewButton label="메인넷 일정과 설정 연결" onClick={()=>sidebar.open("mainnet",codeRefs.mainnet)}/><CodeViewButton label="BPO2·3·4 기본값 비교" onClick={()=>sidebar.open("params",codeRefs.params)}/></div>
<CitationBlock source="go-ethereum · pinned c9a2bc7 config.go" citeKey={2} href="https://github.com/ethereum/go-ethereum/blob/c9a2bc73c847319a8faa57de59e42c0efc420682/params/config.go">참조한 커밋의 원본 설정 파일이다. 클라이언트의 설정은 실제 사용량을 알려 주지 않는다.</CitationBlock>
<CitationBlock source="EIP-7892 · BPO" citeKey={3} href="https://eips.ethereum.org/EIPS/eip-7892">BPO에서 바꾸는 설정을 정의한다. 명세의 예시 시각을 실제 메인넷 일정으로 쓰면 안 된다.</CitationBlock>
<p data-stage-bridge="source" className="text-sm text-muted-foreground">같은 18개를 게시하더라도 노드가 받는 자료의 양을 줄일 방법이 있을까?</p></section>
<section id="bpo-sparse-blobpool" data-teach-level="6" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">9. 블롭을 더 담는 일과 전송량을 줄이는 일</h2>
      <SparseAreaViz />
      <p>EIP-8070은 2026-11-21에 확인했을 때 검토 마감일인 2026-11-01이 지났어도 최종 검토(Last Call) 단계였다. 2026-12-29에 다시 확인한 결과는 어떨까? 확정(Final)으로 바뀌지 않았다. 글램스테르담의 메타 EIP는 이 제안을 별도 네트워킹(Networking) 목록에 두고 메인넷 적용 시각을 비워 두었다.</p><p>제안대로라면 블록에 들기 전의 자료를 일부 노드는 전부 받아 제공하고 나머지는 표본만 받는다. 이 방식을 이미 메인넷에서 쓴다고 전제하지 않는다.</p>

<p>설명용 모형에서 노드는 새 블롭 거래마다 15% 확률로 자료를 전부 받고 나머지 85%에서는 1/8만 받는다. 평균 수신 비율은 0.15+0.85/8=0.25625다. 모두 받을 때 18단위라면 평균은 4.6125단위다.</p><p>18개가 여러 거래로 나뉘면 수신량도 거래마다 달라질 수 있다. 모두 일부만 받는 2.25단위부터 전부 받는 18단위까지 가능하다. 거래별 선택이 독립적이고 크기가 비슷하면 거래를 많이 모을수록 평균에 가까워진다. 약 74.4%라는 감소율은 모형에서 자료 본문에 적용한 값이다. 전체 대역폭은 직접 재야 한다.</p>
<p>자료 전체를 가진 노드가 적거나 이웃 선택이 치우치면 필요한 자료를 못 받을 수 있다. 추가 표본과 재요청, 메시지와 증명, 방어에도 비용이 든다. BPO로 상한을 높여도 전송 방식은 저절로 달라지지 않는다. 전송량이 줄어도 목표량을 높일 일정은 별도로 정해야 한다.</p>
<SourceApplication source="EIP-8070 · Abstract" excerpt="0.15 + 0.85/8 ~ 0.25" application="가정한 18개 분량에 0.25625를 곱하면 평균 4.6125단위를 받는다. 전송량을 줄여도 네 블록에 든 18·10·6·6개와 목표 14는 그대로다." />
<CitationBlock source="EIP-8070 · Sparse Blobpool" citeKey={4} href="https://eips.ethereum.org/EIPS/eip-8070">2026-11-21과 2026-12-29에 확인한 Last Call 표기와 2026-11-01 마감, 전체를 받을 확률과 담당 표본, 방어 비용의 전제를 대조했다.</CitationBlock>
<CitationBlock source="EIP-7773 · Glamsterdam meta" citeKey={5} href="https://eips.ethereum.org/EIPS/eip-7773">2026-11-21에 확인한 Networking 목록과 비어 있던 메인넷 적용 시각은 2026-12-29에도 같았다.</CitationBlock>
<p data-stage-bridge="bpo-sparse-blobpool" className="text-sm text-muted-foreground">게시한 18개와 18개 분량을 받을 때의 비용을 구분했다. 기간이 길어지면 사용량에서 또 무엇을 읽을 수 있을까?</p></section>
<section id="reading-checklist" data-teach-level="7" className="scroll-mt-20 space-y-5"><h2 className="text-2xl font-bold">10. 두 끝점으로 계산한 성장률이 놓치는 것</h2>
      <GrowthPathViz />
      <p>어느 체인이 평균을 올렸는지 확인해도 유료 사용자나 경제적 거래, 지속 가능한 수익이 늘었는지는 추가 자료가 필요하다. 덜 채운 블롭을 자주 올리거나 가득 채워 드물게 올릴 수 있어 개수만으로는 두 경우의 가치를 비교하기 어렵다.</p>

<p>블록당 평균이 5개에서 다섯 달 뒤 10개가 됐다고 하자. 매달 같은 비율로 늘었다고 환산하면 2의 5제곱근에서 1을 뺀 약 14.9%다. 두 끝점만 가정했으므로 중간의 변동이나 다음 다섯 달의 수요는 알 수 없다.</p>
<p>기여분과 가격 압력을 검증하려면 실제 사용량과 활성 공급 설정, 게시자 분류와 측정 기간을 함께 밝혀야 한다. 앞의 네 블록은 검산 연습에 쓴 가상 자료다.</p>
<div id="growth-rate" className="scroll-mt-20"><p>성장률은 집계 기준과 시간 간격을 맞춘 뒤에 계산한다. 날짜별 원자료가 없으므로 월 14.9%를 관측값으로 인용할 수 없다.</p></div>
<p data-stage-bridge="reading-checklist" className="text-sm text-muted-foreground">같은 원자료에서 최고치와 평균, 게시자별 비중을 함께 구해야 일시적인 증가와 지속적인 수요 변화를 구분할 수 있다.</p>
<ReviewPrompts questions={["18·10·6·6의 평균은 얼마이며, 첫 블록 뒤 초과분 4에는 어떤 하한 조건이 붙을까? (3절과 7절)","A가 14·2·2·2개를 올렸을 때 첫 블록의 비율과 기간 전체 비율이 다른 이유는 무엇일까? (3절과 4절)"]}/>
</section>
</article><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{}} projectMetas={{"go-ethereum":{id:"go-ethereum",label:"go-ethereum · c9a2bc7",badgeClass:"border-sky-500 bg-sky-500/10 text-sky-700"}}}/></>;
}
