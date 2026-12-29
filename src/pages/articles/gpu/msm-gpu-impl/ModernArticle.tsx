import ShortExplainer from "@/components/viz/ShortExplainer";
import { SUM, TIME } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ModernMsmGpuViz } from "./ModernMsmGpuViz";
import WindowSplitViz from "./viz/WindowSplitViz";
import BucketWorkspaceViz from "./viz/BucketWorkspaceViz";

const SPPARK = "https://github.com/supranational/sppark/blob/17278d74295392f9813f009300b257a688422b7a/msm/pippenger.cuh";
const SPPARK_SORT = "https://github.com/supranational/sppark/blob/17278d74295392f9813f009300b257a688422b7a/msm/sort.cuh";
const CUDA = "https://docs.nvidia.com/cuda/archive/13.2.1/pdf/CUDA_C_Best_Practices_Guide.pdf";

export default function ModernMsmGpuArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">스칼라와 점 여덟 쌍</p>
        <h2 className="text-3xl font-bold tracking-tight">한 통에 여러 점이 모이면 누가 더할까</h2>
        <ModernMsmGpuViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90">점 여덟 개에 정해진 수를 하나씩 곱해 모두 더하면 점 하나가 남는다. GPU가 이 계산을 나눠 맡을 때 여러 작업이 같은 통에 결과를 덮어쓸 수 있다. <strong>한 통에 모인 점을 더하는 일은 한 작업에 맡긴다.</strong></p>
      <p>여러 스칼라와 점을 곱해 더하는 계산을 다중 스칼라 곱셈(MSM)이라고 한다. <a className="text-primary hover:underline" href="/cs/crypto/elliptic-curves#g1-curve">타원곡선 위의 연산</a>을 바탕으로 피펜저 방식을 쓰는 <code>sppark</code>의 CUDA 구현을 살핀다. 곡선과 스칼라의 표현, 입력 길이는 고정한다.</p>
      <p>
            각 스칼라의 낮은 세 비트에서 읽은 값이
            <code>[1, 2, 3, 1, 0, 2, 3, 1]</code>이라고 하자. 읽은 값이 같은 점을 한 통에 모은다. 큰 번호부터 누적합을 구해 이 자리의 결과를 얻는다. 여러 자리의 결과는 높은 자리부터 합친다.
            </p>
            <p>이 예시에서는 양수와 0만 쓴다. 부호를 쓰는 실제 구현에서는 음수에 해당하는 점을 반대점으로 바꿔 절댓값이 같은 통에 넣는다. CPU와 같은 결과가 나온 뒤에 전체 시간을 비교한다.
          </p>
      <ContentBoundary article="msm-gpu-impl" />
    </section>

    <section id="work-plan" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 작업 배정</p>
        <h2 className="mt-2 text-2xl font-bold">13비트를 네 비트씩 읽으면 마지막에 한 비트가 남는다</h2>
        <WindowSplitViz />
      </header>
      <p>스칼라를 일정한 폭으로 나눈 구간을 윈도라고 한다. 지정한 판의 <code>breakdown</code> 커널은 부스 방식으로 부호가 있는 자릿수를 만든다. <code>window_size</code>는 입력 수에 따라 폭을 고른다.</p>
      <p>폭을 16비트로 정했다고 해서 모든 입력에 가장 잘 맞지는 않는다. 스칼라의 비트 수, 점 개수와 가용 메모리, 구현의 커밋 식별자를 함께 기록한다.</p>
      <ExplainedFormula question="스칼라를 c비트씩 나누면 몇 자리가 필요할까?" idea={<>한 자리에 c비트를 배정하면 밑이 2의 c제곱이다. 같은 위치에서 읽은 수의 절댓값이 같으면 해당 점을 한 통에 모을 수 있다.</>} mobileFormula={"\\begin{aligned}s_i&=\\sum_{j=0}^{W-1}d_{i,j}2^{cj}\\\\ W&=\\left\\lceil\\ell/c\\right\\rceil\\end{aligned}"} formula={String.raw`s_i=\sum_{j=0}^{W-1}d_{i,j}2^{cj},\qquad W=\left\lceil\frac{\ell}{c}\right\rceil`}
      annotatedFormula={String.raw`s_i=\sum_{j=0}^{W-1}\underbrace{d_{i,j}}_{\text{부호가 있는 수}}\underbrace{2^{cj}}_{\text{자리의 가중치}},\qquad W=\underbrace{\left\lceil\frac{\ell}{c}\right\rceil}_{\text{전체 윈도 수}}`}
      operations={[
  { expression: String.raw`\sum_{j=0}^{W-1}d_{i,j}2^{cj}`, annotation: ["각 자릿수에 자리의 가중치를 곱해 더한다.","같은 자리에서 절댓값이 같은 점을 한 통에 모은다.","부호가 음수면 점을 반대점으로 바꾼다."] },
  { expression: String.raw`\left\lceil\frac{\ell}{c}\right\rceil`, annotation: ["전체 비트 수를 한 자리의 폭으로 나눈 뒤 올린다.","13비트를 네 비트씩 읽으려면 네 자리가 필요하다.","마지막 한 비트 밖은 가린다."] },
]} terms={[
        {symbol:"s_i",name: "i번 스칼라", description: "점 Pᵢ에 곱할 표준 표현의 수다."},
        {symbol:"i",name: "입력 번호", description: "0부터 n−1까지 스칼라와 점의 쌍을 가리킨다."},
        {symbol:"d_{i,j}",name: "부호가 있는 자릿수", description: "i번 스칼라의 j번 윈도에서 읽은 값이다. 음수면 반대점을 쓴다."},
        {symbol:"j",name: "윈도 번호", description: "비트가 낮은 쪽부터 센 자리 번호다."},
        {symbol:"c",name: "윈도 폭", description: "한 자리에서 읽을 비트 수다."},
        {symbol:"W",name: "윈도 개수", description: "스칼라 전체를 나타내는 데 필요한 자리 수다."},
        {symbol:String.raw`\ell`,name: "스칼라의 비트 수", description: "선택한 스칼라 표현에 쓰는 비트 수다."},
      ]} assumptions={["스칼라 표현과 바이트 순서, 최상위 비트와 부호 처리 규칙을 구현 판본에 맞춘다.","마지막 윈도가 c비트보다 짧을 때는 값을 꺼내고 통을 고르는 두 곳 모두에서 범위 밖을 가린다."]} interpretation="13비트를 네 비트씩 나누면 마지막 윈도에는 한 비트만 남는다. 네 비트를 그대로 읽으면 범위 밖 세 비트가 섞인다." />
    </section>

    <section id="bucket-ownership" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 통의 저장 공간</p>
        <h2 className="mt-2 text-2xl font-bold">통을 두 벌로 나누면 얼마나 더 필요할까</h2>
        <BucketWorkspaceViz />
      </header>
      <p>점 덧셈은 숫자 하나를 더하는 원자적 명령 한 번으로 끝나지 않는다. 지정한 판은 자릿수와 원래 점 번호를 정렬한다. <code>accumulate</code>가 연속된 구간을 읽어 한 통에 합을 쓴다.</p>
      <p>다른 구현은 스레드마다 통을 따로 두거나 구간별로 나눠 더한 뒤 합칠 수 있다. 여기서는 저장 공간을 계산하기 위해 통을 두 벌로 나눈 예를 쓴다.</p>
      <ExplainedFormula question="통에 넣을 점을 저장하려면 몇 바이트가 필요할까?" idea={<>윈도마다 독립적인 통을 몇 벌 둘지 정한다. 모든 통에 점 하나씩 저장한다고 보고 통의 총개수에 장치 안에서 점 하나가 차지하는 바이트 수를 곱한다.</>} mobileFormula={"B_{bucket}=W\\,G\\,(2^{c-1})\\,s_P"} formula={String.raw`B_{bucket}=W\,G\,(2^{c-1})\,s_P`}
      annotatedFormula={String.raw`B_{bucket}=\underbrace{W\,G}_{\text{윈도 수와 묶음 수의 곱}}\,\underbrace{(2^{c-1})}_{\text{한 묶음의 통 수}}\,\underbrace{s_P}_{\text{점 하나의 바이트 수}}`}
      operations={[
  { expression: String.raw`W\,G`, annotation: ["윈도마다 통을 따로 둔다.","동시에 덮어쓰지 않도록 묶음을 복제한다.","윈도 네 개에 두 벌씩이면 여덟 묶음이다."] },
  { expression: String.raw`(2^{c-1})`, annotation: ["부호는 점에 반영하므로 절댓값별로 통을 둔다.","c=4이면 한 묶음에 여덟 통이 필요하다."] },
  { expression: String.raw`s_P`, annotation: ["GPU 안의 점 하나가 96바이트라고 가정한다.","4×2×8×96=6,144바이트다."] },
]} terms={[
        {symbol:"B_{bucket}",name: "통의 저장 공간", description: "점을 담는 데 필요한 바이트 수의 상한이다. 점마다 정렬을 위해 넣은 여백은 포함하고 할당 경계의 여백과 정렬 작업 공간은 뺀다."},
        {symbol:"W",name: "윈도 개수", description: "스칼라를 나눠 얻은 자리 수다."},
        {symbol:"G",name: "독립 묶음 수", description: "한 통에 동시에 쓰는 일을 피하기 위해 따로 둔 통의 묶음 수다."},
        {symbol:"c",name: "윈도 폭", description: "부스 표현에서 절댓값별 통을 고를 때 기준이 되는 비트 폭이다."},
        {symbol:"2^{c-1}",name: "묶음당 통의 수", description: "부호가 있는 자릿수의 절댓값을 담을 수 있도록 잡아 둔 칸 수다."},
        {symbol:"s_P",name: "점 하나의 크기", description: "정렬에 맞춘 장치 내부 표현의 실제 바이트 수다."},
      ]} assumptions={["지정한 판의 통에 저장할 점만 센 단순 상한이다. 정렬과 자릿수, 임시 작업용 공간은 따로 더한다.","실제 G와 점의 크기는 실행 설정과 곡선의 자료형, 컴파일러가 정한 배치에서 확인한다."]} interpretation="윈도 네 개와 두 벌의 통, 한 벌에 여덟 칸, 점 하나에 96바이트라면 6,144바이트다. 외부에 저장할 때 쓰는 압축 크기를 넣으면 실제보다 작게 잡힌다." />
      <div id="paper-sppark-sort"><CitationBlock type="code" citeKey={1} source="sppark sort.cuh · commit 17278d7" href={SPPARK_SORT}><p><strong>sppark의 sort.cuh</strong>는 부호가 있는 자릿수에 따라 점의 원래 번호를 모은다. 각 값의 개수를 세고 상위와 하위 부분을 정렬해 번호를 출력하는 순서를 볼 수 있다.</p><p>17278d7 판의 자릿수 배치와 블록 관련 상수, 지원하는 스칼라 크기를 따른다. 이 구현이 모든 GPU에서 필수이거나 어떤 입력 분포에도 가장 빠르다는 보장은 없다.</p></CitationBlock></div>
    </section>

    <section id="reduction" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 부분합 결합</p>
        <h2 className="mt-2 text-2xl font-bold">세 번째 통이 합에 세 번 들어가는 이유</h2>
        <ShortExplainer spec={SUM} />
      </header>
      <p>b번 통에는 자릿수의 절댓값이 b인 점을 모은다. 큰 번호부터 쌓은 누적합을 다시 더하면 각 통의 값이 통 번호만큼 들어간다. 통마다 스칼라 곱셈을 할 필요가 없다.</p>
      <p>윈도별 결과는 높은 자리부터 합친다. 다음 자리로 내려갈 때마다 앞의 결과를 두 배로 만드는 일을 c번 반복한 뒤 다음 윈도의 결과를 더한다.</p>
      <ExplainedFormula question="거꾸로 구한 누적합을 더하면 왜 가중치가 맞을까?" idea={<>b번 통은 b번부터 끝까지 더한 값에 한 번 들어간다. 시작점을 하나씩 낮춰 1번에 이를 때까지 총 b번 들어간다.</>} mobileFormula={"\\begin{aligned}M&=2^{c-1}\\\\R_j&=\\sum_{b=1}^{M} bB_{j,b}\\\\&=\\sum_{r=1}^{M}\\left(\\sum_{b=r}^{M}B_{j,b}\\right)\\end{aligned}"} formula={String.raw`R_j=\sum_{b=1}^{M}bB_{j,b}=\sum_{r=1}^{M}\left(\sum_{b=r}^{M}B_{j,b}\right),\qquad M=2^{c-1}`}
      annotatedFormula={String.raw`R_j=\underbrace{\sum_{b=1}^{M}bB_{j,b}}_{\text{가중합}}=\underbrace{\sum_{r=1}^{M}\left(\sum_{b=r}^{M}B_{j,b}\right)}_{\text{누적합의 합}},\qquad \underbrace{M=2^{c-1}}_{\text{가장 큰 절댓값}}`}
      operations={[
  { expression: String.raw`\sum_{b=1}^{M}bB_{j,b}`, annotation: ["b번 통의 값에 b를 곱해야 한다. 매번 곱셈을 하면 비용이 크다."] },
  { expression: String.raw`\sum_{r=1}^{M}\left(\sum_{b=r}^{M}B_{j,b}\right)`, annotation: ["번호가 큰 통부터 누적합을 만든다.","이를 전부 더하면 b번 통이 정확히 b번 들어간다.","세 통이면 (B1+B2+B3)+(B2+B3)+B3이다."] },
]} terms={[
        {symbol:"R_j",name: "윈도별 결과", description: "j번 윈도의 점에 자릿수의 가중치를 반영한 합이다."},
        {symbol:"B_{j,b}",name: "통에 모은 점", description: "j번 윈도에서 절댓값이 b인 항의 부호를 반영한 점의 합이다."},
        {symbol:"b",name: "통 번호", description: "해당 통의 값이 결과에 들어갈 횟수를 뜻한다."},
        {symbol:"r",name: "시작 번호", description: "이 번호부터 끝까지 통의 값을 더한다."},
        {symbol:"M",name: "최대 통 번호", description: "지정한 부호 표현에서 배정한 절댓값의 상한이다."},
        {symbol:"c",name: "윈도 폭", description: "통 번호의 범위를 정하는 비트 수다."},
      ]} assumptions={["점은 모두 같은 부분군에 속하고 그 부분군의 위수는 소수다. 항등원과 반대점을 CPU 기준 구현과 똑같이 처리한다.","점의 덧셈을 나타낸 식이다. 정수 계수는 더한 횟수다."]} interpretation="통이 세 개만 쓰이는 예에서는 빈 통을 생략할 수 있다. M=3으로 줄여 쓰면 (B1+B2+B3)+(B2+B3)+B3=B1+2B2+3B3이다." />
      <div id="paper-sppark-msm"><CitationBlock type="code" citeKey={2} source="sppark pippenger.cuh · commit 17278d7" href={SPPARK}><p><strong>sppark의 pippenger.cuh</strong>는 부호가 있는 자릿수별로 점을 통에 더하고 윈도별로 합친다. breakdown, accumulate, integrate 커널과 실행 조건을 확인한다.</p><p>17278d7 판에서 고른 곡선과 스칼라의 자료형, nbits와 wbits, 입력 표현을 고정한다. 이 코드로 일반적인 복잡도나 점 연산의 고정 횟수, 운영 환경의 속도 향상까지 확정할 수 없다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 검증과 시간 측정</p>
        <h2 className="mt-2 text-2xl font-bold">커널이 2ms라면 전체도 다섯 배 빨라질까</h2>
        <ShortExplainer spec={TIME} />
      </header>
      <div className="space-y-3">
        <p>스칼라가 0과 1, 최댓값인 경우를 CPU 기준 구현과 대조한다. 항등원과 서로 반대인 점 P와 −P, 부분군 밖의 점도 확인한다. 입력이 없거나 하나뿐일 때, 마지막 윈도가 짧을 때, 한 값에 입력이 쏠릴 때도 따로 본다.</p>
        <p>준비 실행 뒤 CUDA 이벤트로 커널들을 잇달아 실행한 시간을 잰다. GPU로 보내기, 자릿수 분해와 정렬, 통에 모으기, 부분합 합치기, 결과 받기로 나눠 기록한다.</p>
        <p>실제 전송한 바이트 수, 레지스터가 부족해 밀려난 값의 양, 점유율과 대기 원인은 시간 차이를 해석할 때 쓴다.</p>
      </div>
      <ExplainedFormula question="처리량과 전체 속도 향상을 어떻게 구별할까?" idea={<>정확한 결과에 반영된 입력 쌍만 세어 커널 시간으로 나눈다. 새 구현을 채택할 때는 같은 구간에서 잰 CPU와 GPU의 전체 시간을 비교한다.</>} mobileFormula={"\\begin{aligned}R_{pair}&=\\frac{n_{valid}}{t_{kernel}}\\\\S&=\\frac{T_{CPU}^{e2e}}{T_{GPU}^{e2e}}\\end{aligned}"} formula={String.raw`R_{pair}=\frac{n_{valid}}{t_{kernel}},\qquad S=\frac{T_{CPU}^{e2e}}{T_{GPU}^{e2e}}`}
      annotatedFormula={String.raw`R_{pair}=\frac{\underbrace{n_{valid}}_{\text{결과에 반영한 쌍}}}{\underbrace{t_{kernel}}_{\text{분해부터 합산까지}}},\qquad S=\frac{\underbrace{T_{CPU}^{e2e}}_{\text{CPU 전체}}}{\underbrace{T_{GPU}^{e2e}}_{\text{전송을 포함한 GPU 전체}}}`}
      operations={[
  { expression: String.raw`\frac{n_{valid}}{t_{kernel}}`, annotation: ["CPU 결과와 같은 합을 낸 입력 쌍만 센다.","커널 실행 시간으로 나눠 처리량을 구한다."] },
  { expression: String.raw`\frac{T_{CPU}^{e2e}}{T_{GPU}^{e2e}}`, annotation: ["GPU에서 커널 2ms, 보내기 3ms, 결과 받기와 검증 2ms를 더하면 7ms다.","CPU에서 10ms가 걸렸다면 10÷7로 약 1.43배다."] },
]} terms={[
        {symbol:"R_{pair}",name: "유효 처리량", description: "커널이 1초에 처리한 유효한 스칼라와 점의 쌍 수다."},
        {symbol:"n_{valid}",name: "검증한 입력 쌍 수", description: "별도 CPU 구현과 같은 합을 얻는 데 반영한 입력 쌍의 수다."},
        {symbol:"t_{kernel}",name: "커널 실행 시간", description: "자릿수를 나누기 시작해 최종 합산 완료 이벤트까지 걸린 시간이다."},
        {symbol:"S",name: "전체 속도 향상", description: "같은 입력을 받아 검증을 마치기까지의 CPU 시간을 GPU 시간으로 나눈 값이다."},
        {symbol:"T_{CPU}^{e2e}",name: "CPU 전체 시간", description: "복원과 검증, 다중 스칼라 곱셈과 결과 저장을 모두 포함한 경과 시간이다."},
        {symbol:"T_{GPU}^{e2e}",name: "GPU 전체 시간", description: "전송과 메모리 할당, 동기화와 대체 경로의 실행까지 포함한 경과 시간이다."},
      ]} assumptions={["곡선과 입력 수, 스칼라 분포, 스레드 구성, 클록과 소프트웨어의 커밋 식별자를 고정한다. 첫 실행과 준비 뒤의 실행을 구분한다.","잘못된 입력의 처리와 재시도, 대체 경로에 든 시간도 기록한다."]} interpretation="커널이 2ms여도 GPU로 보내는 데 3ms, 결과를 받고 검증하는 데 2ms가 걸리면 전체는 최소 7ms다. 세 구간을 차례로 거치는 예에서 CPU의 10ms와 비교하면 약 1.43배다. 2ms만 비교할 때 나오는 다섯 배와 다르다." />
      <div id="paper-cuda-msm"><CitationBlock type="paper" citeKey={3} source="CUDA C++ Best Practices Guide 13.2.1" href={CUDA}><p><strong>CUDA C++ 성능 지침</strong>은 비동기 커널과 전송 시간을 CUDA 이벤트로 재는 방법, 유효 대역폭과 계산 결과를 먼저 확인하는 원칙을 제시한다.</p><p>13.2.1의 규칙과 대상 장치의 특성을 함께 기록한다. 측정과 최적화 방법에 관한 지침이다. 점유율이 높거나 특정 윈도 폭을 쓴다고 처리 속도를 보장하지 않는다.</p></CitationBlock></div>
      <p className="text-sm leading-6 text-muted-foreground">원문에 남은 2026년 11월 2일의 대조 기록을 보면 17278d7 판과 당시 최신 판인 69440fd에서 <code>pippenger.cuh</code>와 <code>sort.cuh</code>의 SHA-256이 파일별로 일치했다. 두 파일의 내용은 같았어도 새 GPU의 성능은 따로 재야 한다.</p>
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떤 경우에 이전 판으로 되돌릴까?</strong> 자릿수와 마지막 윈도, 통의 크기와 담당 작업, 누적합을 확인한다. 해당 구현의 적용 범위와 경계 입력, 측정 구간과 전체 속도도 검토한다. 결과가 달라지거나 시간의 95백분위수가 나빠지면 이전 판으로 돌리고 문제가 생긴 곡선과 입력 크기, 커밋 식별자를 따로 기록한다.</aside>
    </section>
  </article>;
}
