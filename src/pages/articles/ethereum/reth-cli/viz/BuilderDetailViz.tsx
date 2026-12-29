import VizFrame from "@/components/viz/VizFrame";
import { CodeViewButton } from "@/components/code";
import { RethDecision, RethReceipt } from "../../reth-viz-primitives";

export default function BuilderDetailViz({
  onOpenCode,
}: {
  onOpenCode?: (key: string) => void;
}) {
  return (
    <VizFrame
      eyebrow="컴파일 단계 · 조립 조건"
      title="필요한 부품이 빠지면 컴파일 단계에서 드러난다"
      description="입력 자료형에 따라 호출할 수 있는 메서드가 달라진다. 정확한 이름은 판본마다 다를 수 있다."
    >
      <div className="grid min-w-0 gap-5 md:grid-cols-3">
        <RethReceipt label="입력" value="NodeConfig<ChainSpec>" />
        <RethReceipt label="조립 완료" value="형식 + 핵심 부품 + 부가 기능" />
        <RethReceipt label="실행 결과" value="NodeHandle과 시작 기록" />
      </div>
      <div className="mt-6">
        <RethDecision
          question="필수 부품과 부가 기능이 트레이트 조건에 맞을까?"
          yes="실행할 때 데이터베이스와 조회 계층을 열고 부품 빌더를 부른다."
          no="지금 단계에는 실행 메서드가 없거나 트레이트의 조건이 맞지 않는다."
        />
      </div>
      {onOpenCode && (
        <div className="mt-6 flex justify-end border-t border-border pt-4">
          <CodeViewButton onClick={() => onOpenCode("builder-states")} />
        </div>
      )}
    </VizFrame>
  );
}
