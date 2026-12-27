import ShortExplainer from "@/components/viz/ShortExplainer";
import { APPROVAL_ROLES, PERMISSION_STEPS } from "./isms-access-control/viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import IsmsFoundationsViz from "./isms-foundations-viz";
import ReviewReconcileViz from "./isms-access-control/viz/ReviewReconcileViz";
import ZonePathViz from "./isms-access-control/viz/ZonePathViz";

const KISA_GUIDE = "https://www.isms-p.or.kr/ntcn/rcsrm/selectGnrlRcsrmList.do";
const SAFE_MEASURES = "https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000281400&chrClsCd=010201";
const NIST_ZTA = "https://csrc.nist.gov/pubs/sp/800/207/final";

export default function IsmsAccessControl() {
  return (
    <div className="space-y-12">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">배송지를 한 건 확인한 직원이 명단 전체를 받을 수 있을까?</h2>
        <IsmsFoundationsViz mode="access-path" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            고객이 배송 주소를 확인해 달라고 전화했다. 상담원 앨리스는 다중 요소 인증(MFA)을 거쳐 로그인했다. 주문에 적힌 주소 한 건을 읽는 일은 허용됐지만 고객 명단 전체를 파일로 받으려 하자 거절됐다. 같은 계정이어도 어떤 자료에 무슨 일을 요청했는지에 따라 결과가 달라진다.
          </p>
          <p>
            접근 통제는 이 판단을 실제 서비스에 적용하는 과정이다. 먼저 누가 접속했는지 확인하고 접속 상태를 나타내는 세션을 만든다. 요청마다 역할과 업무 목적, 기기와 접속 위치, 승인 시간과 위험 신호를 확인한다. 그 판단에 따라 자료를 보여 주거나 요청을 거절하고 결과를 남긴다. 업무가 끝나면 더는 필요하지 않은 권한을 거둔다.
          </p>
        </div>

        <ContentBoundary article="isms-access-control" />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>같은 역할을 맡아도 허용 범위가 달라진다</h3>
          <p>
            앨리스는 주소를 확인할 수 있어야 하지만 주문과 관계없는 사람의 주소까지 읽을 이유는 없다. 맡은 일을 하는 데 필요한 자료와 동작만 필요한 기간에 허용하는 원칙을 최소 권한이라고 한다.
          </p>
          <p>
            역할 기반 접근 통제(RBAC)는 상담원 같은 역할에 권한을 묶는다. 속성 기반 접근 통제(ABAC)는 자료의 민감도와 회사가 관리하는 기기인지, 지금이 승인된 시간인지 같은 조건을 반영한다. 역할을 바꿀 때마다 예전 권한이 조금씩 쌓일 수 있으므로 사용 내역을 정기적으로 살핀다.
          </p>
        </div>

        <ShortExplainer spec={PERMISSION_STEPS} />
        <ExplainedFormula
          question="한 요청에 실제로 허용할 권한 집합을 어떻게 읽어야 할까?"
          idea="개인에게 직접 준 권한과 역할에서 온 권한을 한데 모은다. 지금 조건에 맞는 권한만 남기고 명시적으로 금지한 작업을 뺀다. 이 식은 금지가 허용에 우선하는 예시에서 권한이 좁아지는 과정을 보여 준다."
          formula={String.raw`P_{\mathrm{eff}}=\bigl(P_{\mathrm{direct}}\cup P_{\mathrm{role}}\bigr)\cap P_{\mathrm{condition}}\setminus P_{\mathrm{deny}}`}
          mobileFormula={String.raw`\begin{gathered}P_{\mathrm{eff}}=\\\bigl(P_{\mathrm{direct}}\cup P_{\mathrm{role}}\bigr)\\{}\cap P_{\mathrm{condition}}\\{}\setminus P_{\mathrm{deny}}\end{gathered}`}
          annotatedFormula={String.raw`P_{\mathrm{eff}}=\underbrace{\bigl(P_{\mathrm{direct}}\cup P_{\mathrm{role}}\bigr)}_{\text{개인과 역할}}\cap \underbrace{P_{\mathrm{condition}}}_{\text{현재 조건}}\setminus \underbrace{P_{\mathrm{deny}}}_{\text{금지 작업}}`}
          operations={[
            { expression: String.raw`\bigl(P_{\mathrm{direct}}\cup P_{\mathrm{role}}\bigr)`, annotation: ["직접 받은 권한에 역할의 권한을 더한다", "두 곳에 다 있어도 한 번만 센다", "주소 조회와 명단 내보내기"] },
            { expression: String.raw`\cap P_{\mathrm{condition}}`, annotation: ["이번 요청이 충족한 조건을 적용한다", "승인한 시간에 읽기만 허용한다"] },
            { expression: String.raw`\setminus P_{\mathrm{deny}}`, annotation: ["금지한 작업을 제외한다", "내보내기는 금지하고 조회만 남긴다"] },
          ]}
          terms={[
            { symbol: "P_{\\mathrm{direct}}", name: "직접 권한", description: "사용자나 프로그램에 직접 허용한 대상과 동작의 쌍이다." },
            { symbol: "P_{\\mathrm{role}}", name: "역할 권한", description: "상담원이나 DB 운영자 같은 역할을 맡을 때 받는 권한이다." },
            { symbol: "P_{\\mathrm{condition}}", name: "조건을 충족한 범위", description: "승인 요청서와 기기, 시간과 접속망 조건을 모두 만족할 때 쓸 수 있는 권한이다." },
            { symbol: "P_{\\mathrm{deny}}", name: "금지한 작업", description: "민감한 자료 내보내기나 운영 DB 구조 변경처럼 명시적으로 막는 작업이다." },
            { symbol: "P_{\\mathrm{eff}}", name: "실효 권한", description: "현재 세션에서 서비스가 이 요청에 실제로 허용할 권한이다." },
          ]}
          assumptions={[
            "규칙의 우선순위와 상위 자원의 권한을 물려받는 방식, 허용 규칙이 없을 때의 처리는 제품에 따라 달라진다. 실제 사용하는 정책으로 시험한다.",
            "역할 이름이 같아도 권한은 조직과 환경에 따라 다를 수 있다. 판정한 조직과 환경, 적용한 정책의 판본을 기록한다.",
          ]}
          interpretation="상담원 역할에 조회(customer:read)와 내보내기(customer:export)가 모두 있다. 이번 접속에서 읽기만 허용하고 내보내기를 명시적으로 금지하면 실제 남는 권한은 조회 하나다."
        />
        <ShortExplainer spec={APPROVAL_ROLES} />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            권한을 신청한 사람이 직접 승인할 수 있다면 한 사람의 판단으로 절차가 끝난다. 위험한 일을 여러 사람이 나누어 맡는 원칙을 직무 분리라고 한다. 코드 작성과 운영 환경 배포, 출금 요청과 지갑 서명도 이렇게 구분할 수 있다.
          </p>
          <p>
            인원이 적어 역할을 모두 나누기 어렵다면 금액 한도를 두고 기록을 쉽게 바꿀 수 없게 보관한다. 작업에 참여하지 않은 사람이 나중에 내역을 확인한다. 평소에는 개인 계정을 쓴다. 비상 계정이 필요하면 보관소에서 누가 꺼냈는지 남기고 다중 요소 인증, 짧은 사용 기한, 접속 녹화와 사후 검토를 적용한다.
          </p>
        </div>

        <div id="paper-isms-access-guide" className="scroll-mt-24">
          <CitationBlock citeKey={1} source="KISA ISMS-P 인증기준 안내서 · 접근통제" href={KISA_GUIDE}>
            KISA의 2023년 11월 안내서는 2.5에서 인증과 권한 관리, 2.6에서 접근 통제를 다룬다.
            네트워크와 시스템, 애플리케이션마다 확인하는 사항과 결함 사례, 증빙 자료의 예를 제시한다.
            어떤 방식으로 망을 나누고 언제 점검할지는 현행 규정과 조직의 위험 평가를 함께 살펴 정한다.
          </CitationBlock>
        </div>
        <div id="paper-zero-trust" className="scroll-mt-24">
          <CitationBlock citeKey={2} source="NIST SP 800-207 · Zero Trust Architecture" href={NIST_ZTA}>
            미국 NIST SP 800-207은 접속한 위치만으로 사용자나 기기를 신뢰하지 않고 접근하려는 자원마다 정책을 적용하는 설계를 설명한다.
            요청을 판정하는 곳과 그 결정을 적용하는 곳의 역할, 기기와 접속 상태를 관찰하는 이유를 다룬다.
            국내에서 망을 분리할 의무는 따로 확인한다. 이 문서는 특정 제품에 대한 인증을 제공하지 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="network-segmentation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">승인한 기기로 어디까지 연결할 수 있을까?</h2>
        <ZonePathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            상담원이 회사 기기를 쓴다고 해서 그 기기에서 모든 서버까지 연결할 필요는 없다. 인터넷과 직원 업무망, 관리망, 운영 서비스, 데이터베이스, 지갑처럼 맡은 일과 사고의 영향이 다른 구역을 나눈다. 이들 구역 사이에서는 업무에 필요한 연결만 허용한다.
          </p>
          <p>
            어느 구역의 누가 어디로 접속해야 하는지부터 적는다. 통신 방식과 포트, 목적과 책임자, 만료일도 덧붙인다. 기본적으로 연결을 막고 검토를 거친 예외만 허용한다. 양방향으로 연결 여부를 시험하고 통신 기록을 대조해 실제 결과가 승인한 범위와 같은지 확인한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            외부 운영자가 장비를 점검하는 경우를 보자. 다중 요소 인증을 마치고 가상 사설망(VPN)에 접속하면 관리 대상 기기인지 확인한다. 접속을 중개하는 관리 서버를 거쳐 승인한 운영 장비에 정해진 시간 동안만 연결하게 할 수 있다.
          </p>
          <p>
            내부 기기도 감염될 수 있다. 허용한 암호화 통신이나 클라우드 관리 기능, 서비스 계정으로 이뤄지는 작업은 망을 나눈 것만으로 판단하기 어렵다. 그래서 요청한 프로그램을 식별하고 애플리케이션에서 작업 권한을 확인하며 기기의 이상 징후도 살핀다.
          </p>

          <h3>연결을 허용한 뒤에도 기한을 확인한다</h3>
          <ol>
            <li>출발지와 목적지, 포트, 업무 목적, 자료의 민감도, 담당자와 만료일을 적는다.</li>
            <li>보안 책임자가 더 좁게 허용할 방법이 있는지, 기존 규칙과 중복되는지 살펴 승인한다.</li>
            <li>바꾼 규칙을 시험 환경에서 확인한다. 운영 환경에 적용한 내역과 이전 설정으로 되돌린 내역을 남긴다.</li>
            <li>적용 횟수를 자산 목록과 대조하고 책임자에게 필요성을 묻는다. 쓰지 않거나 다른 규칙에 가려지거나 만료된 규칙을 없앤다.</li>
          </ol>
        </div>
      </section>

      <section id="db-access-control" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">누가 어떤 자료를 몇 건 읽었을까?</h2>
        <ReviewReconcileViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            데이터베이스(DB)에 연결된 뒤에도 조회와 수정, 구조 변경, 권한 부여를 각각 허용할지 정한다. 사람은 개인 계정으로 승인된 중계 장치를 거친다. 애플리케이션에는 용도별 서비스 계정을 발급하고 인증 정보를 주기적으로 교체한다. 작업 대상은 스키마부터 표와 열, 행, 저장 프로시저까지 좁힐 수 있다.
          </p>
          <p>
            운영 자료를 바꾸거나 대량으로 내보내려면 작업 요청서를 남기고 두 사람의 승인을 받아 필요한 동안만 권한을 준다. DB 관리자가 감사 기록까지 지울 수 있다면 기록을 별도 저장소에 보관하고 관리 권한도 다른 사람에게 맡긴다.
          </p>
          <p>
            상담원 한 명이 주문 한 건을 조회했는지 확인하려면 실제 작업한 사람과 인증을 받은 계정을 모두 알아야 한다. 접속 출발지와 거친 중계 서버, 요청 번호와 세션 번호를 연결한다. 어떤 질의를 어느 표에 실행했는지, 결과가 몇 행이었는지, 처리 시각과 적용한 정책의 판본도 남긴다.
          </p>
          <p>
            질의문 자체에 개인정보나 비밀값이 섞일 수 있다. 민감한 부분은 가리고 기록을 읽을 사람을 제한한다. 장비 시각과 기록 변조 방지 조치, 보관 기간과 경보 담당자를 확인한다. 대량 조회나 심야의 DB 구조 변경 사례를 골라 경보를 분류한 뒤 담당자가 처리하고 종결한 기록까지 따라간다.
          </p>
          <h3>인사 명부와 권한 목록을 대조한다</h3>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            인사 명부와 계정 관리 시스템의 권한 목록, DB의 권한 목록, 관리자 접속 도구의 기록을 같은 시점으로 맞춘다. 주인이 없는 계정과 공용 계정, 오래 쓰지 않은 계정을 찾는다. 개인에게 직접 준 권한, 함께 가지면 안 되는 역할, 기한이 지난 권한도 확인한다.
          </p>
          <p>
            관리자가 검토할 때는 실제로 열 수 있는 자료와 허용된 동작, 최근 사용 내역과 민감도를 같이 본다. 검토 결정과 권한을 바꾸거나 거둔 결과를 따로 남긴다. 국내 개인정보 보호 기준은 업무에 필요한 최소 권한과 지체 없는 변경·말소, 관련 내역의 3년 이상 보관을 요구한다. 정당한 사유 없이 계정을 공유해서도 안 된다.
          </p>
        </div>

        <div id="paper-personal-data-access" className="scroll-mt-24">
          <CitationBlock citeKey={3} source="개인정보의 안전성 확보조치 기준 · 제2026-9호" href={SAFE_MEASURES}>
            개인정보처리시스템에 적용되는 기준이다. 2026년 7월 1일 시행한 제5조에서는 최소 권한과 권한 변경 및 말소, 개인별 계정과 안전한 인증 수단을 다룬다.
            권한을 부여하거나 바꾸거나 말소한 내역은 3년 이상 보관한다. 다른 심사 자료에 어떤 보관 기간을 적용할지는 각각 확인한다.
            외부에서 들어오는 불법 접근을 막는 조치는 별도의 접근 통제 조항에서 확인한다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
