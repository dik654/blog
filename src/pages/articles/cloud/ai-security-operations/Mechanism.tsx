import ShortExplainer from "@/components/viz/ShortExplainer";
import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import LookupStateViz from "./viz/LookupStateViz";
import CloseoutTraceViz from "./viz/CloseoutTraceViz";
import { SECOPS_NAMES_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 공격 알림 1건과 자동 확인 950건을 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 0건과 확인 못 함은 왜 따로 적어야 할까?</h2>
        <LookupStateViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            보류로 보낼지는 판정 근거의 상태에 달려 있다. 같은 검색 하나가 돌려줄 수 있는 상태를 장면마다 하나씩 넣어 보자.
          </p>
        </div>
        <div className={`${PROSE} mt-3`}>
          <p className="leading-7">
            겉으로 보면 검색이 돌려주는 것은 찾았거나 못 찾았거나 둘뿐이다. 그런데 못 찾은 쪽에는 성격이 전혀 다른 넷이 섞여 있다. 로그를 다 모으는데 정말 없는 경우, 모으는 길이 끊긴 경우, 검색이 시간 초과로 실패한 경우, 권한이 없어 거절된 경우다.
          </p>
          <p className="leading-7">
            넷 가운데 판정 근거가 되는 것은 첫째뿐이고 나머지 셋은 아무것도 확인하지 못했다는 뜻이다. 국내 발표자의 말로는 "로그가 없는 것과 확인하지 못한 것은 전혀 다르기 때문에 판정에 큰 영향을 끼칩니다."(발표)
          </p>
          <p className="leading-7">
            조사하는 에이전트와 판정하는 에이전트를 나눈 구조에서는 이 구분이 특히 깨지기 쉽다. 조사 쪽의 실패가 판정 쪽에는 빈 결과로만 전달되기 때문이다. 발표자는 이를 환각의 연장이라 부르며 조회 실패, 0건, 권한 오류를 각각 다른 결과로 남기게 했다(발표).
          </p>
          <p className="leading-7">
            같은 이유로 답에는 어디까지 봤는지가 들어가야 한다. 한 발표 사례의 에이전트는 키 노출 알림을 오탐으로 보면서도 각 원문의 앞 3,000바이트까지만 확인했다고 스스로 적었다(발표). 범위를 밝히지 않으면 받는 사람은 전체를 본 판정으로 읽는다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">자기 답을 다시 읽혀도 나아지지 않는다</h3>
          <p className="leading-7">
            근거가 비었는지 따지는 일을 같은 모델에게 한 번 더 시키고 싶어진다. 발표 팀도 해 봤지만 결과는 이랬다. "코드 대신 LLM으로 한 번 더 검증도 시켜 봤는데 응답만 느려지고 환각은 별로 줄지 않았습니다."(발표)
          </p>
          <p className="leading-7">
            앞의 프리프린트도 같은 방향을 쟀다. 같은 맥락에서 자기 답을 다시 검토하게 한 방식은 16건을 고치는 동안 79건을 망가뜨렸고, 검증 단계를 더한 방식은 토큰을 6배 넘게 쓰고도 F1이 0.744에서 0.371로 떨어졌다.
          </p>
          <p className="leading-7">
            결과가 나아진 것은 두 가지를 바꿨을 때다. 반박은 판정한 맥락과 떨어진 별도 호출이 맡고, 마지막에 판정이 인용한 근거가 실제 조회 결과에 있는지를 코드가 대조한다. 저자들의 방식은 F1 0.958을 냈고 미탐률을 40.4%에서 3.1%로 줄였다.
          </p>
          <p className="leading-7">
            왜 하필 코드일까? 셋째 장면에 답이 있다. 조회 상태는 모델의 해석이 아니라 시스템이 남긴 사실이어서 근거마다 상태를 확인하는 일은 규칙으로 돌릴 수 있고, 모델은 같은 입력에도 답이 흔들리지만 그 대조는 흔들리지 않는다.
          </p>
          <p className="leading-7">
            정리하면 보류를 만드는 장치는 둘이다. 근거의 상태를 넷으로 나눠 적는 기록, 그리고 판정의 근거를 그 기록에 대조하는 코드. 구조 설명은 여기까지로 닫히고, 이제 각 자리에 업계 이름을 붙일 차례다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 세 자리와 장치의 업계 이름</h2>
        <ShortExplainer spec={SECOPS_NAMES_SHORT} />
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">하는 일은 앞에서 정했으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "보안관제센터(SOC)와 트리아지",
              description: "보안 알림을 24시간 보고 판정하는 조직과, 들어온 알림을 지금 볼 것, 나중에 볼 것, 닫을 것으로 나누는 1차 분류다.",
              example: "3절의 즉시 확인 10건, 보류 40건, 자동 확인 950건이 트리아지의 세 결과다.",
              boundary: "1차 분류는 Tier1, 심층 분석과 대응은 Tier2~3이 맡는다고 흔히 나눈다.",
            },
            {
              term: "정탐, 오탐, 미탐",
              description: "진짜 공격을 잡음, 공격이 아닌데 울림, 공격인데 놓침이다.",
              example: "자동 종결이 위험한 이유는 오탐을 줄이려던 장치가 미탐을 만들기 때문이다.",
              boundary: "SOC 분석가 연구(USENIX Security 2022)는 분석가가 오탐이라 부르는 것 상당수가 룰 오류가 아니라 조직 안의 정당한 행위로 울린 참 경보라고 봤다.",
            },
            {
              term: "SIEM과 SOAR",
              description: "여러 장비의 로그를 모아 검색하고 탐지 룰을 돌리는 시스템과, 그 알림의 대응 절차를 자동으로 실행하는 시스템이다.",
              example: "1절의 0건 검색은 SIEM에 던진 질의였다.",
              boundary: "SIEM이 0건을 돌려줘도 수집이 끊겼다면 그 0건은 판정 근거가 아니다.",
            },
            {
              term: "open-weight 모델과 하네스",
              description: "가중치가 공개돼 자기 서버에서 돌리는 모델과, 모델을 감싸 도구 호출·반복 실행·권한 확인을 해 주는 실행 틀이다.",
              example: "망분리된 내부망의 보안 로그는 외부 API를 부를 수 없어 직접 띄운 open-weight 모델로 본다(발표).",
              boundary: "직접 띄운 모델은 데이터 반출을 줄이지만 프롬프트 인젝션을 막아 주지는 않는다.",
            },
            {
              term: "반박 에이전트와 근거 대조",
              description: "판정과 다른 맥락에서 그 판정을 깨 보려는 별도 호출과, 판정이 인용한 근거가 수집 데이터에 실제로 있는지 확인하는 코드다.",
              example: "한 발표 팀은 근거가 수집 데이터에 하나라도 없는 시나리오를 결과에서 빼고 근거가 있는 줄 번호를 적게 했다(발표).",
              boundary: "반박도 모델이므로 틀릴 수 있다. 마지막 판단은 대조 코드와 사람의 몫이다.",
            },
            {
              term: "패키지 방화벽(Artifact Firewall)과 쿨다운",
              description: "외부 패키지 저장소와 회사 내부 사이에 서서 받아 오는 꾸러미를 검사하는 프록시와, 공개된 지 일정 시간이 지나야 설치를 허용하는 설정이다.",
              example: "pnpm은 이 설정을 minimumReleaseAge라 부르고 기본값은 1440분(1일)이다.",
              boundary: "모든 설치가 내부 저장소를 거쳐야 의미가 있다. 외부 저장소로 바로 나가는 길이 남으면 우회된다.",
            },
            {
              term: "타이포스쿼팅과 slopsquatting",
              description: "인기 패키지와 비슷한 이름으로 올린 악성 패키지와, AI가 지어낸 패키지 이름을 공격자가 먼저 차지하는 공격이다.",
              example: "USENIX Security 2025 연구에서 환각 패키지 비율은 상용 모델 평균 5.2% 이상, 오픈소스 모델 21.7%였다.",
              boundary: "이름 유사도 검사는 인기 패키지와 닮은 이름을 보므로 환각 이름은 걸리지 않을 수 있다.",
            },
            {
              term: "MCP와 MCP Gateway",
              description: "모델이 외부 도구와 데이터를 부르는 표준 프로토콜과, 그 호출을 한곳에서 받아 인증하고 기록하는 중계 서버다.",
              example: "발표 팀은 Gateway가 '누구세요?'를, 도구를 실행하는 서비스가 '이거를 해도 되나요?'를 묻게 나눴다(발표).",
              boundary: "연결할 때 한 번 인증했다고 도구 실행마다 인가가 되는 것은 아니다.",
            },
            {
              term: "망분리와 혁신금융서비스",
              description: "업무망을 인터넷과 떼어 두는 국내 금융권 규제와, 금융위원회가 지정하면 기간을 정해 규제 특례를 주는 제도다.",
              example: "금융위원회는 2024년 8월 로드맵에서 생성형 AI 활용을 이 특례 제도로 허용하되 보안 대책을 부가조건으로 붙였다.",
              boundary: "특례는 회사가 아니라 서비스 건별로 지정되므로 모델을 바꿀 때도 절차가 따른다(7절).",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 세 갈래는 트리아지의 결과이고, 1절의 0건은 SIEM 질의의 결과다. 이 이름을 들고 3절의 공격 알림 한 건을 끝까지 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 검색 0건이던 공격 알림 한 건을 끝까지 따라가기</h2>
        <CloseoutTraceViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절의 하루 1,000건 가운데 공격 알림 한 건을 다시 꺼내 보자. 외부 IP 하나가 웹 서비스의 관리 경로를 두드렸다는 알림인데, 그날 그 서비스 앞단 로드밸런서의 로그 수집은 끊겨 있었다(가정).
          </p>
        </div>
        <div className={`${PROSE} mt-3`}>
          <p className="leading-7">
            먼저 코드가 근거를 모은다. 요청이 실제로 서비스까지 닿았는지 보려고 서비스 로그를 검색하고, 외부 IP의 평판과 그 IP가 노린 취약점이 우리 환경에 있는지를 조회한다. 한 발표 팀이 실제로 쓰는 순서이기도 하다(발표).
          </p>
          <p className="leading-7">
            서비스 로그 검색은 0건이다. 두 갈래 체계라면 판정 모델이 요청이 닿지 않았다고 읽고 오탐으로 닫는다. 세 갈래 체계에서는 조회 결과 옆에 수집 상태가 함께 붙어 있어, 이 0건이 수집이 끊긴 0건으로 기록된다.
          </p>
          <p className="leading-7">
            판정 모델이 그래도 오탐 의견을 내면 다른 맥락의 반박 호출이 서비스 로그가 비어 있는 이유를 확인했느냐고 묻는다. 이어 대조 코드가 판정의 근거 목록을 조회 기록과 맞춰 보고, 수집이 끊긴 0건이 근거로 쓰인 것을 찾아 보류로 돌린다.
          </p>
          <p className="leading-7">
            사람 앞에 온 뒤에도 할 일이 남는다. 담당자는 수집을 되살리고 같은 질의를 다시 던져 요청이 실제로 닿았는지 보고, 왜 수집이 끊겼는지도 찾는다. 이 단계를 빠뜨리면 같은 공백이 내일 다른 알림을 또 보류로 보낸다.
          </p>
          <p className="leading-7">
            발표에도 같은 모양의 사례가 있다. 알림의 IP가 자산 목록에 없자 에이전트는 자동 생성됐다 사라진 서버라서 정상이라고 지어냈는데, 진짜 원인은 네트워크 인터페이스(ENI) 정보를 모으지 않은 것이었다(발표).
          </p>
          <p className="leading-7">
            팀은 프롬프트를 고치는 대신 ENI를 수집 대상에 넣었다. "확인할 자료가 없는 상태에서는 '모른다'만 늘어날 뿐 조사가 나아지지는 않습니다."(발표) 모르면 모른다고 하라는 지시는 거짓 확신을 줄여도 확인할 자료를 만들어 주지는 않는다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">자동 확인 950건에 섞인 것은 표본으로 찾는다</h3>
          <p className="leading-7">
            보류로 간 알림은 사람이 본다. 문제는 자동 확인 950건에 섞인 1천 건당 한 건이어서 발표 팀들은 자동 종결분을 주기적으로 다시 봤고, 한 팀은 일, 주, 월 단위로 품질과 미탐을 분석한다고 했다(발표).
          </p>
          <p className="leading-7">
            다시 볼 때도 함정이 있다. Microsoft의 피싱 판정 에이전트 무작위 대조 실험(분석가 167명)에서 일부러 섞은 '악성인데 정상'이라는 가짜 판정을 에이전트를 쓴 분석가는 46%, 쓰지 않은 분석가는 17% 놓쳤다. 이런 맹목적 승인은 악성 판정 쪽에는 보이지 않은 현상이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 자동 확인분 표본 재검"
          question="자동 확인 950건에서 한 달에 몇 건이 섞이고, 10% 표본으로 다시 보면 몇 건을 찾을까?"
          scope="3절의 자동 확인 950건만 센다. 1천 건당 1건은 발표 숫자, 10% 표본은 가정, 놓침 46%와 17%는 Microsoft 실험의 비율을 빌린 값이다."
          steps={[
            {
              label: "한 달 자동 확인",
              expression: "950건 × 30일",
              result: "28,500건",
              reason: "하루로는 한 건이 될까 말까라서 한 달 단위로 봐야 크기가 보인다.",
            },
            {
              label: "섞인 건수",
              expression: "28,500건 ÷ 1,000",
              result: "약 28건",
              reason: "발표가 말한 1천 건당 한 건을 그대로 적용한다.",
            },
            {
              label: "10% 표본에 든 섞인 건수",
              expression: "2,850건 표본, 28.5건 × 0.1",
              result: "약 2.85건",
              reason: "표본은 섞인 건을 다 잡으려는 것이 아니라 섞이는 비율이 늘고 있는지 재려는 것이다.",
            },
            {
              label: "AI 판정을 보여 주고 다시 볼 때",
              expression: "2.85건 × (1 − 0.46)",
              result: "약 1.5건 발견",
              reason: "AI가 정상이라고 적어 둔 것을 보면 사람도 그 판정에 기대게 된다.",
            },
            {
              label: "AI 판정을 가리고 다시 볼 때",
              expression: "2.85건 × (1 − 0.17)",
              result: "약 2.4건 발견",
              reason: "같은 표본이라도 처음부터 판정하듯 보면 놓침이 줄어든다고 읽을 수 있다(해석).",
            },
          ]}
          conclusion="자동 종결을 켠 뒤에는 표본 재검이 섞이는 비율을 재는 유일한 창이다. 그 창이 AI의 정상 판정에 기대지 않도록, 재검자에게는 판정을 가리고 보이는 편이 낫다고 읽힌다(해석)."
          caveats={[
            "46%와 17%는 피싱 메일 판정 실험에서 일부러 넣은 가짜 판정에 대한 비율이다. 다른 알림 종류에 그대로 옮길 수 있는지는 확인되지 않았다.",
            "판정을 가리고 재검하라는 권고는 실험 결과를 이 사례에 적용한 해석이며, 발표에서 말한 방법은 아니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            한 건을 따라가 보니 보류가 만들어진 곳은 셋이었다. 조회 결과 옆의 수집 상태, 다른 맥락의 반박, 근거를 대조하는 코드다. 자동 확인 쪽에는 표본 재검이 남는다. 그렇다면 이 판단들은 어떤 원문과 규제에 기대고 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
