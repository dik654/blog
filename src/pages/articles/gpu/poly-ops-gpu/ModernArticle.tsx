import ShortExplainer from "@/components/viz/ShortExplainer";
import { MOVE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ModernPolyOpsViz } from "./ModernPolyOpsViz";
import PointwiseMeaningViz from "./viz/PointwiseMeaningViz";
import HornerChainViz from "./viz/HornerChainViz";
import ThroughputCountViz from "./viz/ThroughputCountViz";

const SPPARK_NTT = "https://github.com/supranational/sppark/blob/17278d74295392f9813f009300b257a688422b7a/ntt/ntt.cuh";
const CKZG = "https://github.com/ethereum/c-kzg-4844/blob/e125905e5e01186e6ccb7a0ced4845bf7eddbcfe/src/ckzg.c";
const ICICLE = "https://github.com/ingonyama-zk/icicle/tree/6c77775961b0e4dc2be359feec1ac11536c18043";

export default function ModernPolyOpsGpuArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">GPU에서 다항식 계산하기</p>
        <h2 className="text-3xl font-bold tracking-tight">배열의 첫 숫자는 상수항일까, 첫 지점의 값일까</h2>
        <ModernPolyOpsViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90">배열 (1, 2)를 다항식의 계수라고 읽으면 1+2X다. 두 지점에서 계산한 값이라고 읽으면 첫 지점의 값은 1이고 다음 값은 2다. <strong>배열을 넘길 때 각 칸이 무엇을 뜻하는지도 알려 줘야 한다.</strong></p>
      <p><a className="text-primary hover:underline" href="/cs/crypto/polynomials">다항식</a>과 <a className="text-primary hover:underline" href="/cs/crypto/fft">수론적 변환(NTT)</a> 글에서 계수와 지점별 값, 보간과 소멸 다항식을 다룬다. 여기서는 GPU가 계수를 옮겨 잡은 지점에서의 값으로 바꿔 계산한 뒤 몫과 증명에 쓸 계수를 돌려주는 과정을 살펴본다.</p>
      <div className="space-y-3">
        <p>실행 기록에는 유한체와 자료 형식, 계산할 지점들의 집합과 그 집합을 옮겨 만든 코셋(coset)의 식별자를 남긴다. 배열의 길이 N과 저장 순서도 함께 적는다.</p>
        <p>원소가 몽고메리 표현인지 표준 표현인지, 몇 번째 증명 시도에 쓰는 자료인지도 기록한다. 길이와 원소의 자료형만 확인하면 계수와 지점별 값을 구분할 수 없다.</p>
      </div>
      <ContentBoundary article="poly-ops-gpu" />
    </section>

    <section id="form-domain" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 배열의 의미</p>
        <h2 className="mt-2 text-2xl font-bold">같은 자리의 숫자끼리 곱하면 무엇이 나올까</h2>
        <PointwiseMeaningViz />
      </header>
      <div className="space-y-3">
        <p>계수 배열의 i번 칸에는 X의 i제곱에 곱할 수가 들어 있다. 지점별 값의 배열에서는 j번 칸에 j번째 지점에서 계산한 다항식의 값이 들어 있다.</p>
      </div>
      <div className="space-y-3">
        <p>지점이 같은 두 배열을 자리별로 곱하면 각 지점에서 두 다항식을 곱한 값을 얻는다. N개 지점의 변환을 거꾸로 적용하면 계수의 순환 합성곱에 해당한다.</p>
        <p>계수끼리 같은 자리에서 곱하면 그 자리의 두 계수를 곱한 값만 나온다. 지점별 값을 쓰더라도 단위근이나 코셋을 정하는 값, 지점의 순서가 다르면 그대로 곱할 수 없다.</p>
      </div>
      <ExplainedFormula question="길이가 같은 두 배열을 어떻게 구별할까?" idea={<>실제 값의 요약값에 유한체, 배열의 의미와 길이, 계산 지점과 순서, 증명 시도 번호를 묶어 식별자를 만든다.</>} mobileFormula={"\\begin{aligned}A=H(&\\mathrm{field}\\|\\mathrm{form}\\|N\\\\&\\|\\mathrm{domain}\\|\\mathrm{order}\\\\&\\|\\mathrm{gen}\\|H(\\mathrm{bytes}))\\end{aligned}"} formula={String.raw`A=H(\mathrm{field}\|\mathrm{form}\|N\|\mathrm{domain}\|\mathrm{order}\|\mathrm{gen}\|H(\mathrm{bytes}))`}
      annotatedFormula={String.raw`\begin{gathered}A=H(\underbrace{\mathrm{field}\|\mathrm{form}}_{\text{유한체와 형식}}\|\underbrace{N\|\mathrm{domain}\|\mathrm{order}}_{\text{길이와 지점 및 순서}}\\[6pt]\|\underbrace{\mathrm{gen}}_{\text{증명 시도}}\|\underbrace{H(\mathrm{bytes})}_{\text{실제 값}})\end{gathered}`}
      operations={[
  { expression: String.raw`\mathrm{field}\|\mathrm{form}`, annotation: ["같은 바이트를 읽더라도 계수와 지점별 값의 식별자는 달라야 한다."] },
  { expression: String.raw`N\|\mathrm{domain}\|\mathrm{order}`, annotation: ["단위근과 코셋을 맞춘다.","일반 순서인지 각 번호의 비트를 뒤집은 순서인지도 확인한다."] },
  { expression: String.raw`H(\mathrm{bytes})`, annotation: ["마지막에 버퍼의 요약값을 묶는다.","0이 많아 값만으로 형식을 구분하기 어려워도 앞의 형식 표식이 남는다."] },
]} terms={[
        {symbol:"A",name: "배열 식별자", description: "커널의 입출력 기록에 남기는 요약값이다."},
        {symbol:"H",name: "해시 함수", description: "길이를 명시해 부호화한 설명과 바이트에 적용하는 충돌 저항성 해시 함수다."},
        {symbol:"field",name: "유한체 식별자", description: "법과 내부 표현의 판본을 나타낸다."},
        {symbol:"form",name: "배열 형식", description: "각 칸이 계수인지 지점별 값인지 구분한다."},
        {symbol:"N",name: "논리 길이", description: "차수의 상한과 계산 지점 수에 맞춘 원소 수다."},
        {symbol:"domain",name: "계산 지점", description: "단위근과 코셋을 정하는 값을 포함한다."},
        {symbol:"order",name: "저장 순서", description: "일반 순서와 번호의 비트를 뒤집은 순서 등을 구별한다."},
        {symbol:"gen",name: "증명 시도 번호", description: "같은 증명 시도에 속하는 단계인지 확인하는 값이다."},
        {symbol:"bytes",name: "버퍼의 바이트", description: "유한체 원소를 정해진 형식으로 기록한 값이다."},
      ]} assumptions={["각 항목의 길이를 명시해 하나의 표준 형식으로 부호화하고 해시 함수의 종류와 판본을 고정한다.","배열 식별자만으로 외부에서 주장한 다항식의 의미와 증명 전체의 건전성을 확인할 수는 없다."]} interpretation="같은 바이트라도 계수와 지점별 값은 식별자가 달라야 한다. 0이 많은 시험 입력에서는 두 형식을 혼동해도 숫자만 보고는 알아채기 어렵다." />
    </section>

    <section id="coset-plan" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 코셋에서 계산하기</p>
        <h2 className="mt-2 text-2xl font-bold">계수 (1, 2)가 (1, 6)으로 바뀌는 이유</h2>
        <ShortExplainer spec={MOVE} />
      </header>
      <ExplainedFormula question="지점을 g배 옮기면 계수는 어떻게 바뀔까?" idea={<>f(gX)에서 i차 항의 계수는 원래 계수에 g의 i제곱을 곱한 값이다. 새 계수에 수론적 변환을 적용하면 원래 다항식을 옮긴 지점에서 계산한 값을 얻는다.</>} mobileFormula={"\\begin{aligned}\\tilde a_i&=a_i g^i\\\\\\operatorname{NTT}_\\omega(\\tilde a)_j&=\\sum_{i=0}^{N-1}a_i(g\\omega^j)^i\\\\&=f(g\\omega^j)\\end{aligned}"} formula={String.raw`\tilde a_i=a_i g^i,\qquad \operatorname{NTT}_{\omega}(\tilde a)_j=\sum_{i=0}^{N-1}a_i(g\omega^j)^i=f(g\omega^j)`}
      annotatedFormula={String.raw`\underbrace{\tilde a_i=a_i g^i}_{\text{계수에 곱할 값}},\qquad \operatorname{NTT}_{\omega}(\tilde a)_j=\underbrace{\sum_{i=0}^{N-1}a_i(g\omega^j)^i}_{\text{옮긴 지점에서 계산한 값}}=f(g\omega^j)`}
      operations={[
  { expression: String.raw`\tilde a_i=a_i g^i`, annotation: ["f(gX)의 i차 계수를 구한다.","f=1+2X이고 g=3이면 새 계수는 (1, 6)이다."] },
  { expression: String.raw`\sum_{i=0}^{N-1}a_i(g\omega^j)^i`, annotation: ["단위근의 거듭제곱마다 새 다항식의 값을 구한다.","원래 다항식에 3ωʲ을 넣은 값과 같다."] },
]} terms={[
        {symbol:"a_i",name: "원래 계수", description: "다항식 f에서 X의 i제곱 앞에 붙는 값이다."},
        {symbol:"i",name: "계수 번호", description: "0부터 N−1까지의 차수다."},
        {symbol:"g",name: "코셋을 정하는 값", description: "기준 부분군의 각 지점에 곱하는 0이 아닌 유한체 원소다."},
        {symbol:String.raw`\tilde a_i`,name: "바뀐 계수", description: "원래 계수에 g의 i제곱을 곱해 변환에 넣을 값이다."},
        {symbol:String.raw`\omega`,name: "원시 단위근", description: "거듭제곱으로 원소가 N개인 곱셈 부분군을 만드는 값이다."},
        {symbol:"j",name: "지점 번호", description: "옮긴 지점 gωʲ의 번호다."},
        {symbol:"N",name: "지점 수", description: "변환 길이이자 빈 계수에 0을 채워 맞출 배열의 길이다."},
        {symbol:"f",name: "다항식", description: "정해 둔 유한체에서 차수가 N보다 작은 다항식이다."},
      ]} assumptions={["g는 0이 아니며 gΩ가 원하는 코셋이어야 한다. 유한체의 곱셈군 크기를 나누는 2의 거듭제곱 중에서 변환 길이 N을 고른다.","역변환 결과를 정규화한 뒤 i번 계수에 g의 i제곱의 역수를 곱하고 출력 순서를 확인한다."]} interpretation="f=1+2X이고 g=3이면 새 계수는 (1, 6)이다. 단위근의 j제곱에서 계산하면 원래 다항식에 3ωʲ을 넣은 값을 얻는다." />
      <p>스파크(sppark)의 해당 판은 정변환 전에 계수에 거듭제곱을 곱하고 역변환 뒤에 원상태로 돌린다. 별도의 커널로 둘지 다른 단계에 합칠지는 같은 작업에서 데이터 이동량과 레지스터 사용량을 재고 결정한다.</p>
      <div id="paper-sppark-coset"><CitationBlock type="code" citeKey={1} source="sppark ntt.cuh · commit 17278d7" href={SPPARK_NTT}><p><strong>스파크의 ntt.cuh</strong>는 코셋에 맞춘 거듭제곱의 적용 위치와 비트 순서를 정한다. CT와 GS 변환, 비트 순서 뒤집기, 정변환 전과 역변환 후의 거듭제곱 계산을 조합한다.</p><p>17278d7 판에서 유한체와 NTTParameters, 방향과 종류, 순서를 고정한다. 이 구현의 실행 순서가 근거다. 다른 라이브러리는 단계의 순서나 통합 방식, 성능이 다를 수 있다.</p></CitationBlock></div>
    </section>

    <section id="recurrence-map" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 호너법과 조립제법</p>
        <h2 className="mt-2 text-2xl font-bold">다음 계수를 더하기 전에 어떤 값이 필요할까</h2>
        <HornerChainViz />
      </header>
      <div className="space-y-3">
        <p>호너법으로 한 지점의 값을 구할 때와 조립제법으로 (f−y)를 (X−z)로 나눌 때는 높은 차수에서 얻은 결과가 다음 계산에 들어간다. 계수마다 스레드를 하나씩 배정해 모두 동시에 시작하면 앞의 계산값이 아직 없다.</p>
        <p>여러 다항식이나 지점을 묶거나 앞 구간의 계산을 합쳐 가는 병렬 알고리즘을 쓸 수 있다. 추가로 배열을 몇 번 읽고 쓰는지, 임시 공간은 얼마나 드는지, 어느 크기부터 더 빠른지 측정한다.</p>
      </div>
      <ExplainedFormula question="호너법에서 이전 계산값은 어디에 쓰일까?" idea={<>최고차항의 계수부터 시작한다. 직전 결과에 z를 곱한 뒤 다음 계수를 더한다.</>} mobileFormula={"\\begin{aligned}h_d&=a_d\\\\h_i&=h_{i+1}z+a_i\\\\i&=d-1,\\ldots,0\\\\f(z)&=h_0\\end{aligned}"} formula={String.raw`h_{d}=a_d,\qquad h_i=h_{i+1}z+a_i\;(i=d-1,\ldots,0),\qquad f(z)=h_0`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{h_{d}=a_d}_{\text{최고차항의 계수}},\\[6pt]\underbrace{h_i=h_{i+1}z+a_i}_{\text{직전 결과를 사용}}\;(i=d-1,\ldots,0),\qquad \underbrace{f(z)=h_0}_{\text{마지막 값}}\end{gathered}`}
      operations={[
  { expression: String.raw`h_{d}=a_d`, annotation: ["f=1+2X+3X²에서 최고차항의 계수는 3이다.","h₂=3으로 시작한다."] },
  { expression: String.raw`h_i=h_{i+1}z+a_i`, annotation: ["직전 결과가 있어야 다음 값을 구한다.","z=2이면 h₁=3×2+2=8이다."] },
  { expression: String.raw`f(z)=h_0`, annotation: ["h₀=8×2+1=17이 곧 f(2)다.","계수마다 스레드를 따로 두어도 이전 값이 필요하다."] },
]} terms={[
        {symbol:"d",name: "다항식의 차수", description: "계수가 0이 아닌 항 중 가장 높은 차수다."},
        {symbol:"a_i",name: "계수", description: "i차 항에 곱하는 유한체 원소다."},
        {symbol:"z",name: "계산 지점", description: "다항식에 대입할 유한체 원소다."},
        {symbol:"h_i",name: "호너법의 중간값", description: "높은 차수부터 i차 항까지 z를 곱하고 다음 계수를 더해 온 값이다."},
        {symbol:"i",name: "계수 번호", description: "d−1부터 0까지 하나씩 줄여 나간다."},
        {symbol:"f(z)",name: "다항식의 값", description: "마지막으로 구한 h₀다."},
      ]} assumptions={["같은 유한체의 계수를 정해 둔 차수 순으로 놓고 중간값이 표현 범위를 넘지 않게 계산한다.","독립적인 여러 작업을 함께 처리할 수 있어도 한 작업에서는 직전 값이 먼저 나와야 한다."]} interpretation="f=1+2X+3X²에 2를 넣으면 h₂=3, h₁=8, h₀=17이다. 이 점화식에서는 계수만 보고 h₁과 h₀을 동시에 구할 수 없다." />
      <ExplainedFormula question="나눗셈에서 몫과 나머지를 어떻게 검산할까?" idea={<>호너법과 같이 높은 차수부터 내려오며 몫의 계수를 구한다. 나머지 정리에 따라 마지막 값이 나머지 f(z)다.</>} mobileFormula={"\\begin{aligned}q_{d-1}&=a_d\\\\q_{i-1}&=a_i+zq_i\\\\r&=a_0+zq_0\\\\f(X)&=(X-z)q(X)+r\\end{aligned}"} formula={String.raw`q_{d-1}=a_d,\quad q_{i-1}=a_i+zq_i,\quad r=a_0+zq_0,\quad f(X)=(X-z)q(X)+r`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{q_{d-1}=a_d,\quad q_{i-1}=a_i+zq_i}_{\text{몫의 계수}},\\[6pt]\underbrace{r=a_0+zq_0}_{\text{나머지}},\quad \underbrace{f(X)=(X-z)q(X)+r}_{\text{검산할 항등식}}\end{gathered}`}
      operations={[
  { expression: String.raw`q_{i-1}=a_i+zq_i`, annotation: ["최고차항에서 내려오며 몫의 계수를 구한다.","z=2이면 q₁=3, q₀=2+2×3=8이다."] },
  { expression: String.raw`r=a_0+zq_0`, annotation: ["나머지 f(z)는 1+2×8=17이다.","이 값을 증명하려는 값 y와 비교한다."] },
  { expression: String.raw`f(X)=(X-z)q(X)+r`, annotation: ["(X−2)(3X+8)+17이 원래 식과 같은지 확인한다.","나머지가 y와 다르면 f−y가 나누어떨어지지 않는다."] },
]} terms={[
        {symbol:"q_i",name: "몫의 계수", description: "몫 q의 i차 항에 곱하는 수다."},
        {symbol:"a_i",name: "입력 계수", description: "원래 다항식의 i차 항에 곱하는 수다."},
        {symbol:"z",name: "나누는 식의 근", description: "X−z를 0으로 만드는 유한체 원소다."},
        {symbol:"r",name: "나머지", description: "증명하려는 값 y와 비교할 f(z)다."},
        {symbol:"f(X)",name: "나눌 다항식", description: "X−z로 나누기 전의 식이다."},
        {symbol:"q(X)",name: "몫", description: "원래 다항식보다 차수가 하나 낮은 다항식이다."},
        {symbol:"X",name: "미정원", description: "다항식의 항등식에 쓰는 형식적 변수다."},
      ]} assumptions={["차수가 1 이상이고 계수는 낮은 차수부터 저장한다. 배열의 범위를 확인한다.","나머지와 y가 다르면 (f−y)를 (X−z)로 나눈 몫을 증명에 쓸 수 없으므로 오류로 처리한다."]} interpretation="f=1+2X+3X²에서 z=2이면 몫은 8+3X, 나머지는 17이다. (X−2)(3X+8)+17을 전개하면 원래 식이 나온다." />
      <div id="paper-ckzg-poly"><CitationBlock type="code" citeKey={2} source="c-kzg-4844 v2.1.8 · commit e125905" href={CKZG}><p><strong>이더리움의 c-kzg-4844</strong>는 KZG 호출에 쓰이는 다항식의 값과 몫, 증명의 입력을 일관된 방식으로 계산하고 검사한다.</p><p>2.1.8판의 e125905 커밋에서 BLS12-381 유한체와 계산 지점에 쓰는 상수, 입력 형식을 고정한다. CPU 기준 구현과 대조할 수 있다. GPU에서 점화식을 병렬로 처리하는 방법과 다른 증명 체계의 성능은 따로 검토한다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 검증과 측정</p>
        <h2 className="mt-2 text-2xl font-bold">계산이 맞은 원소만 세면 초당 몇 개일까</h2>
        <ThroughputCountViz />
      </header>
      <div className="space-y-3">
        <p>영다항식과 상수 다항식, 최고차 다항식, N=1을 넣어 본다. 잘못된 형식과 지점 집합, 뒤바뀐 순서, g=0, 지원하지 않는 길이, 나누어떨어져야 하는데 나머지가 남는 경우와 버퍼가 겹치는 경우도 시험한다.</p>
        <p>코셋 변환과 역변환으로 원래 계수가 돌아오는지 확인한다. 직접 대입한 값과 f=(X−z)q+r도 CPU 기준 구현과 대조한다.</p>
        <p>입력 전송과 계수 조정, 정변환, 지점별 계산, 역변환, 점화식 계산과 결과 전송에 걸리는 시간을 나누어 잰다.</p>
      </div>
      <ExplainedFormula question="검증된 원소 수와 전체 시간을 어떻게 기록할까?" idea={<>검증을 통과한 원소를 세어 커널 실행 시간으로 나눈다. 전송과 검증까지 포함한 전체 시간은 따로 비교한다.</>} mobileFormula={"\\begin{aligned}R_{elem}&=\\frac{B\\,N_{valid}}{t_{kernel}}\\\\S&=\\frac{T_{reference}^{e2e}}{T_{candidate}^{e2e}}\\end{aligned}"} formula={String.raw`R_{elem}=\frac{B\,N_{valid}}{t_{kernel}},\qquad S=\frac{T_{reference}^{e2e}}{T_{candidate}^{e2e}}`}
      annotatedFormula={String.raw`R_{elem}=\frac{\underbrace{B\,N_{valid}}_{\text{검증한 원소 수}}}{\underbrace{t_{kernel}}_{\text{커널 실행 시간}}},\qquad S=\frac{\underbrace{T_{reference}^{e2e}}_{\text{기준 구현의 전체 시간}}}{\underbrace{T_{candidate}^{e2e}}_{\text{전송을 포함한 전체 시간}}}`}
      operations={[
  { expression: String.raw`\frac{B\,N_{valid}}{t_{kernel}}`, annotation: ["작업마다 기준값과 일치한 원소를 센다.","4×1,024개를 2ms로 나누면 초당 2,048,000개다."] },
  { expression: String.raw`\frac{T_{reference}^{e2e}}{T_{candidate}^{e2e}}`, annotation: ["전송과 동기화, 대체 경로까지 포함한 시간의 비율이다.","초당 원소 수와 증명 처리량을 구분한다."] },
]} terms={[
        {symbol:"R_{elem}",name: "유효 처리량", description: "1초에 검증을 통과한 다항식 원소 수다."},
        {symbol:"B",name: "작업 수", description: "서로 독립적인 다항식이나 값 계산 작업의 수다."},
        {symbol:"N_{valid}",name: "작업당 검증한 원소 수", description: "작업 하나에서 기준값과 일치한 원소 수다."},
        {symbol:"t_{kernel}",name: "커널 실행 시간", description: "대상 GPU 연산을 시작해 완료 이벤트를 확인할 때까지 걸린 시간이다."},
        {symbol:"S",name: "전체 속도 향상 비율", description: "같은 형식 검사와 출력 검증을 포함해 두 구현의 전체 시간을 비교한 값이다."},
        {symbol:"T_{reference}^{e2e}",name: "기준 시간", description: "정해 둔 CPU 기준 구현의 전체 경과 시간이다."},
        {symbol:"T_{candidate}^{e2e}",name: "비교 대상 시간", description: "전송과 동기화, 오류 처리와 대체 경로를 포함한 GPU 구현의 전체 시간이다."},
      ]} assumptions={["유한체와 길이 N, 묶음 크기와 형식, 지점 집합과 실행 코드의 커밋을 고정한다. 처음 실행할 때와 준비가 끝난 뒤를 구분한다.","형식 오류로 거절했거나 나머지가 틀리면 성공 건수에서 뺀다. 재시도한 시간은 포함한다."]} interpretation="네 작업에서 각각 1,024개를 검증했고 커널 실행에 2ms가 걸렸다면 초당 2,048,000개다. 증명 처리량을 알려면 전송까지 포함해 다시 재야 한다." />
      <div id="paper-icicle-poly"><CitationBlock type="code" citeKey={3} source="ICICLE v4.0.0 · commit 6c77775" href={ICICLE}><p><strong>아이시클(ICICLE) 4.0.0판</strong>은 여러 가속기에서 같은 규약으로 다항식 연산과 수론적 변환을 호출하는 기능과 예제를 제공한다. 이 판에서 유한체와 러스트의 호출 규약이 크게 바뀌었다.</p><p>6c77775 커밋에서 지원하는 유한체와 장치 구현을 확인한다. 실행 스트림과 메모리, 자료 형식은 호출자가 관리한다. 이 기능만으로 증명의 건전성이나 입력 형식이 보장되지는 않는다. 입력 길이에 따른 성능도 별도로 잰다.</p></CitationBlock></div>
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떻게 점검할까?</strong> 배열과 계산 지점, 계수 조정과 복원, 호너법의 순서와 몫 및 나머지를 검산한다. 정상 입력과 반례로 시험하고 커널과 전체 시간을 구분한다. 결과가 맞지 않으면 그 시도의 자료를 폐기하고 이전에 검증한 호출 방식으로 돌아간다.</aside>
    </section>
  </article>;
}
