import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CICD_LIMITS_SHORT, CICD_REVIEW_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(1,000개·63.2%, 8·3·3·2·2·2분, 28초·253초)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 고정과 서명으로도 막지 못하는 것과 숫자의 경계</h2>
        <div className="mb-6">
          <ShortExplainer spec={CICD_LIMITS_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            커밋 해시로 고정하고 서명까지 해도 막지 못하는 공격이 있다. 2024년 12월 Ultralytics의 파이썬 패키지는 브랜치 이름에 넣은 셸 명령으로 뚫렸고, 채굴 코드가 든 8.3.41과 8.3.42가 정상 출처 증명을 단 채 PyPI에 올라갔다.
          </p>
          <p className="leading-7">
            분석한 쪽은 빌드 캐시 오염을 의심했지만 스스로 정황 추론이라고 밝혔다. 다른 연구자는 캐시를 쓰는 GitHub Actions 릴리스 빌드는 공급망 등급 SLSA L3로 볼 수 없다고 지적했다. 서명은 이 CI가 만들었다는 것을 보증할 뿐 이 CI가 오염되지 않았다는 것까지 보증하지 않는다.
          </p>
          <p className="leading-7">
            그래서 릴리스 빌드는 캐시를 쓰지 않거나, 신뢰할 수 없는 코드를 돌리는 워크플로와 나눈다. 캐시 접근 범위는 브랜치 단위로만 갈려서, 기본 브랜치 맥락에서 코드를 돌릴 수 있는 워크플로라면 어느 것이든 캐시를 써 넣을 수 있기 때문이다.
          </p>
          <p className="leading-7">
            가장 정교한 공격은 테스트로 잡히지 않게 만들어진다. 2024년 xz-utils 백도어는 git 저장소에 없는 릴리스 압축본의 스크립트로 시작해, 테스트용 바이너리 파일 두 개에서 페이로드를 꺼냈고 Debian이나 RPM 패키지를 빌드할 때만 동작했다.
          </p>
          <p className="leading-7">
            그 백도어를 잡은 것은 성능 이상이었다. 발견자의 측정에서 SSH 접속 시도가 약 0.3초에서 약 0.8초로 늘어 있었다. tj-actions가 송신 감시로 잡힌 것처럼, 공급망 사고는 테스트 결과보다 시간과 네트워크의 이상으로 먼저 드러난다.
          </p>
          <p className="leading-7">
            고정 자체에도 빈틈이 있다. 내 워크플로에서 커밋 해시로 불러도 그 액션이 안에서 다른 액션을 태그로 부르면 거기서 뚫린다(HN 경험담). GitHub 문서가 lockfile을 해시 고정보다 강하다고 소개하는 이유지만, lockfile도 재사용 워크플로 호출은 고정하지 않는다.
          </p>
          <p className="leading-7">
            OIDC도 조건을 좁혀야 쓸모가 있다. 신뢰 정책을 조직 전체 와일드카드로 열면 조건에 맞는 아무 워크플로나 클라우드 권한을 얻는다. 새 저장소나 이름을 바꾼 저장소에서만 OIDC가 안 된다면 7절의 새 sub 형식부터 의심해 보자.
          </p>
        </div>

        <ProgressiveDetail
          title="Docker Hub 한도 숫자는 왜 글마다 다를까?"
          preview="2020년 시행, 2024년 12월 문서 개정, 2025년 철회를 거쳐 지금은 처음 숫자로 돌아왔다. 인용할 때는 날짜를 함께 적는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              2020년 11월 2일 시행된 한도는 익명 6시간당 100회, 무료 인증 6시간당 200회였다. 익명은 IP 단위라 공인 IP를 나눠 쓰는 호스티드 CI는 남의 사용량까지 같이 센다. 멀티아키텍처 이미지는 아키텍처마다 한 번으로 센다.
            </p>
            <p className="leading-7">
              2024년 12월 문서 개정은 익명 시간당 10회, 인증 시간당 40회를 예고했지만 시행되지 않았다. Docker는 2025년 블로그에서 이를 철회하고 6시간당 100회와 200회를 유지했는데, 그 사이에 쓰인 글에는 시간당 10회가 현재 한도처럼 남아 있다.
            </p>
            <p className="leading-7">
              그래서 CI에서는 익명으로 당기지 않고, 인증하거나 pull-through 캐시를 앞에 둔다. 다만 미러도 운영 대상이라서 미러의 디스크와 인증서, 상류 인증 정보가 만료되면 모든 빌드가 같이 멈춘다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="CI 서비스가 죽으면 배포는 어떻게 할까?"
          preview="배포가 CI 워크플로에만 묶여 있으면 핫픽스도 못 낸다. 같은 스크립트를 CI 밖에서 돌릴 길을 연습해 둔다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              GitHub 가용성 보고서에 따르면 2026년 8월 6일 Actions 장애는 머리글 기준 10시간 42분(영향 요약에는 약 9시간) 이어졌고 최소 74개 조직의 워크플로가 시작되지 않거나 멈췄다. 원인은 배포한 내용이 아니라 배포 과정의 용량 감소였다.
            </p>
            <p className="leading-7">
              셀프호스티드 러너를 써도 작업 배정은 GitHub 쪽 서비스라 이런 장애를 피하지 못한다. 그래서 배포 스크립트는 CI 설정 안에 쓰지 않고 저장소의 스크립트로 두어 사람도 같은 것을 돌릴 수 있게 한다. 이미 만든 이미지를 다시 내보내는 롤백은 레지스트리와 클러스터만 살아 있으면 되게 해 둔다.
            </p>
            <p className="leading-7">
              이 긴급 경로는 안 쓰면 썩는다. 자격 증명이 만료되고 스크립트가 CI 전용 환경 변수에 기대게 된다. 동시에 CI가 강제하던 테스트와 서명, 승인을 우회하는 길이기도 해서 쓸 때마다 기록과 사후 검토를 남긴다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="러너 디스크가 차면 지우기만 하면 될까?"
          preview="표준 러너의 SSD는 14GB라 미리 깔린 도구를 지우는 단계를 넣곤 하지만, 지우는 시간도 빌드 시간이고 스왑을 지우면 다른 실패가 생긴다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              디스크 정리 액션 하나는 옵션을 모두 켜면 일반 Ubuntu 러너에서 최대 31GB를 약 3분에 비운다고 적는다. 같은 액션은 스왑 삭제를 기본값에서 뺐다. 디스크가 부족한 작업은 메모리도 부족한 경우가 많아, 스왑을 지우면 오류 메시지 없이 메모리 부족으로 죽었기 때문이다.
            </p>
            <p className="leading-7">
              Rust 프로젝트의 정리 스크립트는 지우기 전에 안 쓰는 임시 NVMe 같은 블록 장치가 있으면 그것을 마운트하고 바로 끝낸다. 주석에는 지우는 데 시간을 낭비하지 않으려는 것이라고 적혀 있다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            앞에서 쓴 숫자에도 경계가 있다. 3절의 63.2%는 테스트마다 흔들림이 독립이고 확률이 같다는 가정 위에 서 있다. Microsoft 연구에서 보듯 실제로는 소수의 테스트가 실패 대부분을 내므로, 개수보다 어떤 테스트가 PR을 막는지 봐야 한다.
          </p>
          <p className="leading-7">
            4절의 863초에서 392초는 한 회사가 같은 시점에 두 방식을 돌린 비교이며, 독립 기관이 같은 테스트 묶음에 여러 방식을 돌린 공개 비교는 없다. 6절의 캐시 이득 식은 연구 노트의 해석이고 28초와 253초는 서로 다른 사용자의 이슈 보고다.
          </p>
          <p className="leading-7">
            무엇을 고를지는 결국 첫 질문으로 돌아간다. 칸마다 내가 쓰지 않은 것이 어디서 끼어드는지 묻고, 끼어드는 곳은 고정하고 권한을 줄이고 수명을 짧게 한다. 시간이 새는 곳은 성공 여부가 아니라 단계별 시간과 송신 목적지로 확인하면 된다.
          </p>
          <p className="leading-7">
            배포 버전과 보안 수정 기록을 잇는 릴리스 증거는{" "}
            <Link to="/cs/isms-aml/isms-practical-guide#webapp-security">ISMS 실무 가이드</Link>에, 자격 증명을 작업 단위로 좁히는 원리는{" "}
            <Link to="/cs/ai/prompt-injection-poisoning-and-data-protection#secret-leakage">비밀 유출과 자격 증명 격리</Link>에 있다. 침해된 단계의 피해 반경을 권한으로 묶는 원칙은{" "}
            <Link to="/cs/ai/agent-control-boundaries#blast-radius">에이전트 통제 경계</Link>에서 다뤘다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까?</h2>
        <div className="mb-6">
          <ShortExplainer spec={CICD_REVIEW_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 저장소에 테스트가 1,000개 더 늘어 2,000개가 됐다. 흔들림 확률이 그대로 0.1%라면 PR이 빨간불을 볼 확률은 63.2%보다 커질까? 그리고 실패한 테스트만 재시도하는 정책은 진짜 버그 신호를 어떻게 바꿀까? (답: 3절, 8절)
          </p>
          <p className="leading-7">
            4절의 테스트 파일에 기록이 없는 새 파일 하나가 더해졌다. 개수로 나누는 방식과 최악값을 가정하는 시간 기반 방식 중 어느 쪽이 가장 느린 샤드를 덜 늘릴까? (답: 4절, 7절)
          </p>
          <p className="leading-7">
            6절의 PR이 액션을 커밋 해시로 고정하고 클라우드 키를 OIDC로 바꾼 상태였다면, 그날 무엇이 달라지고 무엇이 그대로였을까? (답: 6절, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
