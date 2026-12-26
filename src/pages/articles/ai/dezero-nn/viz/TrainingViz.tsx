import DezeroConceptViz from "../../DezeroConceptViz";

export default function TrainingViz({ onOpenCode }: { onOpenCode?: (key: string) => void }) {
  return (
    <DezeroConceptViz
      eyebrow="TRAINING LOOP"
      title="한 스텝의 순서를 고정해야 학습 상태가 섞이지 않는다"
      summary="예측, loss, gradient 초기화, backward, update는 하나씩은 단순해도 순서가 흐트러지면 이전 step의 gradient가 다음 step에 남는다."
      stages={[
        { tag: "PREDICT", title: "forward", description: "미니배치를 모델에 넣어 예측값을 낸다." },
        { tag: "MEASURE", title: "loss", description: "목표와 예측의 차이를 스칼라 하나로 모은다." },
        { tag: "DIFF", title: "초기화 후 backward", description: "이전 step의 gradient를 비운 뒤 loss에서 모든 파라미터까지 gradient를 전파한다." },
        { tag: "APPLY", title: "update", description: "optimizer step이 방금 구한 gradient를 파라미터에 반영한다." },
      ]}
      codeKey="loss-fn"
      codeLabel="loss·학습 루프 보기"
      onOpenCode={onOpenCode}
    />
  );
}
