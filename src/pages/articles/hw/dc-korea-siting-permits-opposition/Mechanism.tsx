import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { EMF_SHORT } from "./viz/siting.shorts";
import { HEAT_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(emf-numbers) → 4(heat-noise-line). 숫자는 ../dc-korea-siting-permits-opposition.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="emf-numbers" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 전자파: 같은 숫자를 두 잣대로 읽는다</h2>
        <ShortExplainer spec={EMF_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            센터가 24시간 전기를 쓰면 한전에서 들어오는 인입선에는 전류가 쉬지 않고 흐르고, 전류가 흐르는 선 둘레에는 자기장이 생긴다. 교류라서 방향이 초당 60번 바뀌는 이 자기장이 주민이 말하는 전자파의 대부분인데, 세기는 전류에 비례하고 선에서 멀어질수록 빠르게 줄어든다.
          </p>
          <p className="leading-7">
            줄어드는 속도를 감으로 잡으려고, 세 가닥의 선이 가깝게 묶여 있고 거리가 선 간격보다 훨씬 멀다고 단순하게 가정해 본다(설명용 모형이며 실제 선로 배치의 값이 아니다). 이때 세기는 거리의 제곱에 반비례해 거리가 두 배면 4분의 1이 된다. 같은 선로도 어디서 재느냐에 따라 숫자가 몇 배씩 달라지는 까닭이다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 숫자를 하나씩 따라가 보자. 2024년 9월 세계일보에 따르면 고양 덕이동 사업자가 전문 기관에 맡긴 시뮬레이션 결과는 부지 주변 최대 5.90mG, 전력 인입로 최대 13.82mG였고, 비교 대상으로 가정용 전자레인지 29.21mG가 함께 제시됐다. 단위인 밀리가우스(mG)는 1마이크로테슬라(μT)의 10분의 1이다.
          </p>
          <p className="leading-7">
            기준은 보도에 나온 값을 쓴다. 2025년 9월 과학기술정보통신부 발표를 다룬 기사에는 고압전선(60Hz)의 기준값이 833mG, 곧 83.3μT로 적혀 있는데, 어느 고시의 몇 조에 있는 값인지는 원문을 열지 못해서 여기서는 &quot;보도된 기준&quot;이라고만 부른다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 13.82mG를 두 잣대로 읽기"
          question="사업자 시뮬레이션의 인입로 최대값 13.82mG는 기준의 얼마이고, 문턱을 다르게 두면 몇 배일까?"
          scope="13.82mG와 5.90mG는 고양 덕이동 사업자 시뮬레이션(2024-09 보도), 833mG는 보도된 인체보호기준이다. 3mG는 주민 쪽 문턱을 설명하려고 둔 (가정)이며 어느 기관의 기준값도 아니다."
          conclusion="같은 13.82mG가 보도된 기준에는 1.7%, (가정) 3mG에는 4.6배다. 어느 쪽이 맞느냐를 따지기 전에 두 사람이 서로 다른 질문에 답하고 있다는 점이 먼저 보인다."
          steps={[
            {
              label: "단위 맞추기",
              expression: "83.3μT × 10 = 833mG",
              result: "833mG",
              reason: "1μT가 10mG이므로, 기사에 섞여 나오는 두 단위를 mG 하나로 통일한다.",
            },
            {
              label: "인입로 최대값 ÷ 기준",
              expression: "13.82 ÷ 833 = 0.0166",
              result: "약 1.7%",
              reason: "사업자가 낸 가장 큰 값조차 보도된 기준의 60분의 1 남짓이다.",
            },
            {
              label: "부지 주변 ÷ 기준",
              expression: "5.90 ÷ 833 = 0.0071",
              result: "약 0.7%",
              reason: "인입로에서 떨어진 부지 주변은 기준의 1%를 밑돈다. 가까운 곳과 먼 곳의 차이는 2.3배다(13.82 ÷ 5.90).",
            },
            {
              label: "(가정) 3mG 문턱으로 읽기",
              expression: "13.82 ÷ 3 = 4.6",
              result: "4.6배",
              reason: "오래 노출될 때의 문턱을 묻는 사람에게는 같은 값이 문턱을 넘는 것으로 읽힌다. 3mG는 설명용 가정이다.",
            },
            {
              label: "(가정) 3mG 문턱, 부지 주변",
              expression: "5.90 ÷ 3 = 1.97",
              result: "약 2배",
              reason: "부지 주변 값도 이 가정 문턱으로는 2배다. 이 잣대라면 어디서 재든 문턱을 넘는 셈이다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            정부 측정 결과도 방향이 같다. 과학기술정보통신부는 2025년 9월, 한국방송통신전파진흥원과 함께 데이터센터 여섯 곳과 병원·쇼핑몰 같은 다중이용시설 네 곳의 고압전선 전자파를 쟀더니 모든 시설이 기준의 1% 안팎이었고 시민참여단이 일부 현장을 참관했다고 밝혔다.
          </p>
          <p className="leading-7">
            그런데도 주민은 이 숫자가 자기 질문에 답하지 않았다고 느낀다. 기준은 허용 상한인데, 주민이 묻는 것은 아이와 고령자에게 오래 쌓일 때의 영향이기 때문이다. 주간경향이 전한 주민의 말은 건강 약자에게 누적되는 경우를 검증한 자료가 없다는 지적이고, 정부는 전자파의 위해성이 과학적으로 입증되지 않았다는 입장이라고 전해진다.
          </p>
          <p className="leading-7">
            일부 기사에는 2~4mG 안팎을 문턱처럼 인용하는 표현이 있지만 어느 기관의 어떤 판단인지 원문을 열지 못해 쓰지 않았다. 두 잣대의 차이를 보이려고 3mG를 가정으로만 둔 것도 그 때문이다.
          </p>
          <p className="leading-7">
            숫자에서 읽히는 사실은 둘이다. 사업자와 정부의 값은 보도된 기준에 한참 못 미친다. 한편 두 자료 모두 측정점이 부지 경계인지 지중선로 바로 위인지 기사에 나오지 않아서 &quot;가장 센 곳&quot;을 독자가 확인할 길이 없다. 그러니 가장 쉽게 줄일 수 있는 불신은 값보다 측정 위치를 밝히는 쪽에 있어 보인다.
          </p>
        </div>
      </section>

      <section id="heat-noise-line" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 열·소음·특고압 지중선로는 무엇이 걱정인가</h2>
        <ShortExplainer spec={HEAT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            주민의 걱정은 전자파 말고도 셋이 더 있다. 센터가 뿜는 열, 냉각 설비의 소음, 집 앞 땅 밑을 지나는 특고압 전선이다. 각각 어디서 생기는지부터 보면 주민과 사업자가 같은 사실에 다른 무게를 두는 지점이 드러난다.
          </p>
          <p className="leading-7">
            열은 물리로 따져 볼 수 있다. 서버가 쓴 전기는 결국 열이 되어 건물 밖으로 나가야 한다. 독산동 센터의 보도된 수전 용량 4.98MW가 전부 열이 된다고 가정하고(설명용이며 실제 부하가 아니다) 1.5kW짜리 가정용 전기히터로 바꾸면 4,980kW ÷ 1.5kW, 약 3,300대 분량이다.
          </p>
          <p className="leading-7">
            그 열을 어디로 보내느냐에 따라 소음과 열기가 달라진다. 옥상과 외벽의 냉각탑·실외기·냉각수 설비가 소음원이며 그 동작은 <Link to="/cs/gpu/dc-cooling-operations">냉각 운영</Link> 글에 있다. 주민의 걱정은 세계일보 보도에 열섬 현상으로 나오고, 사업자 쪽은 설명회에서 소음과 발열이 허용 범위 안이라고 알렸다고 한다(주간경향).
          </p>
          <p className="leading-7">
            지중선로에는 걱정이 두 겹이다. 공사 중에는 땅을 파는 소음과 진동이 있고, 운영 중에는 3절의 자기장이 땅 위로 올라온다. 김포 구래동 반대 비상대책위원회는 초등학교 100m 앞의 특고압선 설치에 강하게 반대했다고 파이낸셜뉴스가 전했다.
          </p>
          <p className="leading-7">
            센터가 한전에서 전기를 받는 선로가 22.9kV인지 154kV인지는 <Link to="/cs/gpu/dc-power-intake-path">전기 인입 경로</Link> 글에서 다룬 구조 그대로다.
          </p>
          <p className="leading-7">
            같은 갈등은 센터가 아닌 시설에서도 벌어진다. 하남시는 신도시·학교에 가깝고 주민 의견 수렴이 없었다는 이유로 한전 동서울변전소 옥내화·증설을 불허했고, 한전 사장은 2024년 8월 28일 기자회견에서 전자파 우려가 근거 없는 주장이라고 반박하며 행정심판과 소송을 예고했다. 전기를 쓰는 곳과 나르는 곳이 같은 질문 앞에 선 셈이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">걱정</th>
                <th className="py-2 pr-3">어디서 생기나</th>
                <th className="py-2 pr-3">주민 쪽에서 나온 말</th>
                <th className="py-2">사업자·기관 쪽에서 나온 말</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">전자파</td>
                <td className="py-2 pr-3">인입선·지중선로의 전류</td>
                <td className="py-2 pr-3">아이·고령자의 누적 영향 검증 자료가 없다</td>
                <td className="py-2">기준의 1% 안팎(정부), 1% 미만(시행사)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">열</td>
                <td className="py-2 pr-3">서버 전력이 열이 되어 외기로</td>
                <td className="py-2 pr-3">열섬 현상 우려(세계일보)</td>
                <td className="py-2">설명회에서 허용 범위 안이라고 알림(주간경향)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">소음</td>
                <td className="py-2 pr-3">냉각탑·실외기·발전기 설비</td>
                <td className="py-2 pr-3">전자파와 함께 소음 피해 우려(김포)</td>
                <td className="py-2">허용 범위 안이라고 알림(주간경향)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">특고압 지중선로</td>
                <td className="py-2 pr-3">한전 인입 선로와 굴착 공사</td>
                <td className="py-2 pr-3">초등학교 100m 앞 설치 반대(김포)</td>
                <td className="py-2">시설별 측정값과 위치는 기사에 없음</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
