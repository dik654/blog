import ShortExplainer from "@/components/viz/ShortExplainer";
import { LAYOUT, SCALE, BENCH } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { EcGpuOpsMappingViz } from "./viz/ModernEcGpuOpsViz";
import CarryChainViz from "./viz/CarryChainViz";
import BucketSumViz from "./viz/BucketSumViz";

const ECGPU = "https://github.com/filecoin-project/ec-gpu/tree/16d38ef6715fb1a4968986d3a5635f8bcac6c984";
const CUDA = "https://docs.nvidia.com/cuda/archive/12.8.1/cuda-c-programming-guide/index.html";

export default function ModernEcGpuOpsArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">타원곡선 위의 점을 GPU에서 더하는 과정</p>
        <h2 className="text-3xl font-bold tracking-tight">6번 작업이 맡은 점은 어디에 더할까</h2>
        <EcGpuOpsMappingViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90">점마다 정해진 수를 곱해 모두 더하는 계산을 다중 스칼라 곱셈(MSM)이라고 한다. 여기서 살펴볼 <code>ec-gpu</code>에서는 GPU 작업 하나가 큰 정수의 모든 자리와 점의 좌표를 함께 다룬다.</p>
      <p>작업 번호 <code>gid</code>가 6이라고 하자. 스칼라를 세 비트씩 네 구간으로 나눈다. 각 구간을 윈도라고 부른다. 번호를 0부터 세면 이 작업은 윈도 2와 점 묶음 1을 맡는다.</p>
      <p>이 작업이 값을 모을 통은 42번부터 48번까지다. 읽은 세 비트의 값이 3이면 세 번째 통인 44번에 점을 더한다. 끝에서부터 통의 값을 누적해 <code>results[6]</code>에 부분합을 쓴다.</p>
      <p>한 작업 안에서 큰 정수를 곱할 때 올림은 어떤 순서로 전달될까? 계산 중에 점의 좌표가 다르게 보여도 같은 결과인지 어떻게 확인할까?</p>
      <ContentBoundary article="ec-gpu-ops" />
    </section>

    <section id="field-layout" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 큰 정수의 표현</p>
        <h2 className="mt-2 text-2xl font-bold">한 작업이 정수의 모든 자리를 맡는다</h2>
        <ShortExplainer spec={LAYOUT} />
      </header>
      <p>유한체의 원소를 나타내는 큰 정수를 <code>2^w</code>진법으로 나눈다. 이때 한 자리를 담는 단위를 림(limb)이라고 한다. 지정한 판의 CUDA 코드에서는 작업 하나가 32비트짜리 림을 모두 들고 계산한다.</p>
      <p>벨퍼슨의 BLS12-381 예시에서 기초체 Fp의 원소 하나에는 32비트 림 열두 개, 스칼라체 원소 하나에는 여덟 개를 쓴다. OpenCL 코드를 생성할 때는 같은 데이터를 64비트 단위로 묶는다.</p>
      <p>워프에 속한 여러 스레드가 한 자리씩 나눠 맡는 방식도 가능하다. 여기서 읽는 코드는 한 스레드에 모든 자리를 맡긴다.</p>
      <ExplainedFormula question="배열의 각 자리는 원래 정수에서 얼마를 나타낼까?" idea={<>맨 앞에 가장 낮은 자리를 두면 ℓ번 자리의 숫자에 2의 wℓ제곱을 곱한 값이 그 자리의 몫이다. 호스트가 데이터를 저장할 때와 CPU, GPU가 읽을 때 같은 자리 순서를 써야 한다.</>} mobileFormula={"\\begin{aligned}x&=\\sum_{\\ell=0}^{L-1} x_\\ell2^{w\\ell}\\\\0&\\le x_\\ell<2^w\\end{aligned}"} formula={String.raw`x=\sum_{\ell=0}^{L-1}x_\ell 2^{w\ell},\qquad 0\le x_\ell<2^w`}
      annotatedFormula={String.raw`x=\sum_{\ell=0}^{L-1}\underbrace{x_\ell}_{\text{ℓ번 자리의 수}}\underbrace{2^{w\ell}}_{\text{자리의 가중치}},\qquad \underbrace{0\le x_\ell<2^w}_{\text{한 단위에 담기는 범위}}`}
      operations={[
  { expression: String.raw`\sum_{\ell=0}^{L-1}x_\ell 2^{w\ell}`, annotation: ["0번 자리가 가장 낮다.","각 자리의 값에 가중치를 곱하고 전부 더한다.","w=8이면 [1,2,0,0]은 1+2×256=513이다."] },
  { expression: String.raw`0\le x_\ell<2^w`, annotation: ["한 자리는 w비트 안에 들어간다.","예시의 CUDA에서는 w=32이고 Fp 원소의 자리는 열두 개다.","같은 바이트도 순서를 뒤집어 읽으면 값이 달라진다."] },
]} terms={[
        {symbol:"x",name: "유한체 원소의 표현", description: "복원 뒤 0 이상 p 미만인 표준 나머지인지, 미리 정한 몽고메리 표현인지 구분한다."},
        {symbol:"L",name: "자리 수", description: "원소 하나를 저장하는 기계어 단위의 개수다."},
        {symbol:"w",name: "한 자리의 비트 수", description: "실행 환경과 곱셈 명령이 처리할 수 있는 폭을 쓴다."},
        {symbol:"x_\\ell",name: "자리의 숫자", description: "낮은 자리를 먼저 놓을 때 ℓ번 자리에 저장한 숫자다."},
      ]} assumptions={["호스트와 GPU는 자리 순서와 비트 폭, 법 p와 내부의 몽고메리 표현에 합의한다.","복원할 때 쓰지 않는 상위 비트와 표준 범위를 벗어난 x≥p를 확인한다."]} interpretation="w=8, L=4에서 [1,2,0,0]은 513이다. 같은 메모리를 반대 순서로 읽으면 다른 원소가 된다." />
      <p>한 작업이 여러 자리와 점의 임시값을 보관하면 레지스터를 많이 쓴다. 레지스터가 모자라면 일부 값이 로컬 메모리로 밀려날 수 있다.</p>
      <p>구조체를 모은 배열(AoS)과 필드마다 배열을 둔 구조체(SoA)는 워프가 읽는 주소가 다르다. 프로파일러로 실제 DRAM 접근 횟수와 정렬 상태를 확인한다. 워프가 협력하는 방식과 비교하려면 별도 커널에 같은 입력을 준다.</p>
    </section>

    <section id="fp-montgomery" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 자리 올림</p>
        <h2 className="mt-2 text-2xl font-bold">첫 자리의 올림이 다음 자리의 값을 바꾼다</h2>
        <CarryChainViz />
      </header>
      <p>각각 L자리인 정수 두 개를 곱하면 L×L개의 부분곱이 나온다. 부분곱은 동시에 계산할 수 있다. 한 자리의 합을 확정할 때는 앞자리의 올림도 받아야 한다. 누적하는 동안 값이 넘치지 않는지 확인하고 필요하면 중간에 값을 줄인다.</p>
      <p>CUDA에서 올림을 주고받는 <code>add.cc</code>와 <code>addc</code>, 곱의 상위 절반을 구하는 연산이 대상 장치에서 어떤 명령으로 바뀌는지 살핀다. 생성된 명령어를 읽고 경계값을 넣어 결과도 확인한다.</p>
      <ExplainedFormula question="이번 자리에 무엇을 남기고 다음 자리로 얼마를 넘길까?" idea={<>자리가 같은 부분곱에 앞에서 넘어온 올림을 더한다. 합계 t에서 낮은 w비트만 남기고 나머지 상위 비트를 다음 자리로 넘긴다. 여러 스레드가 올림을 무시하고 각자 더하면 결과가 틀릴 수 있다.</>} mobileFormula={"\\begin{aligned}t_k&=c_k+\\sum_{i+j=k}a_i b_j\\\\z_k&=t_k\\bmod 2^w\\\\c_{k+1}&=\\left\\lfloor t_k/2^w\\right\\rfloor\\end{aligned}"} formula={String.raw`\begin{aligned}t_k&=c_k+\sum_{i+j=k}a_i b_j\\z_k&=t_k\bmod 2^w\\c_{k+1}&=\left\lfloor t_k/2^w\right\rfloor\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}t_k&=\underbrace{c_k}_{\text{앞자리의 올림}}+\underbrace{\sum_{i+j=k}a_i b_j}_{\text{같은 자리의 부분곱}}\\z_k&=\underbrace{t_k\bmod 2^w}_{\text{남길 w비트}}\\c_{k+1}&=\underbrace{\left\lfloor t_k/2^w\right\rfloor}_{\text{다음 자리의 올림}}\end{aligned}`}
      operations={[
  { expression: String.raw`c_k+\sum_{i+j=k}a_i b_j`, annotation: ["w=8에서 a=[250,1], b=[3,0]이다.","0번 자리의 합은 250×3=750이다."] },
  { expression: String.raw`t_k\bmod 2^w`, annotation: ["750을 256으로 나눈 나머지가 238이다.","0번 자리에 238을 쓴다."] },
  { expression: String.raw`\left\lfloor t_k/2^w\right\rfloor`, annotation: ["750을 256으로 나눈 몫 2를 올린다.","1번 자리는 1×3+2=5다.","[238,5]는 1518이다."] },
]} terms={[
        {symbol:"a_i,b_j",name: "두 입력의 자리", description: "두 큰 정수에서 밑이 2의 w제곱인 각 자리의 수다."},
        {symbol:"k",name: "곱의 자리 번호", description: "i와 j를 더한 값이 같은 부분곱을 모을 위치다."},
        {symbol:"c_k",name: "받은 올림", description: "앞자리에서 넘어온 상위 비트의 값이다."},
        {symbol:"t_k",name: "누적값", description: "이 자리에 모인 부분곱과 받은 올림의 합이다."},
        {symbol:"z_k",name: "남길 값", description: "누적값 중 낮은 w비트다."},
        {symbol:"c_{k+1}",name: "넘길 올림", description: "다음 자리에 더해야 하는 상위 비트의 값이다."},
      ]} assumptions={["누적할 자료형이나 여러 자리로 나눠 계산하는 순서가 t의 최댓값을 보존한다.","대상 명령의 부호 처리와 곱의 상위 절반, 올림 표시의 뜻을 확인한다."]} interpretation="506을 [250,1], 3을 [3,0]으로 나타낸다. 750에서 238을 남기고 2를 넘기면 다음 자리는 5다. 238+5×256=1518이므로 506×3과 같다." />
      <p>
            몽고메리 상수와 마지막 조건부 뺄셈의 유도는 생략한다. 입출력 규약에 일반 나머지와 몽고메리 표현(R 영역) 중 무엇을 쓰는지 명시한다.
            0, 1, p−1, p, 2p−1과 두 표현을 섞은 입력을 넣어 처리 결과를 기준 구현과 비교한다.
          </p>
      <div id="paper-ec-gpu-field-kernel"><CitationBlock type="code" citeKey={1} source="ec-gpu field.cl · commit 16d38ef" href={`${ECGPU}/ec-gpu-gen/src/cl/field.cl`}><p><strong>ec-gpu의 field.cl</strong>은 자리 수가 정해진 큰 정수를 곱하고 나머지를 구하는 CUDA와 OpenCL 코드를 담고 있다. CUDA에서 올림을 잇는 경로와 기본 경로에서 곱셈과 나머지 처리를 번갈아 하는 방식(CIOS)을 확인한다.</p><p>16d38ef 판에서 생성한 상수, 실행 환경별 자리 폭, 안내 문서의 소수 최상위 비트 조건을 전제로 한다. 이 함수만 보고 명령의 사이클 수와 레지스터 수, 점유율, 속도 향상을 확정할 수 없다.</p></CitationBlock></div>
    </section>

    <section id="point-ops" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 점 덧셈</p>
        <h2 className="mt-2 text-2xl font-bold">같은 점도 세 좌표의 값이 달라질 수 있다</h2>
        <ShortExplainer spec={SCALE} />
      </header>
      <p>두 점을 아핀 좌표로 더할 때는 보통 기울기를 구하려고 유한체에서 역원을 계산한다. 야코비안 좌표는 축척을 Z에 담는다. 덧셈을 이어 가는 동안 곱셈과 제곱을 쓰고 마지막에 아핀 좌표로 되돌린다.</p>
      <p>무한원점과 같은 점 둘, 서로 반대인 점 둘은 따로 확인한다. 서로 다른 표현을 섞어 더한다면 입력 형식도 정한다. 모든 경우에 같은 공식을 적용할 수 있는지, 별도 분기가 필요한지 코드를 읽어 확인한다.</p>
      <ExplainedFormula question="세 좌표가 같은 점을 가리키는지 어떻게 알까?" idea={<>Z가 0이 아닌 점은 마지막에 Z의 역원을 구해 두 좌표에 함께 쓴다. 이렇게 아핀 좌표로 되돌리는 과정을 정규화라고 한다.</>} mobileFormula={"\\begin{aligned}x&=XZ^{-2}\\\\y&=YZ^{-3},\\qquad Z\\ne0\\end{aligned}"} formula={String.raw`\begin{aligned}x&=XZ^{-2}\\y&=YZ^{-3},\qquad Z\ne0\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}x&=X\underbrace{Z^{-2}}_{\text{가로축 축척 복원}}\\y&=Y\underbrace{Z^{-3}}_{\text{세로축 축척 복원}},\qquad \underbrace{Z\ne0}_{\text{유한한 점}}\end{aligned}`}
      operations={[
  { expression: String.raw`XZ^{-2}`, annotation: ["가로축의 축척은 Z의 제곱이다.","끝에서 역원을 구해 축척을 되돌린다.","Z=2이면 x=X/4다."] },
  { expression: String.raw`YZ^{-3}`, annotation: ["세로축은 같은 역원을 세제곱해 곱한다.","Z=2이면 y=Y/8이다."] },
  { expression: String.raw`Z\ne0`, annotation: ["Z=0은 무한원점을 나타낸다.","별도로 정한 표기 규칙을 따른다."] },
]} terms={[
        {symbol:"X,Y,Z",name: "야코비안 좌표", description: "GPU가 점을 계산할 때 보관하는 세 좌표다."},
        {symbol:"x,y",name: "아핀 좌표", description: "출력의 표준 표현이나 CPU 기준값과 비교할 때 쓰는 두 좌표다."},
        {symbol:"Z^{-1}",name: "유한체의 역원", description: "정규화할 때 구한다. Z가 0인 무한원점은 따로 처리한다."},
        {symbol:String.raw`\sim`,name: "같은 점을 나타내는 관계", description: "축척이 달라도 같은 아핀 좌표로 돌아오는 경우를 나타낸다."},
      ]} assumptions={["같은 기초체와 곡선 설정을 쓰고 Z≠0인 점에 적용한다.","무한원점의 내부 표현과 저장 방법은 구현별로 따로 정한다."]} interpretation="Z=2이면 x=X/4, y=Y/8이다. 야코비안 좌표가 언제나 유한체 연산을 가장 적게 쓴다고 할 수는 없다. 각 공식의 적용 범위도 확인해야 한다." />
      <p>한 스레드가 한 점을 처리할 때는 X, Y, Z의 임시값이 레지스터를 많이 차지할 수 있다. 워프가 나누어 처리하면 스레드 사이의 통신 비용과 분기 비용이 늘 수 있다.</p>
      <p>같은 묶음에서 레지스터 수와 로컬 메모리로 밀려난 양, 상주 워프 수, 분기 효율과 초당 처리한 점의 수를 비교한다. 전체 시간에는 정규화와 바이트열로 변환하는 시간도 넣는다.</p>
      <div id="paper-ec-gpu-point-kernel"><CitationBlock type="code" citeKey={2} source="ec-gpu ec.cl · commit 16d38ef" href={`${ECGPU}/ec-gpu-gen/src/cl/ec.cl`}><p><strong>ec-gpu의 ec.cl</strong>은 계수 a가 0인 짧은 바이어슈트라스 곡선에서 점을 더할 때마다 역원을 구하는 일을 피한다. 야코비안 좌표로 두 배를 구하고 아핀 좌표나 야코비안 좌표의 점을 더한다. 무한원점과 같은 점을 처리하는 분기도 확인할 수 있다.</p><p>16d38ef 판이 지원하는 곡선과 기초체, 내부 표현에서만 이 공식과 분기를 확인했다. 다른 곡선에서 어떤 입력에도 통하는지, 외부에서 받은 점이 유효한지는 따로 확인한다.</p></CitationBlock></div>
    </section>

    <section id="msm-mapping" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 부분합 배치</p>
        <h2 className="mt-2 text-2xl font-bold">작업 번호 6은 왜 42번 통부터 쓸까</h2>
        <BucketSumViz />
      </header>
      <p>지정한 판의 <code>multiexp</code> 커널은 작업 번호를 윈도 번호와 점 묶음 번호로 나눈다. 두 번호에 따라 읽을 스칼라의 비트 위치와 점의 범위, 각 작업이 따로 쓸 통의 범위가 정해진다.</p>
      <p>스칼라에서 읽은 값이 0이면 건너뛴다. 0보다 크면 1을 빼서 작업 안의 통 번호를 구하고 그 통에 아핀 좌표의 점을 더한다. 끝에서부터 누적한 값을 다시 더해 윈도와 점 묶음의 부분합을 구한다.</p>
      <ExplainedFormula question="작업 번호로 윈도와 점 묶음을 어떻게 찾을까?" idea={<>작업 번호가 하나씩 커질 때 윈도 번호부터 바뀐다. 윈도 개수로 나눈 나머지가 윈도 번호이고 몫이 점 묶음 번호다. 호스트와 커널이 같은 개수에 맞춰 통을 나눠야 한다.</>} mobileFormula={"\\begin{aligned}window&=gid\\bmod W\\\\group&=\\left\\lfloor gid/W\\right\\rfloor\\\\B&=2^c-1\\end{aligned}"} formula={String.raw`\begin{aligned}window&=gid\bmod W\\group&=\left\lfloor gid/W\right\rfloor\\B&=2^c-1\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}window&=\underbrace{gid\bmod W}_{\text{읽을 자리}}\\group&=\underbrace{\left\lfloor gid/W\right\rfloor}_{\text{점 묶음 번호}}\\B&=\underbrace{2^c-1}_{\text{0을 뺀 통 수}}\end{aligned}`}
      operations={[
  { expression: String.raw`gid\bmod W`, annotation: ["작업 번호를 윈도 개수로 나눈다.","나머지가 읽을 자리다.","6을 4로 나눈 나머지는 2다."] },
  { expression: String.raw`\left\lfloor gid/W\right\rfloor`, annotation: ["몫으로 점과 스칼라의 범위를 정한다.","각 작업에 겹치지 않는 통을 배정한다.","6을 4로 나눈 몫은 1이다."] },
  { expression: String.raw`2^c-1`, annotation: ["c비트로 나타낼 수 있는 값 중 0을 뺀다.","통은 2의 c제곱보다 하나 적다.","c=3이면 일곱 개다."] },
]} terms={[
        {symbol:"gid",name: "작업 번호", description: "커널을 실행할 때 부여하는 논리적인 작업의 번호다."},
        {symbol:"W",name: "윈도 개수", description: "스칼라의 전체 비트 수와 한 번에 읽는 비트 수로 정한다."},
        {symbol:"window",name: "윈도 번호", description: "이 작업이 스칼라에서 읽을 자리다."},
        {symbol:"group",name: "점 묶음 번호", description: "이 작업에 들어갈 점과 스칼라의 범위를 정한다."},
        {symbol:"c",name: "윈도 폭", description: "한 자리에 배정한 비트 수다."},
        {symbol:"B",name: "통의 개수", description: "한 작업에서 0을 제외한 값별로 하나씩 두는 통의 수다."},
      ]} assumptions={["호스트가 잡은 공간과 실행 크기는 커널이 쓰는 W, c, 묶음 크기에 맞는다.","통의 범위는 겹치지 않는다. 점과 스칼라 배열은 정해 둔 표준 배치를 따른다."]} interpretation="W=4, gid=6이면 윈도 2와 점 묶음 1이다. c=3이면 통은 일곱 개이고 6×7=42에서 시작해 48에서 끝난다. 입력 크기에 따라 더 나은 배치는 달라질 수 있다." />
      <div id="paper-ec-gpu-msm-kernel"><CitationBlock type="code" citeKey={3} source="ec-gpu multiexp.cl · commit 16d38ef" href={`${ECGPU}/ec-gpu-gen/src/cl/multiexp.cl`}><p><strong>ec-gpu의 multiexp.cl</strong>은 피펜저 방식의 윈도와 점 묶음, 통의 부분합을 GPU 작업에 배정한다. 작업 번호를 나누는 곳부터 통의 소유권과 서로 다른 좌표로 표현한 점의 덧셈, 뒤에서부터 부분합을 누적하는 순서까지 확인한다.</p><p>호스트는 같은 크기에 맞춰 겹치지 않는 공간을 배정하고 지원하는 곡선의 코드를 생성한다. 16d38ef 판의 배치가 모든 GPU와 모든 입력 크기에 가장 적합하다고 볼 근거는 없다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">05 · 결과와 성능</p>
        <h2 className="mt-2 text-2xl font-bold">정답을 확인한 뒤 어느 구간의 속도를 잴까</h2>
        <ShortExplainer spec={BENCH} />
      </header>
      <p>먼저 유한체 연산의 경계값을 확인한다.</p>
      <ul className="list-disc space-y-2 pl-6"><li>0, 1, p−1과 여러 자리에 걸쳐 올림이 이어지는 입력</li><li>전체 자리로 표현할 수 있는 곱의 최댓값과 표준 범위 밖의 입력</li><li>일반 나머지와 몽고메리 표현을 섞은 입력</li></ul>
      <p>이어서 점을 처리하는 규칙을 확인한다.</p>
      <ul className="list-disc space-y-2 pl-6"><li>무한원점 O와 P+O, P+(−P), P+P</li><li>부분군에 속하는지 확인할 경계 사례와 잘못된 표기</li><li>무작위로 만든 입력에 대한 CPU 기준값</li></ul>
      <p>중간에 나온 야코비안 좌표는 바이트가 달라도 된다. 두 결과를 정규화한 뒤 아핀 좌표가 같은지 확인한다.</p>
      <p>성능을 잴 때는 곡선과 묶음 크기, 입력 분포, 컴파일러 옵션과 GPU 클록을 고정한다. 준비 실행 후 CUDA 이벤트로 커널 시간의 중앙값과 95백분위수를 잰다.</p>
      <p>호스트에서 GPU로 보내고 변환한 뒤 정규화하고 다시 받아 동기화하는 시간까지 포함한 전체 시간은 따로 잰다.</p>
      <p>실제 대역폭과 정수 명령, 스레드당 레지스터 수와 점유율도 기록한다. 로컬 메모리로 밀려난 양, 분기와 워프의 대기 원인을 함께 남겨야 시간 차이를 설명할 수 있다.</p>
      <ExplainedFormula question="점의 처리량과 메모리 대역폭을 어떤 시간으로 나눌까?" idea={<>정규화한 뒤 기준값과 일치하는 점의 개수와 DRAM에서 실제로 오간 바이트 수를 같은 커널 시간으로 나눈다. 요청한 바이트 수는 따로 기록한다.</>} mobileFormula={"\\begin{aligned}R_{point}&=\\frac{N_{valid}}{t_{kernel}}\\\\B_{dram}&=\\frac{B_{read}^{actual}+B_{write}^{actual}}{t_{kernel}}\\end{aligned}"} formula={String.raw`\begin{aligned}R_{point}&=\frac{N_{valid}}{t_{kernel}}\\B_{dram}&=\frac{B_{read}^{actual}+B_{write}^{actual}}{t_{kernel}}\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}R_{point}&=\frac{\underbrace{N_{valid}}_{\text{일치한 출력}}}{\underbrace{t_{kernel}}_{\text{준비 실행 뒤 시간}}}\\B_{dram}&=\frac{\underbrace{B_{read}^{actual}+B_{write}^{actual}}_{\text{실측 바이트 수}}}{t_{kernel}}\end{aligned}`}
      operations={[
  { expression: String.raw`\frac{N_{valid}}{t_{kernel}}`, annotation: ["기준값과 같은 아핀 좌표를 얻은 출력만 센다.","커널 시간으로 나눈다.","100만 번을 2ms에 처리하면 초당 5억 번이다."] },
  { expression: String.raw`\frac{B_{read}^{actual}+B_{write}^{actual}}{t_{kernel}}`, annotation: ["프로파일러가 측정한 DRAM 읽기와 쓰기를 더한다.","같은 커널 시간으로 나눈다.","변환에 8ms가 더 들면 전체 처리량은 초당 1억 번이다."] },
]} terms={[
        {symbol:"N_{valid}",name: "검증한 출력 수", description: "기준 구현과 같은 아핀 좌표를 얻은 출력의 개수다."},
        {symbol:"t_{kernel}",name: "커널 시간", description: "준비 실행 뒤 같은 스트림의 두 이벤트 사이에서 잰 초 단위 시간이다."},
        {symbol:"R_{point}",name: "점의 처리량", description: "초당 정확히 처리한 점 연산의 횟수다. 어떤 연산인지 함께 쓴다."},
        {symbol:"B_{dram}",name: "실제 DRAM 대역폭", description: "프로파일러가 기록한 읽기와 쓰기의 초당 바이트 수다."},
      ]} assumptions={["덧셈, 두 배 계산, 정규화를 구분하고 섞어서 재면 각 연산의 구성이나 측정 구간을 명시한다.","기준값과 다른 출력은 처리량에서 뺀다. 클록과 소프트웨어 판본을 고정한다."]} interpretation="덧셈 100만 번을 2ms에 정확하게 처리하면 초당 5억 번이다. 변환에 8ms가 더 들면 전체는 초당 1억 번이다. 최고 대역폭이나 점유율만으로 원인을 단정할 수 없다." />
      <div id="paper-cuda-ec-ops"><CitationBlock type="code" citeKey={4} source="NVIDIA CUDA C++ Programming Guide 12.8.1" href={CUDA}><p><strong>CUDA C++ 프로그래밍 안내서</strong>는 워프 실행과 레지스터, 공유 메모리와 전역 메모리, 동기화 규칙을 설명한다. 실행과 메모리 모형 및 장치의 기능을 확인하는 방법도 정의한다.</p><p>도구 모음 12.8.1의 보관 문서와 대상 장치의 연산 능력 등급, 컴파일 결과를 함께 본다. 워프 점유율이 높을수록 타원곡선 연산이 빨라진다고 보장하지 않는다.</p></CitationBlock></div>
      <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떻게 확인할까?</strong> 513을 자리별로 쓰고 506×3의 올림을 구한다. 작업 6의 윈도와 점 묶음, 통의 범위를 찾고 정규화한 값과 예외 입력을 확인한다. 마지막으로 커널과 전체 실행의 측정 구간을 나눈다.</aside>
    </section>
  </article>;
}
