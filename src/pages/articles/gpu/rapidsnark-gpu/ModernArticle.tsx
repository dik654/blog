import ShortExplainer from "@/components/viz/ShortExplainer";
import { FILES, DELAY, COUNT } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { RapidsnarkBoundaryViz } from "./RapidsnarkBoundaryViz";
import CoefficientAccumulateViz from "./viz/CoefficientAccumulateViz";

const RAPID_README = "https://github.com/iden3/rapidsnark/blob/2921b0eb33369f4d329a6902e97959246b802e6c/README.md";
const RAPID_IO = "https://github.com/iden3/rapidsnark/blob/2921b0eb33369f4d329a6902e97959246b802e6c/src/prover.cpp";
const RAPID_CORE = "https://github.com/iden3/rapidsnark/blob/2921b0eb33369f4d329a6902e97959246b802e6c/src/groth16.cpp";
const CUDA_TIMING = "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html#timing";

export default function ModernRapidsnarkGpuArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">래피드스나크의 실행 시간</p>
        <h2 className="text-3xl font-bold tracking-tight">CPU가 18ms 걸린 일을 GPU에 맡기면 얼마나 줄어들까</h2>
        <RapidsnarkBoundaryViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90"><strong>래피드스나크(rapidsnark) 0.0.8판은 CPU로 증명을 만든다.</strong> C++와 인텔 및 ARM용 어셈블리 코드를 쓴다. GPU에 수론적 변환(NTT)과 다중 스칼라 곱셈(MSM)을 맡기려면 연결 코드를 새로 만들고 검증해야 한다.</p>
      <p>요청 하나가 들어오면 증명 키(.zkey)와 증인 값(.wtns)을 확인한다. 이어서 MSM과 계수 누적, 고속 푸리에 변환(FFT)을 쓰는 몫 계산, H에 대한 MSM을 거쳐 증명을 완성한다. 이 가운데 규모가 큰 변환과 MSM이 GPU에 맡길 후보다.</p>
      <p>0.0.8판의 공식 소스에는 CUDA 커널이나 GPU 실행 경로가 없다. 첫 그림의 18ms는 CPU와 가상의 GPU 경로를 비교하기 위해 정한 예시다.</p>
      <p>먼저 소스에 있는 CPU의 계산 순서를 살핀다. 다음으로 <a className="text-primary hover:underline" href="/cs/gpu/gpu-proof-pipeline">GPU에서 증명을 만드는 과정</a>을 참고해 자료 표현과 버퍼 사용, 완료 확인과 CPU 전환 조건을 정해 본다.</p>
      <ContentBoundary article="rapidsnark-gpu" />
      <div id="paper-rapidsnark-readme"><CitationBlock type="code" citeKey={1} source="iden3 rapidsnark v0.0.8 README · commit 2921b0e" href={RAPID_README}><p><strong>래피드스나크 0.0.8판의 안내서</strong>는 Circom과 snarkjs에서 쓰는 회로의 그로스16 증명을 별도 프로그램에서 만드는 방법을 설명한다. C++와 인텔 및 ARM 어셈블리를 빌드하고 명령줄에 증명 키와 증인 파일을 넘긴다.</p><p>2921b0e 커밋이 지원하는 alt_bn128 자료와 문서의 빌드 대상을 기준으로 삼는다. 공개한 호출 방식과 CPU 구현을 확인할 수 있다. GPU 지원과 일정한 속도 향상, 서비스 수준이나 모든 곡선의 증명 키 지원까지 보장하지는 않는다.</p></CitationBlock></div>
    </section>

    <section id="input-contract" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 증인과 증명 키</p>
        <h2 className="mt-2 text-2xl font-bold">두 파일이 같은 회로에 쓰이는지 어떻게 확인할까</h2>
        <ShortExplainer spec={FILES} />
      </header>
      <p>이 판은 zkey에서 증명 방식의 식별자가 그로스16을 가리키는지 먼저 확인한다. 이어서 소수 q와 r, 변수 수 nVars와 공개 값의 수 nPublic, 계산 지점 수 domainSize와 연산에 쓰는 점들의 구간을 읽는다.</p>
      <p>WTNS의 머리말에서는 유한체 원소의 바이트 수와 법, 변수 수를 읽는다. 증명 키의 변수 수와 지원하는 스칼라체의 법에 맞는지 대조한다.</p>
      <p>여기서 제안하는 배포용 연결 코드에서는 파일의 요약값과 구조 및 판본, 각 구간의 범위, 증명 키의 점을 받아들일 조건까지 확인해 기록한다.</p>
      <ExplainedFormula question="두 파일을 같은 계산에 쓰려면 어떤 조건이 맞아야 할까?" idea={<>스칼라체의 법과 변수 수를 대조한다. 공개 값의 수와 계산 지점 수도 확인한다. 마지막으로 두 파일의 요약값이 승인 목록에 있는지 확인한다.</>} mobileFormula={"\\begin{aligned}\\operatorname{admit}\\iff {}& p_w=p_z\\\\&\\land N_w=N_z\\\\&\\land N_{pub}<N_z\\\\&\\land n\\in\\mathcal D\\\\&\\land d_w,d_z\\in P\\end{aligned}"} formula={String.raw`\operatorname{admit}\iff p_w=p_z\ \land\ N_w=N_z\ \land\ N_{pub}<N_z\ \land\ n\in\mathcal D\ \land\ d_w,d_z\in P`}
      annotatedFormula={String.raw`\begin{gathered}\operatorname{admit}\iff \underbrace{p_w=p_z}_{\text{같은 스칼라체}}\ \land\ \underbrace{N_w=N_z}_{\text{변수 수 일치}}\\[6pt]{}\land\ \underbrace{N_{pub}<N_z}_{\text{공개 값의 수}}\ \land\ \underbrace{n\in\mathcal D}_{\text{지원하는 지점 수}}\ \land\ \underbrace{d_w,d_z\in P}_{\text{승인한 요약값}}\end{gathered}`}
      operations={[
          { expression: String.raw`p_w=p_z`, annotation: ["두 파일이 가리키는 스칼라체의 법이 같아야 한다."] },
          { expression: String.raw`N_w=N_z`, annotation: ["증인 배열의 길이와 증명 키의 변수 수가 맞아야 한다."] },
          { expression: String.raw`N_{pub}<N_z`, annotation: ["공개 값의 수가 전체 변수 수보다 작아야 한다."] },
          { expression: String.raw`n\in\mathcal D`, annotation: ["이 구현이 지원하는 계산 지점 수인지 확인한다."] },
          { expression: String.raw`d_w,d_z\in P`, annotation: ["두 파일의 요약값을 모두 승인 목록에서 찾는다.","법과 변수 수가 같아도 다른 회로의 자료일 수 있다."] },
        ]} terms={[
        {symbol:"p_w,p_z",name: "스칼라체의 법", description: "WTNS와 zkey의 머리말에서 읽은 법이다."},{symbol:"N_w,N_z",name: "변수 수", description: "증인 원소의 수와 증명 키가 가리키는 관계식의 변수 수다."},{symbol:"N_{pub}",name: "공개 값의 수", description: "증인 배열 앞부분에서 공개할 값의 수다."},{symbol:"n",name: "계산 지점 수", description: "FFT와 이차 산술 프로그램(QAP)이 지원하는 계산 영역의 크기다."},{symbol:String.raw`\mathcal D`,name: "지원하는 크기의 집합", description: "2의 거듭제곱인지, 필요한 단위근이 있는지 등의 조건을 충족하는 크기들이다."},{symbol:"d_w,d_z",name: "파일 요약값", description: "두 입력의 바이트를 각각 식별하는 값이다."},{symbol:"P",name: "승인 목록", description: "회로와 빌드 명세에 등록한 요약값의 집합이다."},
      ]} assumptions={["각 구간의 시작점과 길이가 파일 범위에 있는지 정수의 표현 범위를 넘지 않도록 검사한다.","이 판의 머리말 검사는 모든 잘못된 형식을 거절한다는 보장이 아니다."]} interpretation="법과 변수 수가 같아도 다른 회로의 증명 키일 수 있다. 배포할 때에는 회로의 관계식과 실행 설정에 맞는 요약값인지 확인한다." />
      <div id="paper-rapidsnark-io"><CitationBlock type="code" citeKey={2} source="iden3 rapidsnark v0.0.8 prover input path · commit 2921b0e" href={RAPID_IO}><p><strong>prover.cpp</strong>는 메모리나 파일에서 zkey와 WTNS를 읽어 그로스16 증명기에 전달한다. 지원하는 법과 증인 길이를 확인하고 증명과 공개 값을 직렬화한다. 오류는 C 호출부에 전달한다.</p><p>2921b0e 판의 BinFileUtils와 alt_bn128 엔진, 정해진 파일 형식에서 실제로 수행하는 검사를 확인했다. 모든 잘못된 구간의 거절과 임의의 곡선 지원, 증명 키를 만든 절차의 출처, GPU 입력의 승인까지 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="cpu-stage-map" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · CPU의 계산 순서</p>
        <h2 className="mt-2 text-2xl font-bold">두 스레드가 같은 칸에 더하면 어떤 값이 남을까</h2>
        <CoefficientAccumulateViz />
      </header>
      <p>groth16.cpp는 먼저 증인 값과 A, B1, B2, C의 점들로 CPU에서 MSM을 실행한다. 이어서 여러 스레드가 계수와 증인 값의 곱을 a와 b에 더한다.</p>
      <p>칸마다 a와 b를 곱해 배열 c를 만든다. 아래 식의 아래첨자 c는 제약의 번호다. 곱을 담는 배열 c와 구분한다.</p>
      <p>a, b, c에 각각 역 FFT와 코셋 이동, FFT를 적용한다. 옮긴 지점마다 ab−c를 계산한다. H에 대한 MSM을 마치면 난수 r과 s, 검증 키의 점을 결합해 A와 C는 G1에, B는 G2에 속하는 증명을 만든다.</p>
      <ExplainedFormula question="스레드가 한 칸에 더하는 값은 무엇일까?" idea={<>제약식(R1CS)과 이차 산술 프로그램의 계수 기록에서 목적지를 읽는다. 해당 칸에 증인 값과 계수의 곱을 더한다.</>} mobileFormula={"\\begin{aligned}a_c &\\mathrel{+}= w_s\\alpha_{c,s}\\\\b_c&\\mathrel{+}= w_s\\beta_{c,s}\\end{aligned}"} formula={String.raw`a_c\mathrel{+}=w_s\,\alpha_{c,s},\qquad b_c\mathrel{+}=w_s\,\beta_{c,s}`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{a_c}_{\text{제약 c의 A값}}\mathrel{+}=\underbrace{w_s\,\alpha_{c,s}}_{\text{증인 값과 A 계수의 곱}}\\[6pt]\underbrace{b_c}_{\text{제약 c의 B값}}\mathrel{+}=\underbrace{w_s\,\beta_{c,s}}_{\text{증인 값과 B 계수의 곱}}\end{gathered}`}
      operations={[
  { expression: String.raw`w_s\,\alpha_{c,s}`, annotation: ["계수 기록이 가리키는 c번 칸에 신호 s의 값과 A 계수를 곱해 더한다."] },
  { expression: String.raw`b_c\mathrel{+}=w_s\,\beta_{c,s}`, annotation: ["B도 같은 순서로 더한다.","여러 스레드가 같은 칸을 쓸 때는 잠금과 원자적 덧셈, 정렬 후 합산 같은 방법으로 덧셈이 빠지지 않게 한다."] },
]} terms={[
        {symbol:"a_c,b_c",name: "누적한 값", description: "제약 c에서 계산한 A와 B의 값이다."},{symbol:"w_s",name: "증인 원소", description: "신호 s에 들어 있는 스칼라다."},{symbol:String.raw`\alpha_{c,s},\beta_{c,s}`,name: "희소 계수", description: "증명 키의 계수 구간에 저장한 유한체 원소다."},{symbol:"c",name: "제약 번호", description: "여러 스레드가 함께 쓸 때도 덧셈의 결과를 지켜야 할 목적지의 번호다."},{symbol:"s",name: "신호 번호", description: "증인 배열에서 읽을 원소의 번호다."},{symbol:String.raw`\mathrel{+}=`,name: "누적", description: "같은 c로 모이는 항을 유한체에서 더하는 연산이다."},
      ]} assumptions={["계수 기록의 m이 A 또는 B를 가리키며 모든 번호가 범위 안에 있다.","이 판에서는 목적지 번호별로 나눠 둔 잠금을 쓴다. 식만으로 이 실행 방식이 가장 빠른지 판단할 수는 없다."]} interpretation="여러 스레드가 같은 칸을 쓸 때 덧셈이 빠지지 않아야 한다. GPU에서도 원자적 덧셈이나 정렬 후 합산, 구간별 합산 중 어느 방식을 쓸지 정한다." />
      <div id="paper-rapidsnark-core"><CitationBlock type="code" citeKey={3} source="iden3 rapidsnark v0.0.8 Groth16 core · commit 2921b0e" href={RAPID_CORE}><p><strong>groth16.cpp</strong>는 증인 값과 증명 키에서 몫 다항식과 그로스16 증명의 점을 계산한다. CPU의 MSM 호출, 스레드 풀의 계수 누적, FFT와 증명 조립 순서를 보여 준다.</p><p>2921b0e 판의 alt_bn128 엔진과 FFT 및 MSM 의존성, zkey의 저장 형식을 고정한다. 이 코드에서 단계별 의존 관계를 확인할 수 있다. 각 단계의 시간 비중이나 일정한 속도 향상, CUDA 커널과 스트림 중첩, GPU 메모리 풀을 구현했다는 근거로 쓸 수는 없다.</p></CitationBlock></div>
    </section>

    <section id="gpu-boundary" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · GPU를 쓴다면</p>
        <h2 className="mt-2 text-2xl font-bold">대기 시간이 4ms에서 10ms로 늘면 어느 쪽이 빠를까</h2>
        <ShortExplainer spec={DELAY} />
      </header>
      <p>계산할 지점이 많은 NTT와 규모가 큰 MSM을 GPU에 맡긴다고 하자. 두 경로에서 자료의 뜻과 계산 순서를 맞춰야 비교할 수 있다.</p>
      <p>스칼라와 점의 좌표가 표준 표현인지 몽고메리 표현인지 정한다. 비트 순서를 뒤집는 방식과 코셋의 순서, 아핀 좌표와 사영 좌표의 배치를 맞춘다.</p>
      <p>어느 장치가 버퍼를 관리하는지, 스트림과 이벤트로 언제 완료를 확인하는지 정한다. 비동기 오류를 전달하는 방법도 같은 설정에 넣는다.</p>
      <p>작업이 작거나 지원하지 않는 지점 수라면 정해 둔 CPU 경로로 전환하고 이유를 남긴다. 메모리가 부족하거나 결과가 맞지 않을 때도 같은 기준을 적용한다.</p>
      <ExplainedFormula question="전송과 대기까지 넣으면 GPU가 얼마나 빠를까?" idea={<>같은 단계의 출력이 일치하는지 먼저 확인한다. CPU 시간에서 입력 전송과 대기, GPU 계산과 결과 전송, 동기화 시간을 모두 뺀다.</>} mobileFormula={"\\begin{aligned}\\Delta T={}&T_{CPU}\\\\&-(T_{H2D}+T_{queue}\\\\&+T_{kernel}+T_{D2H}\\\\&+T_{sync})\\end{aligned}"} formula={String.raw`\Delta T=T_{CPU}-\left(T_{H2D}+T_{queue}+T_{kernel}+T_{D2H}+T_{sync}\right)`}
      annotatedFormula={String.raw`\begin{gathered}\Delta T=\underbrace{T_{CPU}}_{\text{CPU 시간}}-\Bigl(\underbrace{T_{H2D}+T_{queue}}_{\text{입력 전송과 대기}}\\[6pt]{}+\underbrace{T_{kernel}}_{\text{GPU 실행}}+\underbrace{T_{D2H}+T_{sync}}_{\text{결과 전송과 완료 확인}}\Bigr)\end{gathered}`}
      operations={[
  { expression: String.raw`T_{H2D}+T_{queue}`, annotation: ["스칼라와 점, 단위근을 장치에 보내는 시간과 공유 GPU에서 기다리는 시간을 포함한다."] },
  { expression: String.raw`T_{CPU}-\left(T_{H2D}+T_{queue}+T_{kernel}+T_{D2H}+T_{sync}\right)`, annotation: ["출력이 같을 때 CPU 시간에서 GPU의 전체 시간을 뺀다.","커널이 네 배 빨라도 차이가 0 이하라면 CPU를 쓴다."] },
]} terms={[
        {symbol:String.raw`\Delta T`,name: "줄어든 시간", description: "같은 조건에서 잰 두 경과 시간의 차이다. 양수일 때 GPU가 더 빠르다."},{symbol:"T_{CPU}",name: "기준 시간", description: "판본과 입력을 고정해 같은 출력을 내는 CPU 구현의 시간이다."},{symbol:"T_{H2D}",name: "입력 전송", description: "스칼라와 점, 단위근과 실행 정보를 장치로 보내는 시간이다."},{symbol:"T_{queue}",name: "대기 시간", description: "공유하는 장치에서 실행 전에 기다리는 시간이다."},{symbol:"T_{kernel}",name: "커널 시간", description: "준비 실행 뒤 이벤트로 잰 NTT 또는 MSM 실행 시간이다."},{symbol:"T_{D2H}",name: "결과 전송", description: "증명 조립에 쓸 출력을 호스트로 가져오는 시간이다."},{symbol:"T_{sync}",name: "완료 확인", description: "이벤트를 동기화하고 비동기 오류를 확인하는 시간이다."},
      ]} assumptions={["CPU와 GPU의 출력 바이트가 같거나 검증기가 두 결과에 같은 판정을 내려야 한다. 실행 설정과 묶음 크기, 캐시 상태를 맞춘다.","다음 단계도 장치에서 실행하면 결과를 가져오는 단계를 생략할 수 있다. 어느 단계까지 장치에 뒀는지 기록한다."]} interpretation="커널이 네 배 빨라도 전송과 대기가 길면 시간 차이가 0 이하일 수 있다. 어느 윈도 크기와 지점 수에서 GPU를 선택할지는 실측해서 정한다." />
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 검증과 성능</p>
        <h2 className="mt-2 text-2xl font-bold">100건이 승인됐으면 GPU도 100건을 처리했을까</h2>
        <ShortExplainer spec={COUNT} />
      </header>
      <p>WTNS에서 법이나 변수 수가 틀린 경우, zkey의 증명 방식과 지점 수나 점 배열의 길이가 잘못된 경우, 손상된 점과 제약을 만족하지 않는 증인 값도 시험한다.</p>
      <p>NTT의 순서와 코셋, MSM에서 짝지을 점과 스칼라가 맞지 않을 때도 확인한다. 이전 작업의 완료 이벤트와 메모리 부족, 장치 연결이 끊긴 경우를 포함한다.</p>
      <p>같은 증인과 증명 키에서 출발한다. CPU와 GPU의 결과, 최종 증명과 공개 값의 JSON, 별도 검증기의 판정을 나란히 비교한다.</p>
      <p>배포 기록에 원본과 장치 구현의 커밋, GPU 기종과 드라이버, 설정의 요약값을 남긴다. 대체 경로를 선택한 이유와 첫 실행 및 준비 뒤의 중앙값과 95백분위수, 호스트와 장치의 최대 메모리 사용량도 기록한다.</p>
      <ExplainedFormula question="검증을 통과한 증명과 GPU에서 성공한 건수를 어떻게 나눠 셀까?" idea={<>별도 검증기가 승인한 증명 수를 요청마다 잰 전체 시간의 합으로 나눈다. GPU로 끝낸 수와 CPU로 전환한 수, 실패한 수도 함께 기록한다.</>} mobileFormula={"\\begin{aligned}R_{proof}&=\\frac{N_{verified}}{\\sum_i T_{e2e,i}}\\\\N&=N_{gpu}+N_{fallback}\\\\&\\quad+N_{failed}\\end{aligned}"} formula={String.raw`R_{proof}=\frac{N_{verified}}{\sum_i T_{e2e,i}},\qquad N=N_{gpu}+N_{fallback}+N_{failed}`}
      annotatedFormula={String.raw`\begin{gathered}R_{proof}=\frac{\underbrace{N_{verified}}_{\text{승인한 증명 수}}}{\underbrace{\sum_i T_{e2e,i}}_{\text{요청 시간의 합}}}\\[6pt]\underbrace{N=N_{gpu}+N_{fallback}+N_{failed}}_{\text{경로별 시도 수}}\end{gathered}`}
      operations={[
  { expression: String.raw`\frac{N_{verified}}{\sum_i T_{e2e,i}}`, annotation: ["별도 검증기가 승인한 증명 수를 입력 승인부터 검증 결과 기록까지 걸린 시간의 합으로 나눈다."] },
  { expression: String.raw`N=N_{gpu}+N_{fallback}+N_{failed}`, annotation: ["GPU 성공과 CPU 전환, 실패로 나누어 기록한다.","GPU 90건에 CPU 10건을 더해도 GPU의 성공은 90건이다."] },
]} terms={[
        {symbol:"R_{proof}",name: "유효 처리량", description: "요청별 시간의 합을 기준으로 한 초당 승인 증명 수다."},{symbol:"N_{verified}",name: "승인한 증명 수", description: "정해진 공개 입력으로 별도 검증기를 통과한 수다."},{symbol:"T_{e2e,i}",name: "요청 시간", description: "i번째 요청의 입력을 승인한 뒤 검증 결과를 기록할 때까지 걸린 시간이다."},{symbol:"N",name: "전체 시도 수", description: "증명 생성을 요청한 횟수다."},{symbol:"N_{gpu}",name: "GPU 성공 수", description: "GPU 경로에서 성공한 요청 수다."},{symbol:"N_{fallback}",name: "CPU 전환 수", description: "정책이나 GPU 오류로 CPU 경로에서 마친 요청 수다."},{symbol:"N_{failed}",name: "실패 수", description: "어느 경로에서도 유효한 증명을 얻지 못한 수다."},
      ]} assumptions={["작업의 분포를 고정한다. 준비 실행과 동기화, 대기와 검증 시간을 포함한다. 요청이 겹치면 시간의 합을 기준으로 한 이 비율과 실제 경과 시간의 처리량을 구분한다.","CPU로 전환해 성공한 건은 GPU의 성공에 넣지 않는다. GPU 결과가 기준과 다르면 배포를 중단한다."]} interpretation="GPU 90건과 CPU 전환 10건이 모두 승인되면 서비스가 처리한 건수는 100건이다. GPU로 성공한 건수는 90건이다." />
      <div id="paper-cuda-timing"><CitationBlock type="code" citeKey={4} source="NVIDIA CUDA C++ Best Practices Guide · Timing" href={CUDA_TIMING}><p><strong>엔비디아의 CUDA 시간 측정 안내</strong>는 비동기 실행에서 호스트 타이머를 멈추기 전에 무엇을 동기화해야 하는지 설명한다. CUDA 이벤트로 경과 시간을 재는 방법도 다룬다.</p><p>사용한 스트림과 장치 동기화, 준비 실행과 전송의 포함 범위를 명시한다. 측정 방법에 관한 근거다. 특정 래피드스나크 GPU 구현과 고정된 점유율이나 속도 향상, 수치 일치를 보장하지 않는다.</p></CitationBlock></div>
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떻게 확인할까?</strong> 0.0.8판의 CPU 동작과 GPU를 넣는 제안을 구분한다. 파일 검사, 계수 누적, 각 단계의 순서와 자료 표현을 대조한다. 전송을 포함한 시간과 CPU 전환 이유를 확인하고 결과가 다를 때 이전 판으로 되돌릴 절차를 정한다.</aside>
    </section>
  </article>;
}
