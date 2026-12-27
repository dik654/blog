import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DCM_LIMITS_SHORT, DCM_QUIZ_SHORT } from "./viz/leads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(10,000건, 5%·20%, 1%→10%, 40초·2초)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 되돌릴 수 없는 계층과 이 글 숫자의 경계</h2>
        <div className="mb-6">
          <ShortExplainer spec={DCM_LIMITS_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            6절의 릴리스는 비율을 0으로 돌려 끝났다. 그런데 되돌리기 버튼이 닿지 않는 계층도 있는 법이다. CrowdStrike 사고에서 부팅 자체가 안 되는 기기는 원격으로 되돌릴 수 없었고, 복구는 사람이 한 대씩 하는 일이 됐다.
          </p>
          <p className="leading-7">
            당시 한 개발자 커뮤니티 글타래에는 클라우드 서버를 하나씩 내려 디스크를 정상 서버에 붙이고, 문제 파일을 지운 뒤 다시 켰으며 약 30명이 매달렸다는 경험담이 있다(경험담). 그래서 변경 위험을 평가할 때는 터지면 원격으로 되돌릴 수 있는지를 따로 묻는다.
          </p>
          <p className="leading-7">
            되돌릴 경로 자체가 없던 경우도 있다. Cloudflare의 CEO가 같은 커뮤니티에 직접 적은 바로는, 2025년 11월에는 정상 파일을 배포 대기열에 넣을 방법이 없었던 탓에, 나쁜 파일 생성을 멈추고 이전 파일을 시험해 넣은 뒤 프로세스를 다시 시작해야 했다. 코드에는 있는 되돌리기 버튼이 설정에는 없는 조직이 많다(해석).
          </p>
          <p className="leading-7">
            복구도 단계적으로 한다. Google은 2025년 6월, 재시작한 서비스가 한꺼번에 공유 데이터 저장소로 몰려 한 리전의 복구가 늦어졌고 무작위 지수 백오프가 없었다고 적었다. Meta는 2021년 전력 사용량이 급변할 위험 때문에 서비스를 천천히 다시 켰다.
          </p>
        </div>

        <ProgressiveDetail
          title="모바일 앱처럼 되돌릴 수 없는 배포는 어떻게 할까?"
          preview="되돌리기 대신 일부에게만 먼저 내고, 멈추고, 앞으로 고치고, 플래그로 끈다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              뱅크샐러드는 모바일 앱은 새 버전을 배포하면 그 배포를 되돌릴 수 없다고 적는다. 그래서 주 단위로 출시하고, 미완성 기능은 기능 플래그로 숨기고, 앱 스토어의 단계적 출시로 약 5%에게 먼저 자동 업데이트한다.
            </p>
            <p className="leading-7">
              지표와 고객 문의가 정상이면 전체로 넓히고, 문제가 있으면 출시를 멈추고 고친 버전을 낸다. 크래시율 같은 수치 기준은 공개하지 않았다. 롤백이 막힌 계층에서는 멈추기와 앞으로 고치기와 끄기가 안전장치가 되는 셈이다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="두 벌 환경을 바꿔 끼우면 표 구조 문제도 사라질까?"
          preview="아니다. 앱은 두 벌이어도 데이터베이스는 대개 한 벌이라 결국 확장·축소로 넘어간다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              똑같은 환경 두 벌을 두고 라우터만 바꾸는 방식은 되돌리기가 빠르다. 하지만 martinfowler.com의 글은 스키마 변경을 앱 업그레이드와 떼어, 구·신 두 버전을 모두 지원하는 스키마로 먼저 바꾸라고 한다. 6절의 더하기 먼저와 같은 이야기다.
            </p>
            <p className="leading-7">
              새 환경에서 처리한 거래가 되돌린 옛 환경에는 없을 수 있다는 문제도 같은 글에 있다. 서버 메모리의 세션, 빈 캐시, 오래 붙어 있는 연결, 양쪽에서 함께 도는 예약 작업은 따로 챙긴다(해석). 전환 기간에는 용량도 두 배가 든다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="금요일 배포는 금지해야 할까?"
          preview="데이터는 금요일 장애가 덜 나지만 오래 간다고 말할 뿐, 금요일 배포가 장애를 더 만든다고 말하지는 않는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              UptimeRobot이 약 440만 건의 장애를 집계한 자료에서, 금요일 저녁에 시작한 장애가 24시간 넘게 간 비율은 2.9%로 다른 평일 저녁 1.4%의 약 2배였다. 장애 건수는 오히려 약 27% 적었다. 원문은 이 데이터에 배포 시점이 기록돼 있지 않다고 직접 밝힌다.
            </p>
            <p className="leading-7">
              AWS와 Slack은 지켜볼 사람이 있는 시간에만 배포한다. 그러니 질문을 바꾸는 편이 낫다. 요일이 아니라, 변경을 낸 사람이 결과를 지켜볼 수 있는가, 그리고 우리 배포가 사람 없이도 스스로 멈추는가를 묻는 것이다(해석).
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            앞에 나온 숫자에도 경계가 있다. 분당 10,000건, 경보선 3%, 40초 조회, 2초 상한, 1분 확인 주기는 계산을 보이려고 정한 값이다. 평소 오류를 0으로 둔 것도 단순화라서, 실제로는 대조군에도 잡음이 있어 차이의 통계 판정이 따로 든다.
          </p>
          <p className="leading-7">
            사례의 성격도 다르다. Google의 약 70%는 내부 경험치, Uptime의 41%와 DORA의 2.6배는 설문이다. 토스뱅크의 해시 고정과 자동 되돌리기 조건은 발표 영상 자동 자막에서 옮긴 것이고, 단계별 대기 시간과 임계치는 발표에 없다.
          </p>
          <p className="leading-7">
            그래도 고르는 기준은 첫 질문으로 돌아간다. 이 변경이 잘못됐다면 몇 명이 몇 분 동안 맞는가, 그리고 되돌릴 수 있는가? 빠른 길이 필요하면 남기되 일부에게 먼저 가게 하고, 표 구조는 더하기부터 하며, 되돌리기도 변경으로 시험한다.
          </p>
          <p className="leading-7">
            단계를 나눠 넓히는 문 자체와, 원하는 상태와 실제의 차이를 찾는 방법은{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#config-drift">서버 운영의 안전한 변경</Link>에 있다. 컨테이너를 갈아 끼울 때 요청을 잃지 않는 종료 순서는{" "}
            <Link to="/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa#termination-flow">컨테이너 교체와 종료 순서</Link>에서 볼 수 있고, 모든 지점이 같은 변경을 같은 순간에 받는 실패는{" "}
            <Link to="/cs/saas/anycast-delivery-continuity#correlated-change">상관 변경의 파급 범위</Link>에서 다룬다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 어떻게 될까</h2>
        <div className="mb-6">
          <ShortExplainer spec={DCM_QUIZ_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            3절의 서비스에서 전체 경보선을 3%에서 1%로 낮추면 5% 카나리의 20% 결함은 전체 화면에 잡힐까? 대신 무엇을 잃을까? (답: 3절, 8절)
          </p>
          <p className="leading-7">
            6절의 릴리스가 새 칸을 더하는 동시에 옛 칸을 지웠다면, 10% 단계에서 자동 되돌리기가 동작한 순간 몇 %의 사용자가 오류를 볼까? (답: 6절, 7절)
          </p>
          <p className="leading-7">
            사용자 해시 대신 요청마다 버전을 고르게 바꾸면, 10% 단계의 오류율 판정은 그대로여도 사용자 경험은 어떻게 달라질까? (답: 6절)
          </p>
        </div>
      </section>
    </>
  );
}
