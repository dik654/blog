import VizFrame from "@/components/viz/VizFrame";
import { CodeViewButton } from "@/components/code";
import { RethFlow, RethStep } from "../../reth-viz-primitives";

export default function NodeBuilderViz({
  onOpenCode,
}: {
  onOpenCode?: (key: string) => void;
}) {
  return (
    <VizFrame
      eyebrow="형식 상태 · 조립 순서"
      title="빌더의 자료형에 따라 다음에 할 수 있는 일이 달라진다"
      description="러스트의 자료형이 조립할 때마다 바뀐다. 각 단계에서는 해당 자료형에 맞는 메서드만 쓸 수 있다."
    >
      <RethFlow>
        <RethStep
          index="S0"
          title="NodeBuilder"
          body="NodeConfig와 실행에 필요한 정보를 준비한다. 핵심 부품은 아직 없다."
        />
        <RethStep
          index="S1"
          title="WithTypes"
          body="체인의 값과 조회 계층의 자료형을 정한다. 아직 노드를 시작할 수 없다."
        />
        <RethStep
          index="S2"
          title="WithComponents"
          body="거래 풀과 네트워크, 실행기와 페이로드 빌더를 서로 맞게 연결한다."
        />
        <RethStep
          index="S3"
          title="부가 기능"
          body="RPC와 Engine 검증기, 실행 확장과 훅을 더해 실행할 코드에 넘긴다."
          accent
        />
      </RethFlow>
      {onOpenCode && (
        <div className="mt-6 flex justify-end border-t border-border pt-4">
          <CodeViewButton onClick={() => onOpenCode("builder-node")} />
        </div>
      )}
    </VizFrame>
  );
}
