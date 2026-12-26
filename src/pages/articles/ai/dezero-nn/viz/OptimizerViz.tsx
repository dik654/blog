import DezeroConceptViz from "../../DezeroConceptViz";

export default function OptimizerViz({ onOpenCode }: { onOpenCode?: (key: string) => void }) {
  return (
    <DezeroConceptViz
      eyebrow="OPTIMIZER STATE"
      title="gradient를 어떤 상태와 결합하느냐가 update를 바꾼다"
      summary="SGD는 현재 gradient만 쓰지만 Adam은 파라미터마다 1차·2차 모멘트를 들고 초기 편향을 보정한다."
      stages={[
        { tag: "GRAD", title: "gradient 수집", description: "모델이 내놓은 파라미터 중 gradient가 있는 것만 갱신한다." },
        { tag: "MOMENT", title: "이동평균 갱신", description: "Adam은 방향과 크기의 이동평균을 파라미터별로 저장한다.", detail: "mₜ · vₜ" },
        { tag: "CORRECT", title: "초기 편향 보정", description: "0에서 시작한 모멘트가 초기에 작게 추정되는 것을 바로잡는다." },
        { tag: "STEP", title: "weight update", description: "학습률과 보정된 상태로 새 파라미터 값을 낸다." },
      ]}
      codeKey="adam"
      codeLabel="Adam 구현 보기"
      onOpenCode={onOpenCode}
    />
  );
}
