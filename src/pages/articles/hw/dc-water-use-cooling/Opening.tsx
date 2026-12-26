import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EXITS_HEAD_SHORT } from "./viz/exits.shorts";
import { METER_HEAD_SHORT } from "./viz/meter.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box). 숫자는 ../dc-water-use-cooling.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 냉각탑 보충수 계량기가 시간당 20톤을 가리킬 때</h2>
        <ShortExplainer spec={METER_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            옥상의 냉각탑에 새 물을 넣는 배관에는 계량기가 달려 있다. IT 부하 10MW 홀이 한여름 낮에 돌 때 이 계량기는 시간당 20톤 가까이를 가리킬 수 있는데, 열을 전부 증발로 버리고 농축 배수를 4로 둔 계산이다(가정). 서버가 쓴 전기는 결국 열이 되고, 물이 증발하며 그 열을 가져가니 물이 눈에 띄게 줄어드는 것이다.
          </p>
          <p className="leading-7">
            그런데 같은 AI 홀을 칩 직접 수냉으로 짓고 옥상에 건식 냉각기만 올리면 계량기가 거의 움직이지 않는다는 설계도 공개되어 있다. 두 설계를 가르는 것은 수냉이냐 공랭이냐가 아니라 열을 마지막에 어디로 버리느냐이고, 그 마지막 한 칸이 물 사용량을 거의 다 정한다.
          </p>
          <p className="leading-7">
            먼저 열 1MW를 한 시간 증발로 버리면 물이 몇 리터 사라지는지 따라가고, 이어서 왜 증발한 양보다 많은 물을 넣어야 하는지 본다. 냉각탑이 겨울에 어는 문제나 수랭 루프의 수질은 <Link to="/cs/gpu/dc-cooling-operations">데이터센터 냉각 운영</Link>에서 다뤘으니, 여기서는 물이 얼마나 사라지는가에만 집중하자.
          </p>
          <p className="leading-7">
            사라지는 물의 대부분은 열을 가져가는 증발이다. 거기에 농도를 맞추려고 일부러 버리는 물이 얹혀서 보충수는 증발량의 1.2배에서 2배 사이가 된다.
          </p>
        </div>
        <ContentBoundary article="dc-water-use-cooling" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 냉각탑에서 물이 빠져나가는 길은 셋</h2>
        <ShortExplainer spec={EXITS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            증발식 냉각탑은 데워진 물을 충전재 위로 흘리며 바람을 불어 일부를 증발시키고, 그때 가져가는 증발 잠열로 나머지 물을 식힌다. 미국 에너지부 FEMP의 정리에 따르면 이 탑에 넣어야 하는 보충수는 증발과 블로다운과 비산을 합한 양이다.
          </p>
          <p className="leading-7">
            증발은 열을 버리는 일 자체라서 줄일 수 없다. 비산은 바람에 실려 날아가는 물방울인데 이 글의 계산에서는 작다고 보고 뺀다. 설계로 조절하는 몫은 블로다운이다. 증발할 때는 순수한 물만 날아가고 녹아 있던 광물은 탑 안에 남기 때문에, 그대로 두면 물이 점점 진해져 스케일(굳은 석회질)과 부식이 생긴다. 그래서 진해진 물 일부를 일부러 버린다.
          </p>
          <p className="leading-7">
            얼마나 진해질 때까지 두느냐를 농축 배수(cycles of concentration)라고 부른다. 버려지는 물 속의 녹은 고형물 농도를 새로 넣는 물의 농도로 나눈 값이며, FEMP 문서는 많은 설비가 2~4로 돌고 6 이상도 가능하다고 적는다. 4라면 새 물보다 네 배 진해질 때까지 쓰고 버린다는 뜻이다.
          </p>
          <p className="leading-7">
            그렇다면 증발은 정확히 몇 리터이고, 농축 배수는 보충수를 얼마나 바꿀까? 손으로 계산해 볼 차례다.
          </p>
        </div>
      </section>
    </>
  );
}
