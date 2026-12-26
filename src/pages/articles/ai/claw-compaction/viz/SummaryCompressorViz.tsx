import {
  CompactFrame,
  CompactRule,
  CompactSteps,
} from "./CompactionPrimitives";

export default function SummaryCompressorViz() {
  return (
    <CompactFrame
      label="PINNED LINE-BUDGET HELPER"
      title="summary_compression.rs는 line 단위로 줄인다"
      description="각 line을 정리해 160자에서 자르고 중복을 뺀 뒤, prefix 우선순위에 따라 예산 안에 담는다. 의미를 읽어 fact를 뽑지는 않으며 compact_session에는 연결돼 있지 않다."
      note="잘라 내고 뺀 내용은 되살아나지 않는다. 문자 예산은 token 예산이 아니고, 최신 실패나 receipt가 남는다는 보장도 없다."
    >
      <CompactSteps
        steps={[
          {
            label: "NORMALIZE · TRUNCATE",
            title: "정리하고 자르기",
            body: "연속 whitespace를 합치고 빈 line을 버린 뒤 각 line을 160자 안으로 자른다.",
            tone: "blue",
          },
          {
            label: "DEDUPE",
            title: "같은 line 빼기",
            body: "잘린 line을 ASCII lowercase key로 비교해 한 번만 남긴다.",
            tone: "violet",
          },
          {
            label: "SELECT",
            title: "prefix 순으로 담기",
            body: "priority 0→3으로 훑으며 최대 24개 line, 1,200자를 넘지 않게 고른다.",
            tone: "amber",
          },
          {
            label: "NOTICE",
            title: "빠진 줄 수 적기",
            body: "공간이 남으면 생략한 line 수를 마지막에 적는다.",
            tone: "emerald",
          },
        ]}
      />
      <CompactRule>
        <strong>읽는 법:</strong> goal, 401 실패, permission, edit/test receipt의
        보존은 이 helper가 아니라 따로 설계한 검사로 확인해야 한다.
      </CompactRule>
    </CompactFrame>
  );
}
