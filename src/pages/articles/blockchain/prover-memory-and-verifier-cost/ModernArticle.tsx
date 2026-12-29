import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2, SECTION_3, SECTION_4, SECTION_5, SECTION_6, SECTION_10 } from "./viz/sectionHeads.shorts";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import ZkCaseDiagram from "../ZkCaseDiagram";
import LiveBufferPeakViz from "./viz/LiveBufferPeakViz";
import MsmWindowPeakViz from "./viz/MsmWindowPeakViz";
import PairingGasStackViz from "./viz/PairingGasStackViz";

/** 원문 확인: 2026-10-04. 작은 수치는 별도 가정이다. */
export default function Article() { return <article className="space-y-16 [overflow-wrap:anywhere]">
<section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">1. 작은 증거를 만들 때도 큰 작업 공간이 들 수 있다</h2>
<ShortExplainer spec={SECTION_1} />
<p className="leading-8">가령 증거를 보내는 데 몇백 바이트면 충분하다고 하자. 작은 컴퓨터로도 손쉽게 만들 수 있을까? 답을 알려면 결과물의 크기와 별도로 증거를 만드는 동안 얼마만큼의 자료를 보관하는지 알아야 한다.</p>
<p className="leading-8">앞에서 본 <a href="/cs/crypto/stark-theory">실행표</a>와 <a href="/cs/crypto/polycommit">커밋먼트</a>를 한 작업의 실행 내역에 연결해 본다. 증명자가 쓸 메모리와 검증자가 부담할 연산 비용을 각각 구한다.</p>

<p data-stage-bridge="overview" className="text-sm leading-7 text-muted-foreground">같은 작업이어도 두 컴퓨터에 남는 자료는 다르다.</p>
</section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">2. 만드는 쪽은 메모리를, 확인하는 쪽은 연산 비용을 센다</h2>
<ShortExplainer spec={SECTION_2} />
<p className="leading-8">증명자는 실행 기록과 여러 위치에서 계산한 평가값, 중간 연산의 입력과 출력을 보관한다. 검증자는 증거와 공개값, 검증 규칙을 갖고 있다. 따라서 두 컴퓨터에 필요한 저장 공간도 다르다.</p>
<p className="leading-8">메모리 사용량은 한 시점에 어떤 자료가 함께 남아 있는지에 따라 결정된다. 앞에서 버린 자료와 뒤에서 새로 만든 자료를 무조건 더하면 최댓값을 과대평가할 수 있다. 반대로 그때 함께 쓰는 임시 자료를 빼면 필요한 공간을 적게 잡게 된다.</p>

<p data-stage-bridge="black-box" className="text-sm leading-7 text-muted-foreground">먼저 실행표의 행과 열을 정해 원본의 크기부터 계산한다.</p>
</section>
<section id="case" data-calculation-explained data-teach-level="0" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">3. 104만 8576행에 값이 64개씩 있으면 얼마나 클까?</h2>
<ShortExplainer spec={SECTION_3} />
<p className="leading-8">실행표에 2²⁰=1,048,576행과 64열이 있고 값 하나는 4바이트라고 가정한다. 1,048,576행에 행마다 64개, 값마다 4바이트를 곱하면 원본은 268,435,456바이트, 즉 256MiB다. 원래보다 8배 많은 위치에서 값을 구한 평가표는 2GiB다. 설명용 가정이며 특정 증명기에서 측정한 값은 아니다.</p>
<p className="leading-8">넓힌 표를 변환하면서 입력과 출력을 둘 다 보관하면 4GiB가 든다. 원본까지 남기면 4.25GiB다. 최종 증거가 작아도 이 자료들은 따로 공간을 차지한다. 같은 예에서 검증자는 페어링 4쌍과 공개 입력 3개를 처리한다고 가정한다.</p>

<p data-stage-bridge="case" className="text-sm leading-7 text-muted-foreground">원본 256MiB가 중간에 4.25GiB로 불어나는 순간을 살펴보자.</p>
</section>
<section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">4. 같은 순간에 남은 버퍼를 더해 가장 큰 합을 찾는다</h2>
<ShortExplainer spec={SECTION_4} />
<p className="leading-8">처음에는 원본 256MiB만 있다. 그다음 2GiB의 평가표를 만들고 변환하는 동안 출력용 버퍼 2GiB가 더 필요할 수 있다. 변환을 마치고 입력표를 해제하면 사용량이 다시 줄어든다.</p>
<p className="leading-8">같은 순간에 해시 트리나 곡선 연산의 작업 공간까지 필요하면 최댓값이 더 커진다. 기존 버퍼에 덮어쓰는지, 나중에 검사하려고 이전 값을 남겨 두는지도 확인해야 한다.</p>
<ZkCaseDiagram title="평가 단계에서 함께 쓰는 메모리" steps={["원본 256MiB", "평가 2GiB + 출력 2GiB", "원본 포함 4.25GiB"]} arrows={["평가 확장", "동시에 유지"]} />
<p data-stage-bridge="picture" className="text-sm leading-7 text-muted-foreground">저장 공간을 더 내주는 대신 계산을 줄이는 경우도 있다.</p>
</section>
<section id="need" data-teach-level="2" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">5. 계산 시간을 줄이면 메모리가 더 필요할 수 있다</h2>
<ShortExplainer spec={SECTION_5} />
<p className="leading-8">값을 미리 구하면 나중에 곱셈을 덜 하지만 저장할 표가 커진다. 여러 작업을 동시에 처리하면 장치를 더 많이 활용하는 대신 각 작업의 버퍼가 겹친다. 병렬 처리를 늘려도 작업 하나의 소요 시간이나 메모리 사용량이 줄어든다는 보장은 없다.</p>
<p className="leading-8">검증 비용을 줄이려고 증명을 다른 증명으로 감싸면 바깥 증명을 만드는 시간이 더 든다. 생성 시간과 메모리, 최종 검증 비용을 한 숫자로 합쳐 가장 나은 방식을 고르기 어려운 이유다.</p>

<p data-stage-bridge="need" className="text-sm leading-7 text-muted-foreground">시간과 저장 공간, 검증 비용을 비교하려면 단위부터 구별해야 한다.</p>
</section>
<section id="names" data-teach-level="3" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">6. 용량은 바이트로, 대역폭은 초당 바이트로, 검증 비용은 가스로 잰다</h2>
<ShortExplainer spec={SECTION_6} />
<p className="leading-8">GPU의 고대역폭 메모리(HBM)에서 용량은 바이트로, 대역폭은 초당 바이트로 잰다. GB는 10⁹바이트, GiB는 2³⁰바이트, MiB는 2²⁰바이트다. 같은 용량을 비교하려면 단위부터 맞춘다.</p>
<p className="leading-8">평가할 범위를 넓히는 LDE와 다항식을 변환하는 NTT는 많은 필드값을 읽고 쓴다. 여러 스칼라와 곡선점을 곱해 더하는 MSM은 입력점과 스칼라, 중간 결과를 모을 버킷을 보관한다. 마지막에 나온 점 하나만 세면 이 작업 공간을 빠뜨린다.</p>
<p className="leading-8">이더리움의 가스(gas)는 실행 규칙으로 정한 비용 단위다. 실행 시간이나 GPU 연산량과는 단위가 다르다. 클라이언트가 직접 제공하는 내장 연산(precompile)에는 규칙이 정한 가스 요율을 적용한다.</p>

<p data-stage-bridge="names" className="text-sm leading-7 text-muted-foreground">이제 실행표에 해시 자료를 더해 메모리를 가장 많이 쓰는 순간을 찾는다.</p>
</section>
<section id="mechanism" data-teach-level="4" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">7. 평가표와 해시 자료를 함께 보관하면 약 4.75GiB가 든다</h2>
<LiveBufferPeakViz />
<p className="leading-8">8배로 넓힌 평가표는 L=8,388,608행이다. 각 행을 32바이트 해시 하나로 요약해 트리의 잎으로 삼는다. 잎과 내부 노드를 모두 보관하는 완전 이진트리를 가정하면 노드는 2L−1개다. 해시 자료는 536,870,880바이트로 512MiB보다 32바이트 작다.</p>

<p className="leading-8">원본 256MiB, 평가용 버퍼 두 개 4GiB, 해시 자료를 함께 보관하면 약 4.75GiB다. 버퍼 하나를 먼저 해제하면 해시 단계에서 약 2.75GiB만 쓴다. 그래도 앞선 변환 단계에서 입출력에 원본까지 합쳐 4.25GiB를 쓰므로 전체 최댓값은 약 0.5GiB만 줄어든다. 차이는 버퍼를 해제한 시점에서 생긴다.</p>
<p className="leading-8">여러 번 변환하면서 읽고 쓴 바이트의 총합은 최대 사용량보다 클 수 있다. 작업을 나누거나 일부를 다시 계산하면 최대 사용량을 낮추는 대신 연산이 늘 수 있다. 실제 장치에서는 메모리 할당기의 여유분과 실행 중인 라이브러리, 전송용 버퍼가 차지하는 공간도 확인한다.</p>
<ExplainedFormula question="최대 메모리 사용량을 어떻게 구할까?" idea="시점마다 남은 버퍼의 크기를 더하고 그중 가장 큰 합을 고른다." formula={String.raw`M_{\mathrm{peak}}=\max_t\sum_{b\in\mathrm{live}(t)}\mathrm{bytes}(b)`}
            mobileFormula={String.raw`\begin{aligned}M(t)&=\sum_{b\in\mathrm{live}(t)}\mathrm{bytes}(b)\\M_{\mathrm{peak}}&=\max_t M(t)\end{aligned}`} annotatedFormula={String.raw`M_{\mathrm{peak}}=\max_t\sum_{b\in\mathrm{live}(t)}\mathrm{bytes}(b)`} operations={[{"expression": "\\mathrm{live}(t)", "annotation": ["시각 t에 아직 해제하지 않은 버퍼만 센다."]}, {"expression": "\\max_t", "annotation": ["한 장치가 감당해야 할 가장 큰 합이다."]}]} terms={[{"symbol": "b", "name": "버퍼", "description": "원본과 평가값, 해시, 임시 작업 공간 등을 가리킨다."}, {"symbol": "t", "name": "실행 시점", "description": "어느 버퍼가 동시에 남아 있는지 확인하는 기준이다."}, {"symbol": "bytes", "name": "크기", "description": "바이트로 단위를 맞춰 더한다."}]} interpretation="모든 자료를 남긴 예에서 최대 사용량은 256MiB+4GiB+(512MiB−32B)다." assumptions={["버퍼마다 실제 값의 크기와 여분으로 덧댄 공간까지 센다.", "서로 다른 장치에 남은 용량을 한 장치가 쓸 수 있는 공간으로 합치지 않는다."]} /><AlgorithmBlock title="메모리 최고점 산정 (의사코드)" input={["버퍼별 바이트 수와 할당·해제 시점"]} steps={[{"code": "각 시점의 할당은 live 집합에 넣고 해제는 제거", "note": "같은 공간을 다시 쓰면 한 번만 센다."}, {"code": "현재합←Σ bytes(live); peak←max(peak,현재합)", "note": "장치마다 따로 계산한다."}, {"code": "측정한 할당기·런타임 여유를 추가해 계산값과 실측 최고점 비교", "note": "배열 크기와 프로세스가 쓴 메모리를 구분한다."}]} output="장치별 예상 최고점과 남는 여유" />
<p data-stage-bridge="mechanism" className="text-sm leading-7 text-muted-foreground">먼저 해제한 경우와 계속 보관한 경우의 최대 사용량 차이는 약 0.5GiB다. 다른 연산에서도 같은 원리로 가장 큰 합을 찾는다.</p>
</section>
<section id="source" data-calculation-explained data-teach-level="5" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">8. MSM에서 단계별 작업 공간을 비교한다</h2>
<MsmWindowPeakViz />
<p className="leading-8">ICICLE 2.8.0 공식 문서는 스칼라와 인덱스를 보관하는 단계, 스칼라와 점, 버킷을 함께 보관하는 단계 중 더 큰 합으로 메모리를 추정한다. 이 식은 해당 버전의 구현에 쓰인다. 다른 버전에도 그대로 적용할 수 있다고 가정해서는 안 된다.</p>

<p className="leading-8">항은 2²⁰개다. 스칼라와 점, 버킷에 담긴 점은 각각 32바이트, 64바이트, 96바이트로 잡는다. 스칼라 256비트, 창 16비트, 사전 계산 배수 1, 배치 1을 가정하면 16묶음이다. 스칼라 32MiB, 인덱스 약 384MiB, 점 64MiB, 버킷 96MiB이므로 최댓값은 max(32+384,32+64+96)=416MiB다.</p>
<p className="leading-8">창을 18비트로 바꾸면 15묶음이다. 버킷은 점마다 96바이트 × 15묶음 × 묶음마다 2¹⁸개 = 377,487,360바이트로 360MiB다. 인덱스 360MiB와 스칼라 32MiB가 남은 첫 단계는 392MiB, 점과 버킷도 쓰는 다음 단계는 456MiB다. 최댓값은 456MiB다. 묶음이 줄었는데 메모리는 더 든다.</p>
<div id="source-icicle"><CitationBlock source="ICICLE2.8.0 · MSM / Memory usage estimation" citeKey={1} href="https://dev.ingonyama.com/2.8.0/icicle/primitives/msm"><p className="leading-8"><q>max(scalars + scalarIndices, scalars + points + buckets)</q></p><p className="leading-8">창이 16비트면 max(416,192)=416MiB이고 18비트면 max(392,456)=456MiB다. 자료형 크기와 설정을 가정해 계산한 값이다. 전체 증명기에서 직접 잰 수치는 아니다.</p></CitationBlock></div>
<p data-stage-bridge="source" className="text-sm leading-7 text-muted-foreground">창의 크기에 따라 메모리가 416MiB에서 456MiB로 늘었다. 검증자의 연산 비용은 가스로 계산한다.</p>
</section>
<section id="comparison" data-teach-level="6" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">9. 페어링 4쌍과 공개 입력 3개의 가스를 따로 구한다</h2>
<PairingGasStackViz />
<p className="leading-8">EIP1108의 BN254 요율표에서 페어링 검사는 34,000k+45,000가스다. k=4라면 181,000가스다. 검증기가 공개 입력 하나마다 스칼라곱 1회와 점 덧셈 1회를 수행한다고 가정한다. 입력 3개에 3×(6,000+150)=18,450가스가 든다. 두 항목을 합하면 199,450가스다.</p>
<p className="leading-8">이 합에는 호출과 메모리, 입력 검사, ABI, 호출 데이터(calldata), 기본 거래 비용과 구현에 따른 추가 연산이 빠져 있다. EIP197에 따르면 페어링 한 쌍의 인코딩은 192바이트다. 4쌍은 768바이트다. 이 크기는 내부 호출의 입력 길이이며 전송한 증거의 크기와 다를 수 있다.</p>
<p className="leading-8">같은 구성에서 공개 입력만 8개로 늘리면 181,000+8×6,150=230,200가스다. 30,750가스가 더 든다. 최종 증거를 구성하는 군 원소 수가 같아도 공개 입력을 선형 결합하는 비용은 늘 수 있다. 2026-10-04에 확인한 EIP1108의 표를 적용했다. 다른 체인과 곡선, 이후의 요율에는 그대로 적용하지 않는다.</p>
<div id="source-eip1108"><CitationBlock source="EIP1108 · Specification 요율표" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-1108"><p className="leading-8"><q>34 000 * k + 45 000</q></p><p className="leading-8">k=4라면 181,000가스다. ECADD 150과 ECMUL 6,000을 공개 입력 3개에 적용한 18,450가스를 더하면 199,450가스가 된다.</p></CitationBlock></div><div id="source-eip197"><CitationBlock source="EIP197 · Encoding" citeKey={1} href="https://eips.ethereum.org/EIPS/eip-197"><p className="leading-8"><q>192</q></p><p className="leading-8">페어링 입력 한 쌍의 192바이트에 4를 곱하면 768바이트다. 증거 크기나 전체 거래 가스와는 구별해야 한다.</p></CitationBlock></div>
<p data-stage-bridge="comparison" className="text-sm leading-7 text-muted-foreground">마지막으로 증명의 형식이나 하드웨어가 바뀌면 어떤 조건을 더 살펴야 할지 정리한다.</p>
</section>
<section id="limits" data-teach-level="7" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">10. 검증을 간소화하면 다른 비용과 전제가 생긴다</h2>
<ShortExplainer spec={SECTION_10} />
<p className="leading-8">STARK 증거를 Groth16 같은 다른 증명으로 감싸면 온체인 검증 방식과 증거 크기를 바꿀 수 있다. 그만큼 생성 시간이 더 들고 추가 키와 준비 작업, 곡선에 대한 가정이 필요하다. 안쪽에서 해시를 쓴다는 사실만으로 바깥쪽 곡선에도 양자 내성이 있다고 단정할 수 없다.</p>
<p className="leading-8">두 GPU의 메모리를 더한 값이 충분해도 한 장치에 동시에 올려야 하는 버퍼가 너무 크면 실행에 실패할 수 있다. 일을 나눌 수 있는지, 공통 자료를 복제하는지, 장치 사이에 얼마나 전송하는지 확인한다. 병렬 처리를 늘릴 때도 HBM 대역폭과 전송 시간을 함께 잰다.</p>
<p className="leading-8">이더리움의 빠른 블록 증명 연구 목표와 합의 규칙이 실제로 요구하는 증명은 구별해야 한다. <a href="/cs/blockchain/ethereum-future-roadmap">채택 현황</a>을 따로 확인한다. 실제 비교에는 같은 보안 목표와 프로그램, 입력, 버전, 하드웨어를 쓴다. 생성 시간과 장치별 최대 메모리, 증거 크기와 검증 가스를 각각 적는다.</p>

<p data-stage-bridge="limits" className="text-sm leading-7 text-muted-foreground">이제 실행 내역의 어느 가정이 증명자의 메모리와 검증자의 가스를 바꾸는지 확인할 수 있다.</p>
<ReviewPrompts questions={["해시를 만들기 전에 입력 버퍼 2GiB를 해제하면 전체 최댓값이 왜 달라질까? (답은 7절)", "MSM의 창을 16비트에서 18비트로 늘리면 왜 416MiB가 456MiB로 늘 수 있을까? (답은 8절)", "공개 입력을 3개에서 8개로 늘리면 예시에서 가스는 얼마나 더 들까? (답은 9절)"]} />
</section>
</article>; }
