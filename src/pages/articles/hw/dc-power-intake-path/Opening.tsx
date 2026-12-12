import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import FeedSplitViz from "./viz/FeedSplitViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 dc-power-intake-path.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 전원을 둘로 나눴는데 서버가 함께 꺼졌습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2022년 10월 15일 오후 3시 19분, 판교의 한 데이터센터 지하 3층 전기실에서 불이 났습니다. 그 건물의 전원은 둘로 나뉘어 있었습니다. 그런데 정부 조사 결과에 따르면 같은 공간에 있던 배터리 장치 두 대가 함께 멈췄고, 거기서 전기를 받던 서버는 꺼질 수밖에 없었습니다.
          </p>
          <p className="leading-7">
            불을 끄는 쪽에서도 막혔습니다. 물이 닿을 구역과 그 구역만 끊을 스위치를 빨리 찾지 못해 필요한 곳만 골라 끄지 못했고, 피해가 커졌습니다. 이 화재로 카카오 주요 서비스는 최대 127시간 33분 동안 장애를 겪었습니다.
          </p>
          <p className="leading-7">
            둘을 두었는데 왜 함께 꺼졌을까요? 이 글은 전기가 바깥 전선에서 서버 전원까지 오는 길을 따라가며 칸마다 한 가지만 묻습니다. 이 칸 하나가 죽으면 무엇까지 같이 죽는가.
          </p>
          <p className="leading-7">
            회로를 얼마나 크게 잡고 바닥이 무게를 버티는지처럼 장비가 들어오기 전의 일은{" "}
            <Link to="/cs/gpu/datacenter-site-readiness#power-sizing">데이터센터 현장 준비</Link>에서 다뤘습니다. 이 글은 장비가 들어온 뒤 전기를 받고, 버티고, 시험하고, 끄는 운영을 다룹니다.
          </p>
          <p className="leading-7">
            지금은 둘이 있다는 말과 같이 죽지 않는다는 말이 다르다는 것만 들고 가면 됩니다. 그 차이가 어느 칸에서 생기는지는 전기가 지나는 길을 먼저 그려야 보입니다.
          </p>
        </div>
        <ContentBoundary article="dc-power-intake-path" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 전기는 바깥 변전소에서 서버까지 여섯 칸을 지납니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 길은 단순합니다. 전력회사 변전소에서 나온 전선이 건물로 들어오고, 건물은 높은 전압을 낮춰 층마다 나눠 보냅니다. 그 전기가 배터리를 품은 장치를 지나 랙 앞의 콘센트 줄에 닿고, 서버는 전원 두 개로 그 줄에서 전기를 받습니다.
          </p>
          <ol>
            <li>전력회사 변전소</li>
            <li>건물까지 오는 바깥 회선</li>
            <li>건물 안에서 전압을 낮추는 곳</li>
            <li>배터리를 품은 장치</li>
            <li>랙 앞의 콘센트 줄</li>
            <li>서버 안의 전원 두 개</li>
          </ol>
          <p className="leading-7">
            이 길에는 길이가 다른 공백이 있습니다. 바깥 전기가 끊기면 다른 회선이나 비상용 엔진 발전으로 넘어가는데, 짧게는 0.2초 가까이, 길게는 몇 초가 걸립니다. 서버는 100분의 2초만 끊겨도 꺼집니다. 그 틈을 배터리를 품은 장치가 메웁니다.
          </p>
          <p className="leading-7">
            여섯 칸 가운데 어느 하나는 언젠가 고장 납니다. 그래서 칸마다 A와 B 두 줄을 두는데, 이 두 줄이 어디서 다시 한 원인을 나눠 갖는지가 이 글의 질문입니다.
          </p>
          <p className="leading-7">
            큰 흐름은 이것으로 충분합니다. 다음 절에서는 맨 끝 칸인 콘센트 줄 두 개에 숫자를 넣어, 두 줄이 서로를 어떻게 대신하는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 60%씩 쓰던 두 줄은 한쪽이 끊기면 120%가 됩니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            정격 30A짜리 콘센트 줄 두 개에 랙 하나를 반씩 싣는다면(가정), 평소 한 줄에 몇 A까지 실어도 될까요?
          </p>
        </div>
        <FeedSplitViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            서버마다 전원이 두 개이고, 평소에는 둘이 부하를 반씩 나눠 듭니다. 랙 전체가 36A를 쓰면 A줄과 B줄에 18A씩, 각각 정격 30A의 60%가 걸립니다. 정격을 넘은 줄이 없으니 감시 화면은 조용합니다.
          </p>
          <p className="leading-7">
            B줄을 정비하려고 내리는 순간 계산이 바뀝니다. 서버의 B쪽 전원이 꺼지면 A쪽 전원 하나가 서버 전체를 듭니다. A줄에는 36A, 정격의 120%가 걸려 A쪽 차단기도 떨어집니다. 둘을 두었는데 정비 한 번이 랙 전체 정지로 번집니다.
          </p>
          <p className="leading-7">
            그러면 한쪽이 혼자 들어도 되는 선은 어디일까요? 남은 한 줄이 랙 전체를 오래 들어야 하므로, 그 줄이 오래 흘려도 되는 전류 안에 랙 전체가 들어가야 합니다. 그 선을 정격의 80%로 잡으면 랙 전체는 24A, 평소 한 줄에는 절반인 12A까지입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 콘센트 줄 한도"
          question="정격 30A 줄 두 개로 랙을 받칠 때 평소 한 줄에 얼마까지 실을 수 있나요?"
          scope="랙 하나와 그 랙의 A·B 콘센트 줄만 셉니다. 서버 전원 두 개가 부하를 반씩 나눠 든다고 가정합니다."
          steps={[
            {
              label: "평소 한 줄 전류",
              expression: "36A ÷ 2줄",
              result: "18A",
              reason: "서버 전원 두 개가 반씩 나눠 들므로 랙 전류가 두 줄에 똑같이 갈립니다.",
            },
            {
              label: "평소 한 줄의 정격 대비 비율",
              expression: "18A ÷ 30A",
              result: "60%",
              reason: "감시 화면이 보여 주는 값입니다. 100%보다 한참 낮아 경보가 없습니다.",
            },
            {
              label: "B줄을 내린 뒤 A줄 전류",
              expression: "18A + 18A = 36A, 36A ÷ 30A",
              result: "120%",
              reason: "B쪽 전원이 하던 몫이 A쪽으로 넘어와 정격을 넘고 A쪽 차단기가 떨어집니다.",
            },
            {
              label: "한 줄이 오래 들어도 되는 전류",
              expression: "30A × 0.8",
              result: "24A",
              reason: "차단기를 몇 시간씩 정격 가까이 쓰지 않도록 둔 여유입니다. 근거는 7절에서 원문으로 봅니다.",
            },
            {
              label: "평소 한 줄 한도",
              expression: "24A ÷ 2줄 = 12A, 12A ÷ 30A",
              result: "40%",
              reason: "한쪽이 끊겨도 남은 줄이 24A 안에서 랙 전체를 들려면 평소에는 그 절반만 싣습니다.",
            },
          ]}
          conclusion="평소 한 줄을 정격의 40%(12A) 이하로 두어야 한쪽이 끊겨도 남은 줄이 80%(24A) 안에서 랙 전체를 듭니다."
          caveats={[
            "30A 줄과 36A·24A 랙은 계산을 보이려고 정한 값입니다(가정).",
            "서버가 한쪽 전원만 일하게 하는 고효율 모드면 부하가 한쪽에 쏠리므로 두 줄의 합계로만 판단합니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 일이 시간에서도 생깁니다. 국내 한 논문은 회선 두 개를 받는 센터에서 자동 전환에 0.167초(10사이클) 이하가 걸린다고 적고, 서버는 0.004~0.0167초만 끊겨도 정전으로 인식한다고 정리합니다. 회선을 둘 받아도 바꾸는 순간은 서버에게 정전입니다.
          </p>
          <p className="leading-7">
            이제 숫자 두 개가 손에 있습니다. 줄 하나를 잃은 뒤의 120%와 회선을 바꾸는 0.167초입니다. 다음 절은 이 두 숫자가 여섯 칸에 각각 무엇을 더 두게 만드는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
