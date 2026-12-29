import ShortExplainer from "@/components/viz/ShortExplainer";
import { SETTINGS } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { IcicleRuntimeViz } from "./IcicleRuntimeViz";
import AsyncLifetimeViz from "./viz/AsyncLifetimeViz";
import DispatcherGridViz from "./viz/DispatcherGridViz";
import SpeedupBoundaryViz from "./viz/SpeedupBoundaryViz";

const SHA = "6c77775961b0e4dc2be359feec1ac11536c18043";
const RUNTIME = `https://github.com/ingonyama-zk/icicle/blob/${SHA}/icicle/src/runtime.cpp`;
const DISPATCHER = `https://github.com/ingonyama-zk/icicle/blob/${SHA}/icicle/include/icicle/dispatcher.h`;
const MEMORY = `https://github.com/ingonyama-zk/icicle/blob/${SHA}/wrappers/rust/icicle-runtime/src/memory.rs`;
const ARCHITECTURE = `https://github.com/ingonyama-zk/icicle/blob/${SHA}/docs/docs/start/architecture/arch_overview.md`;

export default function ModernIcicleArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">아이시클에서 연산을 요청하는 과정</p>
        <h2 className="text-3xl font-bold tracking-tight">호출이 돌아오면 결과를 바로 읽어도 될까</h2>
        <IcicleRuntimeViz />
      </header>
      <aside className="rounded-lg border border-primary/20 bg-primary/5 p-5 text-base leading-7"><strong>두 요청을 이어서 처리할 때</strong> 비동기 호출은 계산이 끝나기 전에 돌아올 수 있다. 첫 요청이 버퍼를 다 썼는지 확인해야 둘째 요청에 그 버퍼를 줄 수 있다.</aside>
      <p className="text-lg leading-8 text-foreground/90">증명을 만들기 위해 회로의 증인과 유한체 연산 및 해시의 결과를 준비했다고 하자. 이어서 <a className="text-primary hover:underline" href="/cs/gpu/msm-gpu-impl">MSM</a>과 <a className="text-primary hover:underline" href="/cs/gpu/ntt-gpu-impl">NTT</a>, <a className="text-primary hover:underline" href="/cs/gpu/poseidon-gpu">포세이돈</a> 연산을 요청한다.</p>
      <p>아이시클(ICICLE)은 자료형에 맞는 호출을 현재 장치에 등록된 구현으로 보낸다. 여기서는 2025년 7월 11일 공개된 4.0.0판에서 메모리와 실행 순서, 설정을 어떻게 지키는지 살핀다. 이 판에서는 C++의 유한체 연산, 러스트의 트레이트와 프로그램 호출 규약이 바뀌어 3판의 예제를 그대로 섞을 수 없다.</p>
      <p>곡선과 유한체, 입력 표현, 장치 포인터와 스트림의 완료 시점은 호출하는 쪽에서도 확인한다. 지원하지 않는 요청을 알리지 않고 CPU에 맡기면 실행 시간이 달라지고 어디서 낸 결과인지 알기 어렵다. 명확한 오류를 돌려주거나 호출자가 대체 경로를 기록한다.</p>
      <ContentBoundary article="icicle-framework" />
    </section>

    <section id="backend-dispatch" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 구현 선택</p>
        <h2 className="mt-2 text-2xl font-bold">CUDA를 설치했어도 호출이 실패하는 이유</h2>
        <DispatcherGridViz />
      </header>
      <p>실행 환경은 스레드마다 현재 사용할 장치를 정해 둔다. 실행 중에 불러온 장치별 코드의 함수를 통해 메모리를 할당하고 데이터를 복사하며 완료를 기다린다.</p>
      <p>어떤 연산을 어느 유한체나 곡선에 적용하느냐에 따라 구현을 찾는 등록표가 정해진다. 이 등록표를 관리하는 코드가 디스패처다. 디스패처는 현재 장치의 종류를 나타내는 문자열로 함수를 찾는다.</p>
      <p>CUDA용 코드를 설치했어도 BN254의 NTT를 담당하는 등록표에 CUDA 구현이 있는지는 따로 확인해야 한다.</p>
      <ExplainedFormula question="요청에 맞는 함수는 어떤 순서로 찾을까?" idea={<>먼저 연산과 유한체 또는 곡선에 맞는 등록표를 고른다. 그 안에서 장치 종류로 함수를 찾는다. 판본은 배포 기록에 따로 남긴다.</>} mobileFormula={"I_{p,f}=\\mathcal{R}_{p,f}[d]"} formula={String.raw`I_{p,f}=\mathcal{R}_{p,f}[d]`}
      annotatedFormula={String.raw`\underbrace{I_{p,f}}_{\text{호출할 함수}}=\underbrace{\mathcal{R}_{p,f}}_{\text{연산과 자료형별 등록표}}[\underbrace{d}_{\text{장치 종류}}]`}
      operations={[
  { expression: String.raw`\mathcal{R}_{p,f}`, annotation: ["NTT와 MSM은 서로 다른 연산이다.","연산이 같아도 유한체와 곡선에 따라 등록표가 나뉜다."] },
  { expression: String.raw`\mathcal{R}_{p,f}[d]`, annotation: ["등록표에서 현재 장치의 종류로 함수를 찾는다.","BN254의 NTT와 BLS12-381의 MSM은 지원 여부를 따로 확인한다."] },
  { expression: String.raw`I_{p,f}`, annotation: ["찾은 함수를 부르거나 지원하지 않는다는 오류를 받는다.","다른 장치를 쓴다면 기록에 남긴다."] },
]} terms={[
        {symbol:"I",name: "실행할 구현", description: "구체적인 장치 함수다. 없으면 지원하지 않는다는 오류가 난다."},
        {symbol:"\\mathcal{R}_{p,f}",name: "연산별 등록표", description: "연산과 컴파일 및 연결 시 정한 유한체나 곡선에 따라 만든 장치별 함수 목록이다."},
        {symbol:"d",name: "장치 종류", description: "CPU와 CUDA 또는 별도로 설치한 가속기의 종류다."},
        {symbol:"p",name: "요청한 연산", description: "MSM과 NTT, 포세이돈 등 호출할 함수의 종류다."},
        {symbol:"f",name: "유한체 또는 곡선", description: "스칼라체나 타원곡선의 구체적인 구현을 구별한다."},
      ]} assumptions={["장치별 라이브러리를 불러와 등록했고 현재 장치 번호가 유효하다.","핵심 코드와 유한체 및 곡선별 호출부, 장치별 실행 파일이 호환돼야 한다. 등록 항목이 빠지면 호출자가 오류를 처리한다."]} interpretation="BN254의 NTT에서 CUDA를 쓸 수 있어도 BLS12-381의 MSM은 별도의 등록표에서 지원 여부를 확인한다." />
      <div id="paper-icicle-runtime"><CitationBlock type="code" citeKey={1} source="ICICLE v4.0.0 dispatcher.h · commit 6c77775" href={DISPATCHER}><p><strong>dispatcher.h</strong>에서 연산별 디스패처는 장치 종류와 함수를 연결해 둔다. 현재 장치의 함수를 찾지 못하면 해당 연산을 지원하지 않는다는 오류를 낸다. 같은 판의 <a className="text-primary hover:underline" href={RUNTIME}>runtime.cpp</a>에서 장치 선택과 메모리 할당을 확인한다.</p><p>6c77775 판의 바이너리 인터페이스(ABI)와 설치 구조에 핵심 코드와 호출부, 장치 구현이 맞아야 한다. 이 코드만으로 모든 연산의 지원과 자동 전환, 수치 일치나 속도 향상을 보장할 수는 없다.</p></CitationBlock></div>
    </section>

    <section id="memory-stream" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 버퍼 사용 기간</p>
        <h2 className="mt-2 text-2xl font-bold">2ms 전송과 5ms 계산 뒤에도 1ms가 더 필요하다</h2>
        <AsyncLifetimeViz />
      </header>
      <p>러스트에서 <code>HostSlice</code>와 <code>DeviceSlice</code>는 데이터의 위치를 구분한다. <code>copy</code>와 <code>copy_async</code>로 동기 또는 비동기 복사를 요청한다.</p>
      <p>비동기 함수가 반환돼도 GPU가 버퍼를 쓰고 있을 수 있다. 이벤트나 스트림의 동기화로 완료를 확인하기 전에 입력을 덮어쓰거나 출력을 읽거나 메모리를 해제하면 실행 순서에 따라 결과가 달라질 수 있다.</p>
      <ExplainedFormula question="비동기 작업에 넘긴 버퍼는 언제 다시 쓸 수 있을까?" idea={<>버퍼에 쓰는 작업과 읽는 작업이 모두 끝날 때까지 기다린다. 같은 스트림의 실행 순서나 스트림 사이에 주고받는 이벤트로 완료 시점을 확인한다.</>} mobileFormula={"t_{reuse}(b)\\ge\\max_{o\\in C(b)}t_{done}(o)"} formula={String.raw`t_{reuse}(b)\ge\max_{o\in C(b)}t_{done}(o)`}
      annotatedFormula={String.raw`\underbrace{t_{reuse}(b)}_{\text{다시 쓸 시각}}\ge\underbrace{\max_{o\in C(b)}t_{done}(o)}_{\text{가장 늦은 완료 시각}}`}
      operations={[
          { expression: String.raw`\max_{o\in C(b)}t_{done}(o)`, annotation: ["버퍼에 접근하는 모든 작업을 찾는다.","그중 가장 늦게 끝나는 시각을 구한다.","출력을 호스트로 복사한다면 그 복사까지 기다린다."] },
          { expression: String.raw`t_{reuse}(b)`, annotation: ["작업을 제출한 뒤에도 기다려야 한다.","스트림 순서나 완료 이벤트로 다시 쓸 시점을 정한다."] },
        ]} terms={[
        {symbol:"t_{reuse}(b)",name: "재사용 시각", description: "버퍼 b를 덮어쓰거나 해제할 수 있는 가장 이른 시점 이후다."},
        {symbol:"b",name: "버퍼", description: "호스트나 특정 장치에 할당한 입력 또는 출력 저장 공간이다."},
        {symbol:"C(b)",name: "접근하는 작업", description: "버퍼 b를 읽거나 쓰도록 제출한 모든 비동기 작업의 집합이다."},
        {symbol:"o",name: "작업 하나", description: "복사나 커널 실행, 장치별 연산 호출 하나다."},
        {symbol:"t_{done}(o)",name: "완료 시각", description: "이벤트와 상태 조회 또는 동기화로 완료를 확인한 시점이다."},
        {symbol:"\\max",name: "마지막 완료", description: "접근한 작업 중 가장 늦게 끝나는 시각을 고른다."},
      ]} assumptions={["서로 다른 스트림은 이벤트를 명시적으로 기다리게 한다. 호스트 함수가 반환된 뒤에도 장치의 작업이 끝났는지 확인한다.","포인터가 현재 장치를 가리키고 데이터의 길이와 정렬이 연산 조건에 맞아야 한다."]} interpretation="보내기 2ms, 계산 5ms, 결과 받기 1ms가 차례로 이어진다. 출력 버퍼는 마지막 복사까지 모두 8ms가 지난 뒤 완료를 확인하고 다시 쓴다." />
      <div id="paper-icicle-memory"><CitationBlock type="code" citeKey={2} source="ICICLE v4.0.0 Rust memory.rs · commit 6c77775" href={MEMORY}><p><strong>러스트의 memory.rs</strong>는 호스트와 장치의 슬라이스를 구분하고 동기 및 비동기 복사를 실행 환경에 요청한다. HostOrDeviceSlice와 장치 메모리 할당, copy와 copy_async 호출 시의 소유 관계를 확인할 수 있다.</p><p>6c77775 판에서 현재 장치와 스트림 핸들, 길이 및 사용 기간은 호출자가 지킨다. 컴파일만으로 비동기 접근의 완료와 다른 장치 포인터의 안전, 복사를 생략했을 때의 성능을 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="primitive-config" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 설정 기록</p>
        <h2 className="mt-2 text-2xl font-bold">같은 입력 바이트가 다른 작업이 되는 경우</h2>
        <ShortExplainer spec={SETTINGS} />
      </header>
      <p>MSM에는 점과 스칼라의 표현 및 윈도 배치가 필요하다. NTT에는 영역과 방향, 입출력 순서가 필요하다. 포세이돈에는 유한체와 입력 수, 폭과 파라미터 상수가 필요하다.</p>
      <p>설정과 입력이 맞지 않으면 커널이 성공해도 다른 값을 구할 수 있다. 호출을 감싸는 코드의 판본이 바뀌면 기본 설정도 작업 기록에 포함한다.</p>
      <ExplainedFormula question="작업을 다시 실행하려면 무엇을 기록해야 할까?" idea={<>입력과 설정의 요약값, 장치와 구현의 판본, 검증한 출력의 요약값을 함께 기록한다. 항목별 길이를 명시해 경계를 구분한다.</>} mobileFormula={"\\begin{aligned}J=H(&p\\|f\\|H(x)\\|H(c)\\\\&\\|d\\|r\\|H(y))\\end{aligned}"} formula={String.raw`J=H(p\|f\|H(x)\|H(c)\|d\|r\|H(y))`}
      annotatedFormula={String.raw`J=H(\underbrace{p\|f}_{\text{연산과 유한체}}\|\underbrace{H(x)}_{\text{입력}}\|\underbrace{H(c)}_{\text{설정}}\|\underbrace{d\|r}_{\text{장치와 판본}}\|\underbrace{H(y)}_{\text{검증한 출력}})`}
      operations={[
  { expression: String.raw`H(x)\|H(c)`, annotation: ["입력뿐 아니라 방향과 순서도 기록한다.","버퍼의 위치까지 설정에 넣어 요약값을 구한다.","역변환 표시가 바뀌면 작업이 달라진다."] },
  { expression: String.raw`d\|r`, annotation: ["장치 번호와 핵심 코드, 장치 구현, 드라이버의 판본을 모은다.","같은 조건에서 다시 실행할 수 있게 남긴다."] },
  { expression: String.raw`H(y)`, annotation: ["결과를 기준값과 대조한다.","일치한 출력의 요약값을 넣어 기록을 마친다."] },
]} terms={[
        {symbol:"J",name: "작업 식별자", description: "작업을 재현하고 비교하거나 이전 판으로 되돌릴 때 쓰는 식별자다."},
        {symbol:"H",name: "요약 함수", description: "길이가 명확한 표준 표현에 적용할 해시 함수와 판본을 정한다."},
        {symbol:"p",name: "연산", description: "MSM이나 NTT, 포세이돈 등 작업의 이름이다."},
        {symbol:"f",name: "유한체와 곡선", description: "입력과 출력에 적용한 수학적 설정을 구별한다."},
        {symbol:"x,y",name: "입력과 출력", description: "표준 표현으로 바꾼 입력과 검증을 마친 결과 버퍼다."},
        {symbol:"c",name: "설정", description: "방향과 순서, 데이터 위치, 묶음 크기와 알고리즘의 선택 사항이다."},
        {symbol:"d",name: "장치", description: "장치 종류와 번호, 하드웨어를 구분하는 정보다."},
        {symbol:"r",name: "판본", description: "핵심 코드와 장치 구현, 언어별 호출부, 드라이버와 기록 형식의 판본이다."},
      ]} assumptions={["자료형과 길이를 명시한 표준 표현을 사용한다. 출력은 기준값과 대조한 뒤 요약값을 계산한다.","실제 증명 검증과 연산의 정확성 확인은 별도로 한다."]} interpretation="NTT의 입력 바이트가 같아도 역변환 표시나 영역의 요약값이 바뀌면 작업 식별자가 달라진다. 캐시 키에 입력과 설정을 함께 넣는다." />
      <div id="paper-icicle-primitives"><CitationBlock type="code" citeKey={3} source="ICICLE v4.0.0 architecture overview · commit 6c77775" href={ARCHITECTURE}><p><strong>4.0.0판의 구조 안내</strong>는 공개 호출부와 CPU 구현, 별도의 CUDA 구현을 연결하는 방식을 설명한다. 여러 장치와 사용자 정의 구현을 선택하는 범위도 확인할 수 있다.</p><p>실제로 지원하는 연산과 유한체 및 장치의 조합, 언어별 설정은 각각 확인한다. 모든 조합이 지원되거나 표현이 자동 변환된다고 볼 수 없다. 증명 절차의 건전성도 별도로 확인한다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 구현 교체</p>
        <h2 className="mt-2 text-2xl font-bold">전체 시간이 12ms에서 9ms로 줄면 몇 배일까</h2>
        <SpeedupBoundaryViz />
      </header>
      <ol className="list-decimal space-y-3 pl-5">
        <li><strong>입력과 실패 처리</strong>를 대조한다. 유한체의 0, 1과 무작위 값, 경계값을 넣는다. 지원하지 않는 유한체와 크기, 장치도 확인한다. 포인터의 장치가 다르거나 버퍼가 짧은 경우, 구현 누락과 이른 읽기, 메모리 부족과 시험용 커널 오류를 확인한다.</li>
        <li><strong>계산 결과</strong>를 표준 표현으로 맞춰 CPU와 대조하고 최종 증명 검증기도 통과하는지 확인한다.</li>
        <li><strong>시간</strong>은 처음 불러올 때와 준비 뒤로 나눈다. 양방향 전송과 커널, 동기화와 검증 시간, 최대 메모리 사용량, 중앙값과 95백분위수를 기록한다.</li>
        <li><strong>배포 기록</strong>에는 핵심 코드와 장치 구현, 언어별 호출부와 드라이버의 판본, 설정과 입력 및 검증한 출력의 요약값을 남긴다. 이전 판으로 돌릴 수 있는 후보만 채택한다.</li>
      </ol>
      <ExplainedFormula question="장치 구현을 바꾸면 전체 속도는 몇 배가 될까?" idea={<>같은 입력을 준비하고 검증을 마칠 때까지를 비교한다. 불러오기와 전송, 동기화, 대체 경로의 시간까지 두 구현에 같은 기준을 적용한다. 기존 시간을 R, 새 시간을 C라고 하자.</>} mobileFormula={"\\begin{gathered}R=T_{ref}^{load}+T_{ref}^{run}+T_{ref}^{verify}\\\\C=T_{cand}^{load}+T_{H2D}+T_{kernel}\\\\+T_{D2H}+T_{sync}+T_{verify}\\\\S_{e2e}=R/C\\end{gathered}"} formula={String.raw`S_{e2e}=\frac{T_{ref}^{load}+T_{ref}^{run}+T_{ref}^{verify}}{T_{cand}^{load}+T_{H2D}+T_{kernel}+T_{D2H}+T_{sync}+T_{verify}}`}
      annotatedFormula={String.raw`S_{e2e}=\frac{\underbrace{T_{ref}^{load}\!+T_{ref}^{run}\!+T_{ref}^{verify}}_{\text{기존 전체 시간}}}{\underbrace{T_{cand}^{load}\!+T_{H2D}\!+T_{kernel}\!+T_{D2H}\!+T_{sync}\!+T_{verify}}_{\text{새 전체 시간}}}`}
      operations={[
  { expression: String.raw`T_{ref}^{load}+T_{ref}^{run}+T_{ref}^{verify}`, annotation: ["기존 구현의 준비와 실행, 검증 시간을 더한다.","예시에서는 12ms다."] },
  { expression: String.raw`T_{cand}^{load}+T_{H2D}+T_{kernel}+T_{D2H}+T_{sync}+T_{verify}`, annotation: ["커널 1ms에 준비 2ms, 입력 전송 2ms와 결과 수신 1ms를 더한다.","동기화 1ms와 검증 2ms를 더해 총 9ms다.","12÷9이므로 약 1.33배다. 커널만 보면 12배로 잘못 읽게 된다."] },
]} terms={[
        {symbol:"S_{e2e}",name: "전체 속도 향상", description: "검증까지 같은 범위를 재서 기존 전체 시간을 새 전체 시간으로 나눈 값이다."},
        {symbol:"T_{ref}^{load}",name: "기존 준비 시간", description: "기존 코드나 장치 구현을 불러와 준비하는 시간이다."},
        {symbol:"T_{ref}^{run}",name: "기존 실행 시간", description: "기존 구현에서 해당 연산을 실행하는 시간이다."},
        {symbol:"T_{H2D},T_{D2H}",name: "양방향 전송 시간", description: "입력은 호스트에서 GPU로 보내고 출력은 GPU에서 호스트로 받는다."},
        {symbol:"T_{kernel}",name: "커널 실행 시간", description: "지정한 장치 구현에서 이벤트로 잰 연산 시간이다."},
        {symbol:"T_{sync}",name: "동기화 시간", description: "실행 완료와 오류 여부를 확인하는 시간이다."},
        {symbol:"T_{verify}",name: "검증 시간", description: "같은 독립 검증 절차에 걸리는 시간이다."},
      ]} assumptions={["입력과 설정, 묶음 크기, 동시 실행 수를 고정하고 처음과 준비 뒤의 실행을 분리한다.","잘못된 입력과 재시도, 대체 경로의 결과를 구분하고 그 시간도 기록한다."]} interpretation="준비 2ms와 송신 2ms, 커널 1ms, 수신 1ms, 동기화 1ms, 검증 2ms를 차례로 더하면 9ms다. 기존 12ms와 비교하면 약 1.33배다." />
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">무엇을 확인할까?</strong> 등록표에서 장치별 함수를 찾고 미지원 오류와 포인터의 소속, 비동기 작업의 완료를 확인한다. 설정별 작업을 구별하고 입력과 실패 결과를 대조한다. 전체 시간을 계산한 뒤 복구에 필요한 기록을 남긴다.</aside>
    </section>
  </article>;
}
