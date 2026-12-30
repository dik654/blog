import { Link } from "react-router-dom";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import WatcherViz from "./viz/WatcherViz";
import NightTimelineViz from "./viz/NightTimelineViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { NAMES_SHORT, WHY_TWO_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 저장소(180만 줄, 23:10 메모리 부족)를 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 담당자를 깨울 알림과 감시 장치를 점검할 신호를 구분한다</h2>
        <ShortExplainer spec={WHY_TWO_SHORT} />
        <div className={`${PROSE} mt-6 mb-6`}>
          <p className="text-lg leading-8">
            3절의 저장소가 죽으면 그 숫자를 읽던 규칙도 함께 멈춘다. 그래서 감시하는 쪽도 둘로 나눠야 하는데, 그보다 먼저 알림부터 깨워야 할 것과 아침까지 기다려도 되는 것으로 가른다.
          </p>
        </div>
        <div className={PROSE}>
          <h3 className="mt-2 text-xl font-semibold">알림이 많으면 진짜 알림이 묻힌다</h3>
          <p className="leading-7">
            알림이 너무 많아 사람이 무시하기 시작하는 상태를 알림 피로라고 부른다. 한 장애 관리 업체의 2025년 보고서는 125개 조직에서 사람이 실제로 조치한 사건의 비율이 중앙값 18%라고 적었다. 다만 벤더 보고서이고 표본을 고른 방식은 공개되지 않았다.
          </p>
          <p className="leading-7">
            국내 한 SRE는 경고성 알림이 한 달 10,553개, 하루 약 350개였고 크리티컬이 되어서야 알아채는 일이 반복됐다고 적었다(경험담). 정리 뒤에는 한 달 453개로 95.7% 줄고 휴일과 새벽 전화도 70% 넘게 줄었다. 하루 30개를 넘으면 다른 일을 거의 못 한다는 것이 그의 경험칙이다.
          </p>
          <p className="leading-7">
            그래서 깨우는 기준을 좁힌다. 한 호출 서비스의 운영 지침은 한밤중에 사람을 깨우는 것은 무엇이든 즉시 사람이 조치할 수 있어야 한다고 쓴다. 요청 75%가 실패하면 밤에 깨우고, 48시간 뒤 디스크가 찬다면 업무 시간에, 인증서가 1주 뒤 만료된다면 티켓으로 보내는 식이다.
          </p>
          <p className="leading-7">
            SRE 책 모니터링 장의 바탕이 된 한 Google 엔지니어의 알림 원칙 글은 깨우는 알림이 급하고, 중요하고, 조치할 수 있고, 진짜여야 한다고 말한다. 기계적으로 같은 대응을 하는 호출이라면 사람 대신 자동화할 대상이라는 뜻이다. 깨우는 알림은 사용자가 겪는 증상에 걸고 원인 지표는 화면에 둔다(
            <Link to="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#symptom-cause">증상과 원인</Link>).
          </p>

          <h3 className="mt-8 text-xl font-semibold">장애 등급에 따라 호출할 인원을 정한다</h3>
          <p className="leading-7">
            깨운 다음에는 등급을 정하는데, 등급은 정확한 분류가 아니라 누구를 부르고 누구에게 알리고 회고를 쓸지 정하는 스위치다. 그래서 한 호출 서비스의 대응 지침은 항상 최악을 가정하라고 하며, 등급을 따지는 10분 사이에 장애가 SEV-1로 커진다고 경고한다.
          </p>
          <p className="leading-7">
            애매하면 높게 잡고 낮추는 일은 회고에서 한다. 카카오의 안정성 보고서도 작게 시작한 장애라도 복구가 예상보다 늦으면 한 단계 올린다고 적었다. 처음엔 작아 보여도 길어지면 영향이 커진다고 보는 셈이다(해석).
          </p>

          <h3 className="mt-8 text-xl font-semibold">감시자는 감시 대상 밖에 둔다</h3>
        </div>
        <WatcherViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            저장소나 울림을 전달하는 곳이 죽으면 알림이 오지 않고, 이 침묵은 아무 일 없는 밤과 구별되지 않는다. 그래서 항상 울리는 신호를 일부러 하나 만들어 회사 바깥 감시자에게 계속 보내고, 신호가 끊기면 바깥 감시자가 사람을 깨우게 한다. 이것이 데드맨 스위치다.
          </p>
          <p className="leading-7">
            핵심은 위치다. 바깥 감시자가 같은 저장소나 같은 클라우드 계정에 기대면 함께 죽어 다시 침묵한다. 1절의 상태 페이지가 장애 난 S3에 기대다 갱신을 못 한 것과 같은 구조다.
          </p>
          <p className="leading-7">
            고칠 사람이 들어가는 길도 마찬가지다. 카카오는 2022년 판교 화재 회고 발표에서(언론 정리) 모니터링과 배포 도구, 내부 권한 관리 같은 운영 도구의 이중화 미흡을 복구 지연의 가장 큰 원인으로 꼽았다. 권한 서버 대응은 10분 안팎이었지만 내부 접속망은 약 1시간 막혔다.
          </p>
          <p className="leading-7">
            둘을 두는 이유는 한쪽이 죽어도 남은 쪽이 사람을 깨우게 하려는 데 있고, 남은 쪽이 정말 남으려면 감시 대상과 같은 곳에 기대지 않아야 한다. 원리는 여기까지다. 남은 일은 각 칸을 업계가 쓰는 이름으로 바꾸는 것이다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 저장소, 전달기, 감시자, 역할의 표준 이름</h2>
        <ShortExplainer spec={NAMES_SHORT} />
        <div className={`${PROSE} mt-6 mb-6`}>
          <p className="text-lg leading-8">칸마다 하는 일은 앞에서 정했으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "Prometheus와 카디널리티",
              description: "숫자를 시간 순서로 모으는 저장소의 대표 구현이다. 지표 하나가 만드는 시계열 수를 카디널리티라고 부른다.",
              example: "3절의 9,000줄과 180만 줄이 카디널리티다. 공식 문서는 지표 하나의 카디널리티를 10 미만으로 두고, 100을 넘을 것 같으면 다른 방법을 찾으라고 한다.",
              boundary: "대부분 한 노드에서 돌아 메모리가 바닥나면 저장소 전체가 죽는다. 모으는 방식이 당겨 오기라 죽은 동안의 숫자는 비어 남는다.",
            },
            {
              term: "알림 규칙의 지속 조건(for)",
              description: "임계값을 한 번 넘었다고 울리지 않고 정해진 시간 동안 넘어 있을 때만 울리게 하는 조건이다.",
              example: "우아한형제들은 연속 도달 횟수 기준을 지표별로 조정해 경보 정밀도가 약 11배 올랐다고 밝혔다.",
              boundary: "횟수를 높이면 정확도는 오르지만 탐지는 늦어지므로 지표마다 따로 맞춘다.",
            },
            {
              term: "Alertmanager의 묶기, 억제, 묵음",
              description: "울림을 받아 같은 원인끼리 묶고, 상위 장애가 떠 있으면 하위 알림을 누르고, 계획 작업 동안 잠재운 뒤 사람에게 보내는 전달기다.",
              example: "네트워크가 갈라져 인스턴스 수백 개가 각자 울려도 묶기가 한 번의 호출로 줄인다.",
              boundary: "억제 규칙끼리 서로를 누르는 순환이 생기면 진짜 알림이 조용히 사라지므로 억제 규칙도 리뷰한다.",
            },
            {
              term: "Watchdog과 데드맨 스위치",
              description: "항상 울리는 알림(Watchdog)을 바깥 서비스로 계속 보내고, 끊기면 바깥 서비스가 사람을 깨우는 구조다.",
              example: "kube-prometheus 스택에는 Watchdog 규칙이 기본으로 들어 있다. 바깥 쪽은 heartbeat를 받는 서비스나 호출 서비스의 heartbeat 기능을 쓴다.",
              boundary: "백업과 배치 작업도 끝날 때 신호를 보내게 하면 같은 방식으로 조용한 실패를 잡는다.",
            },
            {
              term: "호출 서비스와 에스컬레이션",
              description: "울림을 전화와 문자로 바꿔 그 주 담당자를 깨우고, 응답이 없으면 다음 사람에게 넘기는 서비스다(PagerDuty, Opsgenie 등).",
              example: "PagerDuty 온콜 가이드는 에스컬레이션 시한을 5분으로 권하고, 휴대폰 방해 금지 모드를 호출 전화가 뚫게 설정하라고 한다.",
              boundary: "Opsgenie는 판매를 멈췄고 지원 종료일이 공지마다 달라(2027-04-05와 2027-12-15) 쓰는 조직은 공식 페이지에서 날짜를 다시 확인해야 한다.",
            },
            {
              term: "장애 등급(SEV)",
              description: "장애마다 붙이는 숫자로, 동원 범위와 공지 대상과 회고 여부를 정하는 스위치다.",
              example: "PagerDuty는 SEV-1~5를 두고 SEV-1·2에서 대형 장애 대응 체계를 켠다. 카카오는 1~3급을 둔다.",
              boundary: "등급 개수로 팀을 평가하면 등급을 낮게 매기려는 압력이 생긴다(해석).",
            },
            {
              term: "인시던트 커맨더(IC)와 역할",
              description: "장애 대응 전체를 지휘하되 직접 고치지 않는 사람이다. 고치는 사람, 기록하는 사람, 안팎에 알리는 사람은 따로 둔다.",
              example: "카카오는 컨트롤타워, 오퍼레이터, 커뮤니케이터, 운영책임자의 네 역할을 두고 컨트롤타워를 3순위까지 정해 둔다.",
              boundary: "작은 장애에서는 한 사람이 둘을 겸하지만, 고치는 일과 알리는 일은 되도록 나눈다.",
            },
            {
              term: "MTTM과 DTTM",
              description: "네이버 검색 SRE가 쓰는 지표다. MTTM은 경보가 발동해 해제될 때까지의 평균이고, DTTM은 겹친 경보 시간을 빼고 더한 값이다.",
              example: "1분짜리 경보 셋이 동시에 울리면 단순 합은 3분, 겹친 시간을 뺀 DTTM은 1분이다.",
              boundary: "경보가 발동하지 않은 장애는 잡히지 않으므로 경보 규칙의 사각지대는 따로 봐야 한다.",
            },
            {
              term: "합성 모니터링(synthetic monitoring)",
              description: "실제 사용자 대신 바깥 지점에서 정해진 간격으로 핵심 경로를 호출해 보는 감시다.",
              example: "로그인, 주문 API, 첫 화면을 다른 회사가 운영하는 지점에서 1분마다 부른다. 1절의 Slack에서 먼저 울린 것도 바깥 감시였다.",
              boundary: "바깥에서 본 성공과 실패만 알려 주므로 원인은 안쪽 지표와 로그로 찾는다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 180만 줄을 떠안다 죽은 것이 Prometheus이고, 그 순간 멈춘 것이 Alertmanager로 가던 울림이다. 같은 이름으로 그날 밤을 끝까지 따라가 본다.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 밤 11시 10분에 저장소가 멈춘 뒤 40분 동안 벌어진 일</h2>
        <NightTimelineViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절의 저장소를 다시 쓴다. 저녁 9시 배포로 user_id 라벨이 붙었고, 밤 11시 10분 시계열이 180만 줄에 닿아 Prometheus가 메모리 부족으로 재시작을 반복한다(가정). 누가 언제 깨고, 무엇을 먼저 할까?
          </p>
        </div>
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            11시 10분부터 안쪽 알림은 규칙이 읽을 숫자가 없어 하나도 오지 않는다. 대신 Watchdog 신호도 끊겨서, 1분마다 신호를 받던 바깥 감시자가 5분 동안 아무것도 받지 못한 11시 15분에 주 온콜에게 전화한다(가정).
          </p>
          <p className="leading-7">
            주 온콜은 11시 20분에 응답한다. 5분 안에 응답이 없으면 호출 서비스가 부 온콜에게 넘기게 되어 있어서, 샤워 중이거나 지하철에 있어도 누군가는 깬다. 응답 실패를 개인 책임으로 두지 않고 시스템이 흡수하는 장치다.
          </p>
          <p className="leading-7">
            11시 22분, 주 온콜은 고객 영향을 아직 모른다. 눈이 멀었다는 것 자체가 위험하니 애매한 쪽을 높게 잡아 SEV-2로 장애를 선언하고(가정) 자신이 IC를 맡는다. 부 온콜은 이름을 불러 복구를 맡기고, 10분 뒤 다시 묻겠다고 시한을 말해 둔다.
          </p>
          <p className="leading-7">
            IC는 그래프를 직접 보지 않는다. 기술 문제에 빠지는 순간 전체 시간과 공지를 아무도 보지 않게 되기 때문이다. 대신 바깥 합성 점검을 확인해 보니 주문 경로가 정상이라 고객 공지는 하지 않고, 내부에는 30분마다 짧게 알린다.
          </p>
          <p className="leading-7">
            임원이 언제 끝나느냐고 묻는다. IC는 시각을 약속하지 않고, 다음 소식을 11시 55분까지 주겠다고 답한다. 첫 가설은 자주 틀리고, 틀린 약속은 장애 자체보다 신뢰를 더 깎는다. 한 호출 서비스의 고객 연락 지침도 해결 시간 추정을 금지한다.
          </p>
          <p className="leading-7">
            11시 35분, 원인을 다 알기 전에 범용 완화 조치를 쓴다. 장애 직전 24시간 안의 변경인 9시 배포를 되돌리는 것이다. 우아한형제들은 2025년 장애 70여 건을 분석해, 첫 조치가 핫픽스였던 장애가 롤백으로 시작한 장애보다 평균 거의 두 배 오래 갔다고 밝혔다.
          </p>
        </div>
        <CalculationWalkthrough
          title="그날 밤 장애 대응에 걸린 시간"
          question="바깥 감시자가 있을 때와 없을 때 탐지까지 얼마나 차이가 나고, 이 장애는 몇 분짜리 경보로 남을까?"
          scope="저장소가 처음 죽은 23:10부터 경보가 해제된 23:50까지와, 바깥 감시자가 없었다면 사람이 알아챘을 다음 날 출근 시각만 센다."
          steps={[
            {
              label: "발생에서 탐지까지",
              expression: "23:15 − 23:10",
              result: "5분",
              reason: "바깥 감시자가 신호 없이 5분을 기다린 뒤 호출했다. 발생 시각과 탐지 시각을 따로 적어야 이 공백이 보인다.",
            },
            {
              label: "바깥 감시자가 없었다면",
              expression: "다음 날 09:00 − 23:10",
              result: "590분",
              reason: "안쪽 알림은 침묵하므로 출근한 사람이 빈 그래프를 볼 때까지 아무도 모른다.",
            },
            {
              label: "호출에서 응답까지",
              expression: "23:20 − 23:15",
              result: "5분",
              reason: "에스컬레이션 시한 5분 안이라 부 온콜로 넘어가지 않았다.",
            },
            {
              label: "경보 지속 시간",
              expression: "23:50 − 23:15",
              result: "35분",
              reason: "경보 발동에서 해제까지다. 10분을 넘으므로 네이버 방식의 대표 MTTM 계산에 들어간다.",
            },
            {
              label: "숫자가 빈 구간",
              expression: "23:50 − 23:10",
              result: "40분",
              reason: "저장소가 당겨 오는 방식이라 죽은 동안의 숫자는 나중에 채워지지 않는다.",
            },
          ]}
          conclusion="데드맨 스위치는 탐지를 590분에서 5분으로 당겼지만, 40분의 빈 구간은 어떤 경보로도 되돌리지 못한다. 그래서 저장소를 죽이는 라벨을 배포 전에 막는 일이 함께 필요하다."
          caveats={[
            "1분 신호와 5분 무신호, 23:10~23:50의 시각은 계산을 보이려고 정한 값이다(가정).",
            "5분 무신호 기준을 더 줄이면 탐지는 빨라지지만, 바깥 감시자와의 네트워크가 잠깐 흔들려도 사람이 깬다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            11시 50분 저장소가 정상으로 돌아오고 Watchdog 신호가 다시 바깥 감시자에 닿아 경보가 풀린다. 응답에서 지휘가 서기까지 걸린 시간은 2분이었다. Google SRE 워크북의 한 사례에서는 첫 호출 2시간 뒤에야 지휘 체계가 섰다.
          </p>
          <p className="leading-7">
            사람이 수동으로 발견했거나 감시가 실패한 장애는 회고 대상이다. Google SRE 책은 모니터링 실패를 회고 작성 기준에 넣어 감시 공백 자체를 장애로 다룬다(
            <Link to="/cs/cloud/kubernetes-sre-slo-burn-rate-upgrades#postmortem">회고 기준</Link>).
          </p>
          <p className="leading-7">
            남은 질문은 사람이다. 주 온콜은 밤 11시 15분부터 35분을 일했는데, 내일 아침 9시에 그대로 출근해야 할까? 이 질문은 9절에서 국내 판결과 함께 다룬다. 그 전에, 지금까지 쓴 규칙의 원문을 읽어 보자.
          </p>
        </div>
      </section>
    </>
  );
}
