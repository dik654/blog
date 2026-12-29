import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TeeMemoryViz } from "../tee-foundations-viz";
import MemoryPropertyViz from "./viz/MemoryPropertyViz";
import PayrollPacketBoundaryViz from "./viz/PayrollPacketBoundaryViz";
import { PLATFORM, RECOVERY } from "./viz/sectionHeads.shorts";

export default function ModernTeeMemoryArticle() {
  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6">
        <p className="text-sm font-semibold text-primary">급여 파일을 열고 계산할 때</p>
        <h2 className="text-3xl font-bold tracking-tight">CPU는 급여 내역을 읽고 호스트는 입출력용 메모리를 함께 쓴다</h2>
        <TeeMemoryViz />
        <p className="text-lg leading-8 text-foreground/90">
          한 직원의 급여를 계산하는 도중에 수당 내역이 도착했다. 급여 파일은 기밀 가상 머신 안에 있지만 네트워크에서 온 자료는 가상 머신을 관리하는 호스트도 볼 수 있는 공간을 거친다. 이 자료를 언제 급여에 반영해도 될까?
        </p>
        <p>
          컴퓨터는 메모리를 <strong>페이지</strong>라는 단위로 나눠 관리한다. 이 예에서 급여 앱은 자신에게 배정된 전용 페이지에 계산 결과를 둔다. 호스트나 장치와 자료를 주고받을 때는 따로 지정한 공유 페이지를 쓴다.
        </p>
        <p>
          CPU가 계산하는 동안에는 자주 쓰는 값을 담는 캐시나 연산에 쓰는 레지스터에 급여 내역이 평문으로 놓일 수 있다. 이 예에서는 CPU 패키지 밖의 주기억장치(DRAM)에 다시 쓸 때 메모리 제어기가 그 값을 암호화한다.
        </p>
        <p>
          DRAM의 내용이 암호문이어도 공유 입력의 길이와 형식, 페이지 소유권은 따로 확인한다. 이전 기록의 재사용, 실행 과정에서 정보가 드러나는 부채널, 서비스 중단도 암호화만으로 해결할 수 없다. 그래서 페이지를 배정하고 사용하다가 공유하고 회수할 때까지 접근 권한과 상태를 추적한다.
        </p>
        <ContentBoundary article="tee-memory" />
      </section>

      <section id="private-shared" className="space-y-6">
        <p className="text-sm font-semibold text-primary">01 · 공유 영역과 전용 영역</p>
        <h2 className="mt-2 text-2xl font-bold">받은 자료를 전용 버퍼에 복사하고 검사한 뒤 급여 기록을 바꾼다</h2>
        <PayrollPacketBoundaryViz />
        <p>
          입출력 자료를 잠시 담아 두는 곳을 버퍼라고 한다. 호스트가 쓸 수 있는 공유 버퍼에서는 검사한 내용과 나중에 읽는 내용이 달라질 수 있다. 급여 앱은 복사할 구간이 버퍼 안에 들어가는지 먼저 확인하고, 검사와 계산에는 같은 전용 복사본을 쓴다.
        </p>
        <p>
          전용 페이지는 특정 인클레이브나 가상 머신, 렐름에 속한다. 이 글의 모형에서는 CPU가 페이지 소유자와 주소 변환을 확인하고 메모리 제어기가 보호 영역에 맞는 키를 선택한다. 공유 페이지는 호스트나 장치와 통신하려고 명시적으로 공개한 영역이다.
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {[
            ["공유 영역에서 받을 때", "복사할 범위를 계산할 때 정수가 표현할 수 있는 범위를 넘지 않는지 확인한다. 전용 복사본에서 시작 위치와 길이, 자료 형식과 순번을 다시 검사한다."],
            ["전용 영역에서 내보낼 때", "비밀 값과 내부 주소를 가리키는 포인터, 빈자리를 채운 패딩과 상세 오류를 뺀다. 통신 규약에 맞춰 새로 만든 메시지만 공유 버퍼에 복사한다."],
            ["페이지 용도를 바꿀 때", "이전 주소 연결과 주소 변환 캐시(TLB), 장치의 직접 메모리 접근(DMA), 소유자 정보를 정리했다는 플랫폼별 확인 기록이 필요하다."],
            ["처리가 끝나지 않았을 때", "검증 전에는 급여 기록을 바꾸지 않는다. 응답 시간이 지나 같은 요청이 다시 오면 작업 ID로 처리 여부를 확인한다."],
          ].map(([title, body]) => (
            <div key={title} className="min-w-0 rounded-lg border border-border p-4">
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="encryption-integrity" className="space-y-6">
        <p className="text-sm font-semibold text-primary">02 · 기밀성, 무결성, 최신성</p>
        <h2 className="mt-2 text-2xl font-bold">급여 내역을 숨겨도 내용과 위치, 버전은 따로 확인해야 한다</h2>
        <MemoryPropertyViz />
        <p>
          수당을 반영하기 전과 후의 급여 내역은 모두 정상적으로 저장한 값이다. 내역을 읽지 못하게 하는 성질을 <strong>기밀성</strong>, 허가받지 않은 변경을 가려내거나 차단하는 성질을 <strong>무결성</strong>이라고 한다. 이전 값과 현재 값을 가려내려면 <strong>최신성</strong>도 확인해야 한다.
        </p>
        <p>
          메모리 암호화에 물리 주소나 키 식별자로 만든 조정값(tweak)을 쓰는 설계가 있다. 같은 평문 블록이라도 저장하는 위치에 따라 암호문이 달라지게 하려는 것이다. 아래 식은 XEX 계열의 원리를 단순화한 모형이다.
        </p>
        <ExplainedFormula
          question="같은 평문 블록을 주소 a와 b에 쓸 때 암호문이 달라지는 이유는 무엇일까?"
          idea={<>평문에 주소별 조정값을 섞은 중간값을 X라고 하자. X를 암호화한 결과에 같은 조정값을 다시 섞는다. 키와 평문이 같아도 위치의 차이가 결과에 반영된다.</>}
          formula={String.raw`C_a=E_K\!\left(P\oplus T(a)\right)\oplus T(a)`}
          mobileFormula={String.raw`\begin{aligned}X&=P\oplus T(a)\\C_a&=E_K(X)\oplus T(a)\end{aligned}`}
          annotatedFormula={String.raw`C_a=\underbrace{E_K}_{\text{키 K로 암호화}}\!\left(\underbrace{P\oplus T(a)}_{\text{입력에 조정값 반영}}\right)\underbrace{\oplus T(a)}_{\text{출력에 다시 반영}}`}
          operations={[
            { expression: String.raw`P\oplus T(a)`, annotation: ["평문 P에 주소 a의 조정값을 섞는다"] },
            { expression: String.raw`E_K`, annotation: ["키 K로 암호화한 뒤 T(a)를 다시 섞는다", "a≠b이면 보통 같은 P도 다른 C가 된다", "이전 암호문인지는 따로 확인한다"] },
          ]}
          terms={[
            { symbol: "P", name: "평문 블록", description: "CPU가 메모리 제어기를 거쳐 다시 쓸 자료다." },
            { symbol: "a", name: "저장 위치", description: "물리 주소 또는 플랫폼이 정한 위치 식별자다." },
            { symbol: "T(a)", name: "주소별 조정값", description: "같은 평문이라도 위치에 따라 암호문이 달라지도록 섞는 값이다." },
            { symbol: "E_K", name: "블록 암호화", description: "TEE나 메모리 보호 영역에 맞게 선택한 비밀 키 K를 쓰는 연산이다." },
            { symbol: "C_a", name: "주소 a의 암호문", description: "DRAM이나 외부 버스에서 보이는 암호문 블록이다." },
          ]}
          assumptions={[
            "SGX, SEV-SNP, TDX의 실제 알고리즘과 전송 형식, 부가 정보의 배치는 각 제조사 규격을 따른다.",
            "키와 조정값의 재사용 규칙, 주소를 표준 형식으로 맞추는 규칙은 해당 플랫폼이 정한 대로 적용한다.",
            "암호화만으로 최신성이나 소유권을 확인하거나 이전 기록의 재사용을 막았다고 판단하지 않는다.",
          ]}
          interpretation="주소 a와 b가 다르면 보통 T(a)와 T(b)가 달라져 같은 P도 다른 암호문이 된다. 암호문과 부가 정보가 모두 이전 기록에 속하는지 확인하려면 무결성과 버전을 따로 검사해야 한다."
        />
        <p>
          제품에 따라 여러 블록의 검증값을 트리로 묶어 무결성을 확인하기도 하고 페이지 소유권과 주소를 함께 검사하기도 한다. 메모리 암호화를 지원한다는 설명만으로 변경이나 재배치, 이전 값의 재사용을 어디까지 막는지 판단할 수 없다.
        </p>
      </section>

      <section id="platform-boundaries" className="space-y-6">
        <p className="text-sm font-semibold text-primary">03 · 플랫폼별 보호 범위</p>
        <h2 className="mt-2 text-2xl font-bold">급여 앱의 일부를 보호할 때와 가상 머신 전체를 보호할 때의 차이</h2>
        <ShortExplainer spec={PLATFORM} />
        <p>
          인클레이브는 프로세스 안에서 분리한 영역이다. 기밀 가상 머신이나 Arm의 렐름처럼 보호 단위가 바뀌면 그 보호를 위해 신뢰해야 하는 하드웨어와 소프트웨어의 범위(TCB)도 달라진다. 아래 세 제품에서는 페이지 관리와 호스트의 역할을 차례로 대조한다.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="bg-muted/50 text-left">
              <tr><th className="p-3">계열</th><th className="p-3">보호 단위</th><th className="p-3">호스트와의 경계</th><th className="p-3">별도로 확인할 항목</th></tr>
            </thead>
            <tbody className="divide-y divide-border text-muted-foreground">
              <tr><td className="p-3">SGX</td><td className="p-3">프로세스 안의 인클레이브 페이지</td><td className="p-3">운영체제가 실행 시간 배정과 페이지 관리에 관여한다.</td><td className="p-3">인클레이브 페이지 캐시(EPC)의 페이지 생성과 제거, 호출 규약(ABI), 부채널</td></tr>
              <tr><td className="p-3">SEV-SNP</td><td className="p-3">기밀 가상 머신</td><td className="p-3">게스트 전용 상태를 호스트의 가상 머신 관리자(VMM)와 분리한다.</td><td className="p-3">역방향 매핑 표(RMP)의 소유권 기록, 공유 페이지와 장치 입출력</td></tr>
              <tr><td className="p-3">TDX</td><td className="p-3">신뢰 도메인(TD) 가상 머신</td><td className="p-3">TDX 모듈이 호스트의 VMM과 TD 사이를 중재한다.</td><td className="p-3">TDX 모듈과 펌웨어 버전, 공유 게스트 물리 주소(GPA), 원격 증명</td></tr>
            </tbody>
          </table>
        </div>
        <div id="paper-amd-sev-snp-abi">
          <CitationBlock source="AMD SEV-SNP Firmware ABI Specification 1.59" citeKey={1} href="https://docs.amd.com/v/u/en-US/56860_PUB_SEV_SNP">
            <p>기밀 가상 머신에서 어떤 페이지가 어느 게스트에 속하는지 확인하려면 펌웨어와 주고받는 요청과 응답의 규약이 필요하다. 이 규격은 SEV-SNP 펌웨어 ABI와 RMP 관련 상태, 게스트 요청과 증명 보고서의 인터페이스를 정의한다.</p>
            <p>여기서는 2026년 8월에 공개된 1.59판을 기준으로 삼는다. 배포 명세에 규격의 판과 CPU, 펌웨어의 조합을 함께 기록한다. <a href="https://docs.amd.com/v/u/en-US/56860_PUB_1.58_SEV_SNP">1.58판</a>을 쓰는 환경에서는 그 판의 정의와 대조한다.</p>
            <p>이 규격에서 확인할 수 있는 범위는 AMD SEV-SNP의 페이지와 게스트 요청, 보고서 인터페이스다. Intel이나 Arm의 메모리 보호 방식과 특정 클라우드 배포의 안전성까지 증명할 수는 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-intel-tdx-docs">
          <CitationBlock source="Intel Trust Domain Extensions documentation" citeKey={2} href="https://www.intel.com/content/www/us/en/developer/tools/trust-domain-extensions/documentation.html">
            <p>TDX가 보호하는 영역을 해석하려면 모듈과 메모리 보호, 측정과 증명 문서의 버전이 서로 맞아야 한다. Intel의 문서 목록에서 아키텍처와 ABI, 보안 지침, 원격 증명 문서를 함께 찾을 수 있다.</p>
            <p>배포 명세에는 선택한 TDX 모듈과 CPU, 펌웨어의 버전을 명시한다. 이 자료는 TDX 규격과 보안 지침의 근거다. 부채널 보호와 서비스의 가용성, 급여 앱이 계산한 값의 정확성은 따로 확인한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="release-gate" className="space-y-6">
        <p className="text-sm font-semibold text-primary">04 · 배포 전 확인</p>
        <h2 className="mt-2 text-2xl font-bold">같은 급여 요청이 다시 오거나 페이지 전환이 멈춰도 기록을 지켜야 한다</h2>
        <ShortExplainer spec={RECOVERY} />
        <p>
          입력의 시작 위치나 길이가 범위를 벗어나면 복사 전에 작업을 멈추고 오류 유형을 남긴다. 전용 복사본이 형식에 맞지 않거나 이미 처리한 순번이면 급여 기록에 추가로 반영한 횟수는 0회여야 한다. 정상 요청은 계산을 끝낸 뒤 한 번만 반영한다.
        </p>
        <p>
          페이지 용도를 바꾸는 도중에 시스템이 멈추면 소유자와 세대, 주소 대응표와 TLB 상태를 확인 기록과 대조한다. 전환을 한 단위로 확정했는지 알 수 없으면 재사용을 보류한다. 이전에 유효했던 자료도 버전과 순번이 맞지 않으면 거부한다.
        </p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">기존 구성과 배포 후보 비교</strong>
          <p>이미지와 펌웨어, 메모리 크기를 같게 둔다. 정상 패킷과 범위 밖의 시작 위치, 전용 포인터 노출 여부, 공유 페이지 변경, 페이지 전환 중단, 이미 쓴 순번을 시험한다.</p>
          <p>허가하지 않은 읽기와 쓰기는 0건이어야 한다. 같은 오류에 같은 결과가 나오는지, 전용 상태의 확정 횟수와 페이지 확인 기록이 맞는지 살핀다. 처리량과 지연 시간의 95백분위수(p95)도 비교한다. 보호 조건이 약해지면 즉시 이전 구성으로 돌아간다.</p>
        </aside>
        <p>
          기초 여섯 문제에서는 공유 영역과 전용 영역, 세 가지 보호 성질, 주소별 조정값, 캐시의 평문과 세 플랫폼의 차이를 짚는다. 심화 네 문제에서는 잘못된 길이와 중단된 전환, 이전 암호문과 중복 요청을 만났을 때 상태 확정과 키 지급을 보류할 조건을 따진다.
        </p>
      </section>
    </article>
  );
}
