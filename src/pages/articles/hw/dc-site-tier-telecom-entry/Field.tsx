import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { TELECOM_ENTRY_SHORT } from "./viz/telecom.shorts";
import { DC_SITE_MMR_SHORT, DC_SITE_LAND_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(telecom) → 3(mmr) → 4(landing). 숫자는 ../dc-site-tier-telecom-entry.tsx 머리 주석의 공유 숫자. */
export default function Field() {
  return (
    <>
      <section id="telecom" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 회선이 둘이어도 관로가 하나면 하나다</h2>
        <ShortExplainer spec={TELECOM_ENTRY_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            통신 인입은 건물 안의 이중화와 달리 땅 밖의 일이다. 서버 전원을 A와 B로 나누듯 회선도 통신사 둘로 나누지만, 두 회선이 건물 앞 같은 도로의 같은 관로를 지나오면 굴착 사고 한 번에 둘이 함께 끊긴다.
            </p>
            <p className="leading-7">
              그래서 부지 경계에 인입 맨홀을 둘 이상 만들고, 서로 다른 방향의 도로에서 관로를 끌어 건물의 서로 다른 인입실로 넣는다.
          </p>
          <p className="leading-7">
            인입실(entrance room)은 건물 안의 구조화 배선이 건물 밖 통신사 선로와 만나는 방이다. TIA-942 초판을 소개한 2004년 업계지 기사에 따르면 이 방은 전산실 안에 있어도 밖에 있어도 되고, 안에 두면 주 배선 구역(MDA)과 합칠 수 있다.
            </p>
            <p className="leading-7">
              이중화나 회선 길이 한계 때문에 여러 개를 둘 수도 있다. 현행 C판에서도 같은지는 표준 원문을 열지 못해 확인하지 못했다.
          </p>
          <p className="leading-7">
            이 이중화가 얼마나 값어치가 있는지는 손으로 따라가 볼 수 있다. 경로 하나의 가용도를 99.9%라 두고(가정) 두 경로가 독립인 경우와 같은 관로를 쓰는 경우를 견준다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 독립한 두 경로와 같은 관로의 두 회선"
          question="경로 하나의 가용도가 99.9%(가정)일 때, 회선 둘이 모두 끊기는 시간은 독립일 때와 같은 관로일 때 각각 얼마일까?"
          scope="경로 하나의 연간 가용도 99.9%와 두 경로의 독립은 설명용 가정이다. 한 해는 525,600분이다."
          steps={[
            {
              label: "경로 하나의 중단",
              expression: "525,600 × 0.001",
              result: "연 525.6분",
              reason: "99.9%는 한 해 약 8.76시간이 끊긴다는 뜻이다.",
            },
            {
              label: "독립한 두 경로가 함께 끊길 확률",
              expression: "0.001 × 0.001",
              result: "10⁻⁶",
              reason: "두 경로가 서로 상관없이 끊기면 동시에 끊길 확률은 각 확률의 곱이다.",
            },
            {
              label: "그 시간",
              expression: "525,600 × 10⁻⁶",
              result: "연 약 0.53분",
              reason: "둘 다 끊기는 시간이 한 줄일 때의 천분의 일로 줄어든다.",
            },
            {
              label: "같은 관로면",
              expression: "한 번 파손 → 두 회선 동시",
              result: "연 525.6분 그대로",
              reason: "끊기는 이유가 하나라서 두 번째 회선이 보태 주는 것이 없다.",
            },
          ]}
          conclusion="독립한 두 경로면 둘 다 끊기는 시간이 연 약 0.53분이고 같은 관로면 525.6분 그대로다. 이중화의 값어치는 회선 개수가 아니라 경로가 얼마나 따로 묻혀 있느냐에서 나온다."
          caveats={[
            "가용도 99.9%와 경로의 독립은 가정이고, 실제 두 경로도 같은 지역의 공사나 재해로 함께 끊길 수 있어 독립은 가장 낙관적인 쪽이다.",
            "같은 통신구를 지나는 두 회선은 이중화가 아니라는 것은 이 글의 해석이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            실제로 겪은 사례로는 통신구 화재가 있다. 보도에 따르면 2018년 11월 KT 아현 통신구 화재에서 지하 통신구 약 79m가 탔고, 경찰은 현장이 훼손되어 원인을 과학적으로 밝힐 수 없다며 2019년 4월 내사를 종결했다.
            </p>
            <p className="leading-7">
              그 뒤 KT가 통신망과 전력공급망의 이원화를 밝혔다는 보도도 있으나 이 글에서 원문을 열지는 못했다. 화재와 복구 경과는 <Link to="/cs/gpu/dc-incident-response">데이터센터 장애 대응</Link>에서 다뤘다.
          </p>
        </div>
      </section>

      <section id="mmr" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. MMR이라는 방이 통신사 중립이어야 하는 이유</h2>
        <ShortExplainer spec={DC_SITE_MMR_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            여러 통신사의 회선이 모이는 방을 MMR(Meet-Me Room)이라 부른다. 입주사는 거기서 크로스커넥트, 곧 구내 전용 케이블 한 가닥으로 통신사나 다른 입주사에 직접 붙는다.
            </p>
            <p className="leading-7">
              센터가 특정 통신사의 소유가 아니면 입주사가 통신사를 고르고 나중에 바꿀 수 있어, 회선 값과 경로 다양성이 좋아진다.
          </p>
          <p className="leading-7">
            같은 이유로 센터는 회선이 모이는 곳에 붙는다. 한 중립 IX(인터넷 교환 지점) 사업자의 소개를 보면 국내 중립 센터는 과천, 도곡, 가산, 상암, 분당, 평촌에 있고 수도권에 몰려 있다(사업자 자료, 이번에 다시 열지는 못했다).
            </p>
            <p className="leading-7">
              짓는 쪽에서는 회선이 많이 모인 건물이 먼저 차는 경향을 볼 수 있다. 상면 계약과 크로스커넥트의 실무는 <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 실무</Link>에 있다.
          </p>
          <p className="leading-7">
            짓는 쪽이 MMR에서 정할 것은 방의 개수와 위치다. 인입실 둘이 각각 따로 MMR에 닿는지, 한 방이 막히면 다른 방이 통신사를 받아 줄 수 있는지는 앞 절 통신 인입 그림의 마지막 두 장면과 같은 질문이다.
          </p>
        </div>
      </section>

      <section id="landing" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 바다 건너로 가는 선의 끝은 한쪽에 몰려 있다</h2>
        <ShortExplainer spec={DC_SITE_LAND_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            건물 앞 관로를 둘로 나눠도 그 선이 가야 할 곳이 한쪽에 몰려 있으면 지방 센터는 다른 문제를 만난다. 한 전문가 칼럼(2026-11-05)은 국내 운영 중인 국제 해저케이블이 9개이고 육양국은 부산 6개, 거제 1개, 태안 1개로 동남권에 집중되어 있다고 쓴다. 숫자를 더하면 8인데 나머지 1개는 칼럼에 없다.
          </p>
          <p className="leading-7">
            같은 칼럼은 일부 케이블이 2001~2002년에 개통되어 설계 수명 25년에 가까워졌다고 하니, 2026년 기준으로 개통 24~25년째다. 고장의 원인도 국제 보고서를 인용해 적었는데, 80% 이상이 어업과 닻 때문이고 74%가 수심 200m 이하에서 난다고 했다(칼럼 기준).
            </p>
            <p className="leading-7">
              그래서 얕은 연안 구간의 복구 체계가 중요하다는 것이 필자의 주장이다.
          </p>
          <p className="leading-7">
            분산하려는 움직임도 있다. 새만금개발청의 2026년 7월 8일 보도자료에 따르면 한 사업자가 새만금 국가산업단지 2공구에 AUG East(총 연장 8,900km, 11개 기업 참여) 케이블의 육양국을 짓기로 투자협약을 맺었다. 착공은 2027년 1월, 케이블 개통은 2029년 하반기가 목표다.
            </p>
            <p className="leading-7">
              보도자료는 동남권(부산, 거제)에 집중되어 있던 인프라를 분산한다는 취지를 밝혔다. 2026년 12월 25일 기준으로는 협약 단계이고 착공은 아직 아니다.
          </p>
          <p className="leading-7">
            그래서 지방에 센터를 지으려는 쪽은 터를 고를 때 전기 다음으로 한 가지를 더 물어야 한다. 회선이 어디서 올라오는지, 사업자 사이의 접속점이 어디인지, 거기까지 왕복 지연이 얼마인지다. 이 값을 수치로 다룬 공개 자료는 이번에 찾지 못했다.
          </p>
        </div>
      </section>
    </>
  );
}
