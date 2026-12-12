import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(NAT 세 개·10TB, $604.16, $2,011.01, 1,607,440원)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 숫자의 경계와 바뀌는 공공 클라우드 제도</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            이 글의 단가는 모두 2026-12-11에 열어 본 공개 가격표와 요금표 값입니다. 클라우드 요금은 자주 바뀌고 할인과 약정, 별도 계약이 붙으면 청구서는 달라지므로, 숫자는 결론이 아니라 계산을 다시 돌릴 입력값으로 씁니다.
          </p>
          <p className="leading-7">
            국내 단가의 경계는 더 좁습니다. 6절의 1,607,440원은 네이버클라우드 공공 리전 단가이고 공공기관 대상 상품입니다. 같은 회사 민간 리전의 공식 단가는 이번에 화면에서 읽히지 않아 확인하지 못했으니, 공공 리전 값을 민간 서비스 견적으로 옮기지 않습니다.
          </p>
          <p className="leading-7">
            비교 기준도 맞지 않습니다. 네이버클라우드 요금은 VAT 별도, NHN Cloud 조달 가격표는 VAT 포함이고 조달 가격표는 별도 협의가 가능한 목록가입니다. 환율 1,400원과 송신 무료 100GB를 한 트래픽이 다 쓴다는 것도 가정입니다.
          </p>
          <p className="leading-7">
            제도 쪽 시점도 움직입니다. N2SF는 2026-05-01 국정원 지침 개정으로 시행 중이고, 공공 클라우드의 국정원 단일 검증은 정부 발표상 2027년 하반기 전면 시행 예정입니다. 다만 그 세부를 정할 개정 가이드라인은 2026년 12월 기준 공개본이 없어 유예 기준일이 확정되지 않았습니다.
          </p>
          <p className="leading-7">
            이 변화는 인프라 코드에도 닿습니다. 공공 서비스와 민간 서비스를 다른 클라우드에 올리면 provider가 둘이 되어 같은 모듈을 그대로 쓰기 어렵습니다(해석). 단일 검증으로 바뀌면 그 분리를 다시 판단할 여지가 생기지만, 시점이 확정되기 전에 구조를 바꾸는 것은 이릅니다.
          </p>
        </div>

        <ProgressiveDetail
          title="state를 암호화하면 끝나나요?"
          preview="OpenTofu는 state와 plan을 암호화할 수 있지만, 키를 잃으면 장부 자체를 잃습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              OpenTofu 1.7.0(2024-04-30)부터 state와 plan 파일을 AES-GCM으로 암호화하고, 키 공급자로 암호문 기반 PBKDF2나 AWS KMS, GCP KMS, OpenBao 등을 씁니다. 기존 평문 state에 켜려면 fallback 설정이 필요하고, 없으면 평문을 읽지 않습니다.
            </p>
            <p className="leading-7">
              대가는 키 관리입니다. 문서는 키를 잃으면 복구할 수 없다고 적습니다. 비밀을 지키려던 장치가 1절 같은 장부 분실을 새로 만들 수 있으니, 키 보관도 백업과 같은 기준으로 둡니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="태그 정책을 켜면 비용 주인이 다 찾아지나요?"
          preview="태그 정책은 붙은 태그의 형식만 봅니다. 태그가 없는 리소스는 평가하지 않습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              AWS Organizations 문서는 태그가 없는 리소스나 정책에 없는 태그는 준수 평가 대상이 아니라고 적고, 키와 값의 대소문자를 구분합니다. Prod와 prod는 다른 값입니다.
            </p>
            <p className="leading-7">
              그래서 국내 회사들은 정책 대신 다른 장치로 강제했습니다. AB180은 Team 태그가 있어야 권한을 주고 누락을 메신저로 알려 태그 없는 비용 비중을 1% 미만으로 낮췄고, 우아한형제들은 태그를 조직도 데이터와 이어 태깅 비율을 90% 이상으로 유지한다고 밝혔습니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="새 클라우드 기능은 코드로 바로 관리되나요?"
          preview="provider 지원이 늦게 따라와 그 기간은 손이나 별도 코드로 메웁니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              하이퍼커넥트는 수십 개 계정의 권한을 SSO와 git 저장소로 모을 때, 클라우드 쪽 API가 나온 뒤에도 몇 달 동안 Terraform provider가 지원하지 않아 동기화 코드를 Python으로 직접 짰다고 적었습니다. 전부 코드로 관리한다는 계획에는 이 공백 기간이 들어갑니다.
            </p>
            <p className="leading-7">
              잠금 파일도 비슷한 틈이 있습니다. .terraform.lock.hcl은 provider 버전만 잠그고 원격 모듈 버전은 기억하지 않으므로, 모듈은 정확한 버전이나 태그로 따로 고정합니다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="쿼터를 늘려 두면 GPU도 보장되나요?"
          preview="쿼터는 내가 쓸 수 있는 상한이고, 재고는 클라우드에 실제로 남은 기계입니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              EC2 문서는 InsufficientInstanceCapacity를 클라우드에 지금 온디맨드 용량이 부족하다는 뜻으로 설명하고, 멈췄던 인스턴스를 다시 켤 때도 날 수 있다고 적습니다. 대응은 재시도, 개수 나눠 요청하기, 다른 유형이나 가용 영역으로 바꾸기입니다.
            </p>
            <p className="leading-7">
              학습 일정이 정해진 GPU는 Capacity Blocks로 최대 8주 전에 최대 6개월까지 예약할 수 있습니다. 멈췄다 다시 켤 때도 이 오류가 날 수 있으니, 확보한 GPU를 끄는 결정에는 다시 못 받을 위험이 함께 들어갑니다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아갑니다. 칸마다 그 칸의 기록이 실제와 어긋나면 무엇을 잘못 만들거나 지우는지, 그 칸의 비용을 누가 언제 아는지 묻습니다. 장부는 잠그고 비밀처럼 다루며, 청구서는 늦게 온다는 전제로 탐지를 앞에 둡니다.
          </p>
          <p className="leading-7">
            코드에 적은 원하는 상태와 실제를 주기적으로 비교하는 일 자체는{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#config-drift">리눅스 SRE의 구성 drift</Link>에서, 권한과 피해 반경을 미리 좁히는 원리는{" "}
            <Link to="/cs/ai/agent-control-boundaries#blast-radius">에이전트 통제 경계</Link>에서 다뤘습니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 백업 10TB를 게이트웨이 엔드포인트로 돌렸는데 NAT 게이트웨이를 가용 영역마다 하나씩 그대로 두었습니다. 다음 달 청구서에서 NAT 관련 요금은 어느 칸이 남고 얼마일까요? (답: 3절, 7절)
          </p>
          <p className="leading-7">
            같은 10TB가 인터넷으로 나가는데 NAT 데이터 처리 요금 칸이 없는 사업자의 공공 리전으로 옮긴다면, 6절의 계산에서 어떤 항이 사라지고 어떤 비교가 여전히 필요할까요? (답: 6절)
          </p>
          <p className="leading-7">
            state 버킷에 버전 관리는 켰지만 잠금을 켜지 않은 채 두 사람이 같은 state에 동시에 apply했습니다. 무엇이 깨지고, 버전 관리는 어디까지 도와줄까요? (답: 4절, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
