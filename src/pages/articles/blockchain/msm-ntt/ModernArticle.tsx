import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROUTE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { MsmNttWorkloadViz } from "./viz/ModernMsmNttViz";
import MsmWindowDigitsViz from "./viz/MsmWindowDigitsViz";
import BucketRunningSumViz from "./viz/BucketRunningSumViz";
import NttBlockBoundaryViz from "./viz/NttBlockBoundaryViz";
import ChunkTimelineViz from "./viz/ChunkTimelineViz";

const ICICLE = "https://github.com/ingonyama-zk/icicle/tree/6c77775961b0e4dc2be359feec1ac11536c18043";
const SPPARK = "https://github.com/supranational/sppark/tree/17278d74295392f9813f009300b257a688422b7a";
const CUDA = "https://docs.nvidia.com/cuda/archive/13.4.2/cuda-programming-guide/index.html";

export default function ModernMsmNttArticle() {
  return <article className="space-y-14">
    <section id="overview" className="space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-semibold text-primary">증명 요청 하나를 나눠 처리한다</p>
        <h2 className="text-3xl font-bold tracking-tight">GPU에서 두 계산은 각각 무엇을 기다릴까</h2>
        <MsmNttWorkloadViz />
      </header>
      <p className="text-lg leading-8 text-foreground/90"><strong>어떤 계산은 여러 작업이 한 곳에 값을 쓸 때 기다린다. 또 어떤 계산은 다음 단계에 필요한 값이 모두 나올 때까지 기다린다.</strong> 같은 증명 요청 안에서도 기다리는 이유가 다르면 작업을 나누는 방법도 달라진다.</p>
      <div className="space-y-3">
        <p><strong>다중 스칼라 곱셈(MSM)</strong>은 곡선 위의 점 여러 개에 각각 정해 둔 수를 곱하고 모두 더해 점 하나를 얻는다. 이때 곱하는 수가 스칼라다. 여러 작업이 같은 통에 점을 모을 때와 마지막에 통별 결과를 합칠 때 순서를 맞춰야 한다.</p>
        <p><strong>수론 변환(NTT)</strong>은 유한체에서 수행하는 고속 푸리에 변환이다. 배열의 값을 둘씩 짝지어 합과 차를 만드는 계산을 버터플라이라고 한다. 한 단계 안의 짝은 독립이지만 다음 단계에서 쓸 값은 앞 단계가 만들어야 한다.</p>
      </div>
      <p>곡선에서 점을 더하고 스칼라를 곱하는 방법은 <a className="text-primary hover:underline" href="/cs/crypto/elliptic-curves#g1-curve">타원곡선 글</a>에서, 단위근과 버터플라이 식은 <a className="text-primary hover:underline" href="/cs/crypto/fft#butterfly">수론 변환 글</a>에서 다룬다. 여기서는 CPU와 GPU에 같은 입력을 넣고 결과를 대조한다. 그다음 병렬 실행과 동기화, 필요한 메모리와 시간을 따져 실행할 장치를 고른다.</p>
      <ContentBoundary article="msm-ntt" />
    </section>

    <section id="workload-contract" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">01 · 비교할 입력</p>
        <h2 className="mt-2 text-2xl font-bold">같은 증명 요청인지 어떻게 확인할까</h2>
        <MsmWindowDigitsViz />
      </header>
      <div className="space-y-3">
        <p>곡선과 유한체, 변환 영역의 크기 <code>N</code>과 MSM의 항 수 <code>m</code>을 맞춘다. 스칼라의 비트 수와 점을 나타내는 좌표 형식도 같아야 한다.</p>
        <p>한 번에 처리할 묶음 수와 입력 생성에 쓴 초기값, 구조화된 참조 문자열(SRS), 장치별 구현의 판본도 기록한다. GPU에서 아핀 좌표를 야코비안 좌표로 바꾸거나 유한체 값을 몽고메리 표현으로 바꾼다면 이 시간을 어디에 포함했는지 밝힌다.</p>
      </div>
      <ExplainedFormula question="스칼라를 몇 비트씩 나누면 어떤 일이 생길까?" idea={<>스칼라를 w비트씩 나눈 조각을 윈도라 부른다. 같은 자리에서 읽은 값이 같은 점끼리 한 통에 모은다. 여러 자리를 나눠 계산할 수 있지만 같은 통을 갱신하고 마지막에 가중치를 붙여 합칠 때는 순서를 맞춘다.</>} mobileFormula={"\\begin{aligned}Q&=\\sum_{i=0}^{m-1}[s_i]P_i\\\\s_i&=\\sum_{j=0}^{J-1}d_{i,j}2^{jw}\\\\J&=\\lceil b/w\\rceil\\end{aligned}"} formula={String.raw`\begin{aligned}Q&=\sum_{i=0}^{m-1}[s_i]P_i\\s_i&=\sum_{j=0}^{J-1}d_{i,j}2^{jw}\\J&=\lceil b/w\rceil\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}\underbrace{Q}_{\text{결과 점}}&=\sum_{i=0}^{m-1}\underbrace{[s_i]P_i}_{\text{점의 스칼라배}}\\s_i&=\sum_{j=0}^{J-1}\underbrace{d_{i,j}}_{\text{w비트 값}}\underbrace{2^{jw}}_{\text{자리의 가중치}}\\\underbrace{J}_{\text{윈도 수}}&=\lceil b/w\rceil\end{aligned}`}
      operations={[
          { expression: String.raw`\sum_{i=0}^{m-1}[s_i]P_i`, annotation: ["점 m개에 각각 스칼라를 곱한다.","모두 더한 점 Q가 최종 결과다."] },
          { expression: String.raw`\sum_{j=0}^{J-1}d_{i,j}2^{jw}`, annotation: ["스칼라를 w비트씩 나눈다.","같은 자리에서 읽은 값에 따라 점을 모은다.","w가 2이면 0을 빼고 통이 세 개다."] },
          { expression: String.raw`\lceil b/w\rceil`, annotation: ["b비트를 모두 덮을 조각 수다.","8비트를 2비트씩 나누면 네 개다.","너비를 키우면 조각은 줄고 통은 늘어난다."] },
        ]} terms={[
        {symbol:"Q",name: "결과 점", description: "각 점의 스칼라배를 곡선의 덧셈 규칙에 따라 합한 점이다."},
        {symbol:"P_i",name: "입력 점", description: "선택한 곡선과 부분군에 속하는 i번째 점이다."},
        {symbol:"s_i",name: "스칼라", description: "0 이상이고 부분군의 크기보다 작은 i번째 정수다."},
        {symbol:"m",name: "항 수", description: "입력으로 들어오는 점과 스칼라의 쌍이 몇 개인지 나타낸다."},
        {symbol:"b",name: "비트 수", description: "스칼라에서 나눠 읽을 유효 비트 수다."},
        {symbol:"w",name: "윈도 너비", description: "한 자리에서 읽는 비트 수다. 통과 윈도의 개수가 이 값에 따라 달라진다."},
        {symbol:"d_{i,j}",name: "자릿값", description: "스칼라 i의 j번째 윈도에서 읽은 값이다. 이 예에서는 0 이상이고 2의 w제곱보다 작다."},
        {symbol:"J",name: "윈도 수", description: "b비트를 w비트씩 나눌 때 필요한 조각 수다."},
      ]} assumptions={["모든 점이 크기가 소수인 같은 부분군에 속한다. 스칼라도 그 부분군의 크기에 맞춰 해석한다.","자릿값을 나타내는 방식과 부호 있는 윈도를 쓰는지, 무한원점을 처리하는 방법이 기준 구현과 같아야 한다."]} interpretation="8비트를 2비트씩 나누면 네 자리가 된다. 자리마다 0을 제외한 값은 1, 2, 3이므로 통이 최대 세 개다. 너비를 늘리면 자리는 줄지만 통에 쓸 메모리와 빈 통을 처리하는 비용이 늘 수 있다. 적당한 너비는 입력에 따라 다르다." />
      <p>NTT에는 길이 N의 변환에 필요한 원시 N차 단위근이 있어야 한다. 계수 순서와 정변환인지 역변환인지, 코셋을 쓰는지, 같은 배열에 덮어쓰는지, 역변환의 정규화 방법까지 맞춘다. 결과의 길이가 같아도 이 조건에 따라 값의 의미가 달라질 수 있다.</p>
    </section>

    <section id="parallel-frontier" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">02 · 동기화</p>
        <h2 className="mt-2 text-2xl font-bold">같은 통에 쓰는 일과 앞 단계의 값을 읽는 일</h2>
        <BucketRunningSumViz />
      </header>
      <div className="space-y-3">
        <p>MSM에서 스레드마다 점을 하나씩 맡겨도 여러 스레드가 같은 통에 쓸 수 있다. 원자 연산으로 갱신하면 충돌할 수 있다. 스레드마다 별도 통을 두면 메모리와 병합 작업이 든다. 정렬한 뒤 구간별로 합치려면 데이터를 더 읽고 써야 한다.</p>
      </div>
      <div className="space-y-3">
        <p>각 통에 점을 모은 뒤에는 번호가 큰 통부터 누적합을 구하고 이를 다시 합산한다. 이렇게 해야 통 번호만큼 가중치가 붙는다. 처음에 점을 나눠 맡겼어도 마지막까지 서로 독립적으로 끝낼 수는 없다.</p>
      </div>
      <NttBlockBoundaryViz />
      <p>NTT에서 원소를 둘씩 묶는 방식은 한 단계에서 서로 겹치지 않는 짝을 동시에 처리할 수 있다. 하지만 <code>k+1</code>단계가 읽을 값은 <code>k</code>단계의 출력이다. 한 블록 안에서는 공유 메모리와 블록 배리어로 완료를 맞출 수 있다. 블록을 넘나들 때는 커널을 나눠 순서대로 실행하거나 협력 실행이 가능한지 확인한다.</p>
      <ExplainedFormula question="버터플라이는 어떤 두 값을 남길까?" idea={<>한쪽 값을 그대로 두고 다른 쪽에는 단계에 맞는 회전 인자를 곱한다. 이 둘의 합과 차를 다음 단계에서 다른 짝과 다시 섞는다. 그래서 다음 단계가 읽기 전에 앞의 계산이 끝나야 한다.</>} mobileFormula={"\\begin{aligned}u'&=u+\\omega^k v\\\\v'&=u-\\omega^k v\\end{aligned}"} formula={String.raw`u'=u+\omega^k v,\qquad v'=u-\omega^k v`}
      annotatedFormula={String.raw`\underbrace{u'}_{\text{합}}=u+\underbrace{\omega^k v}_{\text{회전 인자의 곱}},\qquad \underbrace{v'}_{\text{차}}=u-\omega^k v`}
      operations={[
          { expression: String.raw`\omega^k v`, annotation: ["한쪽에 회전 인자를 곱한다.","지수 k는 단계와 짝의 번호로 정한다."] },
          { expression: String.raw`u-\omega^k v`, annotation: ["같은 곱으로 합과 차를 만든다.","다음 단계는 이 두 출력을 다시 쓴다.","다 쓰기 전에 읽지 않도록 순서를 맞춘다."] },
        ]} terms={[
        {symbol:"u,v",name: "입력 두 개", description: "이번 단계에서 짝을 이룬 유한체 원소다."},
        {symbol:String.raw`\omega`,name: "단위근", description: "크기가 N인 변환 영역을 생성하는 원시 N차 단위근이다."},
        {symbol:"k",name: "지수", description: "현재 단계와 짝의 위치로 정한 회전 인자의 지수다."},
        {symbol:"u',v'",name: "출력 두 개", description: "다음 단계에서 읽을 두 유한체 원소다."},
      ]} assumptions={["필요한 N차 단위근이 있으며 덧셈, 뺄셈, 곱셈을 해당 유한체의 법에 맞게 계산한다.","위치 순열과 회전 인자 표가 선택한 분할 규칙에 맞아야 한다."]} interpretation="한 단계에서 겹치지 않는 짝은 동시에 실행해도 된다. 같은 버퍼에 값을 다 쓰기 전에 다음 단계가 읽으면 결과가 실행 순서에 따라 달라진다. 이 식만으로 몇 개씩 묶거나 메모리를 어떻게 배치할지 정할 수는 없다." />
      <p>통을 갱신하는 커널은 <a className="text-primary hover:underline" href="/cs/gpu/msm-gpu-impl">MSM의 GPU 구현</a>에서, 버터플라이의 배치는 <a className="text-primary hover:underline" href="/cs/gpu/ntt-gpu-impl">NTT의 GPU 구현</a>에서 더 살펴본다. 여기서는 두 계산을 같은 증명 요청에 넣고 비교한다.</p>
      <div id="paper-icicle-msm-ntt"><CitationBlock type="code" citeKey={1} source="ICICLE v4.0.0 source tree · commit 6c77775" href={ICICLE}><p><strong>ICICLE 4.0.0</strong>은 여러 곡선과 유한체에서 MSM과 NTT를 장치별로 실행할 수 있게 한다.</p><p>공통 호출 규약과 장치별 구현을 분리하고 곡선과 유한체에 따라 구현을 선택한다. 이 판에서 유한체와 러스트의 호출 규약을 다시 설계했다.</p><p>위 커밋이 지원하는 곡선과 장치, 설정을 맞추고 호출자가 관리할 메모리의 범위를 정해야 한다.</p><p>이 자료에서 확인한 범위는 해당 판의 코드 구조와 호출 규약이다. 모든 GPU와 입력 크기에서 특정 구현이 빠르거나 실제 응용에서 항상 올바른 답을 낸다고 보장하지 않는다.</p></CitationBlock></div>
    </section>

    <section id="residency-budget" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">03 · 메모리와 전송</p>
        <h2 className="mt-2 text-2xl font-bold">어떤 값이 동시에 GPU에 있어야 할까</h2>
        <ChunkTimelineViz />
      </header>
      <div className="space-y-3">
        <p>MSM은 밑점과 스칼라를 입력받는다. 계산하는 동안 통과 부분합도 필요하다.</p>
        <p>NTT를 계산할 때는 계수와 회전 인자 표, 임시 공간이 함께 필요하다. 두 작업에서 동시에 쓰는 메모리의 최댓값이 GPU 메모리(VRAM)를 넘으면 입력을 여러 조각으로 나눠야 한다.</p>
        <p>조각마다 같은 밑점과 회전 인자를 다시 보내면 PCIe 전송에 시간을 다 쓸 수 있다. 별도의 복사 장치와 스트림으로 다음 조각을 보내는 동안 현재 조각을 계산한다면, 실제로 얼마나 겹치는지 실행 기록에서 확인한다.</p>
      </div>
      <ExplainedFormula question="메모리와 한 조각의 처리 시간을 어떻게 셀까?" idea={<>같은 순간에 잡아 둔 공간만 더한다. 차례로 실행하는 일의 시간은 더한다. 전송과 계산이 완전히 겹칠 때는 더 오래 걸린 쪽을 센다.</>} mobileFormula={"\\begin{aligned}B_{live}&=B_P+B_s+B_{poly}\\\\&\\quad+B_{tw}+B_{work}\\\\T_{chunk}&\\approx\\max(T_{H2D},T_{kernel})\\\\&\\quad+T_{barrier}\\end{aligned}"} formula={String.raw`\begin{aligned}B_{live}&=B_P+B_s+B_{poly}\\&\quad+B_{tw}+B_{work}\\T_{chunk}&\approx\max(T_{H2D},T_{kernel})\\&\quad+T_{barrier}\end{aligned}`}
      annotatedFormula={String.raw`\begin{aligned}\underbrace{B_{live}}_{\text{동시에 쓰는 바이트 수}}&=\underbrace{B_P+B_s+B_{poly}}_{\text{점, 스칼라, 다항식}}\\&\quad+\underbrace{B_{tw}+B_{work}}_{\text{회전 인자와 임시 공간}}\\T_{chunk}&\approx\underbrace{\max(T_{H2D},T_{kernel})}_{\text{겹친 전송과 연산}}\\&\quad+\underbrace{T_{barrier}}_{\text{직렬 구간}}\end{aligned}`}
      operations={[
          { expression: String.raw`B_P+B_s+B_{poly}`, annotation: ["동시에 남는 밑점과 스칼라를 센다.","이번 계산에 쓰는 다항식 버퍼를 더한다."] },
          { expression: String.raw`B_{tw}+B_{work}`, annotation: ["회전 인자 표와 통, 임시 공간을 더한다."] },
          { expression: String.raw`\max(T_{H2D},T_{kernel})`, annotation: ["전송과 계산이 완전히 겹치면 긴 쪽을 센다.","4ms와 7ms 중 7ms가 남는다."] },
          { expression: String.raw`T_{barrier}`, annotation: ["겹치지 않는 동기화와 마지막 합산을 더한다.","겹치면 약 8ms, 차례로 하면 12ms다."] },
        ]} terms={[
        {symbol:"B_P",name: "점의 크기", description: "지금 GPU에 남은 밑점과 점의 부분합이 차지하는 바이트 수다."},
        {symbol:"B_s",name: "스칼라의 크기", description: "현재 묶음의 스칼라 원본이나 잘라 둔 자릿값이 차지하는 크기다."},
        {symbol:"B_{poly}",name: "다항식의 크기", description: "이번 계산의 유한체 입력과 출력 버퍼가 차지하는 크기다."},
        {symbol:"B_{tw}",name: "회전 인자 표", description: "NTT 단위근 표와 위치를 찾는 정보의 크기다."},
        {symbol:"B_{work}",name: "작업 공간", description: "통과 중간 합산 결과, 장치별 구현의 임시 공간을 센다."},
        {symbol:"T_{H2D}",name: "장치로 보내는 시간", description: "호스트 메모리의 고정 여부와 연결 상태를 반영한 입력 조각의 전송 시간이다."},
        {symbol:"T_{kernel}",name: "계산 시간", description: "한 조각에서 차례로 실행한 GPU 커널의 시간을 잰다."},
        {symbol:"T_{barrier}",name: "직렬 구간", description: "작업 간 의존 관계, 동기화와 마지막 합산 때문에 다른 일과 겹칠 수 없는 시간이다."},
      ]} assumptions={["실행 기록에서 동시에 쓰는 메모리와 스트림 간 의존 관계를 확인한다.","긴 쪽만 세는 근사는 복사와 계산을 겹칠 수 있을 때만 쓴다. 자원 경합과 커널 호출 비용은 따로 잰다."]} interpretation="전송 4ms와 계산 7ms가 완전히 겹치고 뒤에 동기화 1ms가 들면 약 8ms다. 같은 자원을 써서 순서대로 처리하면 4+7+1=12ms다. 이 계산은 실행 기록으로 확인해야 한다." />
      <div id="paper-sppark-primitives"><CitationBlock type="code" citeKey={2} source="sppark source tree · commit 17278d7" href={SPPARK}><p><strong>sppark</strong>는 영지식 증명에 쓰는 MSM과 NTT, 유한체와 곡선 연산을 CUDA 템플릿으로 구현한다.</p><p>위 커밋에서 <code>msm</code>, <code>ntt</code>, <code>ec</code>, <code>ff</code>, <code>memory</code>가 어떤 일을 나눠 맡는지 볼 수 있다.</p><p>지원하는 환경과 실제로 선택한 유한체와 곡선을 확인한다. 다른 언어에서 호출할 때는 메모리 배치도 맞아야 한다.</p><p>근거는 이 저장소의 구현 구조와 명시한 지원 범위에 한정한다. 예제의 성능이나 시험 통과만으로 응용 프로그램에서 언어 간 호출, 메모리 안전성, 속도까지 보장할 수 없다.</p></CitationBlock></div>
    </section>

    <section id="release-gate" className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-primary">04 · 결과 비교</p>
        <h2 className="mt-2 text-2xl font-bold">같은 답을 얻는 데 전체 시간이 얼마나 걸릴까</h2>
        <ShortExplainer spec={ROUTE} />
      </header>
      <div className="space-y-3">
        <p>MSM은 항이 없거나 하나이거나 홀수일 때를 시험한다. 스칼라 0, 항등원, 같은 통을 거듭 쓰는 입력과 가장 큰 허용 스칼라도 확인한다. NTT는 한 곳에만 1을 둔 입력과 정변환 뒤 역변환, 지원하지 않는 변환 영역을 시험한다.</p>
        <p>실행 환경과 모듈을 미리 준비하고 같은 스트림에 이벤트를 기록해 커널들의 시간을 잰다. 처음부터 끝까지 걸리는 시간에는 양방향 전송과 동기화, 증명 조립도 넣는다. 점유율과 실제 대역폭, 유효한 유한체와 점 연산 수, 전송 바이트 수, 대기 시간, 중앙값과 95백분위수를 함께 기록한다.</p>
      </div>
      <div className="space-y-3">
        <p>MSM 커널이 두 배 빨라져도 밑점을 매번 보내느라 증명 시간이 같다면 밑점을 GPU에 남기거나 입력을 묶는 방식을 먼저 시험한다.</p>
        <p>NTT가 한 크기에서 빠르더라도 지원하지 않는 단위근을 잘못 처리하거나 역변환의 정규화나 코셋 시험에서 틀리면 그 구현은 제외한다.</p>
        <p>GPU 메모리 부족, 드라이버 오류, 장치별 구현의 불일치가 생길 때 CPU로 넘겨도 같은 답이 나오는지 확인한다. 기다릴 시간의 한도와 이전 구현으로 돌아갈 조건도 함께 정한다.</p>
      </div>
      <div id="paper-cuda-execution-model"><CitationBlock type="code" citeKey={3} source="NVIDIA CUDA Programming Guide 13.4.2" href={CUDA}><p><strong>CUDA 프로그래밍 안내서</strong>는 커널 호출과 메모리 계층, 동기화와 동시 실행의 의미를 설명한다.</p><p>격자, 블록, 스레드가 일을 나눠 맡는 방식과 메모리의 적용 범위, 스트림의 실행 순서, 장치가 지원하는 기능을 확인할 수 있다.</p><p>툴킷 13.4.2의 보관 문서와 실제 GPU의 연산 능력 버전, 드라이버를 함께 기록한다.</p><p>이 문서는 실행 규칙과 장치의 기능을 설명한다. 특정 MSM이나 NTT의 배치가 올바른지, 더 빠른지는 별도로 확인해야 한다.</p></CitationBlock></div>
      <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">무엇을 확인해야 할까?</strong> 두 연산의 입력과 대기 지점을 구별하고 8비트를 2비트씩 나누는 예와 버터플라이의 짝을 설명할 수 있어야 한다. 같은 순간에 쓸 메모리와 전송이 겹치지 않을 때의 시간을 구한다. 같은 입력에서 정답을 먼저 확인하고 시간을 비교한 뒤 CPU로 돌릴 조건을 정한다.</aside>
    </section>
  </article>;
}
