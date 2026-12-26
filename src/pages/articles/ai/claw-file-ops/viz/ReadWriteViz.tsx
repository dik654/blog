import { FileFrame, FileRule, FileSteps } from "./FileVizPrimitives";

export default function ReadWriteViz() {
  return (
    <FileFrame
      label="HARDENING TARGET"
      title="직접 쓰기를 conditional atomic replace로 확장한다"
      description="Pinned source의 write·edit에는 expected digest와 temporary rename이 없다. 아래는 stale overwrite를 막으려는 다음 계약이다."
      note="atomic rename이 보장하는 것은 단일 file 교체의 원자성뿐이고 여러 file 변경 전체를 transaction으로 만들지는 않는다."
    >
      <FileSteps
        compactMobile
        items={[
          {
            label: "01",
            title: "Authorize path",
            body: "실제 target·file type·operation permission을 확인한다.",
            tone: "blue",
          },
          {
            label: "02",
            title: "Check version",
            body: "현재 digest와 expected digest를 비교한다.",
            tone: "violet",
          },
          {
            label: "03",
            title: "Build replacement",
            body: "unique edit 또는 explicit overwrite로 새 content를 만든다.",
            tone: "amber",
          },
          {
            label: "04",
            title: "Atomic replace",
            body: "temporary file을 검증하고 rename한 뒤 결과를 기록한다.",
            tone: "emerald",
          },
        ]}
      />
      <FileRule>
        expected version이 다르면 자동 merge하지 않고 stale input으로
        실패한다.
      </FileRule>
    </FileFrame>
  );
}
