import ShortExplainer from "@/components/viz/ShortExplainer";
import { TWIDDLE, BYTES } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ModernNttGpuViz } from "./ModernNttGpuViz";
import InPlaceSwapViz from "./viz/InPlaceSwapViz";
import StageTileViz from "./viz/StageTileViz";

const SPPARK_KERNEL = "https://github.com/supranational/sppark/blob/17278d74295392f9813f009300b257a688422b7a/ntt/kernels.cu";
const SPPARK_NTT = "https://github.com/supranational/sppark/blob/17278d74295392f9813f009300b257a688422b7a/ntt/ntt.cuh";
const CUDA = "https://docs.nvidia.com/cuda/archive/13.2.1/pdf/CUDA_C_Best_Practices_Guide.pdf";

export default function ModernNttGpuArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">여덟 칸 배열의 변환과 복원</p>
        <h2 className="text-3xl font-bold tracking-tight">원소 수는 같은데 왜 답이 다를까</h2>
        <ModernNttGpuViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90">계수 여덟 개를 GPU에 보냈더니 값 여덟 개가 돌아왔다. 번호를 0부터 셀 때 3번과 6번 칸이 서로 바뀌어 있다면, 먼저 어느 순서로 받기로 했는지 살펴야 한다.</p>
      <p>유한체에서 다항식의 계수를 여러 점에서의 값으로 바꾸는 계산을 수론적 변환(NTT)이라고 한다. <a className="text-primary hover:underline" href="/cs/crypto/fft#dft">NTT의 수학적 원리</a>에서 유한체와 단위근, 정변환과 역변환의 식을 다룬다.</p>
      <p>여기서는 <code>sppark</code>의 특정 판이 쿨리·튜키(CT)와 젠틀맨·샌드(GS) 커널을 고르고 비트 순서를 뒤집는 과정을 본다. 평가할 점들을 일정한 배수로 옮기는 코셋 변환에서 거듭제곱을 언제 곱하는지도 확인한다.</p>
      <div className="space-y-3">
        <p>길이 8의 계수 배열을 변환한 뒤 역변환으로 복원해 보자. 어느 두 원소를 읽고 어떤 값을 곱하는지, 다음 단계 전에 어느 작업까지 기다릴지 정해야 한다.</p>
        <p>호출할 때 유한체와 배열 길이, 단위근과 평가 영역의 식별자, 변환 방향을 기록한다. 코셋과 입출력 순서, 정규화 규칙, 실행 코드의 커밋 식별자도 남긴다. 길이가 같은 배열도 이 조건에 따라 뜻이 달라진다.</p>
      </div>
      <ContentBoundary article="ntt-gpu-impl" />
    </section>

    <section id="stage-tile" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 짝과 동기화</p>
        <h2 className="mt-2 text-2xl font-bold">3번 스레드는 왜 5번과 7번을 읽을까</h2>
        <StageTileViz />
      </header>
      <ExplainedFormula question="한 단계에서 스레드마다 어느 두 원소를 맡길까?" idea={<>두 입력을 받아 두 출력을 만드는 계산을 나비 연산이라고 한다. 한 단계의 두 입력 사이 거리가 h이면 길이 2h의 묶음마다 h쌍을 겹치지 않게 만든다.</>} mobileFormula={"\\begin{aligned}h&=2^s,\\quad j=t\\bmod h\\\\g&=\\left\\lfloor t/h\\right\\rfloor\\\\i_0&=2hg+j\\\\i_1&=i_0+h\\end{aligned}"} formula={String.raw`h=2^s,\quad j=t\bmod h,\quad g=\left\lfloor\frac{t}{h}\right\rfloor,\quad (i_0,i_1)=(2hg+j,\,2hg+j+h)`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{h=2^s}_{\text{두 입력 사이 거리}},\quad \underbrace{j=t\bmod h}_{\text{묶음 안의 위치}},\\[6pt]\underbrace{g=\left\lfloor\frac{t}{h}\right\rfloor}_{\text{묶음 번호}},\quad (i_0,i_1)=\underbrace{(2hg+j,\,2hg+j+h)}_{\text{두 입력의 번호}}\end{gathered}`}
      operations={[
  { expression: String.raw`h=2^s`, annotation: ["s번 단계에서 짝의 거리는 2의 s제곱이다.","길이 8에서 s=1이면 거리는 2다."] },
  { expression: String.raw`j=t\bmod h`, annotation: ["스레드의 논리 번호 t를 거리 h로 나눈다.","나머지는 묶음 안의 위치이고 몫은 묶음 번호다.","3을 2로 나누면 둘 다 1이다."] },
  { expression: String.raw`(2hg+j,\,2hg+j+h)`, annotation: ["길이 2h인 묶음의 시작점에 j를 더한다.","그 위치에서 h만큼 떨어진 원소를 짝으로 고른다.","2×2×1+1=5이므로 짝은 (5, 7)이다."] },
]} terms={[
        {symbol:"s",name: "단계 번호", description: "0부터 log₂N−1까지의 번호로 짝의 거리를 정한다."},
        {symbol:"h",name: "짝의 거리", description: "나비 연산에서 한 쌍을 이루는 두 입력 사이의 거리다."},
        {symbol:"t",name: "나비 연산의 번호", description: "0부터 N/2−1까지 독립된 쌍 하나를 가리킨다."},
        {symbol:"j",name: "묶음 안의 위치", description: "길이 2h인 구간 안에서 첫 입력이 놓일 위치다."},
        {symbol:"g",name: "묶음 번호", description: "길이 2h인 구간을 0부터 세어 붙인 번호다."},
        {symbol:"i_0,i_1",name: "두 입력 번호", description: "한 나비 연산에서 읽고 쓰는 두 칸의 번호다."},
      ]} assumptions={["N은 해당 유한체가 지원하는 2의 거듭제곱이고 t는 N/2보다 작다.","둘씩 묶는 기수 2의 예시다. 여러 기수를 섞는 sppark의 실제 실행 배치는 별도로 확인한다."]} interpretation="N=8이고 s=1이면 h=2다. t=3에서는 j와 g가 모두 1이므로 5번과 7번을 읽는다." />
      <div className="space-y-3">
        <p>블록 하나가 공유 메모리에 올려 함께 처리할 원소 묶음을 타일이라고 한다. 여러 단계를 타일 안에서 이어서 처리하면 전역 메모리 접근을 줄일 수 있다. 블록 안의 대기 지점과 공유 메모리 용량, 메모리 뱅크의 배치를 확인한다.</p>
        <p>다른 블록의 타일에서 값을 읽으려면 앞선 커널이 끝난 뒤 다음 커널을 시작하거나 검증된 전역 동기화 방식을 쓴다. 블록 안에서 기다리는 것만으로는 모든 블록의 순서를 맞출 수 없다.</p>
      </div>
    </section>

    <section id="twiddle-contract" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 회전 인자</p>
        <h2 className="mt-2 text-2xl font-bold">두 번째 입력에 어떤 값을 곱할까</h2>
        <ShortExplainer spec={TWIDDLE} />
      </header>
      <ExplainedFormula question="나비 연산은 두 원소를 어떻게 바꿀까?" idea={<>쿨리·튜키 방식의 한 예다. 둘째 입력에 단위근의 거듭제곱을 곱한다. 이렇게 얻은 값과 첫 입력으로 합과 차를 구한다. 여기에 곱하는 단위근의 거듭제곱이 회전 인자다.</>} mobileFormula={"\\begin{aligned}u&=x_{i_0}\\\\v&=\\omega^{q(s,j)}x_{i_1}\\\\y_{i_0}&=u+v\\\\y_{i_1}&=u-v\\end{aligned}"} formula={String.raw`u=x_{i_0},\quad v=\omega^{q(s,j)}x_{i_1},\quad (y_{i_0},y_{i_1})=(u+v,\,u-v)`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{u=x_{i_0}}_{\text{첫 입력}},\quad \underbrace{v=\omega^{q(s,j)}x_{i_1}}_{\text{둘째 입력과 회전 인자의 곱}},\\[6pt](y_{i_0},y_{i_1})=\underbrace{(u+v,\,u-v)}_{\text{합과 차}}\end{gathered}`}
      operations={[
  { expression: String.raw`\omega^{q(s,j)}x_{i_1}`, annotation: ["단계와 자리, 변환 방향에 맞는 회전 인자를 고른다.","둘째 입력에 곱한다.","방향이 다르면 복원에 실패할 수 있다."] },
  { expression: String.raw`(u+v,\,u-v)`, annotation: ["같은 유한체에서 합과 차를 구한다.","한 쌍의 두 칸에 기록한다."] },
]} terms={[
        {symbol:"x",name: "단계의 입력", description: "현재 단계에서 읽는 유한체 원소의 배열이다."},
        {symbol:"y",name: "단계의 출력", description: "나비 연산의 결과 배열이다. 입력 배열에 다시 쓸 수도 있다."},
        {symbol:"i_0,i_1",name: "두 위치", description: "타일 안에서 정한 입력 한 쌍의 번호다."},
        {symbol:"u,v",name: "중간값", description: "첫 입력과 둘째 입력에 회전 인자를 곱한 값이다."},
        {symbol:String.raw`\omega`,name: "단위근", description: "지정한 유한체에서 위수가 정확히 N인 원소다."},
        {symbol:"q(s,j)",name: "회전 인자의 지수", description: "변환 방향과 분할 방식, 단계와 묶음 안의 위치에 따라 정한다."},
      ]} assumptions={["모든 연산은 같은 유한체에서 한다. 역변환에는 역단위근을 쓰고 끝에서 N의 역원을 곱한다.","회전 인자를 담은 표와 지수 배치는 구현 판본에 맞춘다. CT와 GS에서 같은 표를 쓸 수 있는지 먼저 확인한다."]} interpretation="표 자체의 값은 맞아도 방향을 반대로 고르면 복원에 실패할 수 있다. 표의 검사값과 함께 유한체와 영역, 방향을 기록한다." />
      <div id="paper-sppark-ntt"><CitationBlock type="code" citeKey={1} source="sppark ntt.cuh · commit 17278d7" href={SPPARK_NTT}><p><strong>sppark의 ntt.cuh</strong>는 변환 방향과 입출력 순서, 코셋 설정에 맞춰 CT와 GS를 고른다. 비트 순서를 뒤집는 시점과 코셋에 필요한 거듭제곱을 정변환과 역변환에서 곱하는 시점을 확인한다.</p><p>17278d7 판의 NTTParameters와 지원하는 유한체 및 영역, 스트림의 동작을 전제로 한다. 이 판이 고른 순서를 모든 라이브러리가 따르지는 않는다. 커널 개수와 속도도 달라질 수 있다.</p></CitationBlock></div>
    </section>

    <section id="permutation-plan" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 배열 순서</p>
        <h2 className="mt-2 text-2xl font-bold">3번과 6번은 언제 자리를 바꿀까</h2>
        <InPlaceSwapViz />
      </header>
      <ExplainedFormula question="칸 번호를 k비트로 쓰고 뒤집으면 어디로 갈까?" idea={<>맨 앞의 0도 자릿수에 포함한다. k개의 비트를 역순으로 읽어서 새 번호를 얻는다.</>} mobileFormula={"\\begin{aligned}i&=\\sum_{r=0}^{k-1}b_r2^r\\\\rev_k(i)&=\\sum_{r=0}^{k-1}b_r2^{k-1-r}\\end{aligned}"} formula={String.raw`i=\sum_{r=0}^{k-1}b_r2^r,\qquad rev_k(i)=\sum_{r=0}^{k-1}b_r2^{k-1-r}`}
      annotatedFormula={String.raw`\underbrace{i=\sum_{r=0}^{k-1}b_r2^r}_{\text{원래 번호의 k비트}},\qquad \underbrace{rev_k(i)=\sum_{r=0}^{k-1}b_r2^{k-1-r}}_{\text{순서를 뒤집은 번호}}`}
      operations={[
  { expression: String.raw`\sum_{r=0}^{k-1}b_r2^r`, annotation: ["칸 번호의 앞쪽을 0으로 채워 k비트로 쓴다.","길이 8이면 3번은 011₂다."] },
  { expression: String.raw`\sum_{r=0}^{k-1}b_r2^{k-1-r}`, annotation: ["r번 비트를 k−1−r번으로 옮긴다.","011₂를 뒤집으면 110₂이므로 6번이다."] },
]} terms={[
        {symbol:"i",name: "원래 번호", description: "0부터 N−1까지의 배열 위치다."},
        {symbol:"k",name: "번호의 비트 수", description: "N=2의 k제곱일 때 0부터 N−1까지의 번호를 표시하는 데 쓰는 비트 수다."},
        {symbol:"b_r",name: "비트값", description: "i의 낮은 쪽에서 r번 비트의 값이다."},
        {symbol:"r",name: "비트 위치", description: "0부터 k−1까지의 위치를 가리킨다."},
        {symbol:"rev_k(i)",name: "뒤집은 번호", description: "k비트의 순서를 뒤집어 얻은 위치다."},
      ]} assumptions={["N은 2의 k제곱이다. 앞을 0으로 채워 칸 번호를 정확히 k비트로 쓴다.","CT와 GS 및 입출력 순서의 조합에 따라 별도 재배치 과정을 생략할 수 있다. 이때도 결과의 순서를 표시한다."]} interpretation="길이 8의 배열에서 3번은 011₂다. 뒤집으면 110₂인 6번으로 간다." />
      <div className="space-y-3">
        <p>같은 배열 안에서 바꿀 때는 한 쌍을 한 번만 맞바꾼다. 다른 배열에 쓴다면 별도의 저장 공간과 읽고 쓰는 비용이 든다.</p>
        <p>이 판의 GPU 커널은 작은 영역에서 직접 순서를 뒤집고 큰 영역에서는 공유 메모리를 쓰는 경로도 갖추고 있다. CPU에서 미리 뒤집어 둘 필요가 있는지는 호출 규약에 달려 있다.</p>
      </div>
      <div id="paper-sppark-permutation"><CitationBlock type="code" citeKey={2} source="sppark kernels.cu · commit 17278d7" href={SPPARK_KERNEL}><p><strong>같은 판의 kernels.cu</strong>는 GPU에 원소를 배치하고 코셋의 거듭제곱을 적용한다. 직접 순서를 바꾸는 커널, 공유 메모리로 순서를 바꾸는 커널과 저차 확장(LDE)에 쓰는 거듭제곱 커널을 확인한다.</p><p>17278d7 판의 lg_domain_size와 실행 크기 제한, 유한체 자료형을 고정한다. 실제 대역폭과 뱅크 충돌 횟수, 영역별 성능은 따로 측정한다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 검증과 측정</p>
        <h2 className="mt-2 text-2xl font-bold">여덟 칸을 세 번 읽고 쓰면 몇 바이트가 필요할까</h2>
        <ShortExplainer spec={BYTES} />
      </header>
      <div className="space-y-3">
        <p>길이가 1, 2, 8일 때 영벡터와 상수 벡터, 기저 벡터를 확인한다. 지원하지 않는 영역과 잘못된 단위근, 순서와 코셋이 맞지 않는 경우도 시험한다.</p>
        <p>작은 배열은 유한체에서 직접 계산한 O(N²) 이산 푸리에 변환과 비교한다. 큰 배열은 판본을 고정한 CPU 구현과 대조한다. 역변환으로 원래 배열을 얻는지, 합성곱 관계도 성립하는지 확인한다.</p>
        <p>준비 실행 후 단계별 이벤트와 마지막 동기화 시점, 요청한 바이트와 실제로 옮긴 바이트를 기록한다. 초당 나비 연산 수와 점유율, 뱅크 충돌과 대기 원인, 호스트와 GPU 사이의 양방향 전송 시간도 잰다.</p>
      </div>
      <ExplainedFormula question="단계마다 별도 배열에 쓸 때 읽고 쓰는 양은 얼마일까?" idea={<>기수 2에서 단계마다 N개 원소를 한 번씩 읽고 다른 배열에 한 번씩 쓴다고 가정한다. 모든 단계의 요청량을 더한다.</>} mobileFormula={"\\begin{aligned}B_{req}&=2Ns_F\\log_2N\\\\BW_{req}&=\\frac{B_{req}}{t_{stages}}\\end{aligned}"} formula={String.raw`B_{req}=2Ns_F\log_2N,\qquad BW_{req}=\frac{B_{req}}{t_{stages}}`}
      annotatedFormula={String.raw`B_{req}=\underbrace{2Ns_F}_{\text{단계별 읽기와 쓰기}}\underbrace{\log_2N}_{\text{단계 수}},\qquad BW_{req}=\frac{B_{req}}{\underbrace{t_{stages}}_{\text{커널 실행 시간}}}`}
      operations={[
  { expression: String.raw`2Ns_F\log_2N`, annotation: ["단계마다 N개를 읽고 N개를 쓴다.","전역 메모리에 매번 쓰는 경우의 단순 모형이다.","2×8×32×3=1,536바이트다."] },
  { expression: String.raw`\frac{B_{req}}{t_{stages}}`, annotation: ["요청한 바이트 수를 단계를 실행한 시간으로 나눈다.","고대역폭 메모리의 실제 대역폭은 따로 기록한다."] },
]} terms={[
        {symbol:"B_{req}",name: "요청한 양", description: "캐시와 실제 전송 단위의 영향을 반영하기 전의 읽기와 쓰기 바이트 수다."},
        {symbol:"N",name: "영역의 크기", description: "변환할 유한체 원소의 개수다."},
        {symbol:"s_F",name: "원소의 크기", description: "GPU의 정렬 조건까지 반영한 원소 하나의 바이트 수다."},
        {symbol:String.raw`\log_2N`,name: "단계 수", description: "N이 2의 거듭제곱일 때 기수 2로 변환하는 단계의 수다."},
        {symbol:"BW_{req}",name: "요청 대역폭", description: "요청한 바이트 수를 실측한 단계 실행 시간으로 나눈 값이다."},
        {symbol:"t_{stages}",name: "단계 실행 시간", description: "이벤트로 잰 NTT 커널 시간이다. 재배치와 전송의 포함 여부를 명시한다."},
      ]} assumptions={["모든 단계가 따로 전역 메모리에 쓰는 경우를 상한으로 놓고 비교한다. 공유 메모리 안에서 단계를 합치면 요청량을 줄일 수 있다.","프로파일러로 실제 전송 횟수와 캐시 적중을 별도로 확인한다. 요청 대역폭과 고대역폭 메모리의 실측 대역폭을 구분한다."]} interpretation="원소 여덟 개가 각각 32바이트라면 세 단계의 요청량은 2×8×32×3=1,536바이트다." />
      <div id="paper-cuda-ntt"><CitationBlock type="paper" citeKey={3} source="CUDA C++ Best Practices Guide 13.2.1" href={CUDA}><p><strong>CUDA C++ 성능 지침</strong>에서 동기화 지점을 맞춘 뒤 이벤트로 시간을 재는 방법을 확인한다. 유효 대역폭과 메모리 접근을 묶는 방식, 결과부터 대조하는 절차를 설명한다.</p><p>13.2.1과 대상 GPU의 특성, 컴파일러를 고정한다. 이 지침은 측정과 메모리 동작을 다룬다. 모든 환경에 가장 좋은 타일과 기수, 점유율을 정해 주지는 않는다.</p></CitationBlock></div>
      <p className="text-sm leading-6 text-muted-foreground">2026년 11월 2일에 남긴 대조 기록에 따르면 <code>ntt.cuh</code>와 <code>kernels.cu</code>의 SHA-256은 17278d7 판과 당시 최신 69440fd 판에서 파일별로 일치했다. 파일이 같아도 새 GPU의 성능은 따로 측정해야 한다.</p>
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">언제 이전 실행 방식으로 되돌릴까?</strong> 입력 쌍과 나비 연산, 회전 인자 표를 확인한다. 비트 순서와 코셋, 배열 간 전송량, 기준 입력과 잘못된 영역을 점검한다. 원래 값의 복원이나 합성곱 결과가 틀리거나 시간의 95백분위수가 기준을 넘으면 이전 방식으로 돌린다.</aside>
    </section>
  </article>;
}
