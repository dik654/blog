import { FileFrame, FileRule, FileSteps } from "./FileVizPrimitives";

export default function SymlinkEscapeViz() {
  return (
    <FileFrame
      label="CURRENT GAP → HARDENING"
      title="입력 path가 아니라 실제로 열 object를 판정한다"
      description="lexical normalization과 canonicalization을 거친 뒤에도 race-resistant open과 sandbox mount가 필요하다."
      note="Pinned wrapper는 canonical Path prefix를 검사하지만 그 검사가 actual open과 묶여 있지 않다. Handle-bound open은 다음 hardening 단계다."
    >
      <FileSteps
        items={[
          {
            label: "INPUT",
            title: "Normalize syntax",
            body: "separator·dot component·platform special form을 해석한다.",
            tone: "blue",
          },
          {
            label: "TARGET",
            title: "Resolve existing parent",
            body: "symlink·junction을 따라 실제 parent identity를 확인한다.",
            tone: "violet",
          },
          {
            label: "BOUNDARY",
            title: "Compare components",
            body: "canonical root와 target의 tree 관계를 판정한다.",
            tone: "amber",
          },
          {
            label: "OPEN",
            title: "Use handle safely",
            body: "no-follow·directory handle·final identity를 다시 검증한다.",
            tone: "emerald",
          },
        ]}
      />
      <FileRule>
        writable mount 자체를 workspace로 제한해 application check가 실패해도 피해가
        작게 끝나게 한다.
      </FileRule>
    </FileFrame>
  );
}
