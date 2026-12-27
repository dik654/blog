import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS_SHORT, REVIEW_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 7(limits) → review(prediction-questions). 질문은 공유 숫자(9,000줄·180만 줄, 5분 무신호, 35분 경보)를 그대로 쓴다. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 사람이 버티는 조건과 이 글 숫자의 경계</h2>
        <ShortExplainer spec={LIMITS_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            6절의 주 온콜은 35분 일했을 뿐이지만 그 주 내내 묶여 있었다. 호출이 0건인 주에도 노트북을 들고 다니고 장거리 운전을 피해야 한다. 온콜의 실제 비용은 호출 수가 아니라 그 주 동안 할 수 없는 일에 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">응답 시한이 생활 반경을 정한다</h3>
          <p className="leading-7">
            Google SRE 책은 응답 목표를 사용자 대면 서비스는 5분, 덜 민감한 시스템은 30분으로 든다. 워크북은 5분 목표면 사실상 이동할 수 없어 출퇴근 시간을 다른 사람이 메워야 한다고 적는다. 6절의 5분 에스컬레이션이 바로 이 생활 제약을 만든다.
          </p>
          <p className="leading-7">
            그래서 인원과 부하에도 상한을 둔다. 같은 책은 온콜이 업무 시간의 25%를 넘지 않게 단일 거점 최소 8명을 들고, 사건 하나에 원인 분석과 후속 작업까지 평균 약 6시간이 들어 12시간 교대에 사건 2건이면 꽉 찬다고 본다. 하루 호출 중앙값은 0이 정상이라고도 적었다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">국내에서 대기시간이 근로시간이 되는 기준</h3>
        </div>

        <div id="limits-labor-act" className="mt-4 scroll-mt-20">
          <CitationBlock source="근로기준법 제50조 제3항 (2012.2.1 신설, 조문 문구는 위키문헌 판본으로 확인)" citeKey={5} href="https://www.law.go.kr/법령/근로기준법">
            <q>작업을 위하여 근로자가 사용자의 지휘·감독 아래에 있는 대기시간 등은 근로시간으로 본다</q>
          </CitationBlock>
        </div>
        <div className={`${PROSE} mt-3`}>
          <p className="leading-7">
            그럼 온콜 대기는 지휘·감독 아래의 대기일까? 법원은 이름이 당직이냐 온콜이냐가 아니라 실제로 얼마나 묶였는지를 본다. 고용노동부의 근로시간 판단 기준 페이지는 대법원 2014다74254를 인용해, 사용자의 지시, 참여 의무, 거부했을 때 불이익, 시간과 장소 제한의 정도를 따져 사례별로 판단한다고 적는다.
          </p>
          <p className="leading-7">
            가장 가까운 대법원 판결은 2024년 11월 14일 선고된 2021다220062 등이다. 병원 간호사와 방사선사의 자택 콜대기 사건인데, 원심은 대기시간 전부를 근로시간으로 봤으나 대법원은 파기 환송했다. 콜 건수 자료만으로는 근무 밀도 차이도, 콜을 받으면 몇 분 안에 출근해야 했는지도 알 수 없다는 이유였다.
          </p>
          <p className="leading-7">
            대법원이 다시 든 판단 요소는 통상 근무시간의 구속에서 완전히 벗어났는지, 본래 업무에 종사하는 빈도와 시간의 길이, 충분한 수면이 보장되는지다(한국노동연구원 판례리뷰). 반대쪽에는 자유롭게 쓸 수 있는 대기라면 휴게시간으로 본다고 회신한 고용노동부의 2013년 행정해석이 있다.
          </p>
          <p className="leading-7">
            IT 장애 대응 대기를 직접 다룬 판결은 하급심 두 건이 보도로 확인된다. 하나는 소프트웨어 장애 원격 지원 엔지니어 사건이다. 대기자는 회사 노트북과 휴대전화를 지참했지만 장애 접수 뒤 1시간 안에 고객에게 연락하면 됐고, 대기수당은 평일 1만 원, 휴일 3만 원이었다.
          </p>
          <p className="leading-7">
            법원은 대기 중 접수가 통상근무의 10%에도 못 미쳤고, 머물 장소가 정해지지 않았으며, 1시간의 여유가 있어 늘 긴장하거나 잠을 못 잘 수준이 아니라고 봤다. 그래서 대기시간은 근로시간이 아니고 실제 처리한 시간만 수당 대상이라고 판단했다(서울중앙지법, 2020년 보도).
          </p>
          <p className="leading-7">
            다른 하나는 하드웨어 장애 출동 엔지니어 사건이다. 회사는 고객사에 신고 뒤 2시간 안 방문을 약속했고, 사무 공간 없이 자택에서 대기시켰으며, 배정 거절 건수를 인사평가에 넣고 거절과 지각에 소명을 요구했다(서울중앙지법, 2022년 9월 선고).
          </p>
          <p className="leading-7">
            법원은 소정근로시간 중의 자택 대기와 고객사로 가는 이동시간을 근로시간으로 봤다. 자택을 대기 장소로 지정한 이상 자택도 근무지라는 논리다. 다만 6주마다 1주씩 순번으로 선 근무시간 외 당직은 요청이 없으면 쉴 수 있었고 출동이 드물었으며 수당을 받았다는 이유로 인정하지 않았다.
          </p>
          <p className="leading-7">
            두 판결을 겹치면 법원이 보는 것은 네 가지다. 호출이 통상근무에 비해 얼마나 잦은지, 응답 시한이 얼마나 빡빡한지, 머물 장소를 정했는지, 거절과 지연을 평가와 소명으로 통제하는지다. 두 건 모두 1심 판단이라 상급심 기준은 아니다(해석).
          </p>
          <p className="leading-7">
            6절의 팀에 대 보면, 5분 응답과 노트북 지참은 1시간 여유를 준 첫 사건보다 빡빡하다. 응답 시한을 짧게 잡고 호출 거절을 평가에 넣고 호출이 잦을수록, 대기는 근로시간이 아니고 수당은 소액인 설계를 버티기 어려워진다(해석). 그래서 호출 시각, 응답 시각, 작업 시간을 남겨 둔다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">밤에 깬 다음 날의 규칙은 미리 정한다</h3>
          <p className="leading-7">
            해외 개발자 커뮤니티의 한 경험담은 밤 10시 이후 15분 넘는 사건이면 다음 날 반차, 1시간을 넘으면 하루를 쉬는 정책을 소개했다(경험담). 6절의 35분 대응이면 반차다. 새벽 장애 뒤 대체 휴무 1시간을 제안받고 회사를 떠났다는 경험담도 같은 커뮤니티에 있다.
          </p>
          <p className="leading-7">
            규칙을 미리 정하는 것은 부담이 고르게 퍼지지 않기 때문이다. PagerDuty의 2021년 플랫폼 데이터 보고서에서 호출 상위 10% 사용자는 업무 외 호출이 한 달 19회로 중앙값의 10배였고, 업무 외 대응이 잦은 사람은 퇴사할 가능성도 높았다(상관 관계). 평균만 보지 말고 개인별로 봐야 하는 이유다.
          </p>
        </div>

        <ProgressiveDetail
          title="당직이니 근로시간 규정에서 빼면 되지 않을까?"
          preview="근로기준법 제63조의 감시·단속적 근로는 고용노동부 장관의 승인이 요건이라 회사 판단만으로는 뺄 수 없다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              근로기준법 제63조 제3호는 감시 또는 단속적으로 근로하는 사람으로서 장관의 승인을 받은 사람에게 근로시간·휴게·휴일 규정을 적용하지 않는다. 시행규칙 제10조는 감시적 근로를 정신적·육체적 피로가 적은 감시 업무로, 단속적 근로를 대기시간이 많은 간헐적 업무로 정의한다.
            </p>
            <p className="leading-7">
              장애 대응은 호출되면 고강도 작업이 되어 피로가 적은 감시와 맞지 않고, 단속적 근로로 보려 해도 승인이 있어야 한다. IT 온콜을 이 제도로 빼기는 구조상 어렵다고 읽힌다(해석). 시행규칙은 2026년 12월 8일 일부 개정됐으니 쓰기 전에 현행 조문을 다시 확인해야 한다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="정액 당직 수당은 임금일까?"
          preview="고용노동부 회시는 실비 변상이 아닌 일정액 수당을 일·숙직 근로의 대가인 임금으로 본다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              근로기준정책과-2168(2021.7.21) 회시는 일·숙직에 실비 변상이라 할 특별한 사정 없이 일정액 수당을 주면 임금에 해당한다고 답했고, 업무 강도에 따라 연장·야간·휴일근로로 볼 여지도 있다고 덧붙였다. 이 문장은 공식 페이지가 아니라 법률 정보 플랫폼의 재수록본으로 확인했다.
            </p>
            <p className="leading-7">
              교통비 성격의 정액으로 설계한 온콜 수당도 실제 호출 대응이 잦으면 가산수당 문제로 넘어갈 수 있다는 뜻이다(해석). 해외는 주 단위 고정 수당이 흔하고, 한 온콜 도구 회사의 2022년 설문에서는 응답자의 40% 넘게 보상이 없었다.
            </p>
          </div>
        </ProgressiveDetail>

        <ProgressiveDetail
          title="트레이스를 다 남기지 않고 에러만 남길 수 있을까?"
          preview="끝난 뒤 보고 고르는 테일 샘플링은 가능하지만, 설정 한 줄이 아니라 상태를 가진 새 분산 시스템이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              요청 시작 때 남길지 정하는 헤드 샘플링은 싸지만, 결과를 모르는 시점이라 에러 트레이스를 반드시 남기지는 못한다. 끝난 뒤 고르는 테일 샘플링은 한 트레이스의 모든 구간이 같은 수집기 인스턴스에 모여야 해서, 앞단에 트레이스 ID로 나눠 보내는 계층을 하나 더 둔다.
            </p>
            <p className="leading-7">
              OpenTelemetry 수집기의 테일 샘플링 기본값은 결정 대기 30초, 보관 트레이스 50,000개다. 늦게 온 구간은 결정을 놓치고, 넘치면 가장 오래된 트레이스부터 결정 전에 버려진다. 이 시스템도 감시 대상이다.
            </p>
          </div>
        </ProgressiveDetail>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            이 글의 숫자에도 경계가 있다. 파드 30개, 36만 명, 8 GiB, 23:10~23:50은 계산을 위한 가정이고, 100만 줄당 4.5 GiB는 2019년 판 저장소의 최악 조건 추정이다. 조치율 18%는 벤더 보고서, 하루 350개와 반차 규칙은 개인 경험담이다.
          </p>
          <p className="leading-7">
            판결도 법칙이 아니다. 대법원 판결은 병원 직종 사건이고 IT 사건 두 건은 1심이며, 판결문이 아니라 보도와 평석으로 확인했다. 회사의 실제 설계에는 노무 전문가의 판단을 따로 받아야 한다.
          </p>
          <p className="leading-7">
            고르는 기준은 첫 질문으로 돌아간다. 감시와 호출이 무엇에 기대는지 묻고, 같은 저장소나 계정이나 접속망에 기대면 바깥으로 뺀다. 깨우는 알림은 즉시 조치할 것만 남기고, 그 알림을 받는 사람이 묶인 시간은 응답 시한과 기록과 보상으로 함께 설계한다.
          </p>
          <p className="leading-7">
            서비스 수준 목표에서 소진율 경보를 만드는 방법은{" "}
            <Link to="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#multiwindow">다중 창 소진율 경보</Link>에, 회고의 작성 기준은{" "}
            <Link to="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#postmortem">비난 없는 회고</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <ShortExplainer spec={REVIEW_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 user_id 대신 값이 4개뿐인 결제 수단 라벨을 더했다면, 시계열은 몇 줄이 되고 저장소는 버틸까? (답: 3절, 7절)
          </p>
          <p className="leading-7">
            바깥 감시자를 저장소와 같은 클라우드 계정에 두었고 그 계정의 자격 증명이 만료됐다면, 6절의 밤은 언제 누가 알아챌까? (답: 4절, 6절)
          </p>
          <p className="leading-7">
            응답 시한을 5분에서 1시간으로 늘리고 호출 거절을 평가에서 뺀다면, 탐지에서 복구까지의 시간과 대기시간의 법적 판단은 각각 어느 쪽으로 움직일까? (답: 6절, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
