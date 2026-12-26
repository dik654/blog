import { ToolFrame, ToolRule, ToolSteps } from "./ToolVizPrimitives";

export default function PermissionDecisionViz() {
  return (
    <ToolFrame
      label="POLICY ADAPTER"
      title="host가 계산한 effect에 permission decision을 묶는다"
      description="모델이나 tool metadata의 안전 선언은 믿지 않는다. canonical path·command·resource로 host action을 만든 뒤 정책 엔진의 결과를 강제한다."
      note="정책을 해석할 수 없거나 context가 빠졌다면 민감한 action은 fail-closed한다. Allow가 executor 성공을 뜻하지는 않으며, permission failure와 execution failure는 구분한다."
    >
      <ToolSteps
        items={[
          {
            label: "DESCRIBE",
            title: "Canonical action",
            body: "edit_file·canonical path·overwrite 범위와 action digest를 고정한다.",
            tone: "blue",
          },
          {
            label: "DECIDE",
            title: "Allow",
            body: "같은 action digest와 한 번 쓰는 approval을 executor에 전달한다.",
            tone: "emerald",
          },
          {
            label: "DECIDE",
            title: "Prompt",
            body: "사용자에게 변경 파일·범위·요청 이유를 구체적으로 보여 준다.",
            tone: "amber",
          },
          {
            label: "DECIDE",
            title: "Deny",
            body: "executor를 호출하지 않고 stable reason code를 돌려준다.",
            tone: "rose",
          },
        ]}
      />
      <ToolRule>
        모델이 path나 arguments를 바꾸면 action digest도 달라지므로 이전 승인을
        다시 쓰지 않는다. 승인 여부는 모델 출력이 아니라 host state다.
      </ToolRule>
    </ToolFrame>
  );
}
