import { BashFrame, BashRule, BashSteps } from "./BashVizPrimitives";

export default function IntentCategoriesViz() {
  return (
    <BashFrame
      label="POLICY SIGNAL"
      title="intent는 side effect의 종류를 설명한다"
      description="범주는 승인 문구, permission rule, audit level을 고르는 데 쓴다."
      note="Unknown은 안전하다는 뜻이 아니다. confidence가 낮을수록 더 강한 승인과 격리를 적용한다."
    >
      <BashSteps
        items={[
          {
            label: "DATA",
            title: "Read · write",
            body: "로컬 데이터를 읽거나 바꾸는 작업이다.",
            tone: "blue",
          },
          {
            label: "IMPACT",
            title: "Destructive · system",
            body: "복구가 어렵거나 host 상태를 바꿀 수 있다.",
            tone: "rose",
          },
          {
            label: "BOUNDARY",
            title: "Network · package",
            body: "외부 통신과 code 공급망을 함께 연다.",
            tone: "violet",
          },
          {
            label: "DYNAMIC",
            title: "Execute · unknown",
            body: "interpreter나 미분류 실행이라 정적 의미가 불확실하다.",
            tone: "amber",
          },
        ]}
      />
      <BashRule>
        compound command는 executable마다 분류하고 가장 높은 risk를 전체 intent로 올린다.
      </BashRule>
    </BashFrame>
  );
}
