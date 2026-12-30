import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import LedgerCompareViz from "./viz/LedgerCompareViz";
import RegionPriceViz from "./viz/RegionPriceViz";
import { IAC_GUARDS, IAC_NAMES } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 10TB·관문 세 개를 인터넷 송신으로 바꿔 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 변경 단계마다 확인 절차를 두는 이유</h2>
        <ShortExplainer spec={IAC_GUARDS} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            도구는 실제 클라우드가 아니라 코드와 장부의 차이로 할 일을 정한다. 장부가 비거나 낡거나 실제와 어긋나면 도구는 어떤 계획을 내놓을까? 아래 그림에서 장면마다 확인해 보자.
          </p>
        </div>
        <LedgerCompareViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            장부는 도구가 관리하는 객체의 목록이다. 목록이 비어 있으면 도구는 코드에 적힌 것을 전부 새로 만들자고 하고, 목록에는 있는데 코드에 없는 객체는 지우자고 한다. 첫 절의 옛 장부가 위험했던 까닭이자, 장부를 운영 데이터베이스처럼 공유 저장소에 두고 버전을 남기는 까닭이다.
          </p>
          <p className="leading-7">
            장부가 하나뿐이면 동시에 고치는 사람이 문제가 된다. 두 사람이, 또는 사람과 자동 빌드가 같은 순간에 적용하면 나중에 쓴 쪽이 앞의 기록을 덮어 장부가 깨지는데, 지금 누가 장부를 고치는 중인지 표시해 이 겹침을 막는 것이 잠금이다.
          </p>
          <p className="leading-7">
            하지만 가장 흔한 객체 저장소 백엔드에서 이 잠금은 기본으로 꺼져 있어 직접 켜야 한다. 예제를 복사해 저장 위치만 바꾸면 잠금 없이 돌아가는데, 도구가 예전 설정과의 호환을 지키느라 안전한 쪽을 기본값으로 두지 않은 것으로 보인다(해석).
          </p>
          <p className="leading-7">
            장부에 적히는 것에는 비밀도 있다. 데이터베이스 비밀번호에 민감 표시를 달아도 그 표시는 화면 출력만 가릴 뿐이고, 장부와 저장한 계획 파일에는 값이 그대로 적힌다. 장부 저장소를 읽는 권한을 비밀 저장소를 읽는 권한과 같은 등급으로 다뤄야 하는 이유다.
          </p>
          <p className="leading-7">
            청구 장부에도 같은 모양의 함정이 있다. 관문은 켜 둔 시간과 지나간 GB로 두 번 받고, 처리 요금은 인터넷으로 나가는 요금과 별개로 더해진다. 게다가 가용 영역마다, 계정과 사설망마다 따로 두니 환경을 나눌수록 시간 요금도 배로 는다(경험담).
          </p>
          <p className="leading-7">
            비용을 알리는 장치는 늦다. 예산 알림의 정보는 하루 최대 세 번, 보통 이전 갱신 뒤 8~12시간 만에 새로 고쳐지며, 클라우드 문서도 알림 전에 임계값을 넘는 비용이 쌓일 수 있다고 적는다. 큰 서버 생성이나 낯선 리전 활동을 이벤트 기록으로 따로 잡는 것은 그래서다.
          </p>
          <p className="leading-7">
            그 몇 시간이 왜 큰지는 공격 쪽 속도가 말해 준다. 한 보안 연구팀의 실험에서 공개 저장소에 노출된 키는 5분 안에 쓰였고, 국내 한 커머스 회사는 분석 클러스터 포트를 전 세계에 연 지 9분 만에 익명 접근을 맞았다. 사람과 예산 알림의 속도로는 막지 못한다.
          </p>
          <p className="leading-7">
            결국 보호 장치는 장부가 실제와 어긋나는 순간과 돈이 나가는 순간을 따라잡으려고 있는데, 그 상당수는 기본으로 꺼져 있거나 생각보다 늦다. 구조는 여기까지면 설명되니, 남은 일은 칸마다 업계가 쓰는 이름을 붙이는 것이다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 상태 파일과 변경 승인, 비용 알림을 가리키는 용어</h2>
        <ShortExplainer spec={IAC_NAMES} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">하는 일은 앞에서 정했으니 이제 이름과 기본값만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "Terraform과 OpenTofu",
              description: "인프라를 코드로 선언하고 plan으로 바꿀 내용을 보여 준 뒤 apply로 실제에 반영하는 도구다.",
              example: "HashiCorp가 2023-08-10 라이선스를 BSL 1.1로 바꾸자 갈라져 나온 포크가 OpenTofu이고, 2024-01-10에 첫 정식판 1.6.0이 나왔다.",
              boundary: "자사 인프라 관리는 어느 쪽이든 문제가 없고, BSL이 제한하는 것은 HashiCorp와 경쟁하는 상용 제공이다.",
            },
            {
              term: "state 파일과 원격 백엔드",
              description: "1절의 장부가 terraform.tfstate이고, 여러 사람이 함께 쓰려고 S3 같은 공유 저장소에 두는 설정이 원격 백엔드다.",
              example: "HashiCorp 문서는 S3 백엔드에서 버킷 버전 관리를 강력히 권한다. 낡은 장부로 덮어써도 이전 판으로 되돌릴 수 있게 하려는 것이다.",
              boundary: "로컬 state는 평문 파일이라 노트북 분실이나 교체가 곧 장부 분실이다.",
            },
            {
              term: "상태 잠금(use_lockfile)",
              description: "apply 중인 사람이 있는지 표시해 동시 쓰기를 막는 장치다.",
              example: "S3 백엔드 문서는 잠금을 opt-in 기능이라 적으며 use_lockfile 기본값은 false다. 예전에 쓰던 DynamoDB 잠금은 폐기 예정이다.",
              boundary: "Atlantis 같은 PR 실행기의 잠금은 한 층 위에서 같은 state를 여러 PR이 건드리지 못하게 하는 별개의 잠금이다.",
            },
            {
              term: "sensitive, ephemeral, write-only",
              description: "비밀 값을 다루는 세 가지 표시다. sensitive는 출력만 가리는 반면 나머지 둘은 state와 plan 파일에서 값을 뺀다.",
              example: "HashiCorp 문서는 sensitive 값을 state와 plan 파일에 모두 저장한다고 적고, plan -out으로 저장한 파일도 민감 산출물로 다루라고 한다.",
              boundary: "OpenTofu는 1.7.0부터 state와 plan을 암호화하지만 키를 잃으면 복구할 수 없다.",
            },
            {
              term: "plan -detailed-exitcode와 -refresh-only",
              description: "코드와 실제의 어긋남(drift)을 찾는 두 옵션이다.",
              example: "-detailed-exitcode는 변경 없음 0, 오류 1, 변경 있음 2를 돌려주므로 매일 돌려 2가 나오면 알림을 보내면 된다. -refresh-only는 실제를 바꾸지 않고 state만 갱신한다.",
              boundary: "콘솔에서 급히 고친 설정을 코드에 옮기지 않으면 무관한 다음 apply가 그 수정을 되돌린다.",
            },
            {
              term: "NAT 게이트웨이",
              description: "3절의 관문이다. 사설 서브넷 서버의 주소를 바꿔 바깥으로 내보내는 관리형 장비로, 시간 요금과 GB당 처리 요금을 받는다.",
              example: "AWS 공개 가격표(2026-12-11)에서 서울은 시간당과 GB당 각 $0.059, 버지니아는 각 $0.045다.",
              boundary: "처리 요금은 인터넷 송신 요금과 따로 더해지며 같은 리전 S3로 가는 트래픽에도 붙는다.",
            },
            {
              term: "게이트웨이 엔드포인트",
              description: "3절의 직행 길이다. 사설망 라우팅 표에 S3나 DynamoDB로 가는 경로를 넣어 NAT를 거치지 않게 한다.",
              example: "AWS 문서는 트래픽 대부분이 엔드포인트를 지원하는 서비스로 간다면 엔드포인트를 만들라고 권한다.",
              boundary: "무료 게이트웨이형은 S3와 DynamoDB뿐이고, 이미지 저장소나 로그 같은 다른 서비스는 인터페이스 엔드포인트를 따로 검토해야 한다.",
            },
            {
              term: "AWS Budgets",
              description: "청구 데이터로 예산 대비 실제·예측 비용을 알리는 서비스다.",
              example: "문서는 정보가 하루 최대 세 번, 보통 8~12시간 간격으로 갱신된다고 적는다. 예외로 Bedrock 같은 AI 비용 예산은 몇 분 안에 갱신된다.",
              boundary: "실시간 감지 장치가 아니므로 CloudTrail 이벤트나 GuardDuty 같은 탐지를 앞에 둔다.",
            },
            {
              term: "서비스 쿼터",
              description: "계정과 리전마다 정해진 자원 상한이다. 늘리려면 요청을 넣고 검토를 받아야 한다.",
              example: "Service Quotas 문서는 증설이 검토와 승인에 시간이 걸리고 승인, 거절, 부분 승인이 있다고 적는다.",
              boundary: "쿼터가 넉넉해도 그 가용 영역에 기계가 없으면 InsufficientInstanceCapacity가 난다. 쿼터와 재고는 다른 것이다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            1절의 장부가 state 파일이고, 3절의 관문과 직행 길이 NAT 게이트웨이와 게이트웨이 엔드포인트다. 이 이름을 들고, 3절의 10TB를 이번에는 인터넷으로 내보내 리전과 고객군마다 청구서를 다시 세어 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 같은 10TB를 인터넷으로 보내면 리전마다 얼마일까</h2>
        <RegionPriceViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            구성은 3절 그대로다. NAT 게이트웨이 세 개에 매달 10TB(10,240GB)인데, 이번에는 이 데이터가 저장소가 아니라 인터넷 사용자에게 나간다(가정). 서울과 버지니아, 그리고 국내 사업자의 공공 리전에서 청구서는 어떻게 달라질까?
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            인터넷으로 나가면 3절에서 0이던 송신 요금이 붙는다. 서울의 첫 구간 단가는 GB당 0.126달러로 버지니아 0.090달러보다 40% 비싸다. 송신 무료 100GB는 리전마다가 아니라 모든 서비스와 리전을 합쳐 한 번이라, 이 트래픽이 그 100GB를 다 쓴다고 두면 가장 좋은 경우를 계산하는 셈이다.
          </p>
          <p className="leading-7">
            NAT 처리 요금은 송신 요금과 따로 더해지므로 사라지지 않아서, 서울 합계에서 NAT 몫이 약 36%다. 저장소 직행 길은 인터넷 송신에는 쓸 수 없으니 여기서 줄일 수 있는 것은 NAT를 지나는 양 자체뿐이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="인터넷으로 내보낸 10TB의 비용"
          question="같은 10TB가 NAT 세 개를 지나 인터넷으로 나가면 서울, 버지니아, 국내 공공 리전에서 한 달 요금은 얼마일까?"
          scope="NAT 세 개와 인터넷 송신만 센다. 1개월 730시간, 1TB 1,024GB, 환율 1달러 1,400원은 가정이다. 국내 공공 리전은 VAT 별도 표기 단가다."
          steps={[
            {
              label: "서울 송신 요금",
              expression: "(10,240 − 100)GB × $0.126",
              result: "$1,277.64",
              reason: "무료 100GB를 빼고 첫 10TB 구간 단가를 곱한다. 무료분은 전 리전 합산이라 다른 송신이 있으면 더 비싸진다.",
            },
            {
              label: "서울 합계",
              expression: "$604.16 + $129.21 + $1,277.64",
              result: "$2,011.01",
              reason: "3절의 NAT 처리 요금과 시간 요금이 그대로 더해진다. NAT 몫은 약 36%다.",
            },
            {
              label: "버지니아 합계",
              expression: "$460.80 + $98.55 + 10,140GB × $0.09",
              result: "$1,471.95",
              reason: "같은 구성에 버지니아 단가를 넣은 값이다. 서울이 약 37% 비싸다.",
            },
            {
              label: "국내 공공 리전 NAT",
              expression: "10,240GB × 60원 + 3개 × 730시간 × 56원",
              result: "737,040원",
              reason: "공공 리전 요금표도 처리 요금과 시간 요금을 따로 받는다. 처리 614,400원, 시간 122,640원이다.",
            },
            {
              label: "국내 공공 리전 송신",
              expression: "4,096GB × 100원 + 5,120GB × 90원",
              result: "870,400원",
              reason: "계정 무료 1TB를 빼고 1~5TB 구간 100원, 5~10TB 구간 90원을 매긴다. 합계는 1,607,440원이다.",
            },
            {
              label: "서울을 원화로",
              expression: "$2,011.01 × 1,400원",
              result: "약 281만 5천 원",
              reason: "두 값이 같아지는 환율은 약 799원이라 현실적인 환율에서는 공공 리전이 싸다.",
            },
          ]}
          conclusion="같은 10TB도 서울은 2,011.01달러, 버지니아는 1,471.95달러, 국내 공공 리전은 1,607,440원(VAT 별도)이다. 리전과 고객군을 먼저 정해야 단가 비교가 된다."
          caveats={[
            "환율 1,400원은 가정이며 결과는 환율에 비례해 바뀐다. AWS 쪽 세금 처리는 따로 확인하지 않았다.",
            "공공 리전 요금은 공공기관 대상 상품이라 민간 서비스가 그대로 받는 가격으로 보지 않는다. 서버별 기본 송신 제공량은 빼지 않았다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            국내 사업자 안에서도 구조가 다르다. 네이버클라우드 금융 리전은 송신 무료가 20GB뿐이고 첫 유료 구간이 120원이며, 다른 존이면 사설 IP라도 GB당 10원을 받는다. 공공 리전은 같은 존 사설 IP만 무료로 적어 두었으니, 존 이중화의 복제 트래픽이 어느 리전에서는 돈이 된다.
          </p>
          <p className="leading-7">
            NHN Cloud 공공기관용은 NAT 게이트웨이가 시간당 50원이고 데이터 처리 요금 칸이 없다. NAT를 지나는 GB마다 더 받는 구조가 아니니, 저장소 직행 길 같은 우회로 줄일 몫도 다를 것이다(해석). 송신은 VAT 포함 110원이라 표기 기준부터 다르다.
          </p>
          <p className="leading-7">
            KT Cloud 공공 조달 첨부 자료를 보면 VM마다 월 1~2TB 무료 송신을 주고 계정 단위로 합친다. 작은 VM을 여러 대 두는 구성이 송신에서 유리하고, 서버를 정지하면 그 기간만큼 무료분도 줄어든다고 적혀 있다.
          </p>
          <p className="leading-7">
            헷갈리기 쉽다는 사실은 요금표를 만든 쪽 예제에서도 드러난다. 네이버클라우드 공공 리전의 NAT 과금 예제는 NAT를 2개 만들었다고 써 놓고 시간 요금을 1개로 센다. 2개라면 시간 요금은 두 배가 되어야 한다.
          </p>
          <p className="leading-7">
            한 사례를 끝까지 따라가 보면 같은 10TB의 청구서를 가르는 것은 트래픽 양보다 경로, 리전, 고객군이다. 그렇다면 이 판단을 받치는 공식 문서와 요금표, 제도 문서에는 뭐라고 적혀 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
