import { BashFrame, BashRule, BashSteps } from "./BashVizPrimitives";

export default function ValidationStagesViz() {
  return (
    <BashFrame
      label="LOGIN DEBUG TRACE"
      title="command 제안은 두 경계를 통과한 뒤에야 관측 가능한 실행이 된다"
      description="로그인 401 조사에서 값 검증과 shell·path 분류는 후보를 만들 뿐이다. Host permission이 허용해야 process가 시작되고, 결과는 typed observation으로 돌아온다."
      note="Pinned 구현의 개별 검사를 안전성 증명 하나로 확대하지 않는다. Validator 성공은 permission decision을 받을 수 있는 후보라는 뜻이다."
    >
      <BashSteps
        columns={3}
        compactMobile
        items={[
          {
            label: "MODEL · 01",
            title: "Command proposal",
            body: "rg \"401\" src와 목적을 제안한다. 실행 권한은 없다.",
            tone: "blue",
          },
          {
            label: "HOST · 02",
            title: "Value validation",
            body: "빈 값·길이·timeout·background 설정을 검사한다.",
            tone: "slate",
          },
          {
            label: "HOST · 03",
            title: "Shell · path classify",
            body: "Shell·cwd·target effect를 분류하고 불확실성을 남긴다.",
            tone: "violet",
          },
          {
            label: "HOST · 04",
            title: "Permission decision",
            body: "Mode·rule·approval을 적용한다. Deny면 process가 없다.",
            tone: "amber",
          },
          {
            label: "EFFECT · 05",
            title: "Bounded process",
            body: "허용된 command만 cwd·timeout·sandbox 경계에서 실행한다.",
            tone: "rose",
          },
          {
            label: "HOST · 06",
            title: "Typed observation",
            body: "stdout·stderr·exit·timeout·truncation을 나눠 반환한다.",
            tone: "emerald",
          },
        ]}
      />
      <BashRule>
        01–04는 아직 외부 effect가 없는 제안·판정 구간이고, 05에서 처음 process effect가 생긴다. 06의 결과는 승인 사실이 아니라 실제 실행 관측이다.
      </BashRule>
    </BashFrame>
  );
}
