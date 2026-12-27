import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { REVOKE_ACCESS } from "./isms-overview/viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import IsmsFoundationsViz from "./isms-foundations-viz";
import RemediationReachViz from "./isms-overview/viz/RemediationReachViz";
import RiskMatrixViz from "./isms-overview/viz/RiskMatrixViz";
import ScopeBoundaryViz from "./isms-overview/viz/ScopeBoundaryViz";

const KISA_GUIDE =
  "https://www.isms-p.or.kr/ntcn/rcsrm/selectGnrlRcsrmList.do";
const KISA_TARGET =
  "https://www.isms-p.or.kr/cert/aply/selectCertTrgtDetail.do";
const NETWORK_ACT =
  "https://law.go.kr/LSW/lsLawLinkInfo.do?chrClsCd=010202&lsJoLnkSeq=900628579";

export default function IsmsOverview() {
  return (
    <div className="space-y-12">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">퇴사자의 권한을 어느 시스템까지 확인할까?</h2>
        <IsmsFoundationsViz mode="management-loop" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            어제 퇴사한 직원이 오늘도 자료실에 들어갈 수 있을까? 방화벽을 설치하고 다중 인증(MFA)을 켠 회사도 퇴사 소식이 자료실까지 닿지 않으면 권한을 제때 거두기 어렵다. 담당자가 어떤 위험을 발견했고 누가 설정 변경과 예외를 승인했는지, 실제로 접근을 막았는지 차례로 따라가 보자.
          </p>
          <p>
            정보보호 관리체계(ISMS) 인증에서는 조직이 정한 범위에서 관리적·기술적·물리적 보호조치를 어떻게 수립하고 운영하는지 확인한다. ISMS-P는 개인정보를 처리하는 각 단계와 정보주체의 권리 보호도 함께 본다. 여기서는 <strong>한 사람의 퇴사 기록</strong>으로 범위를 정하고 위험에 맞는 보호대책을 세운 뒤, 운영 기록을 심사하고 빠진 조치를 보완하는 과정을 살핀다. 제품별 운영 방법은 뒤의 실전 가이드에서 다룬다.
          </p>
        </div>

        <div className="not-prose my-6 grid gap-4 rounded-xl border border-border/80 p-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-bold text-primary">관할·확인일</p>
            <p className="mt-2 text-sm leading-6">대한민국 · 법령 2026-12-28 확인</p>
          </div>
          <div>
            <p className="text-xs font-bold text-primary">적용 판단</p>
            <p className="mt-2 text-sm leading-6">
            정보통신망법 제47조와 시행령 제49조, 업종별로 적용되는 법령을 대조한다.
          </p>
          </div>
          <div>
            <p className="text-xs font-bold text-primary">적용 범위</p>
            <p className="mt-2 text-sm leading-6">
            학습용 해설이다. 개별 사업자에 관한 법률 검토와 심사 의견은 별도로 받아야 한다.
          </p>
          </div>
        </div>

        <ContentBoundary article="isms-overview" />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>어떤 조직이 인증을 받아야 할까?</h3>
          <p>
            정보통신망법상 의무대상자는 ISMS와 ISMS-P 중에서 선택할 수 있다. 제47조 제2항은 주요정보통신서비스 제공자와 집적정보통신시설 사업자 등을 규정한다. ISP나 IDC를 운영한다면 해당 사업이 법에서 정한 유형에 속하는지 살핀다. 매출이나 이용자 수로 판단하는 경우에는 <a href="https://www.law.go.kr/LSW/lsInfoR.do?ancYnChk=0&chrClsCd=010202&efYd=20261002&lsiSeq=290483">시행령 제49조 제2항</a>도 함께 읽어야 한다.
          </p>
          <p>
            예를 들어 전년도 매출액이나 세입이 1,500억 원 이상인 상급종합병원과 일정 요건을 갖춘 학교가 있다. 학교는 직전 연도 12월 31일 재학생이 1만 명 이상인지도 따진다. 정보통신서비스 부문 전년도 매출액이 100억 원 이상이거나 전년도 하루 평균 이용자가 100만 명 이상인 경우는 각각 별도 요건이다. 이 두 기준에는 전자금융거래법상 금융회사 예외가 있다. 적용 법인과 서비스, 사업연도와 매출 산정 범위, 통지 내용을 확인한다. 의무대상에 들지 않아도 자율 신청할 수 있다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이제 심사를 받을 서비스가 어디까지 이어지는지 그려 본다. 인증범위(scope)에는 그 서비스를 운영하는 조직과 사람, 애플리케이션, 서버, 네트워크와 데이터가 들어간다. 같은 회사의 다른 업무는 서비스와 맺은 관계에 따라 범위가 달라질 수 있다.
          </p>
          <p>
            자료실이 클라우드에 있고 계정 관리는 외부에 맡겼다면 사무실과 인터넷 데이터센터(IDC), 클라우드의 위치와 수탁자가 맡은 일까지 확인한다. 범위 밖에 둔 시스템이 로그인이나 배포, 결제, 백업에 관여한다면 연결 관계를 밝히고 왜 제외했는지 설명한다.
          </p>
        </div>

        <ScopeBoundaryViz />

        <div id="paper-isms-legal-basis" className="scroll-mt-24">
          <CitationBlock citeKey={1} source="정보통신망법 제47조 · 2026-10-02 시행" href={NETWORK_ACT}>
            정보통신망법 제47조에서 의무를 지는 사업자의 유형과 관리적·기술적·물리적 보호대책의 근거를 찾는다. 대한민국에서 서비스를 제공하는 사업자가 어느 요건에 해당하는지는 시행령과 함께 판단한다. 유효기간 3년과 연 1회 이상 사후관리 의무가 있어도 개별 통제의 효과나 사고 예방을 보장할 수는 없다.
          </CitationBlock>
        </div>
        <div id="paper-isms-target" className="scroll-mt-24">
          <CitationBlock citeKey={2} source="KISA ISMS-P 누리집 · 인증대상" href={KISA_TARGET}>
            KISA가 의무대상과 자율 신청을 나누어 설명한 자료다. ISP·IDC, 이용자 수와 매출액 기준, 처음 의무대상이 된 경우의 취득 시점을 살필 때 참고한다. 2026-12-28에 확인한 안내와 시행령을 대조하고, 법인별로 산정한 금액과 인원, 적용 예외를 다시 확인해야 한다.
          </CitationBlock>
        </div>
        <div id="paper-isms-guide" className="scroll-mt-24">
          <CitationBlock citeKey={3} source="KISA ISMS-P 인증기준 안내서 · 2023.11" href={KISA_GUIDE}>
            2023.11 안내서에서 관리체계 수립·운영과 보호대책, 개인정보 처리 단계별 확인사항을 찾는다. 결함 사례와 운영 기록 예시는 준비할 자료를 정하는 데 유용하다. 2026-12-28에 확인한 법령과 고시를 대조하되 실제로 심사받을 때는 그날 적용하는 기준을 다시 확인한다. 예시 문서를 그대로 제출해도 운영 결과를 설명하지 못하면 적합성을 판단하기 어렵다.
          </CitationBlock>
        </div>
      </section>

      <section id="asset-risk" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">남은 권한 때문에 어떤 일이 생길 수 있을까?</h2>
        <RiskMatrixViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            고객 로그인 서비스를 예로 들면 사용자 데이터와 인증 API, 계정 데이터베이스(DB), 암호화 키가 필요하다. 배포 과정과 운영자, 클라우드 계정, 공급자 계약과 복구 절차도 살핀다. 각 정보자산을 누가 관리하는지, 어디서 무슨 정보를 처리하는지 적는다. 그 자산이 의존하는 대상과 그 자산을 쓰는 서비스, 변경·폐기 상태를 함께 적으면 빠진 곳을 찾기 쉽다.
          </p>
          <p>
            퇴직자의 가상사설망(VPN) 계정을 제때 회수하지 못했다고 하자. 계정에 자료실과 고객 DB를 조회할 권한이 남았다면 외부에서도 개인정보가 노출될 수 있다. 이처럼 어떤 사건이 어떤 빈틈을 거쳐 어느 자산에 영향을 주는지 적는다. 그러면 합의한 회수 기한(SLA), 다중 인증, 접속 경로, DB 권한과 로그 검토 중 어디를 바꿔야 하는지 드러난다.
          </p>
        </div>

        <ExplainedFormula
          question="서로 다른 위험 시나리오의 처리 우선순위를 어떻게 일관되게 정할까?"
          idea="같은 등급표에서 발생 가능성과 업무 영향을 따로 판단하고 두 등급을 곱한다. 이 수치는 조직이 처리 순서를 정하려고 매긴 점수다. 같은 점수가 나온 경우의 차이와 수용 기준은 따로 검토한다."
          formula={String.raw`R_i=L_i\times I_i`}
          mobileFormula={String.raw`R_i=L_i\times I_i`}
          annotatedFormula={String.raw`\underbrace{R_i}_{\text{우선순위 점수}}=\underbrace{L_i}_{\text{발생가능성 등급}}\times \underbrace{I_i}_{\text{업무 영향 등급}}`}
          operations={[
  { expression: String.raw`L_i\times I_i`, annotation: ["같은 기준으로 정한 두 등급을","곱해 처리 순서를 가늠한다","퇴직 계정 악용 L=3 × 대량조회 I=4 = 12"] },
]}
          terms={[
            { symbol: "i", name: "위험 시나리오", description: "자산·위협·취약점·영향이 연결된 하나의 평가 단위다." },
            { symbol: "L_i", name: "발생가능성 등급", description: "예를 들어 위험에 노출된 정도와 사건 빈도, 통제 상태를 근거로 1~5등급을 매긴다." },
            { symbol: "I_i", name: "영향 등급", description: "기밀성·무결성·가용성이 얼마나 훼손되는지, 법규 준수와 고객, 재무에 어떤 영향이 생기는지 평가한다." },
            { symbol: "R_i", name: "고유위험 점수", description: "보완책을 적용하기 전의 점수로 처리 순서를 가늠한다." },
          ]}
          assumptions={[
            "2등급이 1등급보다 실제로 두 배 위험하다는 뜻은 아니다. 평가표를 고칠 때마다 그 버전과 판단 근거를 남긴다.",
            "드물어도 피해가 치명적인 사건과 법정 필수조치, 연쇄위험은 점수가 낮아도 따로 심사한다.",
          ]}
          interpretation="퇴직자 계정이 악용될 가능성 L=3과 개인정보 대량 조회의 영향 I=4를 곱하면 R=12다. 통제 뒤 발생 가능성을 1로 낮게 평가하면 잔여위험은 4다. 회수한 계정 표본과 접속 차단 시험, 로그를 확인한 뒤에만 새 등급을 매긴다."
        />


        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>통제 뒤에 남은 위험은 누가 맡을까?</h3>
          <p>
            위험을 피할지, 줄일지, 다른 주체와 나눌지, 남은 위험을 받아들일지 정한다. 이를 회피·감소·전가·수용이라고 부른다. 통제 담당자와 적용 위치, 기한, 검증 방법, 예상 잔여위험을 적고 실제 운영 결과를 보며 다시 평가한다.
          </p>
          <p>
            위험을 수용할 권한이 있는 사람이 그 이유와 만료일, 계속 감시할 조건을 기록한다. 범위가 달라지거나 사고가 났을 때, 중대한 취약점이 발견되거나 법령이 바뀌었을 때는 다음 정기 평가 전에도 결정을 다시 살핀다.
          </p>
        </div>
      </section>

      <section id="protection-measures" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">자료실이 열람을 거절했는지 확인한다</h2>
        <ShortExplainer spec={REVOKE_ACCESS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            퇴사 당일에 권한을 회수한다는 규정이 있다. 담당자가 작업을 승인하고 계정과 권한을 관리하는 시스템(IAM)에서 실제 설정을 바꿨는지 확인한다. 단말기와 네트워크, 애플리케이션, 데이터베이스, 물리적 출입구에서도 같은 규칙에 따라 요청을 허용하거나 차단해야 한다.
          </p>
          <p>
            작업 요청 번호로 승인 내역, 실행 로그와 담당자의 검토 기록을 찾는다. 그 기록에서 권한을 바꾼 시각을 읽고 실제로 열람을 거절한 결과와 대조하면 규정이 어디까지 작동했는지 알 수 있다.
          </p>
          <h3>같은 위험에 세 가지 대책을 세운다</h3>
          <ul>
            <li><strong>관리적 통제</strong>에서는 책임자와 승인 절차, 교육, 외부자 계약, 변경과 예외 처리 방법을 정한다.</li>
            <li><strong>기술적 통제</strong>에서는 인증과 권한 설정, 암호화, 로그 기록, 백업과 취약점 관리로 규칙을 적용한다.</li>
            <li><strong>물리적 통제</strong>에서는 시설 출입과 장비 반출, 환경 장애와 저장 매체 폐기를 관리한다.</li>
          </ul>
          <p>
            서버실 출입카드로는 여러 사람이 같은 관리자 비밀번호를 쓰는 문제를 해결하기 어렵다. 역할에 따라 권한을 나누는 RBAC를 적용해도 백업 매체를 들고 나가는 일까지 막기는 어렵다. 같은 위험을 예방하고 탐지하고 대응하고 복구하는 여러 단계에서 어떤 대책이 작동하는지 확인한다. 통제 개수만 세면 이 빈틈을 놓친다.
          </p>
        </div>

        <div className="not-prose my-8 overflow-x-auto">
          <table className="w-full min-w-[680px] border-y border-border text-sm">
            <thead><tr className="border-b border-border text-left text-xs text-muted-foreground"><th className="px-3 py-3">통제 질문</th><th className="px-3 py-3">구현 증거</th><th className="px-3 py-3">운영 증거</th><th className="px-3 py-3">효과 검증</th></tr></thead>
            <tbody>
              <tr className="border-b border-border"><td className="px-3 py-4 font-medium">퇴직자의 접근이 끝났는가?</td><td className="px-3 py-4">인사·계정 연동과 회수 기한</td><td className="px-3 py-4">회수 요청과 토큰 폐기 내역</td><td className="px-3 py-4">전체 명단 대조와 접속 거절 확인</td></tr>
              <tr><td className="px-3 py-4 font-medium">DB 조회가 업무 목적에 맞는가?</td><td className="px-3 py-4">역할별 권한표와 조회 경로</td><td className="px-3 py-4">승인한 접속과 조회 기록</td><td className="px-3 py-4">이상 조회 표본과 담당자의 재확인</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="audit-remediation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">처음 뽑은 표본에서 누락을 찾았다면</h2>
        <RemediationReachViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            심사 범위와 운영 기간을 정하고 각 요구사항의 담당자에게서 기록 원본을 찾는다. 심사원은 해당 기간의 전체 계정에서 표본을 골라 승인과 변경, 회수 기록을 대조한다. 설정이 실제 차단 결과와 맞는지, 로그의 시각과 보관 상태도 확인한다. 제출한 화면과 원본이 다르면 다른 사람이 같은 판단을 재현하기 어렵다.
          </p>
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            계정 하나에 권한이 남아 있다. 우선 그 권한을 거둔 뒤 어떤 요구사항을 지키지 못했는지, 작업이 어디서 멈췄는지 확인한다. 근본 원인이 인사 시스템의 퇴사 알림 누락이라면 같은 기간에 그 경로를 거친 자산과 계정을 찾는다. 그동안 쓸 보완책과 원인을 없애는 수정, 재발 방지책을 정한다.
          </p>
          <p>
            퇴직자 6명 중 3명을 먼저 확인해 1명의 계정에서 문제를 발견했다고 하자. 보완 뒤 처음 3명의 계정을 다시 보고, 추가 3명은 계정과 API 키, VPN 인증서까지 확인했다. 여섯 명 모두의 계정을 확인해도 앞의 세 명에게 발급한 키와 인증서는 아직 남는다. 이 수단까지 대조한 다음에야 여섯 명의 접근 수단을 모두 확인했다고 말할 수 있다. 누가 언제 조치를 마쳤는지, 누가 다시 검사했는지, 남은 위험은 무엇인지 기록한 뒤 결함을 종결한다.
          </p>
        </div>


        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            인증 유효기간은 3년이다. 법은 연 1회 이상 현장심사와 서면심사를 병행해 사후관리를 하도록 정한다. 인증 결과를 읽을 때에는 어느 범위와 시점에 어떤 표본으로 관리체계의 적합성을 확인했는지 함께 본다. 그 뒤의 변경과 범위 밖 서비스, 미처 발견하지 못한 취약점과 침해 가능성은 운영 중에 계속 살펴야 한다.
          </p>
          <h3>다음 글에서 무엇을 확장할까?</h3>
          <p>
            정한 범위와 위험등록부에서 한 건을 골라 <Link to="/cs/isms-aml/isms-audit-checklist">현장심사</Link>에서 표본을 뽑고 <Link to="/cs/isms-aml/isms-practical-guide">실전 가이드</Link>에서 원본 기록을 찾는다. 계정이 DB를 조회하기까지의 과정은 <Link to="/cs/isms-aml/isms-auth-management">인증과 계정 관리</Link>와 <Link to="/cs/isms-aml/isms-access-control">접근통제</Link>에서 더 자세히 다룬다.
          </p>
        </div>
      </section>
    </div>
  );
}
