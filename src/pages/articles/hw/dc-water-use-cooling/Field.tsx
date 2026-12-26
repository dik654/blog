import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { CLOSED_LOOP_WATER_SHORT } from "./viz/closed.shorts";
import { DRY_HEAD_SHORT } from "./viz/dry.shorts";
import { TRADE_HEAD_SHORT } from "./viz/trade.shorts";
import { KOREA_HEAD_SHORT } from "./viz/korea.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(dry) → 3(closed-loop) → 4(tradeoff) → 5(korea). */
export default function Field() {
  return (
    <>
      <section id="dry" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 증발 대신 바람으로 식히면 무엇을 내놓아야 하나</h2>
        <ShortExplainer spec={DRY_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            건식 냉각기(드라이 쿨러)는 자동차 라디에이터처럼 관 속 물을 바깥 공기로 식히니 물이 줄지 않는다. 대신 식힐 수 있는 한계가 바깥 공기의 온도, 곧 건구 온도라서 한여름 낮에는 증발식이 만들 수 있는 온도까지 내려가지 못한다. 증발식은 건구 온도보다 낮은 습구 온도 근처까지 내릴 수 있기 때문이다.
          </p>
          <p className="leading-7">
            그 사이의 절충형이 단열(아디아배틱) 냉각이다. 건식 냉각기 앞에서 공기에 물을 뿌려 흡입 공기를 식히는 방식이라 더운 날에만 물을 쓰고 그 외에는 건식으로 돈다(일반적인 원리 설명이며 이 글에서 사례 수치는 확인하지 못했다). 물 쓰는 시간을 줄이는 것이지 없애는 것은 아니다.
          </p>
          <p className="leading-7">
            마이크로소프트는 증발식을 기계식 냉각으로 바꾸면 전력 사용 효율 PUE가 오른다고 스스로 적는다. 다만 칩 직접 수냉은 따뜻한 물로도 되니 효율 좋은 냉동기와 함께 쓰면 연간 에너지 증가가 "미미한 수준"이라는 것이 회사 주장이고, 회사 밖에서 이 값을 확인한 자료는 열지 못했다.
          </p>
        </div>
      </section>

      <section id="closed-loop" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 칩 직접 수냉은 물을 더 쓸까, 덜 쓸까</h2>
        <ShortExplainer spec={CLOSED_LOOP_WATER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            수냉이라는 이름 때문에 물을 더 쓸 것 같지만, 칩에서 열을 받는 물은 닫힌 고리를 돌기 때문에 서버 쪽에서는 줄지 않는다. 물이 사라지는 곳은 건물이 열을 바깥으로 버리는 마지막 장치이고, 답은 그곳이 증발식 냉각탑인지 건식 냉각기인지에서 갈린다. 서버 쪽과 건물 쪽 물길이 CDU에서 나뉘는 구조는 <Link to="/cs/gpu/dc-liquid-cooling-building-retrofit#black-box">수냉이 건물에 요구하는 것</Link>에서 그림으로 봤다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            수냉이 물을 줄이는 쪽으로 읽히는 까닭은 온도에 있다. 공급 물이 따뜻해도 되는 설계는 바깥 공기와의 온도차가 커서 건식으로 식힐 수 있는 시간이 길어지고, 증발식을 아예 뺄 수 있다. 한 공급자의 참조 설계가 45°C 수냉을 언급한다는 이야기도 있으나 이 글에서 원문을 다시 열지 못했고, 센터가 실제로 쓰는 공급 온도는 설계마다 다르다.
          </p>
          <p className="leading-7">
            사업자들이 공개한 설계도 이 논리를 따른다. 마이크로소프트는 새 설계가 냉각에 물을 증발시키지 않고 공사 때 한 번 채운 물을 계속 돌린다고 밝혔고, 이 설계로 한 곳당 연 1억 2,500만 L 이상을 아낀다고 주장한다(같은 회사의 평균 WUE 0.30L/kWh를 기준으로 한 계산이며, 미국 피닉스와 위스콘신 마운트플레전트에서 2026년 시범, 2027년 말부터 가동 예정이다).
          </p>
          <p className="leading-7">
            Meta의 페이지도 AI에 맞춘 설계는 칩 직접 수냉과 닫힌 고리와 건식 냉각기를 쓰며 냉각 계통의 운영 중 물 사용이 없다고 적는다. 남는 물은 생활용수와 청소와 소방뿐이라는 설명이다.
          </p>
          <p className="leading-7">
            두 곳 모두 자기 설계를 두고 한 말이지 독립 측정은 아니다. 게다가 물이 없다는 말은 냉각 계통에 한정되어서, 같은 부지에서 쓰는 전기를 만드는 발전소의 물은 이 숫자에 없다.
          </p>
        </div>
        <ProgressiveDetail
          title="1억 2,500만 L는 어떤 시설을 가정한 값일까?"
          preview="회사가 밝힌 기준 WUE로 거꾸로 풀면 시설 크기가 나온다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              기준 WUE가 0.30L/kWh이므로 1억 2,500만 L ÷ 0.30L/kWh는 약 4억 1,700만 kWh다. 이를 한 해 8,760시간으로 나누면 IT 부하가 평균 약 48MW인 시설을 가정한 값이 된다(이 글의 계산). 한 센터가 이 절약을 얻는다는 뜻이 아니라, 회사 평균 효율을 지닌 가상의 시설이 설계를 바꿨을 때를 가정한 수치로 읽어야 한다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="tradeoff" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 물을 아끼는 값은 어디서 치르나</h2>
        <ShortExplainer spec={TRADE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            물을 안 쓰는 설계는 먼저 전력으로 값을 치른다. 증발이 공짜로 해 주던 일을 팬과 냉동기가 전기로 하게 되니 PUE가 오르고, 마이크로소프트도 이를 인정하면서 따뜻한 물 냉동기로 상쇄하겠다고 밝혔다.
          </p>
          <p className="leading-7">
            다음 값은 더운 날에 치른다. 연중 대부분 건식으로 충분해도 가장 더운 날에는 보조가 필요한데, Microsoft의 Fairwater 설계는 용량의 90% 이상이 닫힌 수냉이고 나머지는 외기를 쓰다 가장 더운 날에만 물을 쓴다고 설명한다(공급자 자료, 이 글에서 원문을 다시 열지 못한 항목이다). 물 쓰는 날을 0으로 만드는 대신 그날의 보조 설비를 두는 선택이다.
          </p>
          <p className="leading-7">
            그러면 물을 아끼는 것이 늘 이득일까? 물이 부족한 지역에서는 전기를 더 쓰더라도 물을 줄이는 쪽이 낫고, 전기가 비싸거나 계통이 빠듯한 지역에서는 그 반대일 수 있다. 어느 쪽이 맞는지는 물값과 전기값과 수자원 사정이 함께 정하는 일이라 이 글의 숫자만으로는 가리지 못한다.
          </p>
        </div>
      </section>

      <section id="korea" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 한국은 데이터센터 물 사용을 얼마나 알고 있나</h2>
        <ShortExplainer spec={KOREA_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            공개 자료는 적다. 보도에 따르면 국내 데이터센터의 물 사용 효율은 정부 조사 결과가 없고, 평균 PUE는 있어도 물 통계는 없다. 이번에 확인한 정부 보도자료 가운데 데이터센터 냉각수를 직접 다룬 것도 찾지 못했다(없다는 뜻이 아니라 확인하지 못했다는 뜻이다).
          </p>
          <p className="leading-7">
            물을 냉각에 쓰는 다른 길도 공개되어 있다. 기후에너지환경부의 2026년 11월 10일 보도자료는 강원도 수열에너지 융복합 클러스터를 2020~2027년, 총사업비 3,936억 원 사업으로 적고, 유출지하수와 하수 등 7종의 수원이 수열에너지에 추가된다고 밝혔다(시행령 개정은 11월 17일 시행 예정). 다만 이 보도자료에는 데이터센터라는 말이 없으며, 입주가 확정된 데이터센터나 실제 공급량도 공개 자료로 확인하지 못했다.
          </p>
          <p className="leading-7">
            그러니 국내 센터의 물 사용량은 사업자에게 직접 물어야 알 수 있다. 열을 어디로 버리는 설계인지(증발식인지 건식인지), 농축 배수와 보충수 계량값이 있는지, 물을 어디서 받는지(상수도인지 공업용수인지 하천수인지)가 그 세 질문이다. 센터를 고를 때 물을 항목은 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">AI 랙을 넣을 센터를 고를 때 물을 것</Link>에 모아 두었으니 이 세 줄을 거기에 더하면 된다.
          </p>
        </div>
      </section>
    </>
  );
}
