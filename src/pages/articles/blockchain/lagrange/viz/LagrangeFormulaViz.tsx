import { MathLedger, MathVizFrame } from "../../math-viz-primitives";

export default function LagrangeFormulaViz() {
  return (
    <MathVizFrame
      eyebrow="기저 값 확인"
      title="각 기저는 세 표본 위치 중 한 곳에서만 1이다"
      description="한 표본 위치에서 세 기저의 값을 구하면 하나만 1이고 나머지는 0이다. 각 값에 차례로 1·4·9를 곱해 더하면 그 위치의 표본값만 남는다."
      note="같은 체에서 계산하며 분모는 0이 아니어야 한다. F17에서 표본 위치 0·1·2는 서로 다르다."
    >
      <MathLedger
        items={[
          {
            label: "입력 x=0",
            value: "(ℓ₀,ℓ₁,ℓ₂)=(1,0,0)",
            meaning: "L(0)=y₀만 남음",
          },
          { label: "입력 x=1", value: "(0,1,0)", meaning: "L(1)=y₁만 남음" },
          { label: "입력 x=2", value: "(0,0,1)", meaning: "L(2)=y₂만 남음" },
          {
            label: "합친 규칙",
            value: "L(x)=Σ yᵢℓᵢ(x)",
            meaning: "세 기저에 각각 1·4·9를 곱해 더한다.",
          },
        ]}
      />
    </MathVizFrame>
  );
}
