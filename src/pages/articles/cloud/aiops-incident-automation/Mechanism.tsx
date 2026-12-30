import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AgentSplitViz from "./viz/AgentSplitViz";
import IncidentTraceViz from "./viz/IncidentTraceViz";
import { AIOPS_NAMES_SHORT, AIOPS_SPLIT_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 하루 20건 가운데 한 건과 가설 3개·50회를 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 알림을 처리할 담당자와 AI가 맡을 일을 나눈다</h2>
        <div className="mb-6">
          <ShortExplainer spec={AIOPS_SPLIT_SHORT} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            3절의 계산은 맞는 요약을 받을 사람이 정해져 있고, 신뢰도가 그럴듯함이 아니라 실제 비교에서 나온다고 전제했다. 공개 사례들은 앞의 것을 AI보다 먼저, 뒤의 것을 AI 안의 구조로 만들었다.
          </p>
          <h3 className="mt-8 text-xl font-semibold">장애 요약을 받을 담당자가 필요하다</h3>
          <p className="leading-7">
            토스의 프런트엔드 플랫폼팀은 처음에 서버 오류 알림을 받으면 어느 서비스 것인지 직접 찾아 담당자를 불렀다. 발표자는 이 방식이 전혀 확장되지 않았다고 말했다[발표].
          </p>
          <p className="leading-7">
            팀은 서비스마다 있는 에러 추적 프로젝트를 기준으로 담당자를 이어 붙이고, 코드 오너에서 같은 팀의 다른 사람, 다시 상위 조직의 개발자로 넘어가는 호출 순서를 걸었다. 시스템을 가장 잘 아는 사람부터 부르려는 순서다[발표].
          </p>
          <p className="leading-7">
            호출 도구를 따로 붙인 이유는 담당자가 알림을 실제로 인지했는지 기록하려는 데 있다. 서비스가 늘 때마다 사람이 설정 화면을 고칠 수는 없으니, 매핑과 호출 정책도 코드로 옮겨 메인 브랜치에 머지되면 자동으로 등록되게 했다[발표].
          </p>
          <p className="leading-7">
            이 층이 왜 AI보다 먼저인지는 3절의 16건을 보면 드러난다. 담당자가 정해지지 않은 알림에 요약을 붙여 봤자 플랫폼팀 채널에 더 긴 글이 쌓일 뿐이며(해석), 공개된 AI 분석 사례들은 모두 이 매핑이 이미 있는 상태에서 출발했다.
          </p>
          <p className="leading-7">
            닫는 쪽도 먼저 나눴다. 스파이크가 지나가 자동으로 꺼진 알림이 잔불처럼 남아 주말이나 새벽에 다시 터지자, 같은 팀은 알림이 멈춘 이유를 담당자의 인지, 에러 빈도 감소, 사람이 누르는 대응 확인 완료의 세 단계로 기록하게 됐다[발표].
          </p>
          <p className="leading-7">
            이 구분은 AI를 평가할 때 정답 자료가 된다. 트래픽이 줄어 조용해진 것과 실제로 고친 것을 같은 종료로 남기면, 그 기록으로 만든 평가셋은 틀린 결론에도 점수를 준다(해석).
          </p>
          <h3 className="mt-8 text-xl font-semibold">한 에이전트에 비교까지 맡겼을 때 놓친 점</h3>
          <p className="leading-7">
            우아한형제들은 하루 평균 20건 오는 에러 알림을 분석하는 에이전트를 만들면서 이 문제를 숫자로 남겼다. 프롬프트에 대안 가설과 비교하라고 적고 여섯 번 돌렸는데, 실제로 비교한 것은 0번이었다.
          </p>
          <p className="leading-7">
            그래서 구조를 바꿨다. 모델이 '최근 N분' 같은 날짜 계산을 틀렸던 터라 정해진 첫 조회는 코드가 고정 쿼리로 먼저 돌린다. 로그는 원인이 시작된 곳이 아니라 증상이 드러난 곳에 찍히므로, 사람이 검수한 서비스 지도도 함께 넣는다.
          </p>
          <p className="leading-7">
            그 위에서 가설 2~4개마다 맥락이 분리된 조사자를 두고, 고르는 평가자와 여섯 관점으로 반박해 보는 검증자를 따로 세운다. 도구 호출은 조사자당 10회이며 채택된 가설에만 20회를 더 주는데, 이 구조는 한 에이전트가 못 풀던 과거 사례 3건을 풀었다.
          </p>
        </div>
        <AgentSplitViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            가설이 셋이라면(가정) 알림 한 건이 쓰는 도구 호출에는 상한이 생긴다. 예산이 왜 필요한지는 다른 회사의 경험에 나온다. 한 장애 대응 도구 회사는 에이전트를 운영에 붙이자 관측팀이 에이전트가 대시보드 쿼리를 쏟아 낸다고 반발했다고 적었다.
          </p>
        </div>
        <CalculationWalkthrough
          title="알림 한 건으로 도구를 최대 몇 번 호출할까?"
          question="가설 3개짜리 알림 한 건에서 조사 구조가 쓸 수 있는 도구 호출은 최대 몇 회일까?"
          scope="한 알림의 조사 단계만 센다. 코드가 먼저 돌리는 초동 조회는 넣지 않으며, 가설 수 3은 가정이다."
          steps={[
            {
              label: "조사자 기본 예산",
              expression: "조사자 3명 × 10회",
              result: "30회",
              reason: "가설마다 맥락을 나눈 조사자가 각자 10회까지 도구를 부른다.",
            },
            {
              label: "채택 가설 추가 예산",
              expression: "채택 1개 × 20회",
              result: "20회",
              reason: "평가자가 고른 가설만 더 깊이 파고, 기각된 가설에는 더 쓰지 않는다.",
            },
            {
              label: "알림 한 건의 상한",
              expression: "30회 + 20회",
              result: "50회",
              reason: "감시 시스템에 가는 쿼리 부하와 모델 토큰 비용의 위쪽 끝이 정해진다.",
            },
          ]}
          conclusion="가설 셋이면 알림 한 건은 도구를 50회 넘게 부르지 않는다. 비교를 구조로 강제하면서 비용과 감시 시스템 부하의 상한도 같이 정해지는 셈이다."
          caveats={[
            "10회와 20회는 공개된 한 회사의 값이다. 다른 조직에서는 과거 장애로 다시 잰다.",
            "공개 사례의 가설 수는 2~4개라 상한은 40~60회 사이에서 움직인다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            나누는 이유가 비교에만 있지는 않다. Datadog은 첫 버전에서 도구 12번의 결과를 한꺼번에 요약했더니 눈에 띄는 상류 서비스 에러에 끌려가 틀린 결론을 냈다고 적었고, 그래서 가설마다 인과를 따로 검증하는 구조로 바꿨다.
          </p>
          <p className="leading-7">
            즉 AI 앞에는 주인을, AI 안에는 서로 물들지 않는 역할을 둔다. 구조가 여기까지 그려졌으니 이제 각 칸을 업계가 부르는 이름으로 바꿔 보자.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 알림 처리 다섯 단계에서 쓰는 도구의 이름</h2>
        <div className="mb-6">
          <ShortExplainer spec={AIOPS_NAMES_SHORT} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">칸마다 하는 일은 정해졌으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "AIOps",
              description: "장애 알림의 분류, 원인 분석, 조치 일부에 기계 학습이나 LLM을 쓰는 운영 방식을 넓게 부르는 말이다.",
              example: "이 글의 셋째 칸(원인 좁히기)에 LLM 에이전트를 넣는 것이 가장 흔한 형태다.",
              boundary: "AI를 썼다는 뜻일 뿐, 어느 칸까지 맡겼는지는 말해 주지 않으므로 칸마다 따로 적는다.",
            },
            {
              term: "소유자 매핑과 에스컬레이션",
              description: "알림을 서비스와 담당자에 잇고, 응답이 없으면 다음 사람을 부르는 순서다.",
              example: "토스는 서비스별 에러 추적 프로젝트로 담당자를 잇고 코드 오너 → 같은 팀 → 상위 조직 순으로 부른다[발표].",
              boundary: "매핑이 낡으면 호출이 퇴사자나 다른 팀에게 간다. 그래서 설정을 코드로 두고 머지 때 등록한다.",
            },
            {
              term: "인지·해결·확인 완료(ack, resolve, close)",
              description: "알림이 멈춘 이유를 담당자의 인지, 지표 회복, 사람의 대응 확인으로 따로 남기는 종료 상태다.",
              example: "자동 resolve 뒤 잔불이 남아 새벽에 재발한 경험에서 세 번째 단계를 사람 몫으로 두었다[발표].",
              boundary: "자동 resolve만 남기면 조용해진 것과 고친 것이 같은 기록이 된다.",
            },
            {
              term: "근본 원인 분석(RCA)과 MTTM",
              description: "RCA는 장애가 시작된 원인을 찾는 일이고, MTTM은 완화까지 걸린 평균 시간이다.",
              example: "Google SRE는 원인을 다 밝히기 전에 피해부터 멈추는 것이 우선이라서 AI 도구의 목표 지표를 MTTM으로 둔다.",
              boundary: "MTTR(복구까지)과 섞어 쓰면 같은 사고의 숫자가 회사마다 달라진다.",
            },
            {
              term: "초동 조회와 서비스 지도",
              description: "AI가 보기 전에 코드가 고정 쿼리로 모으는 첫 자료와, 사람이 검수한 서비스 의존 관계 파일이다.",
              example: "4절의 '최근 N분' 계산을 코드가 맡고, 지도는 증상 쪽 로그에서 상류 원인으로 거슬러 가는 길을 준다.",
              boundary: "지도가 실제 호출 관계와 어긋나면 에이전트가 틀린 상류를 고른다. 지도도 검수 대상이다.",
            },
            {
              term: "조사자·평가자·검증자",
              description: "가설마다 맥락을 나눈 조사 에이전트, 가설을 고르는 평가 에이전트, 결론을 깨 보려는 검증 에이전트다.",
              example: "4절의 3명 × 10회 + 20회 = 50회 구조다. incident.io는 반론을 맡는 에이전트를 따로 둔다.",
              boundary: "역할을 나눠도 같은 모델이 같은 착각을 공유할 수 있다. 근거 링크 대조는 코드로 남긴다.",
            },
            {
              term: "골드셋과 백테스트",
              description: "사람이 정답을 확정한 과거 장애 묶음과, 그 장애를 다시 돌려 AI가 맞혔을지 재는 평가다.",
              example: "우아한형제들은 1년 치 274건으로 골드셋을 만들고 6개 항목을 0/1로 세 번 채점해 다수결로 정한다.",
              boundary: "사고 뒤에 생긴 자료가 섞이면 점수가 부푼다(8절).",
            },
            {
              term: "정밀도와 도달 범위",
              description: "말한 것 가운데 맞은 비율과, 전체 알림 가운데 AI가 말한 비율이다. 둘은 서로 맞바꾸는 관계다.",
              example: "3절의 임계는 도달 범위를 60%(12/20)로 줄이고 정밀도를 약 92%로 올렸다.",
              boundary: "정밀도만 올리면 AI가 거의 말하지 않게 된다. 사람 몫 8건의 처리 시간도 같이 본다.",
            },
            {
              term: "닫힌 조치 집합과 위험 메타데이터",
              description: "AI가 고를 수 있는 조치를 미리 정한 몇 가지로 묶고, 도구마다 안전·되돌림 가능·파괴적 같은 위험 표시를 붙인 것이다.",
              example: "Google SRE의 완화 조치는 트래픽 빼기(drain), 롤백, 재시작, 용량 추가로 일반화돼 있다.",
              boundary: "도구 하나의 위험 표시만으로는 맥락을 알 수 없다. 피크 시간이나 설정 반영 중 같은 조건은 정책 계층이 본다.",
            },
            {
              term: "TTFT, prefix cache, KV 캐시 사용률",
              description: "첫 토큰까지 걸린 시간, 앞부분이 같은 요청끼리 계산을 재사용하는 기능, 그 재사용 공간이 GPU 메모리에서 차지한 비율이다.",
              example: "분석 에이전트가 부르는 LLM 서버의 상태를 볼 때 건당 지연 대신 이 신호를 본다(8절).",
              boundary: "정의가 도구마다 달라 정의가 같을 때만 숫자를 비교한다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 임계는 정밀도와 도달 범위를 맞바꾼 것이고, 4절의 50회는 조사자·평가자 구조의 예산이다. 같은 이름을 써서 알림 한 건을 끝까지 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 새벽에 온 알림 한 건을 누가 처리하고 종료할까?</h2>
        <IncidentTraceViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절의 하루 20건 가운데 한 건이 새벽에 울렸다고 해 보자(가정). 주문 서비스의 5xx 오류가 늘었고 원인 후보는 세 가지다. 이 알림은 누구의 손을 거쳐 닫힐까?
          </p>
          <p className="leading-7">
            맨 앞의 두 칸에는 AI가 없다. 매핑 코드가 주문 서비스의 코드 오너를 불러 인지를 기록하면, 코드가 고정 쿼리로 최근 구간의 에러, 지연, 배포 이력을 모으고 서비스 지도를 붙인다. 이 자료는 몇 번을 돌려도 같다.
          </p>
          <p className="leading-7">
            AI는 셋째 칸에서 처음 일한다. 세 조사자가 10회씩 30회를 쓰고 평가자가 고른 가설 하나에 20회가 더 가니 최대 50회다. 검증자를 통과한 결론의 신뢰도가 임계를 넘었으므로, 이 알림은 3절에서 말하는 12건 가운데 하나가 된다.
          </p>
          <p className="leading-7">
            그다음부터는 사람이 누른다. 에이전트는 이슈 초안을 써 두기만 하고 생성 버튼은 담당자 몫이다. 결론이 직전 배포를 가리켜 롤백을 제안해도 정책 계층이 그 서비스에 설정 반영이 도는 중인지 먼저 보는데, Google 원문의 예시처럼 롤백은 대체로 안전하지만 설정 반영 중에는 그렇지 않다.
          </p>
          <p className="leading-7">
            실행 직전에는 담당자가 확인을 입력한다. 마지막으로 에러가 줄어 resolve가 찍혀도 사람이 대응 확인 완료를 누르기 전에는 닫지 않으며, 이 기록이 다음 달의 골드셋이 된다.
          </p>
          <p className="leading-7">
            이 흐름이 시간을 얼마나 바꾸는지는 우아한형제들이 도입 전 26건과 도입 뒤 20건을 비교해 공개했다. 평균만 보면 놓치는 모양의 결과다.
          </p>
        </div>
        <CalculationWalkthrough
          title="처리 시간은 어느 단계에서 줄었을까?"
          question="분석 에이전트 도입 전후로 첫 정보, 결론까지의 평균·중앙값, 최장 시간은 얼마나 달라졌을까?"
          scope="우아한형제들이 공개한 도입 전 26건과 도입 뒤 20건의 시간 지표만 쓴다. 두 묶음은 서로 다른 사건이다."
          steps={[
            {
              label: "첫 정보까지(중앙값)",
              expression: "213초(3분 33초) − 30초",
              result: "183초 빨라짐",
              reason: "코드가 초동 조회를 먼저 돌리고 에이전트가 바로 요약을 붙이니 첫 단서가 빨리 온다.",
            },
            {
              label: "결론까지(평균)",
              expression: "927초(15분 27초) − 449초(7분 29초)",
              result: "478초 줄어 약 절반",
              reason: "평균은 오래 끈 사건 몇 개에 크게 끌린다.",
            },
            {
              label: "결론까지(중앙값)",
              expression: "269초(에이전트 4분 29초) − 255초(사람 4분 15초)",
              result: "14초 느림",
              reason: "보통의 알림에서는 사람과 에이전트가 거의 같다.",
            },
            {
              label: "가장 오래 걸린 건",
              expression: "140분 → 11분",
              result: "129분 줄어듦",
              reason: "평균이 준 이유가 여기 있다. 오래 끄는 사건이 사라진 것이다(해석).",
            },
          ]}
          conclusion="중앙값은 거의 그대로이고 꼬리가 줄었다. 이 흐름의 효과는 보통의 알림을 몇 초 줄이는 것보다 몇 시간짜리 헤맴을 없애는 데서 나온다."
          caveats={[
            "도입 전후 표본이 26건과 20건으로 작고 사건도 다르다. 같은 사건을 사람과 에이전트가 함께 푼 비교가 아니다.",
            "결론의 정확도는 이 표에 없다. 빨리 틀린 결론에 닿는 것도 시간 지표로는 좋아 보인다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            따라가 보니 AI가 일한 칸은 조사와 발언 둘뿐이고, 주인 찾기와 초동은 코드가, 이슈·조치·닫기는 사람이 맡았다. 이 배치는 3절의 임계를 정하는 평가셋과 조치를 막는 경계 위에 서 있으며 둘 다 8절에서 다시 본다. 그전에 이 판단의 근거가 된 원문부터 짧게 읽자.
          </p>
        </div>
      </section>
    </>
  );
}
