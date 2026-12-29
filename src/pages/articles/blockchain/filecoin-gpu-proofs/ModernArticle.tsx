import ShortExplainer from "@/components/viz/ShortExplainer";
import { PIPE, CACHE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { FilecoinProofFlowViz } from "./FilecoinProofFlowViz";
import AmdahlSplitViz from "./viz/AmdahlSplitViz";
import DeadlineSlackViz from "./viz/DeadlineSlackViz";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { bellpersonTree } from "./fileTrees";

const FIL = "https://github.com/filecoin-project/rust-fil-proofs/blob/d451d23ba6dcabd107e66b2f9c6531887b17fd3d/filecoin-proofs/src/api/seal.rs";
const PARAMS = "https://github.com/filecoin-project/rust-fil-proofs/blob/d451d23ba6dcabd107e66b2f9c6531887b17fd3d/fil-proofs-param/parameters.json";
const BELL = "https://github.com/filecoin-project/bellperson/blob/728306c8ee52f53dbd55ea02557affcdfb546ae7/src/groth16/prover/native.rs";

export default function ModernFilecoinGpuProofsArticle() {
  const sidebar = useCodeSidebar();
  return <>
  <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">섹터 41의 증명 요청</p>
        <h2 className="text-3xl font-bold tracking-tight">GPU가 네 배 빨라지면 전체 시간은 얼마나 줄까</h2>
        <FilecoinProofFlowViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90">파일코인에서 한 덩어리의 저장 공간을 섹터라고 한다. 섹터의 복제본을 만들고 이를 증명하는 실링은 사전 커밋 두 단계(PC1, PC2)와 커밋 두 단계(C1, C2)로 이어진다. GPU는 PC2에서 트리를 만들거나 C2에서 FFT와 MSM을 계산하는 일을 맡을 수 있다.</p>
      <p>섹터 41을 다시 시도하는 작업에 세대 번호 3을 붙였다고 하자. PC1은 <code>labels·StoreConfig·CommD</code>를 넘기고 PC2는 <code>CommR·CommD</code>를 돌려준다. C1은 기본 증명과 공개 입력을 식별할 정보를 모은다. C2는 그로스16 증명을 바이트열로 만든다. 마지막에는 같은 공개 입력으로 다시 검증한다.</p>
      <p>단계 사이를 연결하는 캐시와 커밋값이 같은 작업에서 나왔는지 확인해야 한다. GPU 밖에서 이어지는 입출력과 회로 합성에도 시간이 든다. 커널 하나가 빨라져도 전체가 얼마나 빨라지는지는 검증한 증명을 받기까지 걸리는 시간으로 따진다.</p>
      <p><a className="text-primary hover:underline" href="/cs/gpu/gpu-proof-pipeline">GPU에서 증명 작업을 잇는 순서</a>와 <a className="text-primary hover:underline" href="/cs/gpu/msm-ntt">MSM과 NTT의 원리</a>는 각각의 글에서 다룬다. 여기서는 특정 판의 rust-fil-proofs가 단계별 결과를 넘기고 벨퍼슨이 가속기를 쓰는 과정을 살핀다.</p>
      <ContentBoundary article="filecoin-gpu-proofs" />
    </section>

    <section id="phase-chain" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 네 단계의 결과</p>
        <h2 className="mt-2 text-2xl font-bold">다음 단계로 무엇을 넘길까</h2>
        <ShortExplainer spec={PIPE} />
      </header>
      <p>지정한 판의 <code>seal_pre_commit_phase1</code>은 복제 증명(PoRep)의 설정과 섹터 및 캐시 경로를 받는다. 증명자와 섹터의 식별자, 티켓과 데이터 조각 정보도 입력이다.</p>
      <p>PC1의 출력인 <code>SealPreCommitPhase1Output</code>에는 복제본을 만드는 데 쓴 레이블과 저장 설정, 데이터의 커밋값 CommD가 담긴다. PC2는 이 구조체와 복제본 및 캐시 경로를 받아 복제본의 커밋값 CommR과 CommD를 낸다. 다른 섹터나 앞선 시도의 캐시가 섞이면 안 된다.
      </p>
      <p>
      C1은 데이터 조각을 다시 확인하고 기본 증명을 검증한다. 기본 증명과 두 커밋값, 복제본 식별자, 시드와 티켓을 C2로 넘긴다. C2는 해당 설정에 맞춰 회로 증명을 만들고 검증한다.</p>
      <ExplainedFormula question="다음 단계를 시작해도 될까?" idea={<>먼저 끝나야 하는 모든 단계가 결과물 검사를 통과해야 한다. 각 결과물은 현재 작업과 같은 세대이고 지정한 파라미터와 입력 목록에 맞아야 한다.</>} mobileFormula={"\\begin{aligned}\\operatorname{ready}(v)&\\iff\\bigwedge_{u\\in pred(v)}\\\\&\\big(\\operatorname{done}(u)\\\\&\\land g_u=g_v\\\\&\\land A_u\\in inputs(v)\\big)\\end{aligned}"} formula={String.raw`ready(v)\iff\bigwedge_{u\in pred(v)}\left(done(u)\land g_u=g_v\land A_u\in inputs(v)\right)`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{ready(v)}_{\text{제출 가능}}\iff\bigwedge_{u\in \underbrace{pred(v)}_{\text{선행 단계}}}\\[6pt]\left(\underbrace{done(u)}_{\text{결과 검증 완료}}\land \underbrace{g_u=g_v}_{\text{같은 세대}}\land \underbrace{A_u\in inputs(v)}_{\text{허용한 입력}}\right)\end{gathered}`}
      operations={[
          { expression: String.raw`\bigwedge_{u\in pred(v)}`, annotation: ["필요한 선행 단계를 모두 확인한다.","각 단계가 세 조건을 전부 만족해야 한다."] },
          { expression: String.raw`done(u)`, annotation: ["결과의 크기와 요약값, 형식을 검사한다.","실행이 끝났어도 검사가 남을 수 있다.","PC1의 캐시 요약값이 다르면 PC2는 기다린다."] },
          { expression: String.raw`g_u=g_v`, annotation: ["주는 쪽과 받는 쪽의 세대가 같아야 한다.","앞선 시도의 결과는 거절한다."] },
        ]} terms={[
        {symbol:"ready(v)",name: "시작 조건", description: "단계 v를 실행 요청해도 되는지 나타낸다."},
        {symbol:"v",name: "받는 단계", description: "PC2와 C1, C2 또는 검증 단계다."},
        {symbol:"u",name: "주는 단계", description: "다음 단계 v에 필요한 결과물을 만든 앞 단계다."},
        {symbol:"pred(v)",name: "선행 단계", description: "받는 쪽에서 요구한 앞 단계의 집합이다."},
        {symbol:"done(u)",name: "검증 완료", description: "실행에 성공한 뒤 결과의 크기와 요약값, 형식까지 확인한 상태다."},
        {symbol:"g_u,g_v",name: "세대 번호", description: "두 단계가 같은 섹터의 같은 시도에 속하는지 확인한다."},
        {symbol:"A_u",name: "앞 단계의 결과", description: "캐시, 커밋값, 기본 증명 또는 회로 입력이다."},
        {symbol:"inputs(v)",name: "입력 목록", description: "다음 단계가 받기로 정한 결과물의 정확한 식별자다."},
      ]} assumptions={["단계 간 순서와 필요한 결과는 정해 둔 판의 호출 규약과 증명 설정을 보고 결정한다. 이름만 보고 추측하지 않는다.","완료 조건에는 실행 종료와 결과물 검증이 모두 포함된다."]} interpretation="PC1이 끝났어도 트리 캐시의 요약값이 다르거나 앞선 시도의 결과라면 PC2를 시작하지 않는다." />
      <div id="paper-fil-seal-api"><CitationBlock type="code" citeKey={1} source="rust-fil-proofs seal API · commit d451d23" href={FIL}><p><strong>rust-fil-proofs의 실링 코드</strong>는 사전 커밋과 커밋을 나눠 디스크와 캐시의 결과, 공개 커밋값을 이어 준다.</p><p>d451d23에서 단계별 호출과 입출력, 캐시 검사와 벨퍼슨의 그로스16 연결을 확인할 수 있다. 복제 증명 설정과 섹터 크기, 켠 기능과 파라미터 파일을 고정한다.</p><p>이 판의 구현에 한정한 설명이다. 현재 네트워크 정책과 모든 시공간 증명(PoSt) 및 갱신 경로, GPU의 고정 분담률이나 소요 시간을 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="parameter-binding" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 작업 식별</p>
        <h2 className="mt-2 text-2xl font-bold">32GiB용이라는 표시만 보고 캐시를 써도 될까</h2>
        <ShortExplainer spec={CACHE} />
      </header>
      <p>이름이 같고 둘 다 32GiB용이라도 입력이 다를 수 있다. 증명 설정과 섹터, 데이터 조각, 티켓과 시드, 증명자와 섹터의 식별자를 기록한다.</p>
      <p>파라미터 목록과 단계별 캐시의 요약값도 같은 규칙으로 계산해 남긴다. 네트워크 규칙과 라이브러리 판본은 따로 기록한다. 아래 <code>G</code>는 이 정보를 묶어 관리하기 위해 제안한 식별자다. 인용한 코드에 이 이름의 구조체가 있다는 뜻은 아니다.</p>
      <ExplainedFormula question="한 작업에서 나온 파일인지 어떻게 확인할까?" idea={<>증명할 내용을 정하는 입력과 증명 설정, 단계별 캐시의 요약값을 목록으로 만든다. 항목마다 자료형과 길이를 구분해 기록한 뒤 전체의 해시를 구한다.</>} mobileFormula={"\\begin{aligned}G=H(&q\\|s\\|a\\|H(P)\\\\&\\|H(I)\\|H(K)\\|r)\\end{aligned}"} formula={String.raw`G=H(q\|s\|a\|H(P)\|H(I)\|H(K)\|r)`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{G}_{\text{작업 식별자}}=H(\underbrace{q\|s\|a}_{\text{증명과 섹터, 판본}}\|\underbrace{H(P)}_{\text{파라미터}}\|\underbrace{H(I)}_{\text{입력}}\\[6pt]\|\underbrace{H(K)}_{\text{단계별 캐시}}\|\underbrace{r}_{\text{구현 판본}})\end{gathered}`}
      operations={[
          { expression: String.raw`H(q\|s\|a\|H(P)\|H(I)\|H(K)\|r)`, annotation: ["자료형과 길이를 구분해 직렬화한다.","입력, 증명 설정과 캐시를 함께 묶는다.","티켓이나 파라미터를 바꾸면 다른 작업으로 본다."] },
          { expression: String.raw`H(K)`, annotation: ["단계마다 파일의 형식과 크기, 요약값을 적는다.","디렉터리 이름만 같다고 다시 쓰지 않는다."] },
        ]} terms={[
        {symbol:"G",name: "작업 식별자", description: "해당 시도의 결과물을 식별하기 위한 고정값이다."},
        {symbol:"H",name: "요약 함수", description: "자료형별로 정한 표준 표현에 적용할 해시 함수와 판본을 고정한다."},
        {symbol:"q",name: "증명 종류", description: "복제 증명과 시공간 증명, 각각의 세부 유형을 구분한다."},
        {symbol:"s",name: "섹터 설정", description: "섹터 크기와 분할 방식, 사용할 기능을 정한다."},
        {symbol:"a",name: "호출 규약의 판본", description: "증명 함수의 동작과 켜 둔 기능이 어느 판에 해당하는지 나타낸다."},
        {symbol:"P",name: "파라미터 목록", description: "증명과 검증에 쓸 파라미터와 관련 정보를 바이트 단위로 구분한다."},
        {symbol:"I",name: "공개 입력과 비공개 입력", description: "데이터 조각의 커밋값, 티켓, 시드와 증명자 및 섹터의 식별자 등이다."},
        {symbol:"K",name: "캐시 목록", description: "파일 경로와 별개로 단계마다 파일 형식, 크기, 요약값을 기록한다."},
        {symbol:"r",name: "구현 판본", description: "rust-fil-proofs와 벨퍼슨, 장치별 구현, 설정 형식의 판본을 포함한다."},
      ]} assumptions={["비밀값은 정해 둔 요약과 기록 규칙에 따라 처리한다. 작업 기록에 비공개 입력 원문을 노출하지 않는다.","해시 입력은 자료형과 길이가 분명해야 한다. 목록을 검증한 뒤 캐시를 연다."]} interpretation="섹터의 내용이 같아도 티켓이나 파라미터 목록이 달라지면 새 작업으로 구분한다. 예전 캐시와 디렉터리 이름만 같다면 재사용하지 않는다." />
      <div className="not-prose flex flex-wrap gap-3">
        <CodeViewButton label="generate_random_parameters()" onClick={() => sidebar.open("bp-generator", codeRefs["bp-generator"])} />
      </div>
      <div id="paper-fil-parameters"><CitationBlock type="code" citeKey={2} source="rust-fil-proofs parameter manifest · commit d451d23" href={PARAMS}><p><strong>파라미터 목록</strong>은 섹터와 증명 설정에 따라 사용할 파일을 구분한다. 파일별 콘텐츠 식별자와 요약값, 섹터 크기를 확인할 수 있다.</p><p>같은 d451d23 커밋의 배포 절차와 증명 설정을 전제로 한다. 로컬 파일의 실제 바이트 수와 섹터 크기는 구분한다.</p><p>해당 판의 파일 목록만으로 신뢰 설정 절차와 네트워크 활성화 여부, 로컬 파일의 무결성까지 확인할 수는 없다.</p></CitationBlock></div>
    </section>

    <section id="accelerator-split" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · CPU와 GPU</p>
        <h2 className="mt-2 text-2xl font-bold">GPU에 맡긴 비중이 전체 속도를 정한다</h2>
        <AmdahlSplitViz />
      </header>
      <p>지정한 판의 벨퍼슨은 여러 스칼라배를 합치는 작업과 고속 푸리에 변환(FFT)을 CPU 작업과 조율한다. GPU 우선순위와 잠금을 확인하고 장치 오류가 나면 어느 지점에서 CPU로 돌릴지 정한다.</p>
      <p>어느 단계의 어떤 버퍼를 GPU로 보냈는지 기록한다. 그 커널의 실행 시간과 C2에서 증명 결과 전체를 만드는 시간은 따로 잰다.</p>
      <div className="not-prose flex flex-wrap gap-3">
        <CodeViewButton label="CpuGpuMultiexpKernel" onClick={() => sidebar.open("bp-gpu-multiexp", codeRefs["bp-gpu-multiexp"])} />
        <CodeViewButton label="create_proof_batch_priority_inner" onClick={() => sidebar.open("bp-groth16-prover", codeRefs["bp-groth16-prover"])} />
      </div>
      <ExplainedFormula question="작업 일부만 빨라질 때 전체 속도의 상한은 얼마일까?" idea={<>GPU 커널을 아무리 빨리 끝내도 가속하지 않은 구간의 시간은 그대로 남는다.</>} mobileFormula={"S\\le\\frac{1}{(1-f)+f/s}"} formula={String.raw`S\le\frac{1}{(1-f)+f/s}`}
      annotatedFormula={String.raw`\underbrace{S}_{\text{전체 속도 향상}}\le\frac{1}{\underbrace{(1-f)}_{\text{바뀌지 않는 비중}}+\underbrace{f/s}_{\text{가속 후 남는 시간}}}`}
      operations={[
          { expression: String.raw`(1-f)`, annotation: ["캐시 입출력, 회로 합성과 검증처럼","GPU가 빨라져도 남는 시간이다.","f가 0.4라면 이 몫은 0.6이다."] },
          { expression: String.raw`f/s`, annotation: ["40%를 차지한 구간이 네 배 빨라지면 전체의 0.1만큼 남는다."] },
          { expression: String.raw`\frac{1}{(1-f)+f/s}`, annotation: ["남은 시간 비율의 역수가 상한이다.","0.7의 역수는 약 1.43이다."] },
        ]} terms={[
        {symbol:"S",name: "전체 속도 향상", description: "같은 검증을 통과한 작업에서 기존 전체 시간을 후보의 전체 시간으로 나눈 값이다."},
        {symbol:"f",name: "가속하는 비중", description: "기존 실행 시간 중 실제로 GPU가 대신하는 구간의 비중이다."},
        {symbol:"s",name: "구간별 속도 향상", description: "같은 지점에서 시작하고 끝나는 구간에서 CPU 시간을 GPU 시간으로 나눈 값이다."},
        {symbol:"1-f",name: "그대로인 비중", description: "캐시 입출력과 회로 합성, 작업 조정, 검증처럼 가속하지 않은 부분이다."},
      ]} assumptions={["f는 같은 작업에서 잰 실제 시간의 비율이다. 연산 개수로 추정하지 않는다.","GPU 전송과 동기화, 대체 경로에 든 비용을 해당 구간이나 가속하지 않은 시간에 포함한다."]} interpretation="전체의 40%가 네 배 빨라진다면 상한은 1÷(0.6+0.1)로 약 1.43배다. 설명을 위한 예다. 파일코인에서 항상 이 비율로 일이 나뉘는 것은 아니다." />
      <div id="paper-bellperson-accelerator"><CitationBlock type="code" citeKey={3} source="bellperson Groth16 prover · commit 728306c" href={BELL}><p><strong>벨퍼슨의 그로스16 증명 코드</strong>는 CPU와 GPU에 FFT와 다중 스칼라 곱셈(MSM)을 나눠 맡기는 과정을 보여 준다.</p><p>728306c의 실행 순서와 GPU 우선순위, 잠금과 대체 경로를 확인한다. 켠 기능, 지원 곡선과 장치, 호출자가 넘긴 입력을 고정한다.</p><p>이 판의 가속기 연결 방식이 근거다. 파일코인 전체의 속도 향상과 모든 장치의 결과 일치, 현재 주 네트워크의 의존 관계를 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 채택 조건</p>
        <h2 className="mt-2 text-2xl font-bold">검증을 마치고 다시 시도할 시간까지 남을까</h2>
        <DeadlineSlackViz />
      </header>
      <p>지정한 판의 <code>seal_commit_phase2</code>는 증명을 돌려주기 전에 <code>verify_seal</code>로 확인한다. 새 구현을 채택할 때는 별도 프로세스나 기준 구현에서 같은 공개 입력으로 한 번 더 검증한다.</p>
      <p>실패했을 때의 처리는 다음 네 경우로 나눠 확인한다.</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>티켓, 시드, 증명자나 섹터가 다르거나 데이터 조각과 CommD가 맞지 않는다.</li>
        <li>파라미터 요약값이 다르거나 캐시가 없거나 일부만 남았거나 오래됐다.</li>
        <li>단계 순서가 뒤바뀌거나 GPU 메모리가 모자라거나 시간 초과나 계산 오류가 생긴다.</li>
        <li>프로세스가 멈췄을 때 같은 세대에서 재개하거나 새 세대로 다시 시도한다.</li>
      </ul>
      <p>같은 답을 내는지 확인한 뒤 캐시가 비었을 때와 채워졌을 때를 나눠 잰다. 디스크 입출력과 대기 시간, GPU 구간별 시간의 중앙값과 95백분위수, 호스트와 GPU의 최대 메모리 사용량, 재시도율을 남긴다.</p>
      <div className="not-prose flex flex-wrap gap-3">
        <CodeViewButton label="verify_proof()" onClick={() => sidebar.open("bp-verifier", codeRefs["bp-verifier"])} />
        <CodeViewButton label="Proof<E> struct" onClick={() => sidebar.open("bp-proof", codeRefs["bp-proof"])} />
      </div>
      <ExplainedFormula question="다시 시도할 여유가 있는지 어떻게 판단할까?" idea={<>마감까지 쓸 수 있는 시간에서 대기와 실행, 검증에 들 시간과 재시도 및 운영을 위해 남겨 둘 시간을 뺀다.</>} mobileFormula={"\\begin{aligned}\\Delta=D-&\\big(T_{queue}+T_{p95}\\\\&+T_{verify}+B_{retry}\\\\&+B_{ops}\\big)\\end{aligned}"} formula={String.raw`\Delta=D-(T_{queue}+T_{p95}+T_{verify}+B_{retry}+B_{ops})`}
      annotatedFormula={String.raw`\begin{gathered}\underbrace{\Delta}_{\text{남은 여유}}=\underbrace{D}_{\text{마감까지의 시간}}\\[6pt]-(\underbrace{T_{queue}+T_{p95}+T_{verify}}_{\text{대기와 실행, 검증}}+\underbrace{B_{retry}+B_{ops}}_{\text{재시도와 운영}})\end{gathered}`}
      operations={[
          { expression: String.raw`T_{queue}+T_{p95}+T_{verify}`, annotation: ["대기와 입출력을 포함한 실행의 95백분위수에 검증 시간을 더한다.","10+60+5로 75분이다."] },
          { expression: String.raw`B_{retry}+B_{ops}`, annotation: ["대체 경로를 한 번 이상 쓰고 지연 변동을 감당할 시간을 둔다.","15+5로 20분이다."] },
          { expression: String.raw`D-(T_{queue}+T_{p95}+T_{verify}+B_{retry}+B_{ops})`, annotation: ["100분에서 95분을 빼면 5분이 남는다.","실행 시간이 66분이면 1분을 넘기므로 채택하지 않는다."] },
        ]} terms={[
        {symbol:"\\Delta",name: "남은 시간", description: "모든 항목을 제하고 남은 값이다. 양수여야 한다."},
        {symbol:"D",name: "마감 시간", description: "해당 작업과 설정에서 처음부터 끝까지 쓸 수 있는 시간이다."},
        {symbol:"T_{queue}",name: "대기 시간", description: "자원을 기다린 시간의 95백분위수 또는 운영 기준에 맞게 선택한 백분위수다."},
        {symbol:"T_{p95}",name: "실행 시간의 95백분위수", description: "입출력과 단계 간 조정, 가속기 실행을 포함한다."},
        {symbol:"T_{verify}",name: "검증 시간", description: "별도 검증기로 확인하고 결과 기록을 저장하는 시간이다."},
        {symbol:"B_{retry}",name: "재시도 여유", description: "대체 경로를 쓰거나 조건을 정해 한 번 이상 다시 시도할 시간이다."},
        {symbol:"B_{ops}",name: "운영 여유", description: "지연 변동과 진행 중인 작업의 마무리, 중간 상태 저장과 이전 판 복원에 대비해 남겨 둔다."},
      ]} assumptions={["마감과 필요한 단계는 판본을 기록한 네트워크 및 운영 설정에서 가져온다. 고정된 마감 시간을 가정하지 않는다.","95백분위수를 구할 때 실패와 잘못된 작업, 대기열 포화 사례를 누락하지 않는다."]} interpretation="마감이 100분일 때 대기 10분, 실행 60분, 검증 5분, 재시도 15분과 운영 5분을 빼면 여유는 5분이다. 실행 시간의 95백분위수가 66분으로 늘면 여유가 −1분이다. 커널이 평균적으로 빨라져도 이 후보는 쓰지 않는다." />
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">무엇을 확인해야 할까?</strong> 한 섹터의 단계별 출력과 같은 세대의 시작 조건을 따라가며 파라미터나 오래된 캐시를 확인한다. 가속 범위와 전체 속도의 상한을 구하고 결과를 검증한다. 같은 조건에서 마감 여유를 비교해 실패할 때의 대체 경로와 복구 계획까지 정한다.</aside>
    </section>
  </article>
  <CodeSidebar
    codeRefKey={sidebar.codeRefKey}
    codeRef={sidebar.codeRef}
    onClose={sidebar.close}
    onNavigate={sidebar.navigate}
    codeRefs={codeRefs}
    fileTrees={{ bellperson: bellpersonTree }}
    projectMetas={{
      bellperson: {
        id: "bellperson",
        label: "bellperson · Rust",
        badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
      },
    }}
  />
  </>;
}
