import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEVEL, SPACE, RATE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { WitnessFrontierViz } from "./WitnessFrontierViz";
import WorkSpanScheduleViz from "./WorkSpanScheduleViz";

const CIRCOM = "https://github.com/iden3/circom/tree/ad44e915a12bb047b05745c2884aad9cc8326bc6";
const OU = "https://eprint.iacr.org/2023/657";
const CUDA = "https://docs.nvidia.com/cuda/archive/13.4.1/cuda-c-best-practices-guide/index.html";

export default function ModernGpuWitnessArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">GPU에 증인 계산을 맡기기 전에</p>
        <h2 className="text-3xl font-bold tracking-tight">입력 3에서 72를 얻으려면 어떤 계산부터 할까</h2>
        <WitnessFrontierViz />
      </header>
      <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5"><p className="text-xs font-black tracking-[0.15em] text-primary">증인 값 만들기</p><p className="mt-2 text-lg font-bold leading-8">3을 제곱한 9와 3에 5를 더한 8은 동시에 구할 수 있다. 두 수를 곱해 72를 얻으려면 양쪽 결과를 모두 기다려야 한다.</p></div>
      <p className="text-lg leading-8 text-foreground/90">증명에 필요한 중간값을 입력부터 계산해 모은 것을 증인(witness)이라고 한다. 이후 유한체에 맞춘 해시와 다항식 연산을 거쳐 MSM과 NTT, 포세이돈 계산의 결과가 증명에 쓰인다. 여기서는 첫 단계인 증인 계산을 살펴본다.</p>
      <p><a className="text-primary hover:underline" href="/cs/crypto/r1cs">R1CS</a> 글은 완성된 증인이 만족해야 할 관계를 다룬다.</p>
      <p><strong>제약식</strong>으로는 계산한 값이 맞는지 확인한다. <strong>증인 계산 프로그램</strong>은 각 중간값을 어떤 순서로 구할지 정한다.</p>
      <p>서컴(Circom) 2.2.3은 C++와 웹어셈블리로 증인 계산기를 만든다. 이 글에서 여러 계산을 묶어 GPU에 맡기는 방법은 실행 순서를 지키기 위한 설계 예다. 이 판의 서컴에서 제공하는 기능과 구분한다.</p>
      <ContentBoundary article="gpu-witness-gen" />
    </section>

    <section id="dataflow-dag" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 계산의 순서</p>
        <h2 className="mt-2 text-2xl font-bold">어떤 값이 먼저 나와야 곱셈을 시작할 수 있을까</h2>
        <ShortExplainer spec={LEVEL} />
      </header>
      <p>그래프에서 한 점은 유한체 원소 하나를 만든다. 그 점으로 들어오는 화살표를 거슬러 올라가면 먼저 필요한 값을 알 수 있다.</p>
      <p>x=3일 때 a=x²과 b=x+5는 서로 독립이다. out=a×b는 두 값이 있어야 계산할 수 있다. R1CS의 희소 행렬을 GPU에 옮기는 일만으로 이 순서가 정해지지는 않는다.</p>
      <ExplainedFormula question="어떤 계산이 가장 먼저 실행될 수 있는 단계는 언제일까?" idea={<>선행 계산이 없는 입력과 상수는 0단계에 둔다. 나머지는 필요한 값 가운데 가장 늦게 준비되는 값의 다음 단계에 둔다.</>} mobileFormula={"\\begin{gathered}U=\\operatorname{pred}(v)\\\\L(v)=\\\\[-1pt]\\begin{cases}0,&U=\\varnothing\\\\1+\\max_{u\\in U}L(u),&U\\ne\\varnothing\\end{cases}\\end{gathered}"} formula={String.raw`L(v)=\begin{cases}0,&\operatorname{pred}(v)=\varnothing\\1+\max_{u\in\operatorname{pred}(v)}L(u),&\text{그 밖의 경우}\end{cases}`}
      annotatedFormula={String.raw`\underbrace{L(v)}_{\text{가능한 첫 단계}}=\begin{cases}\underbrace{0}_{\text{입력과 상수}},&\operatorname{pred}(v)=\varnothing\\\underbrace{1+\max_{u\in\operatorname{pred}(v)}L(u)}_{\text{가장 늦은 선행값 다음}},&\text{그 밖의 경우}\end{cases}`}
      operations={[
  { expression: String.raw`\operatorname{pred}(v)=\varnothing`, annotation: ["입력 x=3과 상수 5는 선행 계산이 없다.","처음인 0단계에 바로 쓸 수 있다."] },
  { expression: String.raw`1+\max_{u\in\operatorname{pred}(v)}L(u)`, annotation: ["마지막으로 필요한 값이 나온 뒤 한 단계 더 간다.","a와 b는 1단계, 두 수를 곱한 out은 2단계다."] },
]} terms={[
        {symbol:"L(v)",name: "첫 실행 단계", description: "v를 가장 일찍 계산할 수 있는 단계의 번호다."},
        {symbol:"v",name: "계산할 값", description: "입력으로 받았거나 산술 연산으로 구할 증인 값이다."},
        {symbol:"\\operatorname{pred}(v)",name: "선행 계산의 집합", description: "v를 계산하기 전에 끝내야 하는 연산이나 준비할 입력의 집합이다."},
        {symbol:"u",name: "선행값", description: "v가 읽는 값 하나를 만드는 점이다."},
        {symbol:"\\varnothing",name: "공집합", description: "공개 입력과 비공개 입력, 상수처럼 먼저 해야 할 계산이 없다는 표시다."},
      ]} assumptions={["계산 순서에는 순환이 없다. 모든 읽기는 값을 만드는 연산 하나 또는 명시적인 입력 하나와 연결된다.","같은 단계라도 한쪽이 다른 쪽에 영향을 주거나 같은 저장 위치를 쓰면 순서를 추가로 정해야 한다."]} interpretation="x와 5가 0단계, a와 b가 1단계, out이 2단계다. 서로의 결과를 기다리는 순환이 생기면 유한한 단계 번호를 붙일 수 없으므로 컴파일할 때 거절한다." />
      <div id="paper-circom-witness"><CitationBlock type="code" citeKey={1} source="Circom v2.2.3 · commit ad44e91" href={CIRCOM}><p><strong>서컴 2.2.3의 컴파일러</strong>는 회로 소스에서 R1CS 제약식과 실제 증인 값을 계산하는 C++ 및 웹어셈블리 프로그램을 만든다.</p><p>컴파일러 판본과 선택한 소수체, 컴파일한 회로를 고정한다. 이 판에서 생성하는 증인 계산 프로그램의 범위가 근거다. GPU에 동시에 맡길 일을 고르는 기능이나 자동 병렬 실행의 안전성, 일정한 속도 향상을 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="frontier-schedule" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 병렬 계산의 한계</p>
        <h2 className="mt-2 text-2xl font-bold">연산 여덟 개를 넷이 맡아도 왜 세 단계 이상일까</h2>
        <WorkSpanScheduleViz />
      </header>
      <p>
            동시에 시작할 일이 많으면 GPU를 쓰기 좋다. 하지만 한 값이 나와야 다음 값을 계산할 수 있는 구간은 스레드를 늘려도 줄어들지 않는다.
            제약식의 개수와 함께 컴파일러가 만든 증인 계산 명령의 총비용과 가장 긴 순차 구간을 잰다.
          </p>
      <ExplainedFormula question="작업자 P개가 계산을 끝내려면 최소한 얼마의 시간이 필요할까?" idea={<>전체 작업을 P개로 나눈 시간과 가장 긴 선후 관계를 따라 계산하는 시간 중 큰 쪽이 실행 시간의 하한이다.</>} mobileFormula={"T_P\\ge\\max\\!\\left(\\frac{W}{P},D\\right)"} formula={String.raw`T_P\ge\max\!\left(\frac{W}{P},D\right)`}
      annotatedFormula={String.raw`\underbrace{T_P}_{\text{병렬 실행 시간}}\ge\max\!\left(\underbrace{\frac{W}{P}}_{\text{작업을 나눈 몫}},\underbrace{D}_{\text{가장 긴 순차 구간}}\right)`}
      operations={[
  { expression: String.raw`\frac{W}{P}`, annotation: ["연산 여덟 개를 네 작업자가 고르게 나눠도 두 단계가 필요하다."] },
  { expression: String.raw`D`, annotation: ["직전 결과가 필요한 세 연산은 차례로 실행해야 한다.","스레드를 늘려도 이 세 단계는 그대로다."] },
  { expression: String.raw`\max`, annotation: ["두 값 중 큰 쪽을 취하면 최소 세 단계다.","실제 시간이 세 단계라고 예측한 값은 아니다."] },
]} terms={[
        {symbol:"T_P",name: "병렬 실행 시간", description: "작업자 P개가 증인 한 건을 계산하는 시간이다."},
        {symbol:"W",name: "총작업량", description: "모든 유한체 연산의 비용을 더한 값이다."},
        {symbol:"P",name: "작업자 수", description: "동시에 일을 맡을 수 있는 스레드나 실행 레인의 수다."},
        {symbol:"D",name: "최장 경로의 비용", description: "앞선 계산의 결과가 필요한 경로 중 누적 비용이 가장 큰 값이다."},
        {symbol:"\\max",name: "최댓값", description: "작업량과 계산 순서에서 구한 두 하한 중 큰 값을 고른다."},
      ]} assumptions={["총작업량과 최장 경로의 비용은 같은 단위로 잰다. 메모리 대기와 커널 시작에 걸리는 시간을 빼고 구한 하한이다.","각 연산의 유한체와 설정, 결과는 CPU 기준 구현과 일치한다."]} interpretation="작업량 8을 4로 나누면 2다. 최장 경로가 3단계이므로 최소 3단계가 걸린다. 실제 시간은 별도로 잰다." />
      <div id="paper-ou-parallel-witness"><CitationBlock type="paper" citeKey={2} source="Ou · Automating the Parallelization of Zero-Knowledge Protocols (2023/657)" href={OU}><p><strong>병렬화 도구 Ou를 다룬 논문</strong>은 증인과 증명을 만드는 코드에서 독립적으로 실행할 수 있는 구간을 찾는다. 앞으로 읽을 변수와 연산 사이의 의존 관계를 분석해 병렬화하는 컴파일러 방식을 제시한다.</p><p>논문의 프로그램 모형과 분석 방법, 평가한 작업을 전제로 한다. 계산 순서를 지키며 병렬화한 결과가 근거다. 모든 회로에 병렬 작업이 많다거나 이 글의 GPU 설계가 서컴에 통합됐다는 의미는 아니다.</p></CitationBlock></div>
    </section>

    <section id="residency-plan" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 메모리 사용량</p>
        <h2 className="mt-2 text-2xl font-bold">계산이 끝난 뒤에도 어떤 값을 남겨야 할까</h2>
        <ShortExplainer spec={SPACE} />
      </header>
      <p>뒤 단계에서 다시 읽는 값은 마지막으로 쓰는 계산이 끝날 때까지 보관한다. 한 단계에 할 일이 적으면 커널을 시작하고 값을 옮기는 시간이 계산보다 길 수 있다. 그 단계는 CPU에서 처리하거나 여러 증인의 계산을 묶는 방법을 검토한다.</p>
      <ExplainedFormula question="한 단계에서 장치에 필요한 메모리는 얼마일까?" idea={<>아직 읽을 값과 명령, 상수, 이번 단계의 임시 공간 및 실행 환경이 확보한 공간을 실제 할당량으로 더한다.</>} mobileFormula={"\\begin{aligned}B_{live}(k)&=s_F\\,|S_k|\\\\&+B_{inst}+B_{const}\\\\&+B_{scratch}(k)\\\\&+B_{runtime}\\end{aligned}"} formula={String.raw`B_{live}(k)=s_F\,|S_k|+B_{inst}+B_{const}+B_{scratch}(k)+B_{runtime}`}
      annotatedFormula={String.raw`\begin{gathered}B_{live}(k)=\underbrace{s_F\,|S_k|}_{\text{다시 읽을 값}}+\underbrace{B_{inst}+B_{const}}_{\text{명령과 상수}}\\[6pt]{}+\underbrace{B_{scratch}(k)}_{\text{임시 공간}}+\underbrace{B_{runtime}}_{\text{실행 환경}}\end{gathered}`}
      operations={[
  { expression: String.raw`s_F\,|S_k|`, annotation: ["아직 읽을 값의 수에 정렬을 반영한 원소 하나의 크기를 곱한다.","32바이트씩 열 개면 320바이트다."] },
  { expression: String.raw`B_{inst}+B_{const}`, annotation: ["명령과 피연산자의 번호에 96바이트가 든다.","유한체 상수 표에 64바이트를 쓴다."] },
  { expression: String.raw`B_{scratch}(k)+B_{runtime}`, annotation: ["이번 단계에 필요한 임시 공간 128바이트와 실행 환경의 256바이트를 더한다.","합계는 864바이트다."] },
]} terms={[
        {symbol:"B_{live}(k)",name: "동시 사용량", description: "k번째 단계에서 동시에 필요한 장치 메모리의 바이트 수다."},
        {symbol:"s_F",name: "원소 하나의 크기", description: "장치 내부의 저장 방식과 정렬 조건에 맞춰 할당한 원소당 바이트 수다."},
        {symbol:"S_k",name: "남겨 둘 값의 집합", description: "이미 만들었고 나중에 읽을 일이 남은 값들의 집합이다."},
        {symbol:"B_{inst}",name: "명령의 크기", description: "장치에 계속 두는 연산 코드와 피연산자 번호의 크기다."},
        {symbol:"B_{const}",name: "상수의 크기", description: "유한체의 상수와 실행 중에 바꾸지 않는 표의 크기다."},
        {symbol:"B_{scratch}(k)",name: "임시 공간", description: "이 단계의 출력과 누적 계산, 빈칸을 없애고 모으는 작업 등에 쓰는 공간이다."},
        {symbol:"B_{runtime}",name: "실행 환경의 공간", description: "실행 문맥과 메모리 할당기, 모듈 등이 쓰는 공간을 잰 값이다."},
      ]} assumptions={["장치의 정렬 조건에 맞춰 실제로 할당한 양을 쓴다. 외부로 전송할 때의 크기와 구별한다.","비동기 복사가 남아 있으면 읽을 버퍼와 쓸 버퍼를 모두 포함한다."]} interpretation="32바이트 원소 열 개에 명령 96바이트, 상수 64바이트, 임시 공간 128바이트와 실행 환경 256바이트를 더하면 864바이트다. 이 예의 수치는 실제 배포 환경에서 달라진다." />
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 검증과 배포</p>
        <h2 className="mt-2 text-2xl font-bold">100개 중 두 개가 검증에 실패하면 처리량은 얼마일까</h2>
        <ShortExplainer spec={RATE} />
      </header>
      <p>정상 입력과 잘못된 입력, 실행 중 오류를 세 묶음으로 시험한다.</p>
      <ul className="list-disc space-y-2 pl-6 text-sm leading-6 text-muted-foreground">
        <li><strong className="text-foreground">유한체와 입력</strong>은 0과 1, 표준 표현의 최댓값과 형식이 틀린 입력으로 확인한다.</li>
        <li><strong className="text-foreground">프로그램</strong>에서는 분기의 양쪽 경로와 쓰지 않는 값, 순환하는 의존 관계와 0으로 나누는 경우를 확인한다.</li>
        <li><strong className="text-foreground">장치</strong>에서는 GPU 메모리 부족과 커널 오류, 시간 초과를 시험한다.</li>
      </ul>
      <p>CPU 기준 구현의 증인 값과 표준 표현으로 비교한다. 모든 제약을 만족해야 하며 최종 검증기도 같은 주장을 승인해야 한다. GPU 실행이 실패하면 그 시도의 자료를 폐기한 뒤 검증한 CPU 경로나 이전 실행 계획으로 돌아간다.</p>
      <ExplainedFormula question="GPU를 거친 증인의 유효 처리량은 어떻게 계산할까?" idea={<>최종 증명 검증까지 통과한 증인 수만 센다. 전체 경과 시간에는 입력 해석과 전송, 커널 실행과 동기화, 대체 경로에 걸린 시간을 넣는다.</>} mobileFormula={"R_{witness}=\\frac{N_{verified}}{T_{wall}}"} formula={String.raw`R_{witness}=\frac{N_{verified}}{T_{wall}}`}
      annotatedFormula={String.raw`R_{witness}=\frac{\underbrace{N_{verified}}_{\text{최종 검증 통과}}}{\underbrace{T_{wall}}_{\text{대체 경로를 포함한 시간}}}`}
      operations={[
  { expression: String.raw`\frac{N_{verified}}{T_{wall}}`, annotation: ["검증에 실패한 두 건은 성공 수에서 뺀다.","전체 0.5초에 98건이 승인되면 초당 196건이다."] },
]} terms={[
        {symbol:"R_{witness}",name: "유효 처리량", description: "초당 최종 검증까지 통과한 증인의 수다."},
        {symbol:"N_{verified}",name: "검증에 성공한 수", description: "기준 구현과의 일치, 제약식 확인, 증명 검증을 모두 통과한 수다."},
        {symbol:"T_{wall}",name: "전체 경과 시간", description: "입력을 받은 뒤 검증 결과를 기록할 때까지 걸린 시간이다."},
      ]} assumptions={["회로와 입력의 판본, 유한체와 묶음 크기, 장치와 소프트웨어의 커밋을 고정한다.","준비 실행과 반복 횟수를 남긴다. 중앙값과 95백분위수, 실패와 재시도, 대체 실행을 함께 보고한다."]} interpretation="0.5초 동안 100개를 계산해도 두 개가 검증에 실패하면 성공은 98개다. 유효 처리량은 초당 196개다." />
      <div id="paper-cuda-witness"><CitationBlock type="code" citeKey={3} source="NVIDIA CUDA C++ Best Practices Guide 13.4" href={CUDA}><p><strong>엔비디아의 CUDA 권장 지침 13.4판</strong>은 비동기 GPU 작업에서 전송과 커널 실행에 든 시간을 구분한다. 이벤트와 동기화, 유효 대역폭의 측정, 성능을 비교하기 전 결과를 검증하는 방법을 설명한다.</p><p>같은 작업과 측정 구간을 정한 뒤 비교한다. 이 지침은 시간과 대역폭의 측정 방법을 다룬다. 증인 계산의 실행 순서와 점유율, 속도 향상을 보장하지 않는다.</p></CitationBlock></div>
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떤 순서로 점검할까?</strong> 증인 계산과 제약식 검사를 구분한다. 작은 예에서 단계와 작업량, 최장 경로 및 메모리를 계산한다. 여러 작업을 묶을 조건과 오류 거절, 최종 검증과 시간 측정, 이전 판 복구 절차를 확인한다.</aside>
    </section>
  </article>;
}
