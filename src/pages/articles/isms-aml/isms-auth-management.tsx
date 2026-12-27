import ShortExplainer from "@/components/viz/ShortExplainer";
import { RECOVERY_CHECK, CHANGE_TIMING } from "./isms-auth-management/viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import IsmsFoundationsViz from "./isms-foundations-viz";
import PhishingRelayViz from "./isms-auth-management/viz/PhishingRelayViz";
import SaltViz from "./isms-auth-management/viz/SaltViz";
import LeaverRevocationViz from "./isms-auth-management/viz/LeaverRevocationViz";

const KISA_GUIDE = "https://www.isms-p.or.kr/ntcn/rcsrm/selectGnrlRcsrmList.do";
const SAFE_MEASURES = "https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000281400&chrClsCd=010201";
const NIST_AUTH = "https://pages.nist.gov/800-63-4/sp800-63b.html";

export default function IsmsAuthManagement() {
  return (
    <div className="space-y-12">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">어제까지 보던 고객 주소를 오늘도 볼 수 있을까?</h2>
        <IsmsFoundationsViz mode="identity-lifecycle" />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앨리스(Alice)는 어제까지 고객 상담을 맡았고 오늘 교육팀으로 옮겼다. 출근해서 로그인은 했지만 고객 주소를 내보내려 하자 요청이 거절됐다. 로그인할 때는 등록된 인증 수단을 앨리스가 가지고 있는지 확인한다. 이를 인증이라고 한다. 고객 자료를 내보낼 때는 지금 맡은 일에 그 권한이 있는지 따진다. 이 판단을 인가라고 한다.
          </p>
          <p>
            이 둘의 차이는 퇴사한 날에 더 잘 보인다. 계정을 잠가도 이미 접속해 둔 화면이나 프로그램에 발급한 API 키가 계속 작동할 수 있다. 그래서 계정과 인증 수단, 업무 권한, 접속 상태를 따로 기록하고 인사 기록이 바뀔 때마다 함께 확인한다.
          </p>
          <p>
            등록한 기기를 잃어버리면 누가 교체를 승인할까? 퇴사하면 어느 시스템까지 확인해야 할까? 다중 요소 인증(MFA)부터 계정 복구와 퇴직 처리까지 앨리스의 계정으로 따라가 보자. 국내 심사 기준은 한국인터넷진흥원(KISA) 안내서와 국내 규정에서 확인한다. 미국 국립표준기술연구소(NIST)의 지침은 기술 설계를 비교할 때 쓴다.
          </p>
        </div>

        <ContentBoundary article="isms-auth-management" />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>비밀번호와 보안 질문은 둘 다 기억에 의존한다</h3>
          <p>
            인증 요소는 아는 것, 가진 것, 몸의 특징으로 나뉜다. 비밀번호와 개인 식별 번호(PIN)는 아는 것에 속한다. 인증 키를 보관한 기기나 일회용 비밀번호(OTP) 생성기는 가진 것에 해당한다. 비밀번호에 보안 질문을 더해도 같은 종류를 두 번 확인하므로 다중 요소 인증의 요건을 충족하지 못한다.
          </p>
        </div>
        <div className="not-prose my-8 min-w-0">
          <PhishingRelayViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            비밀번호와 시간에 따라 바뀌는 일회용 번호(TOTP)를 함께 쓰면 두 종류의 요소를 확인한다. 다만 일회용 번호만으로는 입력하는 사이트가 진짜인지 알 수 없다. WebAuthn을 쓰는 FIDO2 인증에서는 인증 결과를 등록한 서비스의 도메인과 연결한다. 이처럼 가짜 사이트에서 인증 정보를 가로채려는 시도를 견디는 성질을 피싱 저항성이라고 한다.
          </p>
          <p>
            관리자 접속과 원격 접속, 지갑의 거래 승인처럼 잘못 허용했을 때 피해가 큰 일에는 더 엄격한 확인 절차를 둔다. 새 기기를 등록하거나 계정을 복구할 때도 마찬가지다. 관리자 계정을 복구할 때 이메일 한 통만으로 본인 확인을 마치면 평소의 인증 수준을 지키기 어렵다.
          </p>
          <p>
            인증 수단을 바꿀 때는 가능하면 기존 수단으로 다시 인증한다. 기존 수단을 잃어버렸다면 별도의 본인 확인 절차를 거친다. 다른 경로로 변경 사실을 알리고, 필요에 따라 대기 시간을 두거나 관리자가 검토한다. 종전 토큰을 폐기한 결과까지 기록한다.
          </p>
        </div>

        <div id="paper-isms-auth-guide" className="scroll-mt-24">
          <CitationBlock citeKey={1} source="KISA ISMS-P 인증기준 안내서 · 인증 및 권한관리" href={KISA_GUIDE}>
            한국인터넷진흥원(KISA)의 2023년 11월 안내서 2.5.1~2.5.4에서 계정과 사용자 식별, 인증과 비밀번호 관리를 다룬다.
            심사 때 확인하는 사항과 결함 사례, 증빙 자료의 예를 볼 수 있다. 대상 업무의 위험과 현행 규정을 따로 살펴 인증 수단과 관리 주기를 정한다.
          </CitationBlock>
        </div>
        <div id="paper-nist-auth" className="scroll-mt-24">
          <CitationBlock citeKey={2} source="NIST SP 800-63B-4 · Authenticator Management" href={NIST_AUTH}>
            미국 NIST SP 800-63B-4는 비밀번호와 일회용 번호, 인증 키를 쓰는 기기의 등록과 복구 기준을 제시한다.
            비밀번호 길이와 차단 목록, 시도 횟수 제한, 계정별로 다른 값을 더해 저장하는 방법과 피싱 저항성에 관한 기술 지침이다.
            국내 법령과 계약, 업종별 의무는 별도로 확인한다.
          </CitationBlock>
        </div>
      </section>

      <section id="password-policy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">비밀번호를 바꿀 때도 본인을 확인한다</h2>
        <ShortExplainer spec={RECOVERY_CHECK} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            로그인 화면에서는 실패 횟수를 제한하고 실패가 거듭될 때 대기 시간을 늘린다. 자동화한 요청도 구별한다. 계정을 영구히 잠가 버리면 정작 본인이 접속할 수 없으므로 위험에 따른 추가 확인과 알림, 복구 절차를 함께 둔다.
          </p>
          <p>
            사용자가 긴 비밀번호를 정할 수 있게 한다. 이미 유출된 값이나 흔히 쓰는 값, 사용자 이름이나 서비스 이름처럼 쉽게 짐작할 수 있는 값은 차단 목록과 대조한다. 비밀번호 관리자를 쓰거나 비밀번호를 붙여 넣을 수도 있게 한다.
          </p>
        </div>
        <div className="not-prose my-8 min-w-0">
          <SaltViz />
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Offline attack은 password DB를 훔친 공격자가 로그인 서버를 거치지 않고 후보를
            계산하는 상황입니다. 계정별 random salt는 같은 password의 hash를 서로 다르게
            만듭니다. Argon2id, scrypt, bcrypt의 memory/time cost는 후보 하나를 계산하는
            비용을 높입니다.
          </p>
          <p>
            저장 기록에는 algorithm, parameter, salt, version을 남깁니다. 실제 운영
            hardware에서 정상 로그인 지연과 peak concurrency를 측정해 서비스가 감당할 수
            있는 cost를 정하고, 장비 성능이 바뀌면 다시 올립니다.
          </p>
        </div>

        <ExplainedFormula
          question="Hash DB가 유출됐을 때 한 계정의 후보를 G개 시험하는 시간이 무엇에 좌우될까?"
          idea="후보 하나를 계산하는 실제 평균 시간에 후보 수를 곱하고 공격자의 유효 병렬 처리량으로 나눕니다. Salt는 여러 계정의 사전계산 재사용을 막지만 한 계정의 약한 password를 강하게 만들지는 않습니다."
          formula={String.raw`T_{\mathrm{guess}}\approx\frac{G\,t_{\mathrm{hash}}}{p_{\mathrm{eff}}}`}
          annotatedFormula={String.raw`T_{\mathrm{guess}}\approx\frac{\underbrace{G\,t_{\mathrm{hash}}}_{\text{후보 전체 계산 시간}}}{\underbrace{p_{\mathrm{eff}}}_{\text{유효 병렬도}}}`}
          operations={[
          { expression: String.raw`G\,t_{\mathrm{hash}}`, annotation: ["시험할 후보 G개 × 후보당 평균 hash 시간", "100만 × 0.2초 = 20만 초"] },
          { expression: String.raw`p_{\mathrm{eff}}`, annotation: ["공격자의 유효 병렬 처리량으로 나눔", "병렬도 100이면 약 2,000초", "흔한 password는 훨씬 앞에서 나옵니다"] },
        ]}
          terms={[
            { symbol: "G", name: "후보 수", description: "공격자가 해당 계정에 대해 시험하는 password guess 개수입니다." },
            { symbol: "t_{\\mathrm{hash}}", name: "후보당 비용", description: "저장된 algorithm·memory/time parameter로 후보 하나를 검증하는 평균 시간입니다." },
            { symbol: "p_{\\mathrm{eff}}", name: "유효 병렬도", description: "공격 hardware와 memory bandwidth가 실제로 동시에 처리할 수 있는 후보 수입니다." },
            { symbol: "T_{\\mathrm{guess}}", name: "근사 공격 시간", description: "정해진 G개 후보를 시험하는 데 드는 wall-clock time의 단순 근사입니다." },
          ]}
          assumptions={[
            "후보 순서와 password 분포가 균일하지 않으므로 실제 약한 password는 평균보다 훨씬 일찍 발견될 수 있습니다.",
            "GPU·ASIC·memory contention과 구현 최적화가 p_eff와 t_hash를 바꾸므로 production parameter를 benchmark합니다.",
          ]}
          interpretation="후보당 0.2초, G=100만, 유효 병렬도 100이면 약 2,000초입니다. 이 숫자는 password가 100만 번째 후보라는 가정의 계산일 뿐입니다. 흔한 password는 초반에 나오므로 blocklist와 충분한 길이가 cost factor만큼 중요합니다."
        />

        <ShortExplainer spec={CHANGE_TIMING} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>언제 비밀번호를 바꿔야 할까?</h3>
          <p>
            미국의 NIST SP 800-63B-4는 사용자에게 비밀번호를 정기적으로 바꾸도록 강제하는 일을 금지한다. 인증 수단이 유출되는 등 침해의 근거가 있을 때는 변경을 요구하도록 정한다. 국내 조직은 적용 법령과 KISA 안내서, 업종별 규정과 계약을 따로 확인한다.
          </p>
          <p>
            예를 들어 90일마다 바꾸는 규칙을 모든 계정에 적용하려면 그 근거부터 확인해야 한다. 계정 종류별로 어떤 근거를 적용했는지, 인증 수단과 유출 탐지 방법은 무엇인지, 어떤 예외를 인정했는지 기록한다. 프로그램이 쓰는 서비스 계정은 별도 저장소에서 관리한다. 유효 기간이 짧은 자격 증명을 발급하고 자동 교체 후에도 연결된 서비스가 동작하는지 시험한다.
          </p>
          <h3>비밀번호를 다시 정한 뒤에는 이전 접속을 끊는다</h3>
          <p>
            비밀번호 재설정용 토큰은 한 번만 쓰고 짧은 시간 안에 만료되게 한다. 웹 주소 기록이나 방문 분석 자료, 이전 페이지를 알려 주는 정보에 계정 식별자와 토큰이 남지 않게 한다. 재설정이 끝나면 기존 세션과 갱신 토큰을 폐기하고 위험한 기기의 등록을 해제한다. 사용자에게는 별도로 알린다.
          </p>
          <p>
            상담 창구에서 관리자 비밀번호를 초기화할 때는 보안 질문 몇 개로 끝내지 않는다. 신청자의 신원을 확인하고 두 사람의 승인을 받아 근거를 기록한다. 확인할 수 없는 요청은 책임자에게 넘긴다.
          </p>
        </div>
      </section>

      <section id="account-lifecycle" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">부서를 옮기거나 퇴사하면 어떤 권한을 거둘까?</h2>
        <LeaverRevocationViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            입사하면 인사 기록이나 협력사 명부에 각자의 계정 번호를 연결한다. 소속 관리자가 요청한 역할과 열람할 자료의 범위, 이용 기간을 검토하고 필요한 권한만 승인한다. 처음 쓸 비밀번호가 이메일에 오래 남지 않도록 하고 본인 확인을 거쳐 인증 수단을 등록한다.
          </p>
          <p>
            공용 계정이 꼭 필요하면 책임자와 사용 목적을 정한다. 누가 보관소에서 자격 증명을 꺼내 어떤 작업을 했는지 추적할 수 있어야 한다. 교체 일정과 폐기일도 따로 관리한다.
          </p>
          <p>
            앨리스가 교육팀으로 옮긴 날에는 교육 자료를 열어 주고 고객 정보 내보내기 권한을 거둔다. 한 사람이 요청과 승인처럼 분리해야 할 일을 함께 맡게 되지 않았는지도 확인한다. 퇴사할 때는 새 로그인을 막고 열려 있는 세션과 갱신 토큰, API 키와 SSH 키도 폐기한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            원격 접속용 VPN 인증서, 클라우드 역할과 데이터베이스 권한, 외부 업무 서비스 계정과 공유 비밀값도 정해 둔 기한 안에 거둔다. 어떤 서비스에서 처리 결과가 오지 않았다면 그 항목은 미확인으로 남겨 실제 상태와 다시 대조한다.
          </p>
          <h3>퇴직자 권한은 정기 점검을 기다리지 않고 거둔다</h3>
          <p>
            정기 점검을 할 때는 인사 명부와 협력사 명부를 기준으로 같은 시점의 계정 목록을 모은다. 사내 계정 관리 시스템부터 클라우드와 운영체제, 데이터베이스, 외부 업무 서비스까지 살핀다. 주인이 없거나 오랫동안 쓰지 않은 계정, 중복되거나 만료된 계정과 개인에게 직접 부여한 권한을 찾는다.
          </p>
          <p>
            검토자에게는 역할의 이름과 실제 권한, 최근 사용 내역, 자료의 관리 책임자와 민감도를 함께 보여 준다. 권한을 유지하거나 거두거나 예외로 둘지 결정한 기록과 실제 적용 결과를 구분한다. 퇴직이나 계약 종료, 보안 사고가 생기면 곧바로 회수를 시작한다.
          </p>
          <p>
            관리자 권한은 가능한 한 작업에 필요한 동안만 부여한다. 이를 적시 권한 부여(JIT)라고 한다. 한 번의 접속 기록에 요청 번호와 위험 등급, 승인자, 작업 대상과 허용한 동작, 시작과 종료 시각, 사용한 인증 요소와 발급한 자격 증명을 연결한다.
          </p>
          <p>
            같은 기록에서 접속 녹화와 명령 처리 결과, 권한을 거둔 시각과 검토자까지 찾을 수 있게 한다. 비상 계정은 인증 수단을 따로 보관하고 접근할 수 있는 범위를 좁힌다. 사용하면 즉시 알리고 정해진 시각에 권한을 만료시킨다. 사후 검토는 작업에 참여하지 않은 사람이 맡는다.
          </p>
        </div>

        <div id="paper-personal-data-auth" className="scroll-mt-24">
          <CitationBlock citeKey={3} source="개인정보의 안전성 확보조치 기준 · 제2026-9호" href={SAFE_MEASURES}>
            2026년 7월 1일 시행한 개인정보의 안전성 확보조치 기준 제5조는 업무에 필요한 최소한의 권한과 안전한 인증 수단을 요구한다.
            권한은 지체 없이 변경하거나 말소하고 관련 기록은 3년 이상 보관한다. 개인별 계정과 인증 실패 시 조치도 살핀다.
            모든 계정에 같은 비밀번호 길이나 인증 제품, 퇴직 처리 기한을 적용할 근거는 이 조문만으로 정하기 어렵다.
          </CitationBlock>
        </div>
      </section>
    </div>
  );
}
