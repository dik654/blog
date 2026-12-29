import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2, SECTION_3, SECTION_5, SECTION_6, SECTION_8, SECTION_9, SECTION_10 } from "./viz/sectionHeads.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs, fileTree } from "./codeRefsPinned";
import { CitationBlock } from "@/components/ui/citation-block";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import ZkCaseDiagram from "../ZkCaseDiagram";
import OneHotSelectViz from "./viz/OneHotSelectViz";
import TwistGammaViz from "./viz/TwistGammaViz";

/** 원문 확인: 2026-10-04. 작은 수치는 별도 가정이다. */
export default function Article() { const sidebar = useCodeSidebar(); return <><article className="space-y-16 [overflow-wrap:anywhere]">
<section id="overview" data-teach-level="S" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">1. 같은 답을 내도 읽고 쓴 위치는 다를 수 있다</h2>
<ShortExplainer spec={SECTION_1} />
<p className="leading-8">두 실행에서 같은 답이 나와도 서로 다른 칸에서 값을 읽었을 수 있다. 프로그램이 뜻한 대로 실행됐는지 알려면 계산 결과와 함께 어떤 명령이 어느 칸을 읽고 어디에 썼는지 확인해야 한다.</p>
<p className="leading-8">앞에서 영수증에 적힌 결과를 확인했다. 이번에는 Jolt의 덧셈 한 번을 예로 들어 계산과 메모리 기록을 맞춰 본다. 구현은 2026-10-02에 공개한 특정 버전을 기준으로 삼아 원 논문과 이후의 변경 사항을 구별한다.</p>

<p data-stage-bridge="overview" className="text-sm leading-7 text-muted-foreground">두 실행을 대조하려면 먼저 양쪽에 어떤 기록이 필요한지 알아야 한다.</p>
</section>
<section id="black-box" data-teach-level="B" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">2. 실행 기록을 프로그램과 공개 입출력에 맞춰 본다</h2>
<ShortExplainer spec={SECTION_2} />
<p className="leading-8">프로그램을 실행하면 명령의 위치와 각 명령이 읽고 쓴 값이 기록된다. 증명자는 계산이 명령의 규칙을 따랐는지, 저장한 값을 다음에 읽을 때까지 그대로 유지했는지 확인할 자료를 만든다.</p>
<p className="leading-8">검증자는 기대한 프로그램과 공개 입출력을 정하고 그 자료를 검사한다. 프로그램 이름이나 화면에 나온 답만으로는 기록이 어느 실행에서 나왔는지 확인할 수 없다.</p>

<p data-stage-bridge="black-box" className="text-sm leading-7 text-muted-foreground">덧셈 명령 하나가 남기는 기록을 네 칸에 적어 보자.</p>
</section>
<section id="case" data-teach-level="0" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">3. 두 칸에서 3과 4를 읽고 다른 칸에 7을 쓴다</h2>
<ShortExplainer spec={SECTION_3} />
<p className="leading-8">작업에 쓸 레지스터, 곧 값을 잠깐 저장할 칸을 가정한다. 위치 1에 3, 위치 2에 4, 위치 3에 0이 있다. 덧셈 명령이 위치 1과 2를 읽고 합을 위치 3에 쓴다. 결과는 7이고 위치 3의 값도 7만큼 늘어난다. 숫자와 위치는 설명을 위해 정했다.</p>
<p className="leading-8">메모리는 [0,3,4,0]에서 [0,3,4,7]로 바뀐다. 실제 레지스터 가운데 네 칸만 그린 예다. 입력 3과 4가 맞아도 합을 8로 썼다면 계산에서, 다른 칸에 7을 썼다면 주소에서 오류가 난다.</p>

<p data-stage-bridge="case" className="text-sm leading-7 text-muted-foreground">값을 읽거나 쓸 때 어느 칸을 골랐는지 어떻게 표시할 수 있을까?</p>
</section>
<section id="picture" data-teach-level="1" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">4. 주소를 나타내는 벡터에는 1이 한 번만 나온다</h2>
<OneHotSelectViz />
<p className="leading-8">위치 1을 읽으려면 [0,1,0,0]과 메모리 [0,3,4,0]을 같은 자리끼리 곱해 더한다. 그러면 3만 남는다. 위치 2를 고르는 [0,0,1,0]으로는 4를 얻는다. 위치 3에 쓸 때는 [0,0,0,1]에 변화량 7을 곱해 해당 칸만 바꾼다.</p>
<p className="leading-8">선택 벡터의 값을 자유롭게 정하면 여러 칸을 고르거나 분수로 나누어 섞을 수 있다. 주소 하나를 가리키려면 각 값이 0 또는 1이고 전체 합이 1이어야 한다.</p>
<ZkCaseDiagram title="같은 저장 위치 읽기와 쓰기" steps={["[0,3,4,0]", "위치 1→3 · 위치 2→4", "위치 3에 7 → [0,3,4,7]"]} arrows={["선택 벡터", "변화량 7"]} />
<p data-stage-bridge="picture" className="text-sm leading-7 text-muted-foreground">칸이 많아지면 표와 메모리를 매번 통째로 다루기 어렵다.</p>
</section>
<section id="need" data-teach-level="2" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">5. 명령표에서 필요한 값과 메모리에서 바뀐 값만 구한다</h2>
<ShortExplainer spec={SECTION_5} />
<p className="leading-8">64비트 입력의 모든 조합과 결과를 표에 담아 두기는 현실적으로 불가능하다. 명령이 하는 계산을 작은 단위로 나누거나 표에서 필요한 위치의 값만 구하는 규칙을 쓴다.</p>
<p className="leading-8">메모리 전체를 매번 복사해 두는 데도 비용이 든다. 이전 값에 그 주소에서 일어난 변화량만 더하면 현재 값을 복원할 수 있다. 이때 값과 주소를 함께 확인해야 엉뚱한 칸에 생긴 변화를 가려낼 수 있다.</p>

<p data-stage-bridge="need" className="text-sm leading-7 text-muted-foreground">명령표는 읽기만 하지만 메모리는 읽은 뒤 다시 쓰기도 한다. 두 검사에는 어떤 이름이 붙을까?</p>
</section>
<section id="names" data-teach-level="3" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">6. 명령표 조회와 메모리 읽기·쓰기를 따로 검사한다</h2>
<ShortExplainer spec={SECTION_6} />
<p className="leading-8">정해진 표에서 값을 읽는 일을 조회(lookup)라고 한다. 주소는 한 자리만 1인 벡터(one-hot)로, 저장한 값의 변화는 증감량(increment)으로 나타낸다. 읽기 전용 표를 검사하는 Shout과 읽기·쓰기를 검사하는 Twist가 이런 표현을 쓴다.</p>
<p className="leading-8">여러 항의 합이 맞는지 확인하는 합 검사(sumcheck)는 변수를 하나씩 줄여 임의의 점에서 값을 구하는 문제로 바꾼다. 그 값이 처음에 고정한 자료와 일치하는지는 커밋먼트를 열어 확인한다. <a href="/cs/crypto/hyperplonk#sumcheck">합 검사</a>와 <a href="/cs/crypto/polycommit">다항식 커밋먼트</a>에서 두 역할을 따로 살펴볼 수 있다.</p>
<p className="leading-8">Jolt는 이 검사를 조합한 RISC-V 가상 머신(zkVM)이다. 확인한 버전의 공식 안내서는 명령 집합을 RV64IMAC로, 개발 단계를 알파로 명시한다. 2023년 원 논문 이후 2025년에 Twist와 Shout을 도입했고 64비트로 전환했다.</p>

<p data-stage-bridge="names" className="text-sm leading-7 text-muted-foreground">덧셈 명령 ADD를 실행할 때 명령과 메모리가 각각 어떤 값을 남기는지 살펴보자.</p>
</section>
<section id="lookup-sumcheck" data-teach-level="4" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">7. 덧셈 결과도 7이고 이번에 늘어난 값도 7이다</h2>
<TwistGammaViz />
<p className="leading-8">실행을 기록하는 tracer의 ADD.exec는 두 레지스터 값을 wrapping_add로 더해 목적 레지스터에 쓴다. 3과 4의 합은 7이다. 반면 64비트 부호 없는 정수의 최댓값에 1을 더하면 담을 수 있는 범위를 넘어 0으로 돌아온다. 일반 정수 덧셈과 다른 점이다.</p>
<p className="leading-8">표를 조회할 때도 입력에서 명령의 비트 폭인 XLEN만큼만 남긴다. ADD의 결과는 같은 wrapping_add와 마스크로 구한다. 조회 위치를 만들 때는 더 넓은 u128에 합을 담을 수 있다. 결과 7과 표의 주소가 같은 자료형일 필요는 없다.</p>

<p className="leading-8">목적 위치 3에는 이전 값 0에 변화량 7을 더한 7이 남는다. Twist는 읽고 쓴 값에 질문값 γ의 거듭제곱을 차례로 곱해 더한다. γ=2라고 가정하면 쓴 값 7과 읽은 값 3, 4를 묶은 합은 7+2×3+4×4=29다. 주소와 이전 값, 변화량으로 다시 계산한 합도 29여야 한다.</p>
<CodeViewButton label="ADD.exec · 실제 레지스터 실행" onClick={() => sidebar.open("jolt-exec", codeRefs["jolt-exec"])} />
<p data-stage-bridge="lookup-sumcheck" className="text-sm leading-7 text-muted-foreground">명령의 결과는 7이고 세 값을 대조할 때 쓰는 합은 29다. 먼저 덧셈 코드를 따라가 보자.</p>
</section>
<section id="source" data-teach-level="5" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">8. 입력과 덧셈 결과에 같은 비트 마스크를 씌운다</h2>
<ShortExplainer spec={SECTION_8} />
<p className="leading-8"><code className="break-all">crates/jolt-lookup-tables</code>의 ADD 구현에서 <code className="break-all">to_instruction_inputs</code>는 각 레지스터 값과 마스크에 비트 AND 연산을 적용한다. <code className="break-all">to_lookup_output</code>은 <code className="break-all">x.wrapping_add(y as u64) &amp; mask</code>를 반환한다. XLEN=64라면 입력 3과 4는 마스크를 거쳐도 그대로 남고 더한 결과는 7이다.</p>
<p className="leading-8">같은 파일의 <code className="break-all">to_lookup_operands</code>는 0과 u128에 담은 합을 반환한다. 첫 성분 0은 표 조회에 쓰는 값이다. 레지스터 0을 읽으라는 뜻은 없으며 실제 주소는 별도 기록에서 확인한다.</p>
<p className="leading-8">확인한 소스의 식별자는 <code className="break-all">47130f3dc9a51a7ac2754a98ff0aa31981a6b810</code>이다. 코드 버튼을 누르면 보관한 원본 파일 전체에서 함수와 줄 번호를 확인할 수 있다. 여기서는 소스와 예시 수치를 대조했다. 이 컴퓨터에서 Jolt 증명기 전체를 실행해 성능을 측정하지는 않았다.</p>
<CodeViewButton label="ADD lookup · 8–30행" onClick={() => sidebar.open("jolt-lookup", codeRefs["jolt-lookup"])} /><div id="paper-jolt-source"><CitationBlock source="a16z/jolt · ADD LookupQuery, commit 47130f3" citeKey={1} href="https://github.com/a16z/jolt/blob/47130f3dc9a51a7ac2754a98ff0aa31981a6b810/crates/jolt-lookup-tables/src/instructions/riscv/add.rs"><p className="leading-8"><q>x.wrapping_add(y as u64) &amp; mask</q></p><p className="leading-8">x=3, y=4, XLEN=64를 대입한 결과는 7이다. 주소와 메모리 기록도 맞는지는 별도로 검사해야 한다.</p></CitationBlock></div>
<p data-stage-bridge="source" className="text-sm leading-7 text-muted-foreground">이제 덧셈 결과 7을 읽고 쓴 기록과 공개 출력에 연결한다.</p>
</section>
<section id="artifact" data-teach-level="6" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">9. 읽고 쓴 값과 공개 출력을 한 실행 기록에 연결한다</h2>
<ShortExplainer spec={SECTION_9} />
<p className="leading-8"><code className="break-all">memory_checking.rs</code>의 <code className="break-all">read_write_checking_input</code>은 rd+γ·rs1+γ²·rs2를 구한다. 예시처럼 γ=2면 합은 29다. 다른 쪽은 해당 시점을 고르고 목적 주소의 이전 값과 변화량, 두 주소에서 읽은 값을 이용한다. 네 칸의 선택 벡터로 계산해도 7+6+16, 곧 29가 나온다.</p>
<p className="leading-8">실제 합 검사는 모든 칸을 공개하지 않고 임의의 점에서 다항식의 값을 구한다. 선택 벡터를 다항식으로 확장하면 그 점의 값은 0이나 1이 아닐 수 있다. 정수 주소를 그린 예와 구별하려면 원래 격자의 제약과 마지막 커밋먼트 열기 결과를 함께 살펴야 한다.</p>
<p className="leading-8">검증자의 <code className="break-all">absorb_transcript_preamble</code>은 준비 자료의 요약값과 공개 입력(inputs), 공개 출력(outputs), 실행 길이(trace_length) 등을 해시할 기록에 넣는다. 공개 출력 바이트가 7에서 8로 바뀌면 이 기록도 달라져 이전 질문과 검증 과정을 그대로 쓸 수 없다. 앱이 기대한 프로그램과 공개값을 정확히 전달해야 하는 이유다.</p>
<CodeViewButton label="Twist 읽기·쓰기 식 · 36–54행" onClick={() => sidebar.open("jolt-memory", codeRefs["jolt-memory"])} /><CodeViewButton label="공개 입출력 기록 · 916–949행" onClick={() => sidebar.open("jolt-transcript", codeRefs["jolt-transcript"])} /><div id="source-jolt-memory"><CitationBlock source="a16z/jolt · read_write_checking_input, commit 47130f3" citeKey={1} href="https://github.com/a16z/jolt/blob/47130f3dc9a51a7ac2754a98ff0aa31981a6b810/crates/jolt-claims/src/twist/memory_checking.rs"><p className="leading-8"><q>rd + γ·rs1 + γ²·rs2</q></p><p className="leading-8">rd=7, rs1=3, rs2=4, γ=2를 대입하면 29다. 주소와 변화량으로 다시 구한 값도 29다.</p></CitationBlock></div><div id="paper-twist-shout"><CitationBlock source="Twist and Shout: Faster memory checking arguments via one-hot addressing and increments" citeKey={2} href="https://eprint.iacr.org/2025/105.pdf"><p className="leading-8"><strong>문제</strong>는 메모리를 읽고 썼다는 증거를 만드는 비용이다.</p><p className="leading-8"><strong>기여</strong>는 한 칸만 고르는 주소와 변화량으로 읽기 전용 검사와 읽기·쓰기 검사를 구성한 점이다.</p><p className="leading-8"><strong>전제</strong>로 주소의 유효성과 다항식 검사, 커밋먼트의 가정을 둔다.</p><p className="leading-8"><strong>근거 범위</strong>는 2025-02-27에 개정한 논문의 비용 분석까지다.</p><p className="leading-8"><strong>일반화의 한계</strong>가 있다. 논문에 실린 배수를 모든 Jolt 실행에서 측정한 속도로 볼 수는 없다.</p></CitationBlock></div>
<p data-stage-bridge="artifact" className="text-sm leading-7 text-muted-foreground">실행 기록은 서로 맞는다. 이제 이 대조로 어디까지 확인했는지 구분할 차례다.</p>
</section>
<section id="release" data-teach-level="7" className="scroll-mt-20 space-y-6">
<h2 className="text-2xl font-bold">10. 결과 7을 어느 프로그램이 냈는지 확인한다</h2>
<ShortExplainer spec={SECTION_10} />
<p className="leading-8">ADD의 결과가 7이라는 사실만으로 전체 프로그램이 맞다고 결론 내릴 수 없다. 명령 위치와 코드, 초기 메모리, 읽고 쓴 순서, 공개 입출력, 명령 집합을 함께 확인해야 한다. 결과를 8로 적은 경우와 주소가 다른 경우에는 각각 다른 검사가 필요하다.</p>
<p className="leading-8">버전에 따라 기능과 증명 구성이 달라지므로 어떤 커밋먼트와 영지식 설정을 썼는지 살펴야 한다. zkVM이라는 이름만 보고 모든 설정에서 비밀이 유지되거나 양자 내성을 갖춘다고 단정할 수 없다.</p>
<p className="leading-8">성능을 비교하려면 프로그램, 입력, 실행 길이, 명령 집합, 보안 매개변수와 하드웨어를 같게 두어야 한다. 산술 함수 하나의 속도로 전체 증명 시간을 추정할 수 없다. <a href="/cs/crypto/prover-memory-and-verifier-cost">증명기 메모리와 검증 비용</a>에서 같은 작업을 서로 다른 단위로 기록하는 법을 다시 볼 수 있다.</p>
<div id="paper-jolt"><CitationBlock source="Jolt: SNARKs for Virtual Machines via Lookups" citeKey={2} href="https://eprint.iacr.org/2023/1217.pdf"><p className="leading-8"><strong>문제</strong>는 가상 머신의 명령을 반복해 검사할 때 드는 비용이다.</p><p className="leading-8"><strong>기여</strong>는 명령의 계산을 표 조회로 확인할 수 있게 구성한 점이다.</p><p className="leading-8"><strong>전제</strong>로 논문에 명시한 명령표와 조회, 커밋먼트의 가정을 사용한다.</p><p className="leading-8"><strong>근거 범위</strong>는 2023년 논문이 제안한 구성과 비용 설계까지다.</p><p className="leading-8"><strong>일반화의 한계</strong>가 있다. 이후에 도입한 Twist와 Shout이나 RV64 구현 전체를 이 논문이 설명하지는 않는다.</p></CitationBlock></div>
<p data-stage-bridge="release" className="text-sm leading-7 text-muted-foreground">두 실행의 답이 모두 3+4=7이라도 같은 프로그램이 같은 칸에서 읽고 썼는지 기록으로 대조한다.</p>
<ReviewPrompts questions={["3과 4의 합을 7 대신 8로 쓴 경우와 다른 주소에 7을 쓴 경우는 각각 어떻게 가려낼까? (답은 10절)", "γ=2라면 세 레지스터의 값을 어떻게 묶어 29를 얻을까? (답은 9절)", "공개 출력 바이트가 7에서 8로 바뀌면 어느 함수의 입력이 달라질까? (답은 9절)"]} />
</section>
</article><CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{ jolt: fileTree }} projectMetas={{ jolt: { id: "jolt", label: "a16z/jolt · 47130f3", badgeClass: "border-primary text-primary" } }} /></>; }
