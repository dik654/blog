import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import RoomRiseViz from "./viz/RoomRiseViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 dc-cooling-operations.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 냉동기가 멈춘 지 18분, 서버는 이미 꺼져 있었습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2008년 아일랜드의 호스팅 회사 Hosting365에서 찬물을 만드는 냉동기 7대가 한꺼번에 멈췄습니다. 방 온도는 분당 약 2°C씩 올라 15분 만에 일부 구역이 40°C를 넘었습니다. 원인을 찾는 데 10분, 퓨즈를 갈고 다시 돌리는 데 20분이 걸렸지만 서버는 그 전에 꺼졌습니다.
          </p>
          <p className="leading-7">
            원인은 작았습니다. 공조 장치 하나의 단락이 다른 냉동기들을 받치던 퓨즈를 끊었습니다. 사고 뒤 경영진은 냉동기가 18분 멈추는 것도 견딜 수 없다고 말했습니다.
          </p>
          <p className="leading-7">
            2022년 7월 19일 런던 폭염 때는 Google Cloud 런던 리전의 한 존이 같은 일을 겪었습니다. 공식 사고 보고서는 여러 이중화 냉각 시스템이 동시에 고장 났고 이례적으로 높은 외기 온도가 겹쳤다고 적었습니다. 엔지니어들은 장비 손상을 막으려고 서버를 스스로 껐습니다.
          </p>
          <p className="leading-7">
            그 결정의 대가도 컸습니다. 주 서비스 복구까지 18시간 23분, 가장 늦게 돌아온 가상 머신은 35시간 15분이 걸렸습니다. 열은 전기처럼 순간에 끊기지 않고 몇 분에 걸쳐 쌓이지만, 쌓인 뒤의 복구는 하루를 넘깁니다.
          </p>
          <p className="leading-7">
            그래서 냉각을 운영하는 사람은 세 가지를 숫자로 압니다. 멈추면 몇 분을 버티는지, 평소에는 몇 도와 몇 %로 돌리는지, 물로 식히는 랙은 펌프가 서면 몇 초가 남는지입니다. 이 글은 그 숫자와 숫자마다의 이유를 따라갑니다.
          </p>
          <p className="leading-7">
            어떤 냉각 방식을 고를지는 <Link to="/cs/gpu/datacenter-site-readiness#cooling-type">데이터센터 현장 준비</Link>에서, 전기가 끊겼을 때 배터리와 발전기가 버티는 순서는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#trace">데이터센터 전기 인입 경로</Link>에서 다뤘습니다. 이 글은 장비가 들어온 뒤 열을 빼는 일을 다룹니다.
          </p>
          <p className="leading-7">
            처음에는 열이 몇 분 만에 위험해진다는 감각 하나면 충분합니다. 몇 분인지는 열이 어떤 길로 빠져나가는지를 먼저 그려야 셀 수 있습니다.
          </p>
        </div>
        <ContentBoundary article="dc-cooling-operations" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 열은 서버에서 바깥 공기까지 일곱 고리를 지납니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            서버가 쓴 전기는 거의 전부 열이 됩니다. 그 열은 공기와 물을 갈아타며 건물 밖으로 나갑니다. 고리 하나만 멈춰도 열은 바로 전산실 공기에 쌓입니다.
          </p>
          <ol>
            <li>서버 안의 팬</li>
            <li>랙 앞에서 서버가 빨아들이는 찬 공기</li>
            <li>방 공기를 찬물 코일로 식히는 공조기</li>
            <li>찬물을 돌리는 펌프와 배관</li>
            <li>물을 차갑게 만드는 냉동기</li>
            <li>냉동기의 열을 바깥으로 버리는 옥상의 탑</li>
            <li>바깥 공기</li>
          </ol>
          <p className="leading-7">
            고리마다 정전 때 받는 전기가 다릅니다. 공급사 백서에 따르면 서버는 배터리 장치에 물려 있지만 냉동기와 옥상의 탑은 보통 배터리에 없고, 어떤 곳은 비상 발전에도 없습니다. 그래서 정전 때 무엇이 먼저 서는지가 고리마다 다릅니다.
          </p>
          <p className="leading-7">
            요즘 GPU 랙은 길이 하나 더 있습니다. 칩 위에 금속판을 붙이고 그 안으로 물을 흘려 열을 바로 빼는 길입니다. 이 길은 공기보다 훨씬 많은 열을 옮기지만, 물이 멈추면 버틸 시간도 훨씬 짧습니다.
          </p>
          <p className="leading-7">
            큰 그림은 이 정도로 됩니다. 다음 절은 냉동기 한 고리만 멈춘 방에 숫자를 넣어 몇 분 만에 위험해지는지 셉니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 400kW 방은 공기만 데워지면 분당 6°C씩 오릅니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            서버 400kW가 도는 방에서 찬물이 끊기면, 흡기 20°C인 방(가정)은 몇 분 만에 허용 상한 32°C에 닿을까요?
          </p>
        </div>
        <RoomRiseViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            방은 공급사 백서의 예시를 그대로 씁니다. 가로 30m, 세로 24m, 높이 4m에 바닥 밑 공간 0.6m가 있고 서버가 400kW를 씁니다. 찬물이 끊기면 400kW가 그대로 방 공기에 쌓입니다.
          </p>
          <p className="leading-7">
            벽과 서버 금속이 열을 먹지 않고 공기만 데워진다고 보면 계산은 간단합니다. 방 공기 약 4,000kg이 1K 오르는 데 4.0MJ이 들고, 서버는 1초에 0.4MJ을 넣으니 10초에 1K, 분당 6°C입니다. 20°C에서 32°C까지 2분입니다.
          </p>
          <p className="leading-7">
            실제는 벽, 바닥, 랙, 배관 속 물이 열을 나눠 먹어 이보다 느립니다. 그래도 백서는 냉각이 전혀 없을 때 초기 상승률이 분당 5°C를 쉽게 넘는다고 적어, 처음 1~2분은 이 계산에 가깝습니다. 같은 방에 2MW를 넣으면 분당 30°C가 됩니다.
          </p>
          <p className="leading-7">
            냉동기는 전기가 돌아와도 바로 돌지 않습니다. 백서의 예시 냉동기는 다시 찬물을 내기까지 12분이 걸립니다. 그 12분을 물탱크에 미리 받아 둔 찬물로 메운다면 탱크는 얼마나 커야 할까요?
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 상승 속도와 물탱크"
          question="400kW 방에서 찬물이 끊기면 몇 분 만에 상한에 닿고, 12분을 메울 물은 얼마인가요?"
          scope="공기만 데워진다고 둔 초기 상승률과, 냉동기가 쉬는 동안 탱크 물이 400kW를 다 받는다고 둔 탱크 부피만 셉니다."
          steps={[
            {
              label: "방 공기 부피",
              expression: "30m × 24m × (4m + 0.6m)",
              result: "약 3,300m³",
              reason: "바닥 밑 공간도 같은 공기라 함께 셉니다.",
            },
            {
              label: "공기 열용량",
              expression: "3,300m³ × 1.2kg/m³ × 1.005kJ/kg·K",
              result: "약 4.0MJ/K",
              reason: "공기 약 4,000kg을 1K 올리는 데 드는 열입니다.",
            },
            {
              label: "초기 상승률",
              expression: "400kJ/s ÷ 4,000kJ/K",
              result: "0.1K/s, 분당 6°C",
              reason: "서버가 1초에 넣는 열을 1K에 드는 열로 나눕니다.",
            },
            {
              label: "허용 상한까지",
              expression: "(32°C − 20°C) ÷ 6°C/분",
              result: "2분",
              reason: "평소 흡기를 27°C로 올려 둔 방이면 5K라 약 50초입니다.",
            },
            {
              label: "12분 동안의 열",
              expression: "400kW × 720초",
              result: "288MJ",
              reason: "냉동기가 쉬는 동안 탱크 물이 받아야 할 열입니다.",
            },
            {
              label: "탱크 물 부피",
              expression: "288MJ ÷ (4.186kJ/kg·K × 8.3K)",
              result: "약 8,300kg, 8.3m³",
              reason: "찬물이 공조기를 지나며 8.3K 데워진다고 둡니다(백서 예시의 공급·환수 온도차).",
            },
            {
              label: "냉동기가 4분이면",
              expression: "400kW × 240초 ÷ (4.186 × 8.3)",
              result: "약 2.8m³",
              reason: "냉동기가 빨리 돌아올수록 탱크가 작아집니다.",
            },
          ]}
          conclusion="공기만 보면 400kW 방은 2분 만에 상한에 닿고, 냉동기 12분을 메우려면 찬물 8.3m³가 있어야 합니다. 재기동이 4분이면 탱크는 2.8m³로 줄어듭니다."
          caveats={[
            "방 크기와 400kW, 12분, 8.3K는 공급사 백서의 예시값이고 흡기 20°C는 가정입니다.",
            "실제 탱크는 위의 따뜻한 물과 아래의 찬물이 섞이는 몫과 배관 체적을 더해 이보다 크게 잡습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            백서는 같은 방을 열 모델로도 돌렸습니다. 배터리가 서버만 받치고 발전기가 60초 만에 들어오며 냉동기가 12분 쉬면, 방은 41°C를 넘고 정전 뒤 약 17분까지 허용할 수 없는 온도가 이어졌습니다. 냉동기가 4분이었다면 32°C를 살짝 넘고 끝났습니다.
          </p>
          <p className="leading-7">
            이제 숫자 두 개가 생겼습니다. 공기만으로는 2분, 냉동기가 쉬는 시간은 12분입니다. 다음 절은 왜 냉동기가 12분이나 쉬는지, 그 사이 무엇을 배터리에 물려야 하는지를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
