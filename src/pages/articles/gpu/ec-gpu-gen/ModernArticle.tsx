import ShortExplainer from "@/components/viz/ShortExplainer";
import { RELEASE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { EcGpuGenArtifactViz } from "./viz/ModernEcGpuGenViz";
import AmortizedTimeViz from "./viz/AmortizedTimeViz";
import ArtifactLifecycleViz from "./viz/ArtifactLifecycleViz";
import FieldDedupViz from "./viz/FieldDedupViz";
import LimbPackingViz from "./viz/LimbPackingViz";
import ParityCheckViz from "./viz/ParityCheckViz";

const ECGPU = "https://github.com/filecoin-project/ec-gpu/tree/16d38ef6715fb1a4968986d3a5635f8bcac6c984";
const BELLPERSON = "https://github.com/filecoin-project/bellperson/tree/728306c8ee52f53dbd55ea02557affcdfb546ae7";
const OPENCL = "https://registry.khronos.org/OpenCL/specs/3.0-unified/html/OpenCL_API.html";

export default function ModernEcGpuGenArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">GPU 커널의 코드를 만드는 과정</p>
        <h2 className="text-3xl font-bold tracking-tight">같은 수가 CUDA에서는 여덟 칸, OpenCL에서는 네 칸인 이유</h2>
        <EcGpuGenArtifactViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90"><strong>ec-gpu-gen</strong>은 러스트의 자료형에서 유한체의 값을 받아 이미 검토한 연산 코드의 빈자리에 채운다. 이렇게 만든 소스 코드를 CUDA나 OpenCL에서 실행할 수 있게 준비한다.</p>
      <p>벨퍼슨의 빌드 파일 build.rs는 스칼라의 고속 푸리에 변환(FFT)과 G1 및 G2의 다중 스칼라 곱셈(MSM)을 요청한다. 생성기는 세 연산에 필요한 유한체를 중복 없이 모은다. 해당 기능을 켜면 같은 요청에서 CUDA 실행 파일인 fatbin과 OpenCL 소스를 얻는다.</p>
      <p>같은 수를 두 실행 환경에서 어떻게 다르게 저장하는지 살펴본다. 같은 이름의 함수로 실행해도 두 장치의 계산 결과는 서로 대조해야 한다. 생성한 코드로 만든 증명이 맞는지도 따로 검증한다.</p>
      <ContentBoundary article="ec-gpu-gen" />
    </section>

    <section id="parameter-contract" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 입력과 계산</p>
        <h2 className="mt-2 text-2xl font-bold">러스트가 넘긴 값과 생성기가 계산한 값을 구분한다</h2>
        <LimbPackingViz />
      </header>
      <p>이 판의 GpuField는 이름과 함께 one, r2, modulus를 넘긴다. 세 값은 낮은 자리부터 차례로 넣은 32비트 부호 없는 정수(u32) 배열이다. 확장체에서는 바탕이 되는 유한체의 이름도 넘긴다. 곡선의 계수나 생성점의 좌표까지 모두 제공하지는 않는다.</p>
      <p>생성기는 입력으로 받은 R²의 값인 r2를 다시 계산하지 않는다. 32비트씩 쓰거나 둘씩 묶어 64비트로 바꾼다. 몽고메리 환산에 쓰는 상수 INV는 법을 나타내는 배열의 가장 낮은 자리에서 폭에 맞춰 새로 계산한다.</p>
      <ExplainedFormula question="32비트 정수 여덟 개를 두 실행 환경에서 어떻게 담을까?" idea={<>이 판의 CUDA 코드는 32비트씩 여덟 칸을 쓴다. OpenCL 코드는 낮은 자리부터 두 칸씩 묶어 64비트 네 칸에 같은 값을 담는다.</>} mobileFormula={"\\begin{aligned}L_{32}&=n=8\\\\L_{64}&=n/2=4\\\\q_j&=m_{2j}+2^{32}m_{2j+1}\\\\\\operatorname{INV}_w&=-p_0^{-1}\\bmod 2^w\\end{aligned}"} formula={String.raw`\begin{aligned}L_{32}&=n=8\\L_{64}&=n/2=4\\q_j&=m_{2j}+2^{32}m_{2j+1}\\\operatorname{INV}_w&=-p_0^{-1}\bmod 2^w\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}L_{32}&=\underbrace{n}_{\text{입력의 칸 수}}=8\\L_{64}&=\underbrace{n/2}_{\text{두 칸씩 묶기}}=4\\q_j&=\underbrace{m_{2j}+2^{32}m_{2j+1}}_{\text{낮은 자리부터 두 칸 합치기}}\\\operatorname{INV}_w&=\underbrace{-p_0^{-1}\bmod 2^w}_{\text{표현 폭에 맞춰 계산}}\end{aligned}`}
      operations={[
  { expression: String.raw`L_{32}=n=8`, annotation: ["GpuField가 준 u32 배열의 길이가 n이다.","32비트씩 담으면 여덟 칸을 그대로 쓴다."] },
  { expression: String.raw`L_{64}=n/2=4`, annotation: ["32비트 두 칸을 64비트 한 칸에 담는다.","입력의 칸 수는 짝수여야 한다."] },
  { expression: String.raw`m_{2j}+2^{32}m_{2j+1}`, annotation: ["앞 칸을 하위 32비트에 둔다.","바로 다음 칸은 상위 32비트에 둔다."] },
  { expression: String.raw`-p_0^{-1}\bmod 2^w`, annotation: ["법의 가장 낮은 자리에서 구한 역원으로 환산 중 낮은 자리를 없앤다.","32비트와 64비트에 맞춰 따로 구한다."] },
]} terms={[
        {symbol:"n",name: "입력의 칸 수", description: "GpuField가 돌려준 u32 배열의 길이다."},
        {symbol:"m_i",name: "입력의 한 칸", description: "낮은 자리부터 센 i번째 32비트 정수다."},
        {symbol:"q_j",name: "합친 값", description: "이웃한 두 입력을 합친 j번째 64비트 정수다."},
        {symbol:"L_w",name: "장치별 칸 수", description: "한 칸에 w비트씩 담는 코드에서 사용하는 칸 수다."},
        {symbol:"p_0",name: "법의 가장 낮은 자리", description: "법을 w비트씩 나누었을 때 첫 칸의 값이다."},
        {symbol:String.raw`\operatorname{INV}_w`,name: "환산 상수", description: "몽고메리 환산 과정에서 가장 낮은 자리를 없애는 데 쓴다."},
      ]} assumptions={["one과 r2, modulus의 배열 길이가 같고 64비트 경로에서는 그 길이가 짝수다.","법 p가 홀수라서 가장 낮은 자리의 값은 2의 w제곱을 법으로 하는 역원이 있다.","16d38ef 판의 배열을 설명하는 식이다. 모든 구현에서 필요한 최소 칸 수를 계산하는 식은 아니다."]} interpretation="같은 256비트를 CUDA는 32비트 여덟 칸에, OpenCL은 64비트 네 칸에 담는다. R²는 입력에서 오고 INV만 폭에 맞춰 새로 구한다." />
      <div id="paper-ec-gpu-interface"><CitationBlock type="code" citeKey={1} source="ec-gpu GpuField interface · commit 16d38ef" href={`${ECGPU}/ec-gpu/src/lib.rs`}><p><strong>ec-gpu의 GpuField</strong>는 러스트의 유한체 자료형이 생성기에 넘기는 정보를 정한다. GpuName과 GpuField의 함수, 여러 칸에 값을 나누어 담는 순서를 확인한다.</p><p>16d38ef 판의 호출 규약과 유한체를 구현한 코드의 판본을 고정한다. 이 규약을 구현해도 상수의 정확성과 곡선의 보안까지 증명되지는 않는다.</p></CitationBlock></div>
    </section>

    <section id="codegen" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 소스 생성</p>
        <h2 className="mt-2 text-2xl font-bold">세 연산이 같은 유한체를 쓰면 몇 번 등록할까</h2>
        <FieldDedupViz />
      </header>
      <p>벨퍼슨의 build.rs는 add_fft::&lt;Scalar&gt;(), add_multiexp::&lt;G1Affine, Fp&gt;(), add_multiexp::&lt;G2Affine, Fp2&gt;()를 차례로 호출한다.</p>
      <p>add_multiexp는 좌표의 유한체와 스칼라의 유한체도 등록한다. 앞서 등록한 이름은 집합에 한 번만 남는다.</p>
      <pre className="overflow-x-auto rounded-xl border border-border bg-muted/35 p-4 text-sm leading-6"><code>{`let source_builder = SourceBuilder::new()
    .add_fft::<Scalar>()
    .add_multiexp::<G1Affine, Fp>()
    .add_multiexp::<G2Affine, Fp2>();

ec_gpu_gen::generate(&source_builder);`}</code></pre>
      <p>BLS12-381이라는 이름이 같아도 등록한 유한체와 연산의 조합, ec-gpu에서 가져온 코드의 판본에 따라 소스가 달라진다. 컴파일러와 대상 장치를 바꿔도 실행 파일이 달라질 수 있다.</p>
      <ExplainedFormula question="같은 실행 파일을 다시 쓰려면 어떤 정보를 남겨야 할까?" idea={<>유한체와 곡선, 연산 묶음, 원본 코드의 판본, 실행 환경과 컴파일러, 대상 장치와 옵션을 모은다. 이 값들의 요약값을 캐시와 성능 측정에서 식별자로 사용한다.</>} mobileFormula={"\\begin{aligned}K=H(&F,C,O,R_t,\\\\&B,V_c,A,\\Phi)\\end{aligned}"} formula={String.raw`K=H(F,\,C,\,O,\,R_t,\,B,\,V_c,\,A,\,\Phi)`}
      annotatedFormula={String.raw`K=H(\underbrace{F,\,C}_{\text{유한체와 곡선}},\,\underbrace{O,\,R_t}_{\text{연산과 원본 코드}},\,\underbrace{B,\,V_c,\,A,\,\Phi}_{\text{실행 환경과 빌드 조건}})`}
      operations={[
  { expression: String.raw`F,\,C`, annotation: ["법과 한 칸의 폭, 몽고메리 상수와 곡선 정보를 기록한다."] },
  { expression: String.raw`O,\,R_t`, annotation: ["등록한 유한체와 FFT, 다중 지수 연산을 적는다.","ec-gpu의 판본에 따라 생성 코드가 달라진다."] },
  { expression: String.raw`B,\,V_c,\,A,\,\Phi`, annotation: ["같은 소스라도 CUDA와 OpenCL, nvcc 판본, sm_80과 sm_90, 옵션에 따라 결과물이 다를 수 있다.","모두 묶어 식별자 K를 만든다."] },
]} terms={[
        {symbol:"K",name: "빌드 식별자", description: "생성 결과와 캐시, 성능 측정 기록을 연결하는 요약값이다."},
        {symbol:"F",name: "유한체 매개변수", description: "법과 한 칸의 폭, 칸 수와 몽고메리 상수, 유한체의 식별 정보다."},
        {symbol:"C",name: "곡선 매개변수", description: "필요한 경우 곡선 식별자와 계수, 점을 표현하는 방식을 기록한다."},
        {symbol:"O",name: "연산 묶음", description: "유한체 연산과 FFT, 다중 지수 연산 등 SourceBuilder에 등록한 기능이다."},
        {symbol:"R_t",name: "원본 코드의 판본", description: "ec-gpu의 커밋과 그 위에 따로 적용한 수정 사항을 구별하는 값이다."},
        {symbol:"B",name: "실행 환경", description: "CUDA와 OpenCL 중 선택한 경로다."},
        {symbol:"V_c",name: "컴파일러 판본", description: "nvcc나 OpenCL 컴파일러 또는 드라이버의 판본이다."},
        {symbol:"A",name: "대상 장치 구조", description: "CUDA의 계산 능력 버전과 생성할 코드의 대상을 예로 들 수 있다."},
        {symbol:String.raw`\Phi`,name: "빌드 옵션", description: "최적화와 기능 선택, 각 실행 환경에 넘기는 인수다."},
      ]} assumptions={["충돌 저항성 해시 함수 H를 사용하고 각 항목을 기록할 순서와 형식을 고정한다.","빌드 뒤 바뀔 수 있는 드라이버와 장치의 식별 정보는 실행할 때 따로 기록한다."]} interpretation="유한체와 소스가 같아도 대상이 sm_80과 sm_90으로 다르거나 컴파일러 옵션이 바뀌면 K도 달라진다. 같은 조건으로 만든 파일인지 확인한 뒤 계산 결과를 따로 검증한다." />
      <div id="paper-ec-gpu-source-builder"><CitationBlock type="code" citeKey={2} source="ec-gpu SourceBuilder · commit 16d38ef" href={`${ECGPU}/ec-gpu-gen/src/source.rs`}><p><strong>ec-gpu의 SourceBuilder</strong>는 기본 유한체와 확장체에 맞춰 유한체 연산과 FFT, MSM 코드를 모은다. 이름을 정하고 중복을 걸러낸 뒤 연산별 코드를 합치는 과정을 확인한다.</p><p>16d38ef 판과 켜 둔 기능, 등록하는 입력의 순서를 고정한다. 이 코드의 소스 생성 경로가 근거다. 임의의 곡선 공식 지원이나 장치별 컴파일러의 결과 일치까지 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="artifact-lifecycle" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 빌드와 실행</p>
        <h2 className="mt-2 text-2xl font-bold">같은 실행 파일로 시작해도 장치 코드가 달라지는 이유</h2>
        <ArtifactLifecycleViz />
      </header>
      <p>CUDA는 빌드할 때 fatbin을 만든다. OpenCL은 소스를 넣어 두고 실행할 때 컴파일한다. 생성기는 내부 환경 변수로 파일 위치를 넘기고 program! 매크로가 장치별 프로그램을 만든다.</p>
      <p>러스트 실행 파일만 보관하면 OpenCL 드라이버가 어떤 장치에서 무슨 코드를 만들었는지 확인하기 어렵다.</p>
      <p>빌드할 때 유한체와 곡선의 자료형, ec-gpu 커밋, Cargo에서 켠 기능을 남긴다. 생성한 소스의 요약값과 컴파일 명령, 표준 오류 출력, 결과 파일의 요약값도 기록한다.</p>
      <p>실행할 때는 실행 환경과 장치의 고유 식별자(UUID) 및 이름, 드라이버, 드라이버가 만든 파일의 요약값과 불러온 파일의 식별자를 기록한다.</p>
      <p>실행한 커널의 함수명과 대체 경로를 택한 이유도 남긴다. 빌드가 실패하면 빈 소스나 예전 캐시를 쓰지 않는다. 실패를 알리거나 승인된 CPU 경로를 쓴다.</p>
      <AmortizedTimeViz />
      <ExplainedFormula question="빌드와 초기화 시간을 한 번의 실행에 얼마나 나눠 넣을까?" idea={<>빌드할 때와 프로그램을 처음 열 때, 준비 뒤 반복해서 실행할 때 드는 비용이 다르다. 배포 빈도와 한 프로세스를 유지하는 기간을 고정하고 실행당 평균 비용을 구한다.</>} mobileFormula={"\\begin{aligned}T_{amort}&=\\frac{T_{build}}{D}\\\\&+\\frac{T_{startup}}{R}\\\\&+T_{steady}\\end{aligned}"} formula={String.raw`T_{amort}=\frac{T_{build}}{D}+\frac{T_{startup}}{R}+T_{steady}`}
      annotatedFormula={String.raw`T_{amort}=\underbrace{\frac{T_{build}}{D}}_{\text{빌드 시간의 몫}}+\underbrace{\frac{T_{startup}}{R}}_{\text{초기화 시간의 몫}}+\underbrace{T_{steady}}_{\text{준비 뒤 실행 시간}}`}
      operations={[
  { expression: String.raw`\frac{T_{build}}{D}`, annotation: ["소스 생성과 컴파일에 걸린 시간을 같은 파일로 실행한 횟수로 나눈다.","60초를 600회에 나누면 100ms다."] },
  { expression: String.raw`\frac{T_{startup}}{R}`, annotation: ["장치를 찾고 프로그램을 불러온 시간을 프로세스 하나의 실행 횟수로 나눈다.","2초를 100회에 나누면 20ms다."] },
  { expression: String.raw`+T_{steady}`, annotation: ["준비 뒤 전송과 커널 실행, 동기화에 걸린 30ms를 더한다.","한 번에 평균 150ms가 든다."] },
]} terms={[
        {symbol:"T_{amort}",name: "실행당 평균 시간", description: "배포와 프로세스 재시작에 드는 시간까지 한 번의 실행에 나누어 넣은 값이다."},
        {symbol:"T_{build}",name: "빌드 시간", description: "소스를 만들고 빌드 단계에서 장치별 코드를 컴파일하는 시간이다."},
        {symbol:"D",name: "빌드당 실행 수", description: "같은 빌드 결과물을 사용해 작업을 실행한 횟수다."},
        {symbol:"T_{startup}",name: "초기화 시간", description: "장치를 찾고 OpenCL 소스를 컴파일하거나 프로그램과 모듈을 불러오는 시간이다."},
        {symbol:"R",name: "프로세스당 실행 수", description: "한 번 초기화한 프로세스에서 작업을 실행한 횟수다."},
        {symbol:"T_{steady}",name: "준비 뒤 실행 시간", description: "준비를 마친 뒤 대상 작업을 전송하고 커널을 실행한 뒤 동기화하기까지 걸린 시간이다."},
      ]} assumptions={["빌드와 초기화에서 캐시를 언제 쓰는지 명시하고 같은 빌드 결과물을 재사용한다.","D와 R은 실제 배포와 실행에서 관찰한 횟수다. 값을 크게 잡아 초기화 비용을 축소하지 않는다."]} interpretation="빌드 60초를 600회에 나누면 100ms다. 초기화 2초를 100회에 나눈 20ms와 준비 뒤 실행 30ms를 더하면 한 번에 평균 150ms가 든다." />
      <div id="paper-ec-gpu-artifact-lifecycle"><CitationBlock type="code" citeKey={3} source="ec-gpu artifact generation · commit 16d38ef" href={`${ECGPU}/ec-gpu-gen/src/source.rs`}><p><strong>ec-gpu의 빌드 코드</strong>는 생성한 CUDA 소스를 nvcc로 컴파일해 fatbin을 만든다. OpenCL 소스는 실행 파일에 넣는다. 요약값과 환경 변수를 이용해 파일을 구분하고 경로를 넘긴다.</p><p>켠 기능과 nvcc에 넘긴 인수, 컴파일러와 대상 장치 구조를 고정한다. 이 판의 파일 생성과 전달 과정을 확인할 수 있다. 새로운 SM의 지원과 캐시 재사용 여부, 초기화 속도는 별도로 확인한다.</p></CitationBlock></div>
    </section>

    <section id="runtime-dispatch" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 실행 환경 선택</p>
        <h2 className="mt-2 text-2xl font-bold">같은 함수로 불러도 장치마다 결과를 대조한다</h2>
        <ParityCheckViz />
      </header>
      <p>ec-gpu에서 cuda와 opencl 기능을 함께 켜면 실행할 때 둘 중 하나를 고를 수 있다. 두 경로는 커널을 컴파일하는 시점이 다르다.</p>
      <p>정수 범위를 넘는 계산과 비트 이동, 주소 공간과 작업 그룹의 규칙도 언어와 컴파일러에 따라 달라질 수 있다.</p>
      <p>CPU와 CUDA, OpenCL에서 같은 유한체 원소와 점을 입력한다. 출력은 표준 표현으로 되돌려 비교한다.</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>유한체에서는 0과 p−1, 여러 칸에 걸쳐 올림이 이어지는 값과 표준 범위 밖의 입력을 시험한다.</li>
        <li>곡선에서는 무한원점과 한 점의 두 배, 두 점이 같거나 서로 반대인 경우를 확인한다.</li>
        <li>FFT를 거꾸로 돌려 원래 값을 확인한다. MSM에서는 0인 스칼라와 여러 번 들어간 점을 시험한다.</li>
        <li>지원하지 않는 장치와 컴파일 오류, 메모리 부족을 구별하는지 확인한다.</li>
      </ul>
      <p>블록과 작업 그룹의 크기가 달라도 같은 입력의 결과와 실패 종류가 맞아야 한다. 한쪽에서만 성공하거나 알리지 않고 값을 잘라 내면 배포하지 않는다.</p>
      <div id="paper-ec-gpu-program-dispatch"><CitationBlock type="code" citeKey={4} source="ec-gpu program dispatch · commit 16d38ef" href={`${ECGPU}/ec-gpu-gen/src/program.rs`}><p><strong>ec-gpu의 program! 매크로</strong>는 빌드 때 켠 기능과 환경 변수, 사용 가능한 장치에 맞춰 경로를 고른다. CUDA 코드를 불러오거나 OpenCL 소스를 컴파일해 장치에서 실행할 프로그램을 만든다.</p><p>실행 파일에 포함한 자료와 켜 둔 기능이 장치에서 지원하는 환경과 맞아야 한다. 이 판의 선택 방식이 근거다. 두 구현의 계산값과 성능, 드라이버의 품질은 따로 확인한다.</p></CitationBlock></div>
      <div id="paper-opencl-api"><CitationBlock type="code" citeKey={5} source="Khronos OpenCL 3.0 Unified Specification" href={OPENCL}><p><strong>크로노스의 OpenCL 3.0 규격</strong>은 프로그램 빌드와 커널, 메모리와 명령 대기열의 동작을 정의한다. 실행할 때 장치가 지원하는 판본과 선택 기능을 조회한다.</p><p>이 규격은 OpenCL 호출과 실행에 필요한 규칙을 정한다. CUDA와 비트 단위까지 같은 코드나 같은 성능을 보장하지 않는다.</p></CitationBlock></div>
      <div id="paper-bellperson-ec-gpu-build"><CitationBlock type="code" citeKey={6} source="bellperson build integration · commit 728306c" href={`${BELLPERSON}/build.rs`}><p><strong>벨퍼슨의 build.rs</strong>는 증명을 만드는 프로그램에서 스칼라의 FFT와 G1 및 G2의 다중 지수 연산을 쓰도록 SourceBuilder에 등록한다.</p><p>728306c 판에서 선택한 Cargo 기능과 이에 맞는 ec-gpu 의존성을 고정한다. 빌드할 때 등록한 기능을 확인할 수 있다. 증명 시간의 비중과 일정한 속도 향상, 현재 배포 상태는 이 코드만으로 알 수 없다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">05 · 배포 전 확인</p>
        <h2 className="mt-2 text-2xl font-bold">생성한 코드로 만든 증명이 검증을 통과했을까</h2>
        <ShortExplainer spec={RELEASE} />
      </header>
      <p>유한체를 추가하거나 컴파일 옵션을 바꾸면 생성한 상수와 소스의 요약값부터 확인한다. CPU의 기준값과 대조한 뒤 지원하는 GPU마다 새로 빌드할 때와 캐시를 쓸 때를 나누어 확인한다.</p>
      <p>같은 증명 작업으로 빌드와 첫 초기화, 준비 뒤 커널 실행 시간을 잰다. 양방향 전송과 동기화, 최대 메모리 사용량, 전체 시간의 중앙값과 95백분위수도 기록한다.</p>
      <p>배포 파일에 러스트 패키지와 소스의 식별자, 컴파일러와 드라이버, 대상 장치 구조를 표시한다. 생성한 소스와 fatbin의 요약값, 증명 검증 기록도 넣는다.</p>
      <p>지원하지 않는 장치와 컴파일 오류, 메모리 부족과 동시 실행 충돌을 구분해 알린다. 승인된 CPU 경로로 바꾸거나 식별자를 따라 이전 파일로 되돌릴 수 있어야 한다. 마지막에는 별도 검증기가 증명을 승인했는지 확인한다.</p>
      <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떤 기록으로 다시 확인할까?</strong> SourceBuilder가 만든 파일을 장치에서 불러오는 과정과 빌드 식별자를 추적한다. 실행당 150ms를 검산하고 CUDA와 OpenCL에서 같은 입력의 결과를 대조한다. 실행 기록과 대체 경로, 이전 판으로 되돌릴 조건을 확인한다.</aside>
    </section>
  </article>;
}
