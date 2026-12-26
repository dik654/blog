import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import PumpStopViz from "./viz/PumpStopViz";
import { NAMES, WHY } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(why-two) → 3(names) → 4(trace). trace는 small-case의 같은 400kW 방에 115kW 수랭 랙 하나(가정)를 더한다. */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 냉동기는 왜 12분을 쉬고 무엇이 그 틈을 메우나</h2>
        <div className="mb-6">
          <ShortExplainer spec={WHY} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            3절의 12분은 냉동기가 게을러서 생기는 시간이 아니다. 스스로를 지키려고 일부러 쉬는 시간이며, 그 시간을 다른 고리로 메우는 것이 운영이다.
          </p>
          <p className="leading-7">
            공급사 백서에 따르면 냉동기 제어기가 견디는 정전은 1/4 사이클, 50Hz로 약 5ms뿐이다. 그보다 길면 재기동해야 해서 보통 10~15분이 걸리는데, 다시 켜질 때 제어보드, 압축기, 오일 압력, 물 계통을 스스로 점검하는 보호 로직이 돌기 때문이다.
          </p>
          <p className="leading-7">
            최신 급속 재기동 냉동기는 이 시간을 4~5분까지 줄였다. 미국의 RagingWire 센터는 급속 기동 기능으로 재기동을 13분에서 3분 미만으로 줄인 뒤, 그만큼 생긴 여유로 찬물 온도를 화씨 5도 올려 연간 약 400만kWh를 아꼈다. 빨리 돌아오는 냉동기는 평소 설정까지 바꾸는 셈이다.
          </p>
          <p className="leading-7">
            그 사이는 냉동기 자체를 배터리에 올려서가 아니라, 펌프와 공조기 팬을 배터리에 물리고 찬물 탱크를 두어 메운다. 백서의 설명으로는 저압 탱크가 냉동기를 배터리에 올리는 것보다 초기 비용이 훨씬 싸고 플라스틱으로도 만들 수 있다.
          </p>
          <p className="leading-7">
            팬만 물리는 것과 펌프까지 물리는 것은 다르다. 가벼운 부하에서는 팬만으로도 도움이 되지만, 배관 속 찬물이 그대로 열 저장소가 되므로 펌프까지 올리는 편이 훨씬 효과적이라고 백서는 말한다. 팬, 펌프, 탱크를 함께 두면 초기 스파이크가 거의 사라진다.
          </p>
          <p className="leading-7">
            냉동기가 돌아온 직후에는 탱크를 우회시켜 가장 찬 물을 전산실에 먼저 보낸다. 데워진 탱크를 다시 채우는 것보다 방을 식히는 쪽이 급하기 때문이다. 탱크 안의 따뜻한 위층과 찬 아래층이 섞이면 쓸 수 있는 찬물이 줄기 때문에, 큰 탱크는 디퓨저로 섞이는 높이를 줄인다.
          </p>
          <p className="leading-7">
            압축기를 품은 공조기는 사정이 다르다. 펌프를 배터리에 올려도 압축기가 발전기 전원으로 다시 켜질 때까지 냉각을 못 하니 효과가 작은 것이다. 같은 배터리 연결이라도 찬물을 받는 공조기와 압축기를 품은 공조기는 결과가 전혀 다르다.
          </p>
          <p className="leading-7">
            놓치기 쉬운 순간은 정전이 끝난 뒤다. 발전기에서 한전 전원으로 되돌릴 때 전환 스위치가 100ms~1초의 순간 정전을 만드는데, 냉동기는 5ms를 넘는 정전에 다시 재기동한다. 덜 찬 탱크로 두 번째 12분을 맞을 수 있으니 복전 계획에서도 탱크 여유를 다시 센다.
          </p>
          <p className="leading-7">
            통로를 막아 찬 공기와 배기를 나눈 방에는 비상시 함정이 있다. 공조기 팬은 배터리에 있는데 펌프가 없으면, 공조기는 뜨거운 공기를 찬 통로로 퍼 나르기만 한다. 찬 통로를 막은 방에서 공조기가 서면 그 안의 낮은 압력이 배기를 틈으로 빨아들인다.
          </p>
          <p className="leading-7">
            그래서 막아 둔 통로의 문을 열어 방 전체의 열용량을 쓸지를 장비 구성에 맞춰 비상 절차에 미리 적어 둔다. 예비 장비도 같은 식으로 확인한다. 시험 뒤 격리해 둔 예비 냉동기를 다시 잇지 않았는데 운전 중인 냉동기가 고장 나, 서버가 60°C에서 꺼졌다는 회고가 있다(경험담).
          </p>
          <p className="leading-7">
            즉 버티는 시간은 냉동기 하나의 사양이 아니라 펌프, 팬, 탱크, 통로 문, 예비 장비의 상태가 함께 정한다. 구조 설명은 여기까지면 되니, 이제 각 고리를 업계 이름으로 바꿔 보자.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 고리마다 업계가 부르는 이름</h2>
        <div className="mb-6">
          <ShortExplainer spec={NAMES} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">하는 일은 앞에서 정했으니 이름만 맞추면 된다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "칠러(chiller)",
              description: "압축기로 냉수를 만드는 냉동기다. 보통 7~18°C 냉수를 만든다.",
              example: "3절에서 12분 쉬는 냉동기가 칠러다. 재기동 시간은 칠러 사양서에서 먼저 확인한다.",
              boundary: "칠러는 보통 UPS에 물리지 않고, 재기동 시간을 축열조와 펌프 쪽 UPS로 메운다.",
            },
            {
              term: "축열조(TES)",
              description: "냉수를 미리 받아 두는 탱크다. 칠러가 멈춘 사이 냉수를 대신 공급한다.",
              example: "400kW 방의 12분을 메우는 8.3m³ 탱크다.",
              boundary: "위아래 온도 층이 섞이면 쓸 수 있는 양이 줄어 계산값보다 크게 잡는다.",
            },
            {
              term: "CRAH와 항온항습기(CRAC)",
              description: "CRAH는 냉수 코일과 팬만 있는 공조기이고, 항온항습기는 압축기(DX)를 품은 공조기다.",
              example: "국내 항온항습기는 가습기와 재열 히터를 함께 갖춘 경우가 많다.",
              boundary: "UPS에 팬과 펌프를 물리는 효과는 CRAH에서 크고 DX 항온항습기에서는 작다.",
            },
            {
              term: "냉각탑과 드라이쿨러",
              description: "칠러의 열을 바깥으로 버리는 옥상 설비다. 냉각탑은 물을 증발시키고 드라이쿨러는 팬과 코일만 쓴다.",
              example: "만들 수 있는 물 온도는 냉각탑이면 외기 습구온도, 드라이쿨러면 건구온도를 따라 정해진다.",
              boundary: "냉각탑은 물을 계속 보충해야 하고, 드라이쿨러는 여름에 성능이 떨어진다.",
            },
            {
              term: "프리쿨링(외기냉방, 이코노마이저)",
              description: "압축기를 돌리지 않고 차가운 외기로 식히는 운전이다. 외기로 물만 식히면 수측, 외기를 들이면 공기측이다.",
              example: "8절에서 한국 일곱 도시의 가능 시간을 냉수 온도별로 센다.",
              boundary: "공기측은 겨울 가습과 외부 가스 부식이라는 운영 부담이 함께 들어온다.",
            },
            {
              term: "컨테인먼트",
              description: "콜드 아일이나 핫 아일 한쪽을 문과 지붕으로 막아 찬 공기와 배기가 섞이지 않게 하는 구조다.",
              example: "4절에서 말한 막아 둔 통로다.",
              boundary: "평소에는 효율을 올리지만 냉각이 멈추면 재순환을 빠르게 만들 수 있다.",
            },
            {
              term: "DLC와 콜드플레이트",
              description: "칩 위에 금속판(콜드플레이트)을 붙이고 그 안으로 냉각수를 흘려 열을 바로 빼는 직접 액체 냉각이다.",
              example: "GB200 NVL72급 랙은 약 115kW를 액체로, 약 17kW를 공기로 뺀다.",
              boundary: "콜드플레이트 유로가 약 100μm라 입자와 바이오필름에 약하다.",
            },
            {
              term: "CDU와 TCS",
              description: "CDU는 시설 냉수(1차)와 서버로 가는 냉각수(2차, TCS)를 열교환기로 갈라놓고 2차 루프의 펌프와 필터를 관리하는 장치다.",
              example: "한 공급사의 열 단위 CDU는 1,350kW 모델에 펌프 3대(N+1)를 둔다.",
              boundary: "CDU 안의 펌프 이중화는 열교환기나 제어기 같은 CDU 공통부 고장까지 막지는 않는다.",
            },
            {
              term: "ASHRAE 등급(A1, H1, W32)",
              description: "미국 냉난방공조학회의 데이터센터 온습도 기준이 장비를 나눈 등급이다. A와 H는 공랭 흡기, W는 수랭 급수 상한이다.",
              example: "A1은 권장 18~27°C, 허용 15~32°C이고, H1은 권장 18~22°C, 허용 15~25°C다.",
              boundary: "제조사 사양이 우선이고, 어떤 장비가 H1인지는 제조사가 정한다.",
            },
            {
              term: "가변속 드라이브(VFD)",
              description: "모터 회전수를 바꿔 펌프와 팬의 유량을 조절하는 전력 변환 장치다.",
              example: "CDU 펌프와 공조기 팬은 대부분 VFD로 돈다.",
              boundary: "순간 전압 강하에 스스로 트립할 수 있고, 고조파 전류를 낸다(6절).",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 12분은 칠러 재기동 시간이고 8.3m³는 축열조다. 2절에서 따로 그린 물의 길은 DLC이며 그 펌프가 CDU에 있다. 같은 방에 수랭 랙 하나를 들이고 정전 한 건을 따라가 보자.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 같은 방의 수랭 랙, 펌프가 서면 몇 초가 남나</h2>
        <PumpStopViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            3절의 400kW 방에 115kW를 액체로 빼는 랙 하나를 들였고 냉각수가 분당 130L 흐른다고 하자(가정). 정전이 나서 발전기가 8초 만에 부하를 받는다면, 그 8초 동안 이 랙의 물은 어떻게 될까?
          </p>
          <p className="leading-7">
            숫자는 GB200 NVL72의 서버 업체 문서에서 왔고, 랙당 최대 130L/분, 액체로 115kW, 공기로 17kW다. 8초는 전기 인입 경로 글에서 본 한 운영자의 3초 판정, 8초 전환 기준(경험담)이다.
          </p>
          <p className="leading-7">
            공랭 쪽은 3절과 같아서, 칠러가 12분 쉬는 동안 축열조와 UPS에 물린 펌프와 팬이 버틴다. 다른 점은 수랭 랙의 CDU 펌프다. 이 펌프가 UPS에 없으면 8초 동안 2차 루프 유량이 0이 된다.
          </p>
          <p className="leading-7">
            그 8초가 위험한 것은 콜드플레이트 안에 물이 거의 없어서다. 유량이 끊기면 강제 대류가 자연 대류로 바뀌며 열저항이 갑자기 커지고, 열을 받아 줄 것은 콜드플레이트 안 몇십 mL의 물과 금속뿐이다.
          </p>
          <p className="leading-7">
            빙엄턴대 실험에서 CPU 콜드플레이트 랙의 2차 펌프를 전부 끄자 부하 100%에서 23초 만에 스로틀링이 왔다. 8초는 그 안이지만 GPU는 칩당 열유속이 몇 배 크므로 더 빨리 닿을 수 있다. GPU 랙의 공개 실측은 찾지 못했으니 이 부분은 추론이다.
          </p>
          <p className="leading-7">
            반대로 시설 쪽 1차 펌프가 멈추면 2차 루프가 계속 돌며 배관 전체의 물을 열 저장소로 쓴다. 같은 대학의 다른 실험에서는 이 경우 약 1,872초가 남았다. 몇 초냐 몇십 분이냐는 어느 펌프가 멈췄느냐에서 갈린다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 수랭 랙의 유량과 상승 속도"
          question="115kW 랙에 130L/분이 흐를 때 출구는 얼마나 데워지고, 펌프가 서면 랙 안 물은 얼마나 빨리 오를까?"
          scope="랙 하나의 2차 냉각수만 센다. 냉각수는 PG25(밀도 약 1.02kg/L, 비열 약 3.95kJ/kg·K)로 둔다."
          steps={[
            {
              label: "질량 유량",
              expression: "130L/분 ÷ 60 × 1.02kg/L",
              result: "약 2.21kg/s",
              reason: "열을 나르는 것은 부피가 아니라 질량이라 초당 kg으로 바꾼다.",
            },
            {
              label: "출구 온도차",
              expression: "115kW ÷ (2.21kg/s × 3.95kJ/kg·K)",
              result: "약 13K",
              reason: "들어간 물이 13K 데워져 나와야 115kW를 뺀다. 같은 열을 공기로 빼려면 초당 약 8m³가 든다.",
            },
            {
              label: "일반 감각값으로 잡으면",
              expression: "115kW × 1.5L/분/kW",
              result: "약 172L/분",
              reason: "CDU 공급사가 쓰는 kW당 유량이다. 장비 사양 130L/분과 다르므로 장비 문서를 우선한다.",
            },
            {
              label: "랙 안 물의 열용량",
              expression: "50L × 1.02kg/L × 3.95kJ/kg·K",
              result: "약 201kJ/K",
              reason: "랙 안 냉각수 50L는 계산을 위한 가정이다.",
            },
            {
              label: "펌프 정지 뒤 상승률",
              expression: "115kJ/s ÷ 201kJ/K",
              result: "약 0.57K/s, 분당 약 34°C",
              reason: "공랭 방의 분당 6°C보다 다섯 배 넘게 빠르다(추정).",
            },
            {
              label: "8초 동안 랙 물 평균",
              expression: "0.57K/s × 8초",
              result: "약 4.6K",
              reason: "랙 전체 물의 평균이다. 칩 바로 위 콜드플레이트 안의 물은 이보다 훨씬 빨리 데워진다.",
            },
          ]}
          conclusion="공랭 방이 분 단위로 오를 때 수랭 랙은 초 단위로 오른다. 그래서 CDU 2차 펌프는 이중화하고 UPS에 물려 발전기 전환 몇 초도 끊기지 않게 한다."
          caveats={[
            "115kW와 130L/분은 GB200 NVL72 서버 업체 문서의 최대값이고, 50L와 8초 정지는 가정이다.",
            "23초와 1,872초는 2010년대 CPU 랙 실험이다. GPU 랙의 유량 상실 시험 결과는 인증과 시운전 문서로만 남아 공개본이 없다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            펌프를 UPS에 물렸다고 끝나지는 않는다. 한 UPS 공급사 글에 따르면 일반 6펄스 VFD는 전류 고조파 왜곡률 30~50%를 내고, 펌프 모터가 기동 때 정상 전류의 1.2~1.5배를 끌어 IT용 UPS가 트립할 수 있다. 서버 전원은 전류가 일정하지만 펌프는 기동과 가속 때 튀기 때문이다.
          </p>
          <p className="leading-7">
            같은 글은 10~15% 전압 강하만으로 VFD가 고장을 내고 모터 접촉기가 즉시 떨어져, 열 보호 로직이 반응하기 전에 유량이 끊길 수 있다고 쓴다(벤더). 정전이 아니라 전압이 잠깐 내려간 순간에 펌프가 서는 경로도 막아야 한다는 뜻이다(해석).
          </p>
          <p className="leading-7">
            그래서 펌프는 IT와 다른 UPS나 절연 변압기에 물린다. 같은 글이 4MW 냉각 블록의 CDU 세 대에 제시하는 것은 90~120kVA UPS인데, 블록 열량의 약 2~3%라 IT용 UPS보다 훨씬 작다(계산, 역률 1로 둔 거친 비교). 국내 한 통신사 엔지니어는 냉방 유닛마다 ATS와 고조파 필터를 넣는다고 말했다(발표 영상).
          </p>
          <p className="leading-7">
            수랭 랙도 열의 일부는 공기로 내는데, 115kW 랙이 공기로 내는 17kW는 예전 공랭 랙 1~2개 분량이다. NVIDIA와 빙엄턴대의 실험에서 열을 공기로 버리는 CDU 두 대가 있는 방의 CRAH 한 대를 멈추자 CDU 공급 냉각수가 약 40°C에서 45.2°C로 올랐고, CRAH를 다시 켠 뒤 돌아오기까지 15분이 걸렸다.
          </p>
          <p className="leading-7">
            전원이 돌아온 뒤도 확인한다. 한 공급사의 CDU 사양은 재부팅 뒤 펌프를 마지막 속도로 자동 재기동하게 되어 있지만, 칠러는 복전 전환에서 다시 12분을 쉴 수 있다. 같은 정전 한 건에서 공랭 쪽은 분을, 수랭 쪽은 초를 센다. 이 숫자들은 원문에 어떻게 적혀 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
