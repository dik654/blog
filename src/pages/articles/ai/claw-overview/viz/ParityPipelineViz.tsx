import {
  OverviewFrame,
  OverviewRule,
  OverviewSteps,
} from "./OverviewVizPrimitives";

export default function ParityPipelineViz() {
  return (
    <OverviewFrame
      label="LAYERED EVIDENCE"
      title="빠른 parity test가 못 보는 영역을 실제 통합 테스트가 채운다"
      description="테스트 한 종류에 완결성을 기대하지 않고, 실행 빈도와 외부 현실성을 서로 다른 계층에 맡긴다."
      note="release gate로 갈수록 느리고 비싸지지만 provider와 OS가 만드는 실제 차이를 더 많이 본다. 어느 계층도 혼자서 제품 전체의 parity를 증명하지는 않는다."
    >
      <OverviewSteps
        columns={3}
        items={[
          {
            label: "EVERY COMMIT",
            title: "Fixture parity",
            body: "고정 fixture로 state transition과 parser 회귀를 빠르게 찾는다.",
            tone: "emerald",
          },
          {
            label: "CONTRACT",
            title: "Provider integration",
            body: "인증, 실제 stream, provider protocol drift를 확인한다.",
            tone: "blue",
          },
          {
            label: "RELEASE",
            title: "End-to-end",
            body: "sandbox, OS I/O, 실제 사용자 경로를 함께 검증한다.",
            tone: "violet",
          },
        ]}
      />
      <OverviewRule>
        Golden output을 바꿀 때는 contract 설명을 남긴다. 이유 없는 snapshot 갱신으로 regression을 정상 결과처럼 만들지 않는다.
      </OverviewRule>
    </OverviewFrame>
  );
}
