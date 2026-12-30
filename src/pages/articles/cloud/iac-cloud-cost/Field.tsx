import ShortExplainer from "@/components/viz/ShortExplainer";
import { IAC_OPERATIONS, IAC_SOURCES } from "./viz/sections.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const BACKEND_CONFIG = `# 운영 네트워크 state (예시)
terraform {
  backend "s3" {
    bucket       = "example-tfstate"          # 버전 관리를 켠 버킷
    key          = "prod/network.tfstate"
    region       = "ap-northeast-2"
    encrypt      = true
    use_lockfile = true                        # 기본값 false, 직접 켠다
  }
}

# 같은 리전 S3로 가는 백업을 NAT 대신 이 경로로 (예시)
resource "aws_vpc_endpoint" "s3" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.ap-northeast-2.s3"
  vpc_endpoint_type = "Gateway"
  route_table_ids   = aws_route_table.private[*].id
}`;

const NORMAL_PLAN = `# 매일 새벽 drift 점검, 장부가 맞는 날 (예시 출력)
$ terraform plan -detailed-exitcode -input=false
No changes. Your infrastructure matches the configuration.
$ echo $?
0`;

const FAULT_PLAN = `# 새 컴퓨터, 장부를 가져오지 않은 채 (예시 출력)
$ terraform plan -detailed-exitcode -input=false
  # aws_vpc.main will be created
  # aws_db_instance.prod will be created
  # aws_instance.app will be created
Plan: 3 to add, 0 to change, 0 to destroy.
$ echo $?
2`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(NAT 세 개·10TB, 장부 사고)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 문서와 요금표, 제도 문서에 실제로 적힌 것</h2>
        <ShortExplainer spec={IAC_SOURCES} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 판단 가운데 어떤 것은 도구 문서가, 어떤 것은 요금표와 정부 문서가 정한다. 원문 몇 줄을 직접 읽어 기본값과 시점을 확인해 보자.
          </p>
        </div>

        <div id="source-s3-lock" className="scroll-mt-20">
          <CitationBlock source="HashiCorp 문서 — Backend type: s3 (2026-12-11 열람)" citeKey={1} href="https://developer.hashicorp.com/terraform/language/backend/s3">
            <q>State locking is an opt-in feature</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 문서에는 use_lockfile의 기본값이 false이고 DynamoDB 기반 잠금은 폐기 예정이라고 적혀 있다. 옮기는 기간에는 두 방식을 함께 설정할 수 있으며, 버킷 버전 관리는 강력 권장 항목이다.
            </p>
            <p className="leading-7">
              잠금이 막는 것은 같은 state에 대한 동시 apply다. PR마다 plan을 돌리는 Atlantis의 문서는 자기 잠금을 한 층 위에 두고, 같은 state를 여러 PR이 동시에 건드리지 못하게 머지나 닫힘까지 잠근다고 구분해 적는다.
            </p>
          </div>
        </div>

        <div id="source-sensitive" className="mt-8 scroll-mt-20">
          <CitationBlock source="HashiCorp 문서 — Manage sensitive data in your configuration (2026-12-11 열람)" citeKey={2} href="https://developer.hashicorp.com/terraform/language/state/sensitive-data">
            <q>Terraform stores values with the sensitive argument in both state and plan files</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 문서는 로컬 state를 평문 파일이라 하고, ephemeral 값과 write-only 인자는 state와 plan 파일에서 빠진다고 적는다. plan 명령 문서도 -out으로 저장한 파일에 민감한 값이 평문으로 들어간다고 경고하니, 자동 빌드가 plan 파일을 오래 보관하면 그것도 유출 경로가 된다.
            </p>
          </div>
        </div>

        <div id="source-budgets" className="mt-8 scroll-mt-20">
          <CitationBlock source="AWS 문서 — Managing your costs with AWS Budgets (2026-12-11 열람)" citeKey={3} href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html">
            <q>AWS Budgets information is updated up to three times a day.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 문서는 갱신이 보통 이전 갱신 8~12시간 뒤라고 적고, 알림을 받기 전에 임계값을 넘는 비용이 생길 수 있다고 덧붙인다. 예외로 AI 비용 예산은 몇 분 안에 갱신되며 한도에서 요청을 막을 수도 있다고 한다.
            </p>
          </div>
        </div>

        <div id="source-nat-price" className="mt-8 scroll-mt-20">
          <CitationBlock source="네이버클라우드 공공기관용 요금 페이지 — NAT Gateway (VAT 별도, 개정일 표기 없음, 2026-12-11 열람)" citeKey={4} href="https://www.gov-ncloud.com/charge/price/ko">
            <q>[서비스 요금 = 월 사용 요금 + 월 데이터 처리량 요금]</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 표는 사용 요금을 NAT 하나에 시간당 56원, 데이터 처리량 요금을 GB당 60원으로 적고, 서버가 인터넷으로 보낸 트래픽은 서버 네트워크 요금으로 따로 청구한다는 단서를 단다. 처리 요금과 송신 요금이 따로 붙는 구조는 AWS와 같다.
            </p>
            <p className="leading-7">
              민간 리전 상품 페이지에는 NAT 처리 요금이 한시적 무료라는 문구가 있지만, 공공 리전 요금표에는 그 문구가 없다. 민간 리전의 현재 단가는 이번에 확인하지 못했으니, 국내 단가는 리전과 고객군을 먼저 밝히고 인용해야 한다.
            </p>
          </div>
        </div>

        <ExplainedFormula
          question="NAT 게이트웨이가 한 달에 받는 요금은 무엇으로 정해질까?"
          idea="켜 둔 개수와 시간으로 받는 몫에 지나간 데이터 양으로 받는 몫을 더한다. 인터넷 송신 요금은 이 위에 따로 붙는다."
          formula={String.raw`C_{\text{NAT}} = n \, H \, p_h + G \, p_g`}
          annotatedFormula={String.raw`\underbrace{C_{\text{NAT}}}_{\text{한 달 NAT 요금}} = \underbrace{n}_{\text{NAT 개수 }3} \, \underbrace{H}_{730\text{시간}} \, \underbrace{p_h}_{\text{시간 단가}} + \underbrace{G}_{10{,}240\text{GB}} \, \underbrace{p_g}_{\text{GB 단가}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{C_{\text{NAT}}}_{\substack{\text{한 달}\\[2pt]\text{NAT 요금}}}\\[8pt]= \underbrace{n}_{\text{NAT 개수 }3} \quad \underbrace{H}_{730\text{시간}} \; \underbrace{p_h}_{\substack{\text{시간}\\[2pt]\text{단가}}}\\[8pt]+ \underbrace{G}_{10{,}240\text{GB}} \; \underbrace{p_g}_{\substack{\text{GB}\\[2pt]\text{단가}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`n \, H \, p_h`,
              annotation: "가용 영역마다 하나씩 둔 NAT를 한 달 켜 둔 몫이다. 서울 단가로 129.21달러다",
            },
            {
              expression: String.raw`G \, p_g`,
              annotation: "NAT를 지나간 GB마다 받는 처리 몫이다. 같은 리전 저장소로 가도 붙으며, 서울 단가로 604.16달러다",
            },
            {
              expression: String.raw`n \, H \, p_h + G \, p_g`,
              annotation: "두 몫을 더한 733.37달러가 3절의 한 달 NAT 요금이다. 직행 길로 돌리면 둘째 항만 빠진다",
            },
          ]}
          terms={[
            { symbol: String.raw`n`, name: "NAT 개수", description: "가용 영역, 계정, 사설망마다 따로 둔 NAT 게이트웨이 수다." },
            { symbol: String.raw`H`, name: "한 달 시간", description: "1개월을 730시간으로 센다." },
            { symbol: String.raw`p_h`, name: "시간 단가", description: "서울 $0.059, 버지니아 $0.045, 국내 공공 리전 56원이다(2026-12-11)." },
            { symbol: String.raw`G`, name: "처리량", description: "NAT를 지난 데이터 GB다. 같은 리전 저장소로 가는 백업도 포함한다." },
            { symbol: String.raw`p_g`, name: "GB 단가", description: "서울 $0.059, 버지니아 $0.045, 국내 공공 리전 60원이다. NHN Cloud 공공기관용에는 이 칸이 없다." },
          ]}
          assumptions={[
            "할인, 약정, 별도 계약은 넣지 않은 공개 단가 기준이다.",
            "NAT 개수와 처리량은 3절의 가정값이다.",
          ]}
          interpretation="사례에 넣으면 3 × 730 × 0.059 + 10,240 × 0.059 = 129.21 + 604.16 = 733.37달러다. 이 식은 인터넷 송신 요금을 포함하지 않으며 송신이 있으면 그 요금이 따로 더해진다."
        />

        <div id="source-n2sf" className="mt-8 scroll-mt-20">
          <CitationBlock source="국가정보원 「국가 사이버보안 기본지침」 부칙 제1조 (2026. 5. 1.판)" citeKey={5} href="https://www.ncsc.go.kr/template/resources/file/nis_guide_lines_2023_1_31.pdf">
            <q>이 지침은 2026년 5월 1일부터 시행한다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              국가 망 보안체계(N2SF) 절은 이 판에서 새로 생겼다. 업무정보를 기밀, 민감, 공개 등급으로 나누어 공개 등급 시스템은 외부 인터넷에 둘 수 있게 했고, 구체 통제 항목은 별도 가이드라인에 넘긴다.
            </p>
            <p className="leading-7">
              같은 판의 제24조의3은 국정원장이 클라우드 서비스를 도입 가능 목록에 등재해 공지할 수 있게 하고, 제24조의4는 각급기관이 민간 클라우드를 쓰려면 이 목록에 있는 것을 쓰게 한다. 공공 클라우드 진입의 근거 조항이 이 목록이 된 셈이다.
            </p>
          </div>
        </div>

        <div id="source-csap" className="mt-8 scroll-mt-20">
          <CitationBlock source="과학기술정보통신부 영문 보도자료 — MSIT and NIS Announce Plan to Streamline Entry Procedures for Public Cloud Market (2026-04 국문 발표의 영문판)" citeKey={6} href="https://msit.go.kr/eng/bbs/view.do?bbsSeqNo=42&mId=4&mPid=2&nttSeqNo=1249&sCode=eng&searchOpt=ALL">
            <q>Following a one-year grace period, the new system will be fully implemented in the second half of 2027.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              공공 클라우드에 들어갈 때 CSAP 인증을 받고 다시 국정원 보안검증을 받던 이중 절차를 국정원 단일 검증으로 합친다는 발표다. 같은 자료는 기존 인증의 유효기간을 그대로 인정하고, 민간용 범용 클라우드는 ISMS 인증 체계로 통합한다고 적는다.
            </p>
            <p className="leading-7">
              1차 문서가 적은 시점은 2027년 하반기까지다. 한 보도의 2027년 7월은 기사 해석이고, 9월 국정원 관계자 발언의 기준점은 가이드라인 개정안 시행 뒤 약 1년이다. 2026년 9월 보도까지도 개정 가이드라인은 초안 단계에 머물렀다.
            </p>
            <p className="leading-7">
              원문을 겹쳐 보면 경계가 드러난다. 잠금과 비밀 저장은 도구 문서가, 알림 지연과 단가는 클라우드 문서와 요금표가, 공공 진입 조건은 정부 문서가 정하고, 그 사이를 메우는 설정과 점검은 운영자가 스스로 정할 몫이다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 기본 설정을 확인하고 청구 알림보다 먼저 비용 증가를 감지한다</h2>
        <ShortExplainer spec={IAC_OPERATIONS} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            7절의 원문에서 기본값과 지연을 확인했으니, 운영에서 할 일은 그 기본값을 바꾸고 지연을 메우는 것이다. 설정에서 출발해 매일 돌리는 점검과 한 사고의 기록을 거쳐 비용 쪽 감시까지 가 보자.
          </p>

          <h3 className="mt-8 text-xl font-semibold">상태 저장소와 직접 변경 경로를 설정한다</h3>
          <p className="leading-7">
            아래 코드는 운영 네트워크 state를 버전 관리를 켠 버킷에 두고 잠금을 켠 설정, 그리고 3절의 백업을 NAT 대신 보낼 게이트웨이 엔드포인트다. 버킷 이름은 예시다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{BACKEND_CONFIG}</code>
          </pre>
          <p className="leading-7">
            state는 네트워크, 데이터, 애플리케이션처럼 변경 빈도와 위험이 다른 것끼리 나눈다. HashiCorp 문서는 같은 state 안의 리소스가 서로 영향을 주니 폭발 반경을 작게 두라고 하며, apply가 오래 걸리면 구성이 너무 커졌다는 초기 신호로 본다.
          </p>
          <p className="leading-7">
            반대로 너무 잘게 나누면 state끼리 값을 주고받는 순서를 사람이 기억해야 하고, 출력값 이름 하나만 바꿔도 다른 쪽이 조용히 깨진다. 공식 문서는 나누는 이점만 다루고 상한은 제시하지 않으므로 이 비용은 운영자가 직접 재야 한다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">선언한 설정과 실제 설정의 차이를 매일 확인한다</h3>
          <p className="leading-7">
            매일 새벽 plan을 -detailed-exitcode로 돌리고 종료 코드 2가 나오면 알림을 보낸다. 아래 첫 출력은 장부가 맞는 날의 모습이고, 둘째는 장부 없이 새 컴퓨터에서 돌린 경우다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_PLAN}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_PLAN}</code>
          </pre>
          <p className="leading-7">
            둘째 출력의 세 리소스는 실제로는 이미 돌고 있다. 운영 DB를 만들겠다는 계획은 장부가 비었다는 신호이지 인프라가 사라졌다는 뜻이 아니다. 이런 출력을 만나면 apply를 멈추고 장부 위치부터 확인해야 한다.
          </p>
          <p className="leading-7">
            plan을 읽다가 DB, 디스크, 버킷 같은 상태 있는 리소스에 -/+ 교체 표시나 must be replaced가 보이면 무조건 멈춤 신호다. 리뷰한 plan은 -out으로 저장해 그 파일 그대로 apply해야 리뷰한 것과 다른 일이 일어나지 않는다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">상태 파일과 관련된 사고의 진행 기록</h3>
          <p className="leading-7">
            1절의 사고를 공개된 글의 순서대로 옮기면 아래와 같다(경험담). 증상에서 재발 방지까지가 각각 다른 칸의 보호 장치에 대응한다.
          </p>
          <ol>
            <li>증상: 새 컴퓨터에서 도구가 이미 있는 인프라를 모두 새로 만들자고 했다.</li>
            <li>원인: state가 옛 노트북의 로컬 파일이었고, 정리 중 옛 state로 현재 state를 덮어쓴 뒤 destroy가 돌아 운영 DB와 자동 백업이 지워졌다.</li>
            <li>격리: 글에 따로 적힌 단계는 없다. 일반 원리로는 apply와 destroy를 더 돌리지 않고, 남은 state 사본과 백업 위치부터 확인한다.</li>
            <li>복구: 클라우드 지원팀이 내부에 남은 사본을 찾아 정확히 24시간 뒤 복구했고, 이를 위해 올린 지원 등급으로 비용이 약 10% 늘었다.</li>
            <li>재발 방지: state를 원격 저장소로 옮기고, 도구 생명주기 밖에 백업을 두고, 매일 밤 복원을 시험하고, 에이전트가 도구를 실행하지 못하게 하고, 도구와 클라우드 양쪽에 삭제 보호를 켰다.</li>
          </ol>
          <p className="leading-7">
            삭제 보호를 양쪽에 거는 데는 이유가 있다. 공식 문서에 따르면 도구의 prevent_destroy는 리소스 블록을 코드에서 지우는 순간 보호도 함께 사라진다. 코드 정리 PR이 보호 해제 PR이 될 수 있는 셈이라, 그 빈틈은 클라우드 API 쪽 삭제 보호가 막는다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">청구 알림이 오기 전에 비용 증가를 감지하는 방법</h3>
          <p className="leading-7">
            예산 알림이 12시간 늦게 오면 그 사이에 얼마가 쌓일까? 시간당 4달러짜리 서버(가정) 100대가 떴다면 시간당 400달러이고, 갱신 12시간에 야간 대응 6시간을 더한 18시간이면 7,200달러다.
          </p>
          <p className="leading-7">
            실제 사례도 자릿수가 비슷하다. 2015년 보도 속 한 창업자는 설정 도구가 GitHub에 올린 키를 5분 안에 내렸는데도, 다음 날 아침 계정에는 서버 140대가 돌고 있었고 청구액은 2,375달러였다. 보안 연구팀은 한 캠페인에서 474개의 채굴기를 확인했다.
          </p>
          <p className="leading-7">
            국내 사례는 사정이 조금 달라서, 새어 나간 것이 키가 아니라 포트다. 카카오스타일 기술 블로그에 따르면 분석 클러스터 포트를 전 세계에 연 시각이 05:30, 익명 사용자 접근이 05:39였고, 10시까지 수천 개의 작업이 돌았다. 회사가 알아챈 계기는 11:06에 온 클라우드 쪽 남용 신고 메일이었다.
          </p>
          <p className="leading-7">
            그러니 예산 알림은 예측 알림까지 켠 보조 장치로 두고, 큰 인스턴스 생성이나 낯선 리전 활동은 CloudTrail 이벤트와 GuardDuty로 먼저 잡는다. 위험한 샌드박스 계정이라면 임계값을 넘을 때 생성 거부 정책을 붙이는 Budgets Action을 걸어 둔다.
          </p>
          <p className="leading-7">
            가장 확실한 방법은 새어 나갈 장기 키를 아예 만들지 않는 것이다. 사람은 SSO로 몇 시간짜리 세션을 받고 자동 빌드는 OIDC로 역할을 맡아 짧은 토큰을 받게 하면, 어딘가 박힌 키를 찾아 회전하는 일 자체가 사라진다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">새 계정과 상태 파일을 만들 때의 점검표</h3>
          <ol>
            <li>state 버킷에 버전 관리와 암호화를 켜고, 백엔드 설정에 use_lockfile = true를 넣었는지 확인한다.</li>
            <li>state 버킷 읽기 권한을 비밀 저장소와 같은 수준으로 좁히고 접근 감사 로그를 켠다.</li>
            <li>운영 DB, state 버킷, 키처럼 지워지면 끝인 리소스에 prevent_destroy와 클라우드 삭제 보호를 함께 건다.</li>
            <li>사설 서브넷 라우팅 표에 S3와 DynamoDB 게이트웨이 엔드포인트를 넣고 NAT 처리량 지표를 대시보드에 둔다.</li>
            <li>쓰지 않는 리전을 막고, 재해 복구 리전의 서비스 쿼터를 운영 리전과 맞춰 미리 늘려 둔다.</li>
            <li>예산의 실제·예측 알림과 CloudTrail 기반 탐지를 함께 켜고, 알림이 실제로 사람에게 닿는지 시험한다.</li>
          </ol>
          <p className="leading-7">
            쿼터를 미리 맞추는 것은 증설이 버튼 하나가 아니라 검토를 거치는 일이기 때문이다. 장애 조치 순간에 InstanceLimitExceeded를 만나면 요청을 넣고 기다리는 동안 장애가 길어진다. 2025년 10월 버지니아 리전 장애 때는 쿼터와 무관하게 새 인스턴스 실행이 약 14시간 불안정했다.
          </p>
          <p className="leading-7">
            켜야 할 기본값과 앞에 둘 탐지는 여기까지다. 그런데 이 글의 숫자가 답하지 못하는 경계는 어디이고, 국내 공공 클라우드 제도는 언제 바뀔까?
          </p>
        </div>
      </section>
    </>
  );
}
