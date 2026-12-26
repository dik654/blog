import DezeroConceptViz from "../../DezeroConceptViz";

export default function LinearViz({ onOpenCode }: { onOpenCode?: (key: string) => void }) {
  return (
    <DezeroConceptViz
      eyebrow="LINEAR LAYER"
      title="shape 계약과 초기화가 전결합 레이어의 핵심이다"
      summary="Linear는 단순한 행렬곱처럼 보여도 입력·출력 shape, bias broadcasting, 재현 가능한 초기화를 한 계약으로 묶어야 한다."
      stages={[
        { tag: "SHAPE", title: "입력 차원 확인", description: "배치 축은 두고 마지막 feature 축을 읽는다.", detail: "[N, in]" },
        { tag: "INIT", title: "LeCun(fan-in) 초기화", description: "입력 차원에 맞춰 weight 분산을 조절한다.", detail: "std = sqrt(1 / in)" },
        { tag: "AFFINE", title: "행렬곱과 bias", description: "입력과 weight를 곱한 뒤 bias를 broadcast한다.", detail: "y = xW + b" },
        { tag: "GRAD", title: "양방향 gradient", description: "입력과 weight 양쪽에 행렬곱 gradient를 전달한다.", detail: "gx = gyWᵀ · gW = xᵀgy" },
      ]}
      codeKey="linear-struct"
      codeLabel="Linear 구현 보기"
      onOpenCode={onOpenCode}
    />
  );
}
