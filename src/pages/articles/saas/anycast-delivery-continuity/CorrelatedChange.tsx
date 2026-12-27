import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import RolloutViz from "./viz/RolloutViz";

export default function CorrelatedChange() {
  return (
    <section id="correlated-change" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">모든 지점이 같은 변경을 한꺼번에 받으면</h2>
      <RolloutViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          지금까지는 "어딘가 하나가 고장 났다"고 보았다. 지점 하나나 서버 한 대, 회선 하나가 멈추면 남은 곳이 대신 받는다. 그런데 실제 대형 장애 중에는 이 전제가 맞지 않는 경우가
          많다. 모든 곳이 같은 변경을 받고 같은 순간에 같은 방식으로 망가진다.
        </p>

        <p className="leading-7">
          이런 고장에는 중복 구성이 도움이 되지 않는다. 지점을 열 개로 늘려도 열 개가 같은 설정을 받으면 열 개가 함께 넘어지기 때문이다. 배포 자동화로 속도를 높일수록 문제도 더 빨리
          퍼진다.
        </p>

        <p className="leading-7">
          그래서 무중단을 설계할 때는 마지막으로 변경 절차를 살핀다. 어떤 변경이든 한꺼번에 모든 곳에 닿지 않도록 나눠 내보낸다. 그사이 건강 지표를 보고 배포를 이어 갈지 되돌릴지 정한다.
        </p>
      </div>

      <ExplainedFormula
        question="배포를 나누면 최악의 피해가 얼마나 줄어들까?"
        idea="한 번에 내보내면 나쁜 변경을 감지할 때까지 전체 트래픽이 영향을 받는다. 전체에 감지 시간을 곱하는 대신 나눠서 내보낸 단계의 비율만큼만 세고 되돌리는 시간까지 더해 보자."
        formula={String.raw`B = f \cdot (t_{\text{detect}} + t_{\text{rollback}})`}
        mobileFormula={String.raw`\begin{aligned}B &= \underbrace{f}_{\text{트래픽 비율}} \\ &\cdot (\underbrace{t_{\text{detect}}}_{\text{감지 시간}}+\underbrace{t_{\text{rollback}}}_{\text{복구 시간}})\end{aligned}`}
        annotatedFormula={String.raw`B = \underbrace{f}_{\text{이 단계가 받는 트래픽 비율}} \cdot (\underbrace{t_{\text{detect}}}_{\text{나쁘다고 판정할 때까지}} + \underbrace{t_{\text{rollback}}}_{\text{되돌리는 데 걸리는 시간}})`}
        operations={[
          {
            expression: String.raw`f`,
            annotation: [
              "첫 단계에 전체의 1%를 보내면 f = 0.01이다.",
              "단계를 나누지 않으면 f = 1이다.",
            ],
          },
          {
            expression: String.raw`t_{\text{detect}}`,
            annotation: "지표가 기준을 벗어났다고 판정할 때까지 걸리는 시간이다. 관측 창의 길이보다 짧을 수 없다.",
          },
          {
            expression: String.raw`t_{\text{rollback}}`,
            annotation: "판정 뒤 이전 상태로 되돌리는 데 걸리는 시간으로 자동화 여부에 따라 크게 달라진다.",
          },
        ]}
        terms={[
          { symbol: "B", name: "피해량", description: "얼마나 많은 트래픽이 영향을 받았는지 나타낸다." },
          { symbol: "f", name: "단계 비율", description: "이 단계에서 받는 트래픽의 비율이다." },
          { symbol: String.raw`t_{\text{detect}}`, name: "감지 시간", description: "나쁜 변경이라고 판정하기까지 걸리는 시간이다." },
          { symbol: String.raw`t_{\text{rollback}}`, name: "복구 시간", description: "이전 상태로 되돌리는 데 걸리는 시간이다." },
        ]}
        assumptions={[
          "피해가 영향을 받은 트래픽에 비례한다고 가정한다. 데이터가 망가지는 변경에는 이 가정이 성립하지 않는다.",
          "각 단계가 전체를 대표한다고 가정한다. 첫 단계에 없는 조건에서만 터지는 문제는 이 계산으로 잡지 못한다.",
        ]}
        interpretation="감지와 되돌리기를 자동화하는 쪽이 단계를 더 잘게 나누는 것보다 효과적인 구간도 있다. 사람이 직접 되돌리는 데 30분 걸린다면 첫 단계에 보내는 비율을 1%로 줄여도 그 30분은 그대로 남는다."
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          공개된 사례에서는 서비스마다 성공을 판단할 지표와 기준을 미리 정한다. 배포를 한 단계 진행할 때마다 그 지표를 확인해 계속할지 멈출지 되돌릴지 자동으로 결정한다. 공개한 기준의
          예로는 오류율이 0.1% 미만이어야 한다는 조건이 있다.
        </p>

        <p className="leading-7">
          코드 배포에만 이 절차를 적용해서는 부족하다. 설정 변경도 나눠 내보내고 지표로 판단해야 한다. 전역으로 퍼진 설정 때문에 큰 장애가 났다는 보고가 반복됐다. 이에 대응해 설정
          배포에도 같은 절차를 기본으로 적용하겠다는 방향이 공개됐다.
        </p>

        <p className="leading-7">
          결국 조직이 어떻게 일하느냐에 달린 문제다. 장비를 아무리 늘려도 설정이나 코드를 모든 곳에 동시에 적용하는 변경 절차가 남아 있으면 무중단은 성립하지 않는다.
        </p>
      </div>

      <CitationBlock
        source="Cloudflare — 건강 지표 매개 배포와 설정 변경의 단계적 적용에 대한 공개 문서 (2026-09-11 확인)"
        citeKey={4}
        href="https://blog.cloudflare.com/safe-change-at-any-scale/"
      >
        Cloudflare는 서비스별로 성공 지표와 기준을 정하고 배포 단계마다 지표를 확인해 계속할지 멈출지 되돌릴지 자동으로 정한다고 설명한다. 오류율 0.1% 미만은 공개한 조건의
        예다. 이후 설정 변경에도 같은 절차를 적용할 방향을 공개했다. 단계 크기나 지속 시간 등 구체적인 수치는 공개 범위 밖이며 여기서도 특정 값을 권고하지 않는다.
      </CitationBlock>
    </section>
  );
}
