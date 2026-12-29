import VizFrame from "@/components/viz/VizFrame";
import { CodeViewButton } from "@/components/code";
import { RethFlow, RethStep } from "../../reth-viz-primitives";

export default function ComponentsViz({
  onOpenCode,
}: {
  onOpenCode?: (key: string) => void;
}) {
  return (
    <VizFrame
      eyebrow="부품 의존 관계"
      title="한 부품이 내놓는 값은 다음 부품이 받을 수 있어야 한다"
      description="거래 풀을 바꾸면 네트워크와 페이로드 빌더가 같은 거래 형식을 쓸 수 있는지도 확인한다."
    >
      <RethFlow>
        <RethStep
          index="01"
          title="실행기"
          body="체인 명세와 EVM의 규칙에 따라 블록을 실행하고 상태 변화를 구한다."
        />
        <RethStep
          index="02"
          title="거래 풀"
          body="검증한 거래를 저장하고 후보를 고를 순서를 정한다."
        />
        <RethStep
          index="03"
          title="네트워크·페이로드"
          body="거래 풀과 조회 계층의 자료로 거래를 전파하고 블록 후보를 만든다."
        />
        <RethStep
          index="04"
          title="부가 기능"
          body="핵심 부품이 준비되면 RPC와 Engine 검증기, 실행 확장 훅을 정해진 시점에 붙인다."
          accent
        />
      </RethFlow>
      {onOpenCode && (
        <div className="mt-6 flex justify-end border-t border-border pt-4">
          <CodeViewButton onClick={() => onOpenCode("node-components")} />
        </div>
      )}
    </VizFrame>
  );
}
