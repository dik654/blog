import { FileFrame, FileRule, FileSteps } from "./FileVizPrimitives";

export default function SearchViz() {
  return (
    <FileFrame
      label="TOP-DOWN REPOSITORY SEARCH"
      title="filename에서 content로 좁히고 필요한 range만 읽는다"
      description="glob과 grep은 서로를 대신하지 않는다. 큰 repository의 후보를 차례로 줄여 가는 두 검색 축이다."
      note="Pinned glob은 최대 100개·수정시각 순서이고 grep offset은 cursor가 아니다. Stable snapshot pagination은 hardening 목표다."
    >
      <FileSteps
        items={[
          {
            label: "01",
            title: "Set boundary",
            body: "workspace root와 ignore·symlink policy를 고정한다.",
            tone: "blue",
          },
          {
            label: "02",
            title: "Glob candidates",
            body: "directory와 filename pattern으로 file 집합을 줄인다.",
            tone: "violet",
          },
          {
            label: "03",
            title: "Grep content",
            body: "Pinned 구현은 Rust regex로 path와 line match를 찾는다.",
            tone: "amber",
          },
          {
            label: "04",
            title: "Read ranges",
            body: "상위 match의 필요한 line range만 다시 읽는다.",
            tone: "emerald",
          },
        ]}
      />
      <FileRule>
        현재 limit·offset과 별개로 stable cursor·scan byte·deadline은 추가
        설계가 필요하다.
      </FileRule>
    </FileFrame>
  );
}
