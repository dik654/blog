import ShortExplainer from "@/components/viz/ShortExplainer";
import { READY, LIVE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ProofPipelineDagViz } from "./viz/ModernProofPipelineViz";
import DoubleBufferOverlapViz from "./viz/DoubleBufferOverlapViz";
import EndToEndSpeedupViz from "./viz/EndToEndSpeedupViz";

const GROTH16 = "https://eprint.iacr.org/2016/260";
const PLONK = "https://eprint.iacr.org/2019/953";
const BELLPERSON = "https://github.com/filecoin-project/bellperson/tree/728306c8ee52f53dbd55ea02557affcdfb546ae7";
const ICICLE = "https://github.com/ingonyama-zk/icicle/tree/6b451e6ed5dcdd9b49aa5f9d5657e0c00cfab6a2";

export default function ModernGpuProofPipelineArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">증명 요청 두 개의 실행 순서</p>
        <h2 className="text-3xl font-bold tracking-tight">앞 계산이 끝나도 다음 작업을 기다리는 이유</h2>
        <ProofPipelineDagViz />
      </header>
      <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5"><p className="text-xs font-black tracking-[0.15em] text-primary">두 요청을 구별하는 기준</p><p className="mt-2 text-lg font-bold leading-8">첫 요청의 계산이 끝났어도 그 값을 둘째 요청에 넘기면 안 된다. 같은 시도에서 나온 데이터와 질문값을 연결하고 마지막으로 읽는 작업이 끝난 메모리만 다시 쓴다.</p></div>
      <p className="text-lg leading-8 text-foreground/90">증명을 만들 때는 회로의 조건을 만족하는 값인 증인부터 계산한다. 증명 방식에 따라 다항식을 변환하고 커밋값을 만든 뒤 지금까지 주고받은 내용을 기록한다. 이 기록으로 다음 질문값을 정한다. 이어서 몫 다항식과 특정 위치의 값을 확인할 증명을 만들고 최종 결과를 조립한다.</p>
      <p className="text-lg leading-8 text-foreground/90">수론적 변환(NTT)과 다중 스칼라 곱셈(MSM)의 일부는 GPU에서 병렬로 처리할 수 있다. 다음 질문값이 필요한 다항식은 그 값이 나와야 계산한다. 이 순서를 지키며 독립된 전송과 계산을 겹친다. 입력을 준비할 때부터 검증기가 승인할 때까지 시간을 잰다.</p>
      <p>이차 산술 프로그램과 증명식은 <a className="text-primary hover:underline" href="/cs/crypto/groth16">그로스16</a>에서, 게이트와 순열, 대화 기록은 <a className="text-primary hover:underline" href="/cs/crypto/plonk">플롱크</a>에서 다룬다. <a className="text-primary hover:underline" href="/cs/gpu/msm-ntt">MSM과 NTT</a>를 장치에 배정할 때 어떤 결과를 기다리고 어디에서 읽을지 살펴본다.</p>
      <ContentBoundary article="gpu-proof-pipeline" />
    </section>

    <section id="stage-dag" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 단계의 의존 관계</p>
        <h2 className="mt-2 text-2xl font-bold">다음 작업을 대기열에 넣어도 될까</h2>
        <ShortExplainer spec={READY} />
      </header>
      <p>증명 방식과 곡선, 유한체, 회로의 판본과 평가 영역의 크기를 정한다. 구조화된 참조 문자열(SRS)의 요약값을 남긴다. 공개 입력과 비공개 입력을 만드는 시드, 대화 기록의 해시와 실행 코드의 커밋 식별자도 함께 기록한다.</p>
      <p>각 단계에서 입력과 출력을 담는 메모리인 버퍼, 장치와 실행 흐름인 스트림을 표시한다. 완료를 알리는 이벤트와 검증기가 볼 결과도 적는다. 다음 단계에 꼭 필요한 결과나 질문값을 연결하면 방향이 있고 순환이 없는 그래프(DAG)가 된다.</p>
      <p>그로스16에서는 증인과 이차 산술 프로그램의 몫 다항식이 증명 키를 쓰는 MSM의 입력을 정한다. 결과로 세 점 A, B, C를 얻는다. 플롱크 계열에서는 배선의 커밋값을 대화 기록에 넣고 질문값을 얻어 순열과 몫 다항식, 평가값 증명을 준비한다.</p>
      <p>같은 이름의 NTT나 MSM도 차례마다 입력 크기와 코셋, 곡선의 군과 데이터가 머무는 장치가 달라진다. 한 구현의 호출 횟수는 다른 구현에 그대로 적용할 수 없다.</p>
      <ExplainedFormula question="다음 단계는 어떤 조건에서 시작할 수 있을까?" idea={<>필요한 모든 단계가 성공했고 버퍼의 데이터와 대화 기록의 질문값이 같은 증명 시도에서 나온 경우에 작업을 대기열에 넣는다.</>} mobileFormula={"\\begin{gathered}D_v=\\bigwedge_{u\\prec v}done(u)\\\\ g_i=gen(inputs_v)\\\\g_t=gen(transcript_v)\\\\ready(v)=D_v\\land[g_i=g_t]\\end{gathered}"} formula={String.raw`\begin{aligned}D_v&=\bigwedge_{u\prec v}done(u)\\g_i&=gen(inputs_v)\\g_t&=gen(transcript_v)\\ready(v)&=D_v\land[g_i=g_t]\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}D_v&=\underbrace{\bigwedge_{u\prec v}done(u)}_{\text{앞 단계 모두 완료}}\\g_i&=\underbrace{gen(inputs_v)}_{\text{입력이 나온 시도}}\\g_t&=\underbrace{gen(transcript_v)}_{\text{질문값이 나온 시도}}\\ready(v)&=D_v\land\underbrace{[g_i=g_t]}_{\text{시도 일치}}\end{aligned}`}
      operations={[
  { expression: String.raw`\bigwedge_{u\prec v}done(u)`, annotation: ["입력이나 질문값을 만드는 앞 단계를 모두 찾는다.","모든 단계의 성공 기록이 있어야 한다."] },
  { expression: String.raw`gen(inputs_v)`, annotation: ["입력 버퍼의 출처를 확인한다.","어느 시도의 회로와 참조 문자열, 입력을 썼는지 확인한다."] },
  { expression: String.raw`gen(transcript_v)`, annotation: ["다음에 쓸 질문값을 찾는다.","그 값을 만든 시도를 확인한다."] },
  { expression: String.raw`D_v\land[g_i=g_t]`, annotation: ["앞 단계가 끝났고 두 시도가 같아야 한다.","그때 대기열에 넣는다.","NTT가 끝났어도 시도가 다르면 기다린다."] },
]} terms={[
        {symbol:"v",name: "시작할 단계", description: "NTT와 MSM, 전송과 대화 기록 갱신, 증명 조립 중 하나다."},
        {symbol:"pred(v)",name: "선행 단계", description: "v가 읽을 입력이나 질문값을 만드는 단계들의 집합이다."},
        {symbol:"done(u)",name: "완료 확인", description: "앞 단계 u의 장치 이벤트와 성공 여부를 확인한다."},
        {symbol:"gen(\\cdot)",name: "시도 식별자", description: "어느 시도의 회로, 참조 문자열, 입력과 대화 기록인지 구별한다."},
        {symbol:"D_v",name: "선행 조건", description: "먼저 끝나야 하는 작업이 모두 성공해야 참이다."},
        {symbol:"u\\prec v",name: "선후 관계", description: "v를 시작하기 전에 u가 완료돼야 한다."},
        {symbol:"g_i,g_t",name: "입력과 질문값의 출처", description: "두 식별자가 같아야 같은 시도에서 나온 데이터와 질문값을 쓸 수 있다."},
        {symbol:"ready(v)",name: "대기열에 넣을 조건", description: "앞 단계에 필요한 순서를 지키면서 v를 실행할 수 있다는 표시다."},
      ]} assumptions={["데이터와 대화 기록, 호스트와 장치 사이에서 지킬 순서를 빠짐없이 그래프에 넣고 순환이 없는지 확인한다.","이벤트 완료와 커널 실행 성공, 출력 검증을 구분한다. 실패하면 뒤의 작업을 넣지 않는다."]} interpretation="NTT를 마쳐도 다른 시도의 질문값이면 다음 작업을 시작하지 않는다. 이 조건만으로 실행 순서의 효율이나 증명 체계 전체의 건전성을 보일 수는 없다." />
      <div id="paper-groth16-pipeline"><CitationBlock type="paper" citeKey={1} source="Groth16 · On the Size of Pairing-based Non-interactive Arguments (2016/260)" href={GROTH16}><p><strong>그로스16 논문</strong>은 이차 산술 프로그램의 관계를 짧은 비대화식 증명으로 확인하는 구성을 제시한다. 관계에 맞춘 초기 설정과 세 점 A, B, C를 만드는 순서, 페어링을 쓰는 검증식을 다룬다. A와 C는 G1에, B는 G2에 속한다.</p><p>논문에서 정한 쌍선형 군과 지식 및 건전성 모형, 신뢰 설정과 증명할 관계를 전제로 한다. 증명 구성과 단계의 의존 관계를 확인할 수 있다. GPU에서 단계별 시간 비중이나 호출 횟수와 속도를 알려 주지는 않는다.</p></CitationBlock></div>
      <div id="paper-plonk-pipeline"><CitationBlock type="paper" citeKey={2} source="PLONK · Permutations over Lagrange-bases (2019/953)" href={PLONK}><p><strong>플롱크 논문</strong>은 여러 회로에 쓰고 갱신할 수 있는 설정에서 산술 회로와 복사 제약을 짧은 증명으로 확인한다. 선택자와 순열의 다항식 항등식, 대화 기록의 순서와 다항식 커밋을 연결한다.</p><p>논문이 전제한 다항식 커밋, 무작위 오라클을 쓰는 대화 기록, 유한체와 평가 영역, 초기 설정 모형을 따른다. 차례별 의존 관계와 다항식의 역할이 근거다. 플롱크 계열에서도 단계 수와 NTT 및 MSM 호출 방식은 다를 수 있다.</p></CitationBlock></div>
    </section>

    <section id="buffer-liveness" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 버퍼 사용 기간</p>
        <h2 className="mt-2 text-2xl font-bold">버퍼 세 개가 총 18GB인데 왜 14GB만 겹칠까</h2>
        <ShortExplainer spec={LIVE} />
      </header>
      <p>
            버퍼는 만든 때부터 마지막 작업이 다 읽을 때까지 다른 곳에 빌려줄 수 없다. 마지막 MSM이 다항식을 읽는 중에 임시 작업용으로 덮어쓰면 실행 순서에 따라 값이 달라진다.
            호스트가 비동기로 복사하는 동안 고정된 메모리 페이지의 값을 바꿔도 같은 문제가 생긴다.
            메모리 풀에 크기가 맞는 공간이 있어도 기존 시도의 마지막 사용 완료 이벤트를 확인한 뒤에 다음 요청에 배정한다.
          </p>
      <ExplainedFormula question="어느 순간에 GPU 메모리가 가장 많이 필요할까?" idea={<>시각 τ에 사용 중인 버퍼의 크기만 더한다. 시각을 옮겨 가며 구한 합 중 최댓값을 찾는다.</>} mobileFormula={"\\begin{gathered}I_b(\\tau)=[birth_b\\!\\le\\tau\\!<death_b]\\\\B(\\tau)=\\sum_b size(b)I_b(\\tau)\\\\B_{peak}=\\max_\\tau B(\\tau)\\end{gathered}"} formula={String.raw`\begin{aligned}I_b(\tau)&=[birth_b\le\tau<death_b]\\B(\tau)&=\sum_b size(b)I_b(\tau)\\B_{peak}&=\max_\tau B(\tau)\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}I_b(\tau)&=\underbrace{[birth_b\le\tau<death_b]}_{\text{사용 중이면 1}}\\B(\tau)&=\underbrace{\sum_b size(b)I_b(\tau)}_{\text{동시에 쓰는 크기}}\\B_{peak}&=\underbrace{\max_\tau B(\tau)}_{\text{가장 큰 합}}\end{aligned}`}
      operations={[
  { expression: String.raw`[birth_b\le\tau<death_b]`, annotation: ["만든 때를 포함하고 마지막 작업을 마친 순간은 제외한다.","그 사이에 있으면 1이고 나머지는 0이다."] },
  { expression: String.raw`\sum_b size(b)I_b(\tau)`, annotation: ["그 시각에 쓰는 버퍼의 크기를 더한다.","시각 4에는 8GB와 6GB를 쓰므로 14GB다."] },
  { expression: String.raw`\max_\tau B(\tau)`, annotation: ["가장 큰 동시 사용량을 찾는다.","예시에서는 14GB다.","세 버퍼의 합은 18GB이고 가장 큰 버퍼 하나는 8GB다."] },
]} terms={[
        {symbol:"b",name: "버퍼", description: "증인과 다항식, 회전 인자, 점과 스칼라, 통이나 증명의 중간 결과를 보관한다."},
        {symbol:"size(b)",name: "할당한 크기", description: "정렬과 여백, 실행 환경의 임시 작업 공간을 포함한 실제 크기다."},
        {symbol:"birth_b",name: "생성 시점", description: "앞 작업이 저장 공간을 차지하기 시작하는 시점이다."},
        {symbol:"death_b",name: "마지막 사용 완료", description: "마지막으로 읽는 작업이 끝나 공간을 다시 쓸 수 있는 시점이다."},
        {symbol:"I_b(\\tau)",name: "사용 여부", description: "시각 τ에 버퍼 b를 사용하고 있으면 1, 그 밖에는 0이다."},
        {symbol:"B_{peak}",name: "최대 동시 사용량", description: "전체 작업 중 같은 시각에 할당한 GPU 메모리 크기의 최댓값이다."},
      ]} assumptions={["비동기 전송과 커널의 이벤트 시각 및 버퍼를 쓸 권한을 그래프에 반영한다.","메모리 단편화와 실행 문맥 및 모듈이 쓰는 공간, 안전 여유는 별도로 더한다."]} interpretation="8GB를 [0,5), 6GB를 [3,8), 4GB를 [6,9)에 쓴다. 시각 3부터 5 직전까지 14GB로 가장 크다. 전체 합 18GB나 한 버퍼의 최댓값 8GB만으로는 이 값을 알 수 없다." />
      <p>고정한 참조 문자열의 점들과 회전 인자를 여러 증명에 재사용하면 전송량을 줄일 수 있다. 캐시를 찾는 키에는 곡선과 영역, 참조 문자열의 요약값을 넣는다.</p>
      <p>메모리가 부족해 조각으로 나눌 때는 NTT의 단계와 MSM의 부분합이 조각의 경계를 넘어도 올바르게 합쳐지는 근거와 추가 전송량을 남긴다.</p>
    </section>

    <section id="overlap" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 병렬 실행</p>
        <h2 className="mt-2 text-2xl font-bold">동시에 시작한 두 작업 중 어느 쪽을 기다릴까</h2>
        <DoubleBufferOverlapViz />
      </header>
      <p>두 버퍼를 번갈아 쓰면 k번 조각을 계산하는 동안 k+1번 조각을 전송할 수 있다. 같은 버퍼를 덮어쓰거나 앞선 대화가 끝난 뒤에야 생기는 데이터를 미리 보낼 수는 없다.</p>
      <p>복사 장치의 수와 호스트 메모리의 고정 여부, 스트림의 순서와 커널 사이의 자원 경쟁에 따라 겹칠 수 있는 시간이 달라진다. 대기열에 넣은 시각만 보지 말고 프로파일러의 실행 기록과 완료 이벤트를 확인한다.</p>
      <ExplainedFormula question="일부 작업이 겹치면 전체 시간을 어떻게 구할까?" idea={<>먼저 끝나야 할 작업 중 가장 늦게 끝난 시각에 새 단계의 시간을 더한다. 마지막 단계가 여럿이면 가장 늦게 끝나는 시각이 전체 작업의 끝이다.</>} mobileFormula={"\\begin{gathered}E(v)=d(v)+\\max_{u\\in pred(v)}E(u)\\\\T_{critical}=\\max_{v\\in sinks}E(v)\\end{gathered}"} formula={String.raw`\begin{aligned}E(v)&=d(v)+\max_{u\in pred(v)}E(u)\\T_{critical}&=\max_{v\in sinks}E(v)\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}E(v)&=\underbrace{d(v)}_{\text{단계 실행 시간}}+\underbrace{\max_{u\in pred(v)}E(u)}_{\text{앞 단계의 마지막 완료}}\\T_{critical}&=\underbrace{\max_{v\in sinks}E(v)}_{\text{마지막 작업 완료}}\end{aligned}`}
      operations={[
          { expression: String.raw`\max_{u\in pred(v)}E(u)`, annotation: ["앞 단계가 모두 끝날 때까지 기다린다.","B와 C가 각각 6ms와 3ms 걸리고 함께 시작하면 6ms를 기다린다."] },
          { expression: String.raw`d(v)`, annotation: ["그 뒤에 D의 실행 시간을 더한다.","A에 4ms가 들었다면 D는 10ms에 시작해 2ms 뒤 끝난다."] },
          { expression: String.raw`\max_{v\in sinks}E(v)`, annotation: ["마지막 완료 시각을 찾는다.","4+max(6,3)+2=12ms다.","모두 더한 15ms와 가장 긴 단계의 6ms를 구별한다."] },
        ]} terms={[
        {symbol:"E(v)",name: "가장 이른 완료 시각", description: "앞 단계와 실측한 실행 시간을 고려할 때 v가 끝날 수 있는 첫 시각이다."},
        {symbol:"d(v)",name: "단계의 실행 시간", description: "같은 작업에서 전송과 커널, 호스트가 쓴 시간을 이벤트와 실행 기록으로 잰 값이다."},
        {symbol:"pred(v)",name: "선행 단계", description: "v가 기다려야 하는 단계들의 집합이다."},
        {symbol:"sinks",name: "마지막 단계", description: "증명 조립과 결과 수신, 검증 등 작업의 끝을 정하는 단계다."},
        {symbol:"T_{critical}",name: "전체 완료 시간", description: "허용된 범위에서 작업을 겹친 뒤 가장 오래 걸리는 경로의 시간이다."},
      ]} assumptions={["병렬로 실행한 작업의 자원 경쟁은 각 실행 시간에 반영한다. 호스트가 대기열에 넣는 비용도 포함한다.","증명 절차가 정한 대화 기록의 순서는 그래프에 유지한다."]} interpretation="A가 4ms 걸린 뒤 B와 C가 함께 시작한다. 각각 6ms와 3ms가 지나면 둘 다 끝난다. D에 2ms가 더 들어 전체는 12ms다. 전부 차례로 하면 15ms이고 가장 긴 한 단계는 6ms다." />
      <div id="paper-bellperson-proof-pipeline"><CitationBlock type="code" citeKey={3} source="bellperson · commit 728306c" href={BELLPERSON}><p><strong>벨퍼슨의 그로스16 증명 코드</strong>는 CPU와 GPU에 FFT와 다중 지수 연산을 맡긴다. CUDA와 OpenCL 기능, CPU 사용 비율과 대체 경로, 장치 잠금과 결과 일치 시험을 확인한다.</p><p>728306c 판에서 BLS12-381 구현과 켜 둔 기능, 환경과 장치를 고정한다. 해당 판의 증명 코드와 문서에 적힌 제어 방식이 근거다. 특정 장치의 속도 향상과 단계별 비중, 모든 동시 실행의 안전을 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 검증과 복구</p>
        <h2 className="mt-2 text-2xl font-bold">검증을 통과한 증명은 시간당 몇 개일까</h2>
        <EndToEndSpeedupViz />
      </header>
      <p>정상 증명과 함께 증인과 공개 입력이 다른 경우, 참조 문자열이 맞지 않거나 대화 순서가 바뀐 경우, 잘못된 표기를 시험한다. NTT 복원 실패와 GPU 메모리 부족, 커널 오류와 시간 초과, 재시작도 확인한다.</p>
      <p>같은 공개 입력을 주고 별도로 둔 검증기에서 새 증명을 승인하는지 확인한다. 검증기의 판본은 고정한다. 잘못된 예시는 기존 구현과 같은 종류의 오류로 거절해야 한다.</p>
      <p>실행 문맥과 모듈 및 즉석 컴파일(JIT), 할당용 메모리 풀을 나눠 준비한다. 처음 시작할 때와 준비 뒤의 결과는 따로 표에 남긴다.</p>
      <ul className="list-disc space-y-2 pl-6 text-sm leading-6 text-muted-foreground">
        <li><strong className="text-foreground">시간</strong>은 단계마다 CUDA 이벤트로 잰 값과 전체 경과 시간, 중앙값 및 95백분위수를 기록한다.</li>
        <li><strong className="text-foreground">데이터 이동과 메모리</strong>를 살필 때는 양방향 전송량과 최대 동시 메모리 사용량, 실측 대역폭을 기록한다.</li>
        <li><strong className="text-foreground">처리량</strong>을 따질 때는 MSM과 NTT의 작업량, 점유율과 대기 원인, 시간당 검증된 증명 수와 소비 에너지를 확인한다.</li>
      </ul>
      <p>같은 회로와 묶음 크기, 참조 문자열, 실행 코드의 커밋 식별자와 클록에서 CPU와 GPU, 둘을 함께 쓴 경우를 짝지어 비교한다.</p>
      <ExplainedFormula question="증명의 처리량과 전체 속도 향상을 어떻게 잴까?" idea={<>검증을 통과한 증명만 센다. 기존 구현과 새 구현 모두 입력을 준비하는 순간부터 마지막 검증 결과를 기록할 때까지 시간을 잰다.</>} mobileFormula={"\\begin{aligned}R_{proof}&=\\frac{N_{verified}}{T_{wall}}\\\\ S&=\\frac{T_{baseline}^{e2e}}{T_{candidate}^{e2e}}\\end{aligned}"} formula={String.raw`R_{proof}=\frac{N_{verified}}{T_{wall}},\qquad S=\frac{T_{baseline}^{e2e}}{T_{candidate}^{e2e}}`}
      annotatedFormula={String.raw`R_{proof}=\frac{\underbrace{N_{verified}}_{\text{검증한 증명 수}}}{\underbrace{T_{wall}}_{\text{입력부터 검증 기록까지}}},\qquad S=\frac{\underbrace{T_{baseline}^{e2e}}_{\text{기존 전체 시간}}}{\underbrace{T_{candidate}^{e2e}}_{\text{새 전체 시간}}}`}
      operations={[
  { expression: String.raw`\frac{N_{verified}}{T_{wall}}`, annotation: ["지정한 검증기가 승인한 증명만 센다.","입력을 준비한 뒤 검증 결과를 기록할 때까지 걸린 시간으로 나눈다."] },
  { expression: String.raw`\frac{T_{baseline}^{e2e}}{T_{candidate}^{e2e}}`, annotation: ["전송과 동기화, 대체 경로를 같은 범위로 포함한다.","100ms 중 20ms가 열 배 빨라지면 80+2=82ms다.","100÷82이므로 약 1.22배다."] },
]} terms={[
        {symbol:"N_{verified}",name: "검증한 증명 수", description: "같은 판의 검증기가 승인한 증명의 개수다."},
        {symbol:"T_{wall}",name: "경과 시간", description: "정한 요청 도착 또는 입력 준비 시점부터 마지막 검증 기록까지의 시간이다."},
        {symbol:"R_{proof}",name: "유효 처리량", description: "초당 또는 시간당 검증을 통과한 증명의 수다."},
        {symbol:"T_{baseline}^{e2e}",name: "기존 전체 시간", description: "같은 입력에서 CPU나 기존 방식으로 처음부터 끝까지 실행한 시간이다."},
        {symbol:"T_{candidate}^{e2e}",name: "새 전체 시간", description: "전송과 동기화, 대체 경로, 조립과 검증까지 같은 구간에서 측정한 시간이다."},
        {symbol:"S",name: "전체 속도 향상", description: "같은 검증 조건을 통과한 두 구현의 전체 시간 비율이다."},
      ]} assumptions={["처음과 준비 뒤의 실행, 단건과 묶음, 대기 시간의 포함 여부를 구분한다. 회로와 입력, 참조 문자열을 맞춘다.","잘못된 증명은 성공 개수에서 빼고 재시도와 대체 경로의 비용은 기록한다."]} interpretation="100ms 중 20ms만 열 배 빨라지고 80ms는 그대로면 최소 82ms가 필요하다. 전체 속도는 최대 약 1.22배다." />
      <div id="paper-icicle-pipeline"><CitationBlock type="code" citeKey={4} source="ICICLE v3.9.0 · tag 6b451e6 · commit 615d8cd" href={ICICLE}><p><strong>아이시클(ICICLE) 3.9.0</strong>은 여러 실행 환경에서 MSM과 NTT를 호출하고 메모리와 장치를 관리하는 기능을 제공한다. 링크의 6b451e6은 태그 객체이고 해당 커밋은 615d8cd다.</p><p>지원하는 곡선과 유한체, 실행 환경과 호출자가 지킬 의존 관계를 고정한다. 이 판의 기능과 호출 규약이 근거다. 대화 기록의 순서와 검증기의 정확성은 별도로 확인한다. 작업에 따른 속도 향상도 실측해야 한다.</p></CitationBlock></div>
      <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떻게 점검할까?</strong> 앞 단계가 끝났는지 보고 합계 18GB 중 동시에 쓰는 최대 14GB와 실행 시간 12ms를 검산한다. 별도 검증기의 승인과 잘못된 입력의 거절, 처음과 준비 뒤의 시간 차이, 실패 후 복구를 함께 시험한다.</aside>
    </section>
  </article>;
}
