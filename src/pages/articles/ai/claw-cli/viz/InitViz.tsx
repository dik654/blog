import { CliFrame, CliRule, CliSteps } from "./CliVizPrimitives";

export default function InitViz() {
  return (
    <CliFrame
      label="HARDENING TARGET"
      title="Pinned create-if-missing에서 inspect·plan·apply로 확장한다"
      description="현재 source는 기존 주요 파일을 건너뛰고 starter artifact를 바로 기록한다. 아래는 preview·conflict·crash recovery를 더할 때의 목표 흐름이다."
      note="아래 네 단계와 atomic rename은 pinned에서 구현이 끝난 사실이 아니다. package.json이나 Cargo.toml은 힌트이지 실행 권한이 아니다."
    >
      <CliSteps
        items={[
          {
            label: "01 · INSPECT",
            title: "현재 상태 읽기",
            body: "저장소 루트, 기존 설정, 언어 시그널, ignore 규칙을 부수 효과 없이 조사한다.",
            tone: "blue",
          },
          {
            label: "02 · PLAN",
            title: "변경안 생성",
            body: "새 파일·추가할 블록·건너뛸 충돌을 diff 형태로 계산한다.",
            tone: "violet",
          },
          {
            label: "03 · CONFIRM",
            title: "소유권 확인",
            body: "기존 사용자 파일은 자동으로 덮어쓰지 않고 대화형 확인이나 명시적 플래그를 요구한다.",
            tone: "amber",
          },
          {
            label: "04 · COMMIT",
            title: "안전하게 기록",
            body: "임시 파일과 atomic rename을 써서 다시 실행해도 같은 결과가 되게 한다.",
            tone: "emerald",
          },
        ]}
      />
      <CliRule>
        초기화가 만든 블록에 버전과 경계를 표시해 두어야 다음 버전이 자기 영역만 갱신할 수 있다. 사용자가 편집한 나머지는 그대로 보존한다.
      </CliRule>
    </CliFrame>
  );
}
