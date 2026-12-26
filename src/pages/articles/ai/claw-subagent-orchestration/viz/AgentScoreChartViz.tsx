import {
  OrchestrationFrame,
  OrchestrationRule,
  OrchestrationSteps,
} from "./OrchestrationVizPrimitives";

export default function AgentScoreChartViz() {
  return (
    <OrchestrationFrame
      label="TWO-STAGE DECISION"
      title="안전 조건과 선호 점수를 한 숫자로 섞지 않는다"
      description="hard constraint를 먼저 통과시킨 다음 검증된 품질과 운영 비용을 비교한다."
      note="최근 success rate는 작업 난이도와 표본 수를 함께 보며, 자기 보고가 아니라 verifier 결과로 계산한다."
    >
      <OrchestrationSteps
        columns={3}
        items={[
          {
            label: "REQUIRED",
            title: "Permission fit",
            body: "필요 이상의 write·network·secret 권한을 가진 후보는 탈락이다.",
            tone: "rose",
          },
          {
            label: "QUALITY",
            title: "Verified outcomes",
            body: "같은 유형의 작업에서 artifact 통과율과 오류를 본다.",
            tone: "emerald",
          },
          {
            label: "OPERATIONS",
            title: "Latency · cost",
            body: "대기 시간, 모델 비용, 통합 부담을 견준다.",
            tone: "blue",
          },
        ]}
      />
      <OrchestrationRule>
        hard constraint를 만족하지 못한 후보의 권한 위험은 품질 점수가 높아도 상쇄되지 않는다.
      </OrchestrationRule>
    </OrchestrationFrame>
  );
}
