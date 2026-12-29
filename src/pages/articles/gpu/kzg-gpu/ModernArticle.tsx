import ShortExplainer from "@/components/viz/ShortExplainer";
import { PAIR, CLAIM, TOTAL } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ModernKzgGpuViz } from "./ModernKzgGpuViz";
import LiveBytesViz from "./viz/LiveBytesViz";

const KZG = "https://www.iacr.org/archive/asiacrypt2010/6477178/6477178.pdf";
const CKZG = "https://github.com/ethereum/c-kzg-4844/tree/e125905e5e01186e6ccb7a0ced4845bf7eddbcfe";
const SPPARK = "https://github.com/supranational/sppark/blob/17278d74295392f9813f009300b257a688422b7a/msm/pippenger.cuh";

export default function ModernKzgGpuArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">GPU에서 KZG 결과 확인하기</p>
        <h2 className="text-3xl font-bold tracking-tight">계수가 여덟 개면 어떤 공개 자료가 필요할까</h2>
        <ModernKzgGpuViz />
      </header>
      <aside className="rounded-lg border border-primary/20 bg-primary/5 p-5 text-base leading-7"><strong>계수 하나에 공개 기준점 하나가 필요하다.</strong> GPU는 같은 번호의 계수와 점을 짝지어 곱한 뒤 더한다. 실행 환경은 기준점과 다항식의 표현, 몫과 검증 결과가 모두 같은 요청에서 나왔는지 확인한다.</aside>
      <p className="text-lg leading-8 text-foreground/90">다항식에 대한 약속인 커밋과 나눗셈의 몫, 페어링 검증식은 <a className="text-primary hover:underline" href="/cs/crypto/polycommit#kzg">KZG</a> 글에서 다룬다. 여기서는 계수나 지점별 값을 담은 배열이 <a className="text-primary hover:underline" href="/cs/gpu/poly-ops-gpu">GPU 다항식 연산</a>과 <a className="text-primary hover:underline" href="/cs/gpu/msm-gpu-impl">다중 스칼라 곱셈(MSM)</a>을 거쳐 커밋과 증명이 되는 과정을 따라간다.</p>
      <p>마지막에는 별도 검증기가 확인한 결과를 남긴다.</p>
      <p>7차 다항식에는 계수가 여덟 개 있다. 공개 기준 자료인 SRS에서 G1의 점을 정확히 여덟 개 꺼낸다. 지점 z와 그곳의 값 y, 몫 다항식과 증명을 한 요청으로 묶는다. SRS에서 꺼낸 구간과 곡선, 배열 형식 또는 시도 번호가 맞지 않으면 GPU 결과를 폐기한다.</p>
      <ContentBoundary article="kzg-gpu" />
    </section>

    <section id="srs-residency" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 메모리 사용량</p>
        <h2 className="mt-2 text-2xl font-bold">기준점이 768바이트인데 왜 6,560바이트가 필요할까</h2>
        <LiveBytesViz />
      </header>
      <p>이 예의 SRS는 [τ⁰]G, [τ¹]G 같은 점을 차수에 맞춰 나열한 자료다. 장치에 올리기 전에 외부 표현을 읽고 각 점이 지정한 곡선과 부분군에 속하는지 확인한다. 길이와 요약값이 맞으면 장치가 쓸 형식으로 바꾸고 실행 중에는 그대로 둔다.</p>
      <p>외부의 압축 형식과 장치의 야코비 좌표나 아핀 좌표는 필요한 바이트 수가 다르다. 형식을 정한 뒤 용량을 계산한다.</p>
      <p>이 글에서 가정한 외부 자료 검사와 c-kzg에서 신뢰하는 설정 자료를 불러오는 절차는 입력에 대한 전제가 다르다.</p>
      <ExplainedFormula question="요청 하나를 처리하려면 메모리가 얼마나 필요할까?" idea={<>장치에 계속 두는 기준점과 동시에 쓰는 계수, 몫, MSM 작업 공간 및 출력을 합한다. 실행 환경이 따로 확보한 용량도 넣는다.</>} mobileFormula={"\\begin{aligned} B_{live} &= n s_P + n s_F + n_q s_F\\\\&\\quad+B_{MSM}+B_{out}\\\\&\\quad+B_{runtime}\\end{aligned}"} formula={String.raw`B_{live}=n s_P+n s_F+n_qs_F+B_{MSM}+B_{out}+B_{runtime}`}
      annotatedFormula={String.raw`\begin{gathered}B_{live}=\underbrace{n s_P}_{\text{장치에 둔 기준점}}+\underbrace{n s_F+n_qs_F}_{\text{계수와 몫}}\\[6pt]+\underbrace{B_{MSM}}_{\text{MSM 작업 공간}}+\underbrace{B_{out}+B_{runtime}}_{\text{출력과 실행 환경}}\end{gathered}`}
      operations={[
  { expression: String.raw`n s_P`, annotation: ["검사하고 변환한 기준점 여덟 개를 둔다.","8×96바이트는 768바이트다."] },
  { expression: String.raw`n s_F+n_qs_F`, annotation: ["원래 계수 여덟 개와 몫의 계수 일곱 개를 더한다.","8×32+7×32=480바이트다."] },
  { expression: String.raw`B_{MSM}+B_{out}+B_{runtime}`, annotation: ["중간 결과를 모을 작업 공간과 증명 출력, 실행 환경이 확보한 공간을 더한다.","4,096바이트와 192바이트, 1,024바이트를 더하면 총 6,560바이트다."] },
]} terms={[
        {symbol:"B_{live}",name: "최대 동시 사용량", description: "같은 시점에 장치에 할당해 둔 공간이 가장 클 때의 합이다."},
        {symbol:"n",name: "계수의 수", description: "커밋에 쓰는 계수의 수이자 SRS의 앞에서부터 꺼낼 점의 수다."},
        {symbol:"s_P",name: "점 하나의 크기", description: "확인한 기준점 하나를 장치의 정렬 조건에 맞게 저장한 바이트 수다."},
        {symbol:"s_F",name: "유한체 원소의 크기", description: "장치에서 스칼라나 계수 하나에 필요한 바이트 수다."},
        {symbol:"n_q",name: "몫의 계수 수", description: "주장한 값을 증명할 때 쓸 몫의 계수 수다."},
        {symbol:"B_{MSM}",name: "MSM 작업 공간", description: "자릿수 분해와 정렬, 묶음별 합산과 부분합을 위해 실제로 할당한 공간이다."},
        {symbol:"B_{out}",name: "출력 크기", description: "커밋과 증명, 전송 전에 임시로 담아 두는 버퍼의 크기다."},
        {symbol:"B_{runtime}",name: "실행 환경의 메모리", description: "실행 문맥과 모듈, 할당기가 따로 확보한 공간 등을 실측한 값이다."},
      ]} assumptions={["해당 장치 구현에서 정렬 조건을 반영해 실제로 할당한 크기를 쓴다. 외부 전송용 바이트 수와 구분한다.","여러 버퍼의 사용 기간이 겹치는 구간을 찾는다. 할당 공간이 잘게 나뉘어 생기는 여유분은 따로 기록한다."]} interpretation="점 여덟 개에 768바이트, 계수 열다섯 개에 480바이트가 든다. 작업 공간 4,096바이트, 출력 192바이트, 실행 환경 1,024바이트까지 합치면 6,560바이트다." />
    </section>

    <section id="commit-job" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 커밋</p>
        <h2 className="mt-2 text-2xl font-bold">왜 계수와 기준점의 번호를 맞춰야 할까</h2>
        <ShortExplainer spec={PAIR} />
      </header>
      <ExplainedFormula question="GPU는 어떤 두 배열로 커밋을 계산할까?" idea={<>항의 계수를 스칼라로 두고 같은 차수의 기준점과 짝짓는다. 각 점에 계수를 곱한 뒤 모두 더한 결과가 커밋이다.</>} mobileFormula={"\\begin{aligned}f(X)&=\\sum_{i=0}^{n-1} a_i X^i\\\\C&=\\sum_{i=0}^{n-1}a_i[\\tau^i]G\\\\&=[f(\\tau)]G\\end{aligned}"} formula={String.raw`f(X)=\sum_{i=0}^{n-1}a_iX^i,\qquad C=\sum_{i=0}^{n-1}a_i[\tau^i]G=[f(\tau)]G`}
      annotatedFormula={String.raw`\begin{gathered}f(X)=\sum_{i=0}^{n-1}\underbrace{a_i}_{\text{스칼라로 쓸 계수}}X^i,\\[6pt]C=\underbrace{\sum_{i=0}^{n-1}a_i[\tau^i]G}_{\text{GPU에서 MSM 한 번}}=\underbrace{[f(\tau)]G}_{\text{커밋을 나타내는 점}}\end{gathered}`}
      operations={[
  { expression: String.raw`\sum_{i=0}^{n-1}a_iX^i`, annotation: ["각 항의 계수를 스칼라로 쓴다.","지점별 값은 다른 기저를 쓴다."] },
  { expression: String.raw`\sum_{i=0}^{n-1}a_i[\tau^i]G`, annotation: ["계수와 같은 번호의 점을 고른 뒤 곱해서 더한다.","계수 (2, 3)이면 2G+3[τ]G다."] },
  { expression: String.raw`[f(\tau)]G`, annotation: ["τ를 직접 알지 못해도 공개한 점으로 커밋 C를 구한다."] },
]} terms={[
        {symbol:"f(X)",name: "다항식", description: "차수가 n보다 작고 각 항의 계수로 나타낸 다항식이다."},
        {symbol:"X",name: "미정원", description: "다항식에 쓰인 변수다."},
        {symbol:"a_i",name: "계수", description: "GPU의 MSM에 보낼 i번째 스칼라다."},
        {symbol:"i",name: "차수와 번호", description: "계수와 SRS의 점을 같은 위치로 짝짓는 번호다."},
        {symbol:"n",name: "MSM 길이", description: "계수의 수와 같은 수의 기준점을 SRS의 앞에서부터 쓴다."},
        {symbol:String.raw`\tau`,name: "설정에 쓴 비공개 값", description: "초기 설정에서 공개할 점들을 만든 뒤 폐기해야 하는 스칼라다."},
        {symbol:"[\\tau^i]G",name: "공개 기준점", description: "GPU의 MSM에 넣는 i번째 곡선 위의 점이다."},
        {symbol:"G",name: "생성점", description: "정해 둔 KZG 곡선의 부분군을 생성하는 점이다."},
        {symbol:"C",name: "커밋", description: "MSM의 결과로 얻은 군 원소다."},
      ]} assumptions={["SRS의 곡선과 부분군, 차수의 상한과 기저를 다항식에 맞춘다. τ는 알려져 있지 않다.","스칼라로 단항식 기저의 계수를 사용한다. 내부 표현은 장치 호출 규약에 맞춘다."]} interpretation="계수 (2, 3)과 기준점 (G, [τ]G)의 커밋은 2G+3[τ]G다. 라그랑주 기저의 SRS를 쓰려면 입력의 의미와 순서를 그 기저에 맞춰 다시 정해야 한다." />
      <div id="paper-kzg-gpu"><CitationBlock type="paper" citeKey={1} source="Kate–Zaverucha–Goldberg · Polynomial Commitments (ASIACRYPT 2010)" href={KZG}><p><strong>KZG 논문</strong>은 큰 다항식의 커밋을 짧게 만들고 특정 지점의 값도 작은 증명으로 확인하는 방법을 제시한다. 차수의 상한을 정한 SRS를 쓰고 페어링으로 검증한다.</p><p>쌍선형 군과 공개하지 않는 설정 값, 논문이 전제한 구속성과 은닉성의 모형을 따른다. 커밋과 값 증명, 검증 방법이 근거다. GPU의 자료 배치와 일정한 속도 향상, 별도의 신뢰 설정이 필요 없는 방식이나 양자 내성, 모든 묶음 검증 방식을 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="opening-dag" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 한 요청의 검증</p>
        <h2 className="mt-2 text-2xl font-bold">검증이 끝날 때까지 어떤 기록을 함께 보관할까</h2>
        <ShortExplainer spec={CLAIM} />
      </header>
      <p>지점 z에서 다항식의 값 y를 구한다. f−y를 X−z로 나눠 나머지가 0인지 확인한다. 몫 q의 계수에 해당하는 SRS의 앞부분을 써서 MSM을 실행하면 증명 π가 나온다.</p>
      <p>여러 지점의 값을 묶어 증명할 때는 해당 절차와 판본이 정한 대화 기록의 질의값과 결합식을 따른다.</p>
      <p>여러 커밋의 입력을 이어 붙여 MSM을 한 번 실행하면 모든 항을 더한 점 하나가 나온다. 이 합만 가지고 원래의 커밋을 각각 꺼낼 수는 없다.</p>
      <ExplainedFormula question="같은 요청의 자료인지 어떻게 구별할까?" idea={<>다항식과 SRS, 주장한 값과 실행 환경, 결과의 요약값을 한 기록에 묶는다. 별도 검증기의 승인 여부도 함께 저장한다.</>} mobileFormula={"\\begin{aligned}R=H(&A_f\\|A_{SRS}\\|z\\|y\\\\&\\|H(C)\\|H(\\pi)\\|v\\|b)\\end{aligned}"} formula={String.raw`R=H(A_f\|A_{SRS}\|z\|y\|H(C)\|H(\pi)\|v\|b)`}
      annotatedFormula={String.raw`\begin{gathered}R=H(\underbrace{A_f\|A_{SRS}}_{\text{다항식과 기준 자료}}\|\underbrace{z\|y}_{\text{지점과 주장값}}\\[6pt]\|\underbrace{H(C)\|H(\pi)}_{\text{출력의 요약값}}\|\underbrace{v\|b}_{\text{검증기와 실행 환경}})\end{gathered}`}
      operations={[
  { expression: String.raw`A_f\|A_{SRS}`, annotation: ["다항식의 형식과 시도 번호, SRS의 곡선과 차수, 요약값을 묶는다.","SRS의 요약값이 달라지면 기록의 식별자도 달라진다."] },
  { expression: String.raw`z\|y\|H(C)\|H(\pi)`, annotation: ["지점과 그곳의 값, 커밋과 증명의 바이트를 같은 시도에 연결한다."] },
  { expression: String.raw`v\|b`, annotation: ["별도 검증기의 결과와 GPU, 드라이버, 실행 코드의 커밋을 남긴다.","이전 성공 기록을 다른 요청에 쓰지 않는다."] },
]} terms={[
        {symbol:"R",name: "실행 기록 식별자", description: "같은 실행을 재현하거나 이전 판으로 돌아갈 때 쓰는 고정 식별자다."},
        {symbol:"H",name: "해시 함수", description: "항목을 표준 형식으로 적어 요약값을 구한다. 함수의 판본은 고정한다."},
        {symbol:"A_f",name: "다항식 식별자", description: "형식과 지점 집합, 시도 번호와 실제 바이트의 요약값을 묶은 값이다."},
        {symbol:"A_{SRS}",name: "SRS 식별자", description: "곡선과 차수, 기저, 검사 결과 및 요약값을 담는다."},
        {symbol:"z,y",name: "지점과 주장값", description: "다항식에 넣을 지점과 그곳에서 얻었다고 주장하는 유한체 원소다."},
        {symbol:"C",name: "커밋", description: "정해 둔 형식에 맞는지 확인한 커밋의 군 원소다."},
        {symbol:String.raw`\pi`,name: "값의 증명", description: "몫의 커밋을 정해진 형식으로 기록하고 확인한 값이다."},
        {symbol:"v",name: "검증 결과", description: "판본을 고정한 별도 검증기의 승인이나 거절 기록이다."},
        {symbol:"b",name: "실행 환경 식별자", description: "GPU 기종과 드라이버, 실행 코드의 커밋과 사용한 자료의 식별자를 묶는다."},
      ]} assumptions={["항목마다 길이를 명시해 표준 형식으로 기록한다. 검증기의 판본과 공개 입력을 고정한다.","검증기가 증명을 직접 확인한다. 실행 기록은 그 결과와 사용한 자료를 연결한다."]} interpretation="C와 π가 같아도 SRS의 요약값이 바뀌면 기록의 식별자가 달라진다. 새 설정에서는 검증기의 승인을 다시 받아야 한다." />
      <div id="paper-ckzg-kzg"><CitationBlock type="code" citeKey={2} source="ethereum/c-kzg-4844 v2.1.8 · commit e125905" href={CKZG}><p><strong>이더리움의 c-kzg-4844</strong>는 신뢰 설정을 불러오고 EIP-4844의 블롭과 EIP-7594의 셀을 다룬다. 커밋과 증명의 계산 및 검증, 셀 복구에 필요한 호출 규약과 합의 시험 자료를 제공한다.</p><p>2.1.8판에서 BLS12-381과 두 규격, 함께 배포한 설정과 시험 형식을 고정한다. CPU 기준 구현의 동작을 확인한다. 블롭과 셀의 지점별 값과 기저는 이 글의 작은 계수 예제와 다르다.</p><p>이 구현만으로 임의의 묶음 증명 방식과 GPU 가속, 모든 증명 체계의 설정 검증을 보장할 수는 없다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 성능 비교</p>
        <h2 className="mt-2 text-2xl font-bold">MSM이 1ms여도 전체는 왜 8ms 이상일까</h2>
        <ShortExplainer spec={TOTAL} />
      </header>
      <ol className="list-decimal space-y-3 pl-5">
        <li><strong>입력 검사</strong>에는 영다항식과 상수, 최고차 다항식을 쓴다. SRS의 길이가 짧거나 요약값과 부분군이 틀린 경우, 계수와 지점별 값을 바꿔 넣은 경우도 시험한다.</li>
        <li><strong>값의 검증</strong>에서는 z나 y를 바꿨을 때, 나머지가 0이 아닐 때, C나 π의 형식이 잘못됐을 때 같은 범주의 오류로 거절하는지 본다.</li>
        <li><strong>실행 기록</strong>에는 GPU 메모리 부족과 시간 초과, 재시도와 대체 경로를 남긴다.</li>
        <li><strong>별도 검증기</strong>가 유효한 결과만 승인하는지 확인한다. 그 전에 CPU와 GPU의 C, π를 같은 바이트나 정규화한 점으로 맞춰 비교한다.</li>
      </ol>
      <ExplainedFormula question="초당 승인 수와 전체 속도는 어떻게 비교할까?" idea={<>별도 검증기가 승인한 출력만 센다. 설정을 처음 읽을 때와 다시 쓸 때를 나눈다. 전송과 다항식 계산, MSM까지 포함해 같은 구간의 전체 시간을 비교한다.</>} mobileFormula={"\\begin{aligned}R_{KZG}&=\\frac{N_{verified}}{T_{wall}}\\\\S&=\\frac{T_{reference}^{e2e}}{T_{GPU}^{e2e}}\\end{aligned}"} formula={String.raw`R_{KZG}=\frac{N_{verified}}{T_{wall}},\qquad S=\frac{T_{reference}^{e2e}}{T_{GPU}^{e2e}}`}
      annotatedFormula={String.raw`R_{KZG}=\frac{\underbrace{N_{verified}}_{\text{검증기의 승인 수}}}{\underbrace{T_{wall}}_{\text{요청부터 결과 기록까지}}},\qquad S=\frac{\underbrace{T_{reference}^{e2e}}_{\text{기준 구현의 전체 시간}}}{\underbrace{T_{GPU}^{e2e}}_{\text{GPU의 전체 시간}}}`}
      operations={[
  { expression: String.raw`\frac{N_{verified}}{T_{wall}}`, annotation: ["검증기가 승인한 커밋과 증명만 세어 같은 구간의 전체 시간으로 나눈다."] },
  { expression: String.raw`\frac{T_{reference}^{e2e}}{T_{GPU}^{e2e}}`, annotation: ["GPU에서도 설정을 불러오고 전송하고 검증하는 시간을 포함한다.","각각 차례대로 실행하면 1+3+2+2=8ms가 필요하다."] },
]} terms={[
        {symbol:"R_{KZG}",name: "유효 처리량", description: "1초에 승인된 커밋과 지점별 값의 증명 수다."},
        {symbol:"N_{verified}",name: "승인한 출력 수", description: "정해 둔 별도 검증기가 확인한 결과의 수다."},
        {symbol:"T_{wall}",name: "전체 경과 시간", description: "요청을 받거나 입력을 넘긴 시점부터 검증 결과를 기록할 때까지다."},
        {symbol:"S",name: "속도 향상 비율", description: "같은 검증을 통과한 두 구현에서 기준 시간을 GPU 시간으로 나눈 값이다."},
        {symbol:"T_{reference}^{e2e}",name: "기준 시간", description: "같은 SRS와 다항식, 지점과 주장값을 사용한 CPU 기준 구현의 전체 시간이다."},
        {symbol:"T_{GPU}^{e2e}",name: "GPU 시간", description: "SRS를 읽거나 다시 쓰는 시간, 전송과 몫 계산, MSM과 동기화, 대체 실행과 검증을 포함한다."},
      ]} assumptions={["SRS와 회로, 입력과 구현의 식별자, 묶음 크기와 동시 실행 수, 캐시의 준비 여부를 고정한다.","무효 결과와 재시도, 대체 실행과 대기 시간을 모두 기록한다. 커널의 실행 시간은 따로 표시한다."]} interpretation="네 작업이 차례로 이어진다고 하자. MSM이 1ms여도 몫 계산 3ms, 전송 2ms, 검증 2ms를 더하면 전체 시간은 최소 8ms다." />
      <div id="paper-sppark-kzg-msm"><CitationBlock type="code" citeKey={3} source="sppark pippenger.cuh · commit 17278d7" href={SPPARK}><p><strong>스파크(sppark)의 pippenger.cuh</strong>는 커밋과 증명에서 호출할 수 있는 GPU의 MSM 구현이다. 부호 있는 자릿수로 나눠 정렬하고 묶음별로 더한 뒤 합치는 코드를 확인할 수 있다.</p><p>17278d7 판에서 지원하는 곡선과 스칼라 표현, 실행 설정을 고정한다. KZG의 검증과 SRS 확인은 별도로 한다. 증명이 얼마나 빨라지는지도 직접 측정해야 한다.</p></CitationBlock></div>
      <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">어떻게 점검할까?</strong> SRS의 식별자와 메모리 사용량, 계수와 점의 짝, 커밋과 몫 계산 순서를 확인한다. 잘못된 입력을 거절한 기록과 검증 결과, 전체 시간도 대조한다. 검증과 오류 처리의 일치 여부, 95백분위수 중 하나라도 나빠지면 이전 장치 구현으로 돌아간다.</aside>
    </section>
  </article>;
}
