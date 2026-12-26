import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SharedCauseViz from "./viz/SharedCauseViz";
import { NAMES } from "./viz/sectionHeads.shorts";
import OutageTimelineViz from "./viz/OutageTimelineViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 랙(12A+12A, B 정비로 A 24A)을 다시 쓴다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 칸마다 둘을 두는 이유와 함께 죽는 자리</h2>
        <div className="mb-6"><SharedCauseViz /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            여섯 칸에 둘씩 두는 이유는 칸마다 다르고, 둘이 함께 죽는 자리도 칸마다 다르다. 위 그림의 장면마다 한 곳씩 고장 내 보자.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            맨 위 칸부터 보자. 회선을 둘 받는 것은 전력회사의 선로와 변전소도 고장 나기 때문인데, 두 회선이 같은 변전소에서 나오면 그 안의 고장 하나가 둘을 함께 끊는다. 국내 논문의 평가에서 서로 다른 두 변전소에서 받은 센터는 1등급, 같은 변전소의 두 배전선을 받은 센터는 4등급이었다.
          </p>
          <p className="leading-7">
            그런데 전력회사가 기본으로 주는 2회선은 다른 변전소가 아니다. 한전 시행세칙은 22.9kV 2회선을 같은 변전소의 서로 다른 주변압기에서 끌어오는 것을 원칙으로 둔다. 변압기 고장에는 버텨도 변전소 모선 고장에는 함께 끊기니, 다른 변전소는 따로 요청하고 협의해서 얻어야 한다.
          </p>
          <p className="leading-7">
            회선을 둘 받아도 배터리 장치를 뺄 수 없는 것은 3절의 0.167초 때문이다. 거꾸로 배터리만으로 오래 버티지 않는 것은 배터리가 비싸고 무겁고 불이 날 수 있어 몇 분 분량만 두기 때문이다. 그 몇 분 안에 비상 발전이 시작되어야 하므로 발전기가 셋째 줄로 붙는다.
          </p>
          <p className="leading-7">
            배터리 장치는 같은 방에 두 대를 두면 판교처럼 불 하나에 함께 멈춘다. 정부가 사고 뒤 배터리와 전기설비의 물리적 공간 분리를 요구한 이유가 여기 있다. 이중화는 회로도 위가 아니라 불이 번지지 않게 나눈 구획 위에서 세야 한다.
          </p>
          <p className="leading-7">
            맨 끝 칸도 마찬가지다. 서버 전원 두 개를 한 콘센트 줄에 꽂거나 멀티탭으로 묶으면 위쪽 줄 하나가 단일 지점이 된다. Uptime Institute의 2025년 조사에서도 단일 코드 장비 고장이 전원 장애 원인의 11%로 따로 잡혔다(복수 응답).
          </p>
          <p className="leading-7">
            A/B라는 말도 확인하고 믿어야 한다. 한 운영자 메일링리스트에는 A/B 전원을 같은 배터리 장치에서 나온 회로 두 개로 해석한 시설에서, 그 장치 하나가 고장 나 몇 시간 장애가 났다는 경험담이 있다. 같은 글타래가 내린 정의는 인입, 발전기, 배터리 장치, 콘센트 줄이 모두 따로인 두 경로다.
          </p>
          <p className="leading-7">
            결국 둘을 두는 것은 하나가 죽어도 남는 쪽이 있게 하려는 것이고, 남는 쪽이 정말 남으려면 두 줄이 같은 원인을 나눠 갖지 않아야 한다. 구조는 이것으로 설명되니, 남은 일은 각 칸을 업계가 부르는 이름으로 바꾸는 것이다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 여섯 칸과 전환 장치의 표준 이름</h2>
        <div className="mb-6"><ShortExplainer spec={NAMES} /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">칸마다 하는 일은 앞에서 정했으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "수전 설비와 공급 전압(22.9kV, 154kV)",
              description: "전력회사 전기를 받아들이는 첫 칸이며, 계약전력이 클수록 높은 전압의 송전선으로 받는다.",
              example: "현행 약관은 1,000~10,000kW를 22.9kV로, 10,000kW 초과는 154kV로 공급하며 154kV면 부지 안에 자체 변전소를 짓는다.",
              boundary: "40,000kW 이하는 한전 변전소에 여유가 있으면 22.9kV 예외가 있고, 20,000kW를 넘으면 2회선으로 받는다(7절).",
            },
            {
              term: "진공차단기(VCB)와 보호계전기",
              description: "사고 전류를 끊는 차단기와, 사고인지 판단해 차단기에 신호를 보내는 계전기의 짝이다.",
              example: "랙 하나의 단락에 수전 차단기가 떨어지면 센터 전체가 꺼지니, 아래쪽이 먼저 끊기게 동작 값과 시간을 맞춘다(보호 협조).",
              boundary: "증설로 변압기나 부하가 바뀌면 설정값을 다시 봐야 한다. 어긋난 설정은 평소엔 보이지 않다가 사고 한 번에 드러난다.",
            },
            {
              term: "변압기",
              description: "높은 전압을 건물 안에서 쓰는 전압으로 낮추는 칸이다.",
              example: "건물 안 전기실에는 코일을 수지로 굳힌 몰드 변압기를, 옥외 대용량에는 절연유에 담근 유입 변압기를 흔히 쓴다.",
              boundary: "국내 고시의 절연유 시험은 유입 변압기에만 걸리고, 절연저항 측정은 둘 다 연 1회다.",
            },
            {
              term: "자동부하전환개폐기(ALTS)와 자동절체스위치(ATS)",
              description: "한 회선에서 다른 회선으로, 또는 한전에서 발전기로 끊고 붙여 넘기는 기계식 스위치다.",
              example: "3절의 0.167초가 ALTS의 전환 시간이다. 두 전원이 동시에 붙지 않도록 인터록을 건다.",
              boundary: "끊고 붙이는 방식이라 전환마다 수백 ms에서 몇 초의 공백이 생긴다.",
            },
            {
              term: "정지형 절체 스위치(STS)와 폐로 절체(CTTS)",
              description: "반도체로 전자식으로 넘기거나, 두 전원을 잠깐 겹쳐 붙여 공백 없이 넘기는 방식이다.",
              example: "국내 논문은 CTTS 절체를 동기 조건을 맞출 때 4ms 미만으로 정리하고, 끊김 없는 전환의 신뢰성은 STS가 가장 높다고 적는다.",
              boundary: "STS는 저압에서만 쓸 수 있고, CTTS는 위상과 주파수가 맞아야 겹쳐 붙일 수 있다.",
            },
            {
              term: "무정전 전원 장치(UPS)",
              description: "들어온 교류를 직류로 바꿔 배터리를 채우고 다시 교류로 만들어 내보내는 배터리 장치다(더블 컨버전).",
              example: "0.167초 공백과 발전기가 켜지기까지의 몇 초를 배터리로 메운다.",
              boundary: "고장이나 정비 때 부하를 돌리는 바이패스 경로에서는 서버가 걸러지지 않은 전기를 그대로 받는다.",
            },
            {
              term: "비상 발전기",
              description: "배터리가 버티는 몇 분 안에 켜져 몇 시간 이상 전기를 대는 디젤 엔진 발전 설비다.",
              example: "미국 NFPA 110의 Type 10은 정전 후 10초 이내 공급을 요구한다.",
              boundary: "국내 소방 기준에는 몇 초 안에 켜지라는 숫자가 없다(7절).",
            },
            {
              term: "랙 PDU(A/B)",
              description: "랙 앞의 콘센트 줄이다. 서버 전원 두 개를 A PDU와 B PDU에 하나씩 꽂는다.",
              example: "3절의 30A 줄이 랙 PDU이고, GPU 서버처럼 전력이 큰 장비는 C19 커넥터를 쓴다.",
              boundary: "C19 정격은 IEC 16A, 북미 UL 최대 20A라 북미 자료의 숫자를 국내 설계에 그대로 옮기면 과부하가 된다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 0.167초를 만든 것이 ALTS이고 그 틈을 메운 것이 UPS이며, 120%가 걸린 줄은 랙 PDU다. 이 이름들을 들고 정전 한 건을 끝까지 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. B쪽 정비 중 정전이 나면 누가 몇 초씩 버티나</h2>
        <div className="mb-6"><OutageTimelineViz /></div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            3절의 랙을 다시 쓴다. 40% 한도를 지켜 A·B 랙 PDU에 12A씩 싣고 있었는데, 오늘은 B쪽 UPS를 정비하려고 B를 내려 A가 혼자 24A를 든다(가정). 이때 두 회선이 함께 끊기면 어떻게 될까?
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            두 회선이 같은 변전소의 다른 주변압기에서 왔다면 4절의 첫 장면처럼 함께 끊길 수 있다. ALTS가 넘길 곳이 없으니 A쪽 UPS가 0초부터 배터리로 24A를 받고, 서버는 끊김을 모른다.
          </p>
          <p className="leading-7">
            발전기는 곧바로 켜지 않는다. 한 코로케이션 운영자는 3초를 넘는 정전에만 발전기를 기동하고 8초까지 부하 전환을 끝낸다고 공개했다(경험담). 순간 전압 저하는 대부분 1초 안팎이라 그보다 긴 것만 진짜 정전으로 본다는 이유인데, 8초는 NFPA 110 Type 10의 10초 이내와 맞는다.
          </p>
          <p className="leading-7">
            넘기는 방식에도 이유가 있다. 서버 전원은 전압이 떨어지면 같은 전력을 뽑으려고 전류를 더 끌어가서, 발전기에 부하를 한꺼번에 실으면 전압이 더 주저앉는다. 그래서 UPS의 walk-in 기능이 몇 초에 걸쳐 부하를 천천히 발전기로 넘긴다.
          </p>
          <p className="leading-7">
            여기까지는 첫 기동이 성공한 경우라 배터리는 8초만 썼다. 배터리 시간을 정하는 것은 오히려 실패한 경우다. 한 UPS 배터리 백서는 발전기 기동 문제의 80% 이상이 기동용 배터리 계통이고, 대부분 숙련 운전원이 현장에 있으면 10~15분 안에 고칠 수 있다는 보고서를 인용한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 배터리 시간"
          question="A쪽 UPS 배터리를 5분으로 둘까, 15분으로 둘까?"
          scope="정전 순간부터 발전기가 부하를 받기까지 A줄 24A를 배터리가 드는 시간만 센다. 냉방과 연료 고갈은 넣지 않는다."
          steps={[
            {
              label: "판정에서 전환까지",
              expression: "3초 판정 + 5초 기동과 전환",
              result: "8초",
              reason: "첫 기동이 성공할 때 배터리가 실제로 드는 시간이며, 운영자가 공개한 기준을 썼다.",
            },
            {
              label: "5분 설계에서 남는 시간",
              expression: "300초 − 8초",
              result: "292초",
              reason: "첫 기동만 보면 5분도 넉넉해 보인다. 하지만 이 숫자로 배터리를 정하면 실패하는 경우를 놓친다.",
            },
            {
              label: "첫 기동 실패 뒤 필요한 시간",
              expression: "수리 10~15분",
              result: "600~900초",
              reason: "기동 배터리나 제어 전원 문제를 사람이 달려가 고치는 데 걸리는 시간이다.",
            },
            {
              label: "5분 설계로 버틸 수 있나",
              expression: "300초 < 600초",
              result: "부족",
              reason: "수리가 끝나기 전에 배터리가 바닥나 랙이 꺼진다.",
            },
            {
              label: "15분 설계, 12분째 수동 기동",
              expression: "900초 − 720초",
              result: "180초 남음",
              reason: "12분째 기동은 계산용 가정이다. 수리 범위의 끝인 15분에 걸리면 여유가 0초가 된다.",
            },
          ]}
          conclusion="배터리 시간은 첫 기동이 성공할 때가 아니라 한 번 실패했을 때 사람이 고치는 시간으로 정한다. 5분과 15분이 갈리는 곳이 바로 여기다."
          caveats={[
            "분 숫자는 새 배터리와 정해진 부하율 기준이다. 늙고 덥고 덜 찬 배터리는 같은 설계에서도 더 짧게 버틴다.",
            "연료 오염이나 발전기 모선 고장처럼 발전 설비 전체가 빠지는 경우는 어떤 배터리 시간으로도 구하지 못하며, 발전기 이중화로 풀어야 한다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 백서가 정리한 업종별 관행도 이 논리를 따른다. 발전기를 여럿 두고 자동화한 하이퍼스케일과 AI 센터는 약 1~5분, 임차인이 섞인 리테일 코로케이션은 10분, 기업 자체 센터와 금융은 10~15분이다. 사람이 순서대로 복구하는 곳일수록 길어진다.
          </p>
          <p className="leading-7">
            복전도 서두르지 않는다. 같은 운영자는 한전 전기가 돌아와도 깨끗한 전원을 10분 더 확인한 뒤 ATS를 되돌리고, 이어 10분 냉각 운전을 한다고 적었다. 이유는 그 글에 없지만, 되돌리는 전환도 짧은 정전이라 복전 직후 다시 끊기는 왕복을 피하려는 것으로 읽힌다(해석).
          </p>
          <p className="leading-7">
            가장 약한 순간은 정전이 끝난 뒤에 온다. 많이 비운 납축 배터리는 다시 가득 차는 데 6~12시간, 리튬이온은 30분~1시간이 걸리고, 그사이 두 번째 정전이 오면 같은 배터리가 덜 버틴다.
          </p>
          <p className="leading-7">
            오늘 B쪽이 정비로 내려가 있었다는 사실도 남는다. 그동안 A쪽 장비가 하나만 더 고장 나도 랙이 꺼진다. 정전 한 건을 따라가 보면 가장 위험한 때는 정비로 한쪽을 내린 시간과 배터리가 덜 찬 시간이다. 이 판단이 기댄 약관과 기준은 원문으로 확인해 보자.
          </p>
        </div>
      </section>
    </>
  );
}
