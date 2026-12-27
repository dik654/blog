import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import IsmsFoundationsViz from "./isms-foundations-viz";
import DbAccessTraceViz from "./isms-practical-guide/viz/DbAccessTraceViz";
import LeaverCoverageViz from "./isms-practical-guide/viz/LeaverCoverageViz";
import WithdrawalTraceViz from "./isms-practical-guide/viz/WithdrawalTraceViz";
import { CREDENTIAL_CHANGE, RELEASE_RECORD } from "./isms-practical-guide/viz/sectionHeads.shorts";

const KISA_GUIDE = "https://www.isms-p.or.kr/ntcn/rcsrm/selectGnrlRcsrmList.do";
const VASP_REPORTING = "https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=167095";
const DIFFERENTIATION = "https://www.law.go.kr/LSW/lsInfoR.do?ancYnChk=0&chrClsCd=010202&efYd=20261002&lsiSeq=290483";
const SAFE_MEASURES = "https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000281400&chrClsCd=010201";

export default function IsmsPracticalGuide() {
  return (
    <div className="space-y-12">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">출금 요청 한 건이 누구의 손을 거칠까?</h2>
        <IsmsFoundationsViz mode="evidence-chain" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            고객이 가상자산 열 개를 출금해 달라고 했다. 다음 날 고객센터에 전화가 왔다.
            “누가 이 출금을 승인했나요?” 담당자는 출금 번호로 고객이 본인임을 확인한 기록과
            관리자의 승인 내역을 찾았다. 그런데 지갑에서 처리한 거래가 어느 요청에 해당하는지 알 수 없다.
            이 상태로는 고객이 신청한 대로 처리했는지 설명하기 어렵다.
          </p>
          <p>
            이 사례에서 가상자산사업자(VASP)가 정보보호 관리체계(ISMS)를 점검하는 과정을 따라간다.
            고객 인증, 출금 처리 프로그램의 접근 권한, 회계 원장, 이상거래 판단, 지갑 승인까지
            같은 요청을 따라갈 수 있어야 한다. 여기에 프로그램을 바꾼 이력과 사고가 났을 때
            조치한 기록도 붙인다. 출금 수량과 사례는 설명을 위해 정했다.
          </p>
        </div>
        <ContentBoundary article="isms-practical-guide" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>어디까지 살피고 누가 책임질까?</h3>
          <p>
            거래와 보관, 이전 가운데 사업자가 실제로 제공하는 업무를 표시한다.
            고객과 관리자가 쓰는 화면에서 시작해 데이터가 지나가는 API와 데이터베이스(DB),
            지갑의 서명 키까지 선을 잇는다. 클라우드와 데이터센터, 외부 수탁사에 맡긴 부분도 표시한다.
            각 단계마다 개발팀과 운영팀 중 누가 어떤 일을 맡는지, 담당자가 자리를 비우면 누가 대신하는지 정한다.
          </p>
          <p>
            대한민국에서 가상자산사업자로 신고할 때에는 정보보호 관리체계 인증에 관한 자료가 필요하다.
            <a href={DIFFERENTIATION}>정보통신망법 시행령 제55조의7 제2항 제3호</a>는
            가상자산사업자를 인증 기준과 절차의 완화 대상에서 제외한다.
            신고 유형별 서류와 인증범위는 각각 확인한다. 이 글에서 국내 법령과 고시를 확인한 날은 2026년 12월 28일이다.
          </p>
        </div>
        <div id="paper-vasp-reporting" className="scroll-mt-24">
          <CitationBlock citeKey={1} source="특정금융정보법 시행령 제10조의11 · 가상자산사업자의 신고" href={VASP_REPORTING}>
            금융정보분석원에 신고할 때 어떤 서류를 첨부해야 하는지 정한 조문이다.
            인증 자료를 제출하더라도 신고 수리 여부는 별도 심사를 거친다.
            자금세탁 방지와 고객 자산 보호에 필요한 조치도 따로 확인해야 한다.
          </CitationBlock>
        </div>
        <div id="paper-isms-practice-guide" className="scroll-mt-24">
          <CitationBlock citeKey={2} source="KISA · ISMS-P 인증기준 안내서 2023.11" href={KISA_GUIDE}>
            한국인터넷진흥원(KISA)의 자료실에서 인증기준별 확인사항과 결함 사례, 증거자료의 예를 찾을 수 있다.
            안내서의 예를 실제 업무와 비교해 빠진 절차를 찾는다. 같은 제품이나 문서 양식을 쓸 의무가 생기는 것은 아니다.
            적용할 기준은 심사 시점의 법령과 공지, 조직의 위험 평가를 함께 보고 정한다.
          </CitationBlock>
        </div>
      </section>

      <section id="crypto-auth" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">담당자가 인증 기기를 잃어버리면 누가 권한을 되돌려 줄까?</h2>
        <ShortExplainer spec={CREDENTIAL_CHANGE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            출금 승인자의 인증 기기를 교체한 날을 골라 본다. 누가 본인임을 확인했고 누가 새 기기를 등록했을까?
            관리 권한이 크거나 지갑 서명을 맡은 사람에게는 피싱에 강한 다중 인증을 우선 검토한다.
            계정을 복구할 때도 평소와 동등하게 신원을 확인해야 한다.
          </p>
          <h3>예전 계정은 언제 새 저장 방식으로 옮길까?</h3>
          <p>
            비밀번호를 확인할 때는 원문을 복원할 필요가 없다. 계정마다 다른 임의의 값인 소금값(salt)을 넣고
            계산에 드는 비용을 조정할 수 있는 비밀번호 해시 함수를 쓴다.
            bcrypt, scrypt, Argon2id 등을 검토할 때는 서비스 환경에서 계산에 드는 자원과
            로그인 지연을 함께 측정한다. 비밀번호 원문을 로그나 이용 분석 자료에 남기지 않는다.
          </p>
          <p>
            저장 기록에 사용한 알고리즘과 설정값, 소금값, 버전을 남겨 두면 바꿔야 할 계정을 찾을 수 있다.
            예전 방식으로 저장한 값은 정상 로그인 직후 새 설정으로 다시 계산한다.
            기한까지 접속하지 않은 계정에는 본인 확인을 거쳐 재설정을 요구하고 남은 계정 수를 기록한다.
            <a href="https://pages.nist.gov/800-63-4/sp800-63b.html">미국 국립표준기술연구소의 인증 지침</a>에서
            비밀번호 저장과 설정 이전에 관한 설명을 볼 수 있다.
          </p>
          <h3>고객 자료를 암호화하는 키는 어디에 있을까?</h3>
          <p>
            고객 자료를 암호화하는 키와 그 키를 보호하는 키를 구분한다.
            환경변수로 키를 전달한다면 누가 값을 넣고 어느 프로그램이 읽는지 확인한다.
            키를 만들고 보관하고 쓰고 교체하고 폐기할 때의 책임자를 기록한다.
            복제본과 백업, 로그, 내려받은 파일에 원문이 노출되는지도 살핀다.
          </p>
        </div>
      </section>

      <section id="access-db" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">원장 조회를 허용했는데 실제로 무엇을 했을까?</h2>
        <DbAccessTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            출금 기록을 조회하려는 운영자는 접속 목적과 대상 DB, 필요한 권한과 사용할 시간을 적어 신청한다.
            중계 서버나 DB 접속 관문에서 개인 계정으로 인증한다. 승인이 끝나면 허용한 시간 동안만 쓸 수 있는
            접속 자격을 발급한다. 신청서에 조회만 허용했다면 내용을 변경한 이력이 없어야 한다.
          </p>
          <p>
            프로그램용 서비스 계정과 사람이 쓰는 계정을 분리한다. 조회와 쓰기, 테이블 구조 변경, 권한 부여를
            각자의 업무에 맞게 나눈다. 오래된 장비에서 관리자 계정을 당장 나누기 어렵다면 별도의 금고에서
            한 번에 한 사람에게만 계정을 빌려준다. 명령을 기록하고 사용 직후 비밀번호를 교체하며 공용 계정을 없앨 일정도 정한다.
          </p>
          <p>
            신청 번호를 출발점으로 실제 접속자의 계정과 접속 위치, 접속을 구분하는 세션 번호,
            대상과 행위, 처리 결과와 시각, 적용한 정책 버전을 찾는다.
            SQL 문장에는 고객의 개인정보가 들어갈 수 있다. 어느 부분을 가릴지, 누가 원문을 볼지,
            기록이 바뀌지 않았는지 어떻게 확인하고 언제 지울지도 정한다.
          </p>
          <p>
            접근제어 제품이 관리하는 경로 밖에서도 같은 기준을 지키는지 확인한다.
            다른 접속 포트와 클라우드 관리 화면, 복제본과 백업에 접근할 때에도 승인과 기록이 남아야 한다.
          </p>
        </div>
      </section>

      <section id="webapp-security" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">시험을 통과한 버전이 출금 서버에도 배포됐을까?</h2>
        <ShortExplainer spec={RELEASE_RECORD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            출금 한도를 볼 수 있는 사람과 바꿀 수 있는 사람이 다르다.
            “조회 담당자가 한도를 변경하려 하면 거절되고 기존 값이 유지된다”처럼
            위험한 상황과 통과 조건을 한 쌍으로 적는다. 코드 검토와 의존성 확인, 비밀정보 노출 검사,
            소스 코드와 실행 중인 앱의 보안 검사를 위험에 따라 빌드와 배포 과정에 둔다.
            필요한 경우 승인된 전문 점검 결과도 검토한다.
          </p>
          <p>
            배포를 보류했다면 어떤 버전에서 무엇을 발견했는지 기록한다.
            심각도를 정한 근거와 조치 담당자, 기한, 예외 승인 내역, 재시험 결과를 붙인다.
            잘못된 경보라고 판단했을 때도 근거가 된 입력 조건과 판단자를 남겨 다른 검토자가 확인할 수 있게 한다.
          </p>
          <p>
            웹 방화벽을 쓰더라도 프로그램에서 입력값과 권한을 확인한다.
            DB에는 매개변수를 분리한 질의를 보내고 필요한 권한만 부여한다.
            브라우저에 표시할 값은 출력 위치에 맞게 인코딩하고 콘텐츠 보안 정책(CSP)도 적용한다.
            빌드 결과물과 프로그램이 실행될 때 설정을 읽는 과정에 비밀정보가 남지 않는지 살핀다.
          </p>
          <p>
            마지막으로 변경 요청과 승인자, 시험 결과, 배포 파일의 요약값을 묶는다.
            서버별로 현재 버전과 문제 발생 시 되돌릴 버전을 적어 두면 수정한 내용이 어디까지 적용됐는지 확인할 수 있다.
          </p>
        </div>
      </section>

      <section id="wallet-ops" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">고객이 승인한 열 개가 그대로 전송됐을까?</h2>
        <WithdrawalTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            열 개를 보내기로 했는데 서명 요청에는 열두 개가 적혔다. 이때는 처리를 멈추고 차이가 생긴 지점을 찾는다.
            출금 번호에서 시작해 고객 인증 결과, 위험 평가와 이상거래탐지시스템(FDS)의 판단,
            승인자, 서명 전 거래의 요약값, 서명 장치가 확인한 내용을 연결한다.
          </p>
          <p>
            각 단계에서 넘긴 값과 받은 값을 같은 형식끼리 대조한다. 금액과 네트워크가 다르거나
            승인한 거래의 요약값이 일치하지 않으면 중단한다. 전송을 마친 뒤에는 네트워크가 부여한 거래 식별자와
            블록체인에서 확인한 결과, 원장 반영 내역을 출금 번호에 연결한다.
            서명 전 거래의 요약값과 전송 후 거래 식별자는 쓰임이 다르다.
          </p>
          <p>
            핫 월렛, 웜 월렛, 콜드 월렛은 각각 어떤 네트워크에 연결되는지 실제 설정으로 확인한다.
            키를 어디에 보관하며 밖으로 꺼낼 수 있는지, 몇 명이 동의해야 서명하는지,
            건별 한도와 일일 한도, 허용 주소 목록은 어떻게 적용하는지 확인한다.
            키 생성과 백업, 분할한 키 조각과 장치의 보관, 교체와 폐기는 담당자와 입회자가 나눠 맡는다.
          </p>
          <p>
            비상시 출금을 중단하고 복구하는 절차도 시험한다.
            긴급 권한은 짧은 시간이 지나면 만료되게 하고 사용 내역을 사후에 검토한다.
            같은 출금 기록을 보더라도 정보보호 관리체계와 자금세탁 방지(AML)에서 확인할 사항은 구분한다.
          </p>
        </div>
      </section>

      <section id="audit-evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">퇴직자 52명 중 두 명의 접근 키가 남았다면?</h2>
        <LeaverCoverageViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 건의 승인 기록에서 담당자를 찾았다. 이제 그 업무를 떠난 사람은 더 이상 출금을 승인할 수 없는지 확인한다.
            먼저 같은 기간에 퇴직한 직원 52명의 명단을 인사팀에서 받는다. 같은 직원 번호와 기준 시각으로
            계정 관리 시스템(IAM), 가상 사설망(VPN), 클라우드, DB의 계정 목록을 대조한다.
            명단과 맞지 않거나 정한 회수 기한을 넘긴 건은 따로 표시한다.
          </p>
          <p>
            표본을 고르고 승인 기록에서 계정 정지, 토큰 폐기, 실제 로그인 거절까지 확인한다.
            전체 52명 중 50명은 모든 시스템에서 권한 회수를 확인했고 두 명은 클라우드 API 키가 남았다고 하자.
            모두에게 적용한 확인 기준과 표본에서 더 자세히 시험한 내용을 나눠 적는다.
          </p>
        </div>
        <ExplainedFormula
          question="같은 기간 퇴직자 중 몇 퍼센트의 권한을 모두 회수했을까?"
          idea="정해 둔 모든 항목을 확인한 사람 수를 전체 퇴직자 수로 나눈다. 전체 수와 미확인 사유도 함께 적어 두면 빠진 사람을 바로 찾을 수 있다."
          formula={String.raw`C=\frac{N_{\mathrm{verified}}}{N_{\mathrm{population}}}\times100\%`}
          annotatedFormula={String.raw`C=\frac{\underbrace{N_{\mathrm{verified}}}_{\text{회수를 확인한 사람}}}{\underbrace{N_{\mathrm{population}}}_{\text{전체 퇴직자}}}\times100\%`}
          operations={[
            { expression: String.raw`N_{\mathrm{verified}}`, annotation: ["정한 기한에 모든 권한을 거둔 사람", "기록을 대조해 확인한 50명"] },
            { expression: String.raw`N_{\mathrm{population}}`, annotation: ["같은 기간에 퇴직한 52명", "50을 52로 나누면 약 96.2%다", "남은 2명은 별도로 조치한다"] },
          ]}
          terms={[
            { symbol: "N_{\\mathrm{population}}", name: "전체 퇴직자 수", description: "인사팀에서 정한 기간과 기준 시각으로 추출한 전체 명단의 인원수다." },
            { symbol: "N_{\\mathrm{verified}}", name: "회수 확인 인원", description: "계정 정지와 토큰 폐기, 회수 기한 등 미리 정한 확인 항목을 모두 충족하고 기록이 있는 사람 수다." },
            { symbol: "C", name: "권한 회수 확인 비율", description: "전체 퇴직자 중 권한을 기한 내에 거둔 사실을 확인한 사람의 비율이다." },
          ]}
          assumptions={[
            "퇴직자 수가 0이면 비율을 계산하지 않는다. 조회하기 쉬운 계정만 골라 분모에 넣지 않는다.",
            "100%라고 해도 앞으로 모든 권한이 제때 회수된다고 보장할 수 없다. 표본의 내용과 예외가 미칠 영향도 살핀다.",
          ]}
          interpretation="50 ÷ 52 × 100은 소수 첫째 자리까지 약 96.2%다. 남은 2명의 키 사용을 막고 누락 원인을 고친 뒤 52명 전체를 다시 확인한다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>다른 사람도 같은 명단을 찾을 수 있을까?</h3>
          <p>
            화면을 촬영할 수 없는 데이터센터라면 현장에서 읽기 전용으로 조회하거나
            심사원이 함께 보는 방법을 협의한다. 반출이 허용된 자료에 한해 승인한 방식으로 내보낸다.
            원본 위치, 조회문과 필터, 추출 시각, 도구 버전, 파일의 요약값을 남긴다.
            작성자와 검토자, 일부 내용을 가린 이유와 보관 기한도 함께 적는다.
          </p>
          <p>
            개인정보처리시스템의 접근 권한을 부여하거나 변경하거나 말소한 기록은 최소 3년간 보관한다.
            다른 자료는 각각 해당 법령과 인증기준, 업무 목적과 위험도에 따라 보관 기간을 정한다.
          </p>
        </div>
        <div id="paper-personal-data-safeguards" className="scroll-mt-24">
          <CitationBlock citeKey={3} source="개인정보의 안전성 확보조치 기준 · 제2026-9호" href={SAFE_MEASURES}>
            제5조는 개인정보처리시스템에 필요한 최소한의 접근 권한을 부여하고 업무가 바뀌면 지체 없이
            권한을 바꾸거나 없애도록 정한다. 제3항의 3년은 그 권한을 부여하고 변경하고 말소한 내역에 적용한다.
            개인별 계정과 안전한 인증 수단에 대한 요건도 함께 확인한다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
