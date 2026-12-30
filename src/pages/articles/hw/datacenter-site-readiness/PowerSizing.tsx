import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import PowerViz from "./viz/PowerViz";

export default function PowerSizing() {
  return (
    <section id="power-sizing" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">명판 전력과 실제 전력은 왜 다른 숫자일까</h2>
      <PowerViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          서버에 적힌 전원 용량은 그 섀시가 최대로 끌 수 있는 값이고, 회로를 설계할 때 쓰는 값은 그 부하가 실제로
          지속해서 끄는 값이다. 둘을 혼동하면 회로를 지나치게 크게 잡아 비용을 버리거나, 거꾸로 피크에서 차단기가
          내려가는 상황을 만든다.
        </p>

        <p className="leading-7">
          가속기 서버는 두 값의 간격이 크다. 유휴 상태에서는 전원 모듈 용량의 일부만 쓰다가도 여러 장이 동시에
          최대 부하로 올라가면 순간적으로 명판에 가까워지는데, 학습 작업에서는 이 전환이 매우 빠르게 일어난다.
        </p>

        <p className="leading-7">
          그러니 회로는 지속 부하를 기준으로 잡되 피크를 받아낼 여유를 둔다. 전기 설계에는 지속 부하에 여유율을
          곱한 값을 회로 용량으로 삼는 관행이 있고, 이 여유율 하나가 피크와 안전율을 함께 흡수한다.
        </p>
      </div>

      <ExplainedFormula
        question="회로 용량은 어떤 값으로 잡아야 할까?"
        idea="섀시별 지속 부하를 더해 여유율을 곱한다. A/B 이중 급전이라면 나누지 않고 각 경로가 이 전체 값을 혼자 감당하게 잡는다."
        formula={String.raw`P_{\text{feed}} \ge k \sum_{i} P_i`}
        annotatedFormula={String.raw`\underbrace{P_{\text{feed}}}_{\text{A 또는 B 한 경로 용량}} \ge \overbrace{k}^{\text{여유율}} \sum_{i} \underbrace{P_i}_{\text{섀시 지속 부하}}`} mobileFormula={String.raw`\underbrace{P_{\text{feed}}}_{\substack{\text{A 또는 B}\\[2pt]\text{한 경로 용량}}} \ge \overbrace{k}^{\text{여유율}} \sum_{i} \underbrace{P_i}_{\substack{\text{섀시 지속}\\[2pt]\text{부하}}}`}
        operations={[
          {
            expression: String.raw`\sum_{i} P_i`,
            annotation: [
              "랙에 들어가는 섀시의 지속 부하를 더한다",
              "명판 용량이 아니라 실제로 관측했거나 벤더가 제시한 지속값을 쓴다",
            ],
          },
          {
            expression: String.raw`k \sum_{i} P_i`,
            annotation: "여유율을 곱해 피크와 안전율을 흡수한다. 값은 지역 전기 기준과 사내 규정을 따른다",
          },
          {
            expression: String.raw`P_{\text{feed}} \ge k \sum_i P_i`,
            annotation: "A와 B가 평소 절반씩 나눠 들어도 각 경로의 정격은 전체 설계 부하 이상이어야 한다",
          },
        ]}
        terms={[
          { symbol: String.raw`P_{\text{feed}}`, name: "한 급전 경로의 용량", description: "A 또는 B 하나가 내야 하는 용량이다." },
          { symbol: String.raw`P_i`, name: "섀시 지속 부하", description: "명판이 아니라 실제로 지속되는 소비 전력이다." },
          { symbol: "k", name: "여유율", description: "피크와 안전율을 흡수하는 계수로, 규정에서 정해진다." },
        ]}
        assumptions={[
          "지속 부하 값을 실제 워크로드에서 쟀다고 가정한다. 유휴 상태에서 잰 값을 쓰면 적게 산정된다.",
          "여유율과 회로 산정 기준은 지역 전기 규정에 따르며 이 식은 구조만 보여 준다.",
        ]}
        interpretation="평소에는 두 경로가 50%씩 공급하더라도 한쪽을 잃으면 남은 경로에 rack 부하 100%가 흐른다. 각 경로를 50% 용량으로 설계했다면 자기 정격의 200%를 요구받아 차단될 수 있다. 이중화는 용량을 반으로 나누는 설계가 아니다."
      />

      <h3 id="redundancy" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        이중화 표기로 어느 범위의 장애까지 견디는지 확인한다
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          전원 모듈이 넷이라고 적혀 있어도 넷이 모두 있어야 하는 구성인지, 하나가 예비인지에 따라 뜻은 전혀
          다르다. 필요한 수에 하나를 더 얹은 구성은 모듈 하나가 고장 나도 계속 돌지만, 딱 필요한 수만 있으면
          하나가 빠지는 순간 용량이 모자란다.
        </p>

        <p className="leading-7">
          건물 쪽 급전이 둘인 것은 또 다른 층위다. 경로마다 전체 부하를 혼자 감당해야 한쪽 정전에서 살아남는다.
          절반씩 나눠 설계하면 평소에는 여유로워 보이다가, 한쪽이 끊기는 순간 남은 쪽이 두 배를 받아 차단된다.
        </p>

        <p className="leading-7">
          따라서 모듈 수준과 급전 수준을 나눠 확인한다. 모듈 이중화는 섀시 사양이 정하고 급전 이중화는 랙과 건물
          배전이 정하는데, 두 층이 모두 갖춰져야 한 지점의 고장으로 랙이 죽지 않는다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="지속 부하는 어떻게 잴까"
          preview="대표 워크로드를 돌리면서 랙 전원 분배 장치의 계측값을 일정 기간 기록하는 것이 가장 정확하다."
        >
          <p className="leading-7">
            벤더가 제시하는 구성별 소비 전력은 기준 구성에서 나온 값이라, 실제로 꽂은 카드와 저장장치 조합과는
            다를 수 있다. 도입 초기에 대표 워크로드를 돌리며 실제 값을 남겨 두는 편이 나은 이유다.
          </p>
          <p className="leading-7">
            평균만 적지 말고 분포를 남긴다. 짧고 높은 피크가 반복되면 평균이 낮아도 차단기 특성에 따라 트립이
            일어날 수 있기 때문이다. 랙 전원 분배 장치의 계측 기능과 경보 기준은{" "}
            <Link to="/cs/gpu/hw-power-cooling#rack-power">전력과 냉각</Link>에서 다룬다.
          </p>
          <p className="leading-7">
            측정 없이 설계해야 한다면 명판 대비 보수적인 비율을 가정하고, 도입 뒤 실측으로 다시 맞추는 절차를
            미리 계획에 넣는다. 이 조정이 빠지면 과잉 설계가 그대로 고정 비용으로 남는다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
