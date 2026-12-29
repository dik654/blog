import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// primitive-config
export const SETTINGS: ShortExplainerSpec = {
  id: "gp38-settings", tag: "설정", question: "입력 바이트가 같아도 달라질까?",
  scenes: hardwareScenes(["두 요청", "같은 입력"], [
    ["정변환", "방향 기록", "정변환임을 기록한다", "첫 번째 요청은 정변환이다. 입력의 요약값과 함께 방향과 순서, 데이터 위치를 남긴다."],
    ["역변환", "설정 변경", "두 번째는 역변환이다", "입력 바이트를 그대로 쓰더라도 역변환으로 바꾸면 설정의 요약값이 달라진다."],
    ["다른 작업", "결과 대조", "다른 작업으로 구분한다", "방향이 달라졌으므로 다른 작업으로 구분한다. 기준값과 대조한 뒤 각 결과의 요약값을 남긴다."],
  ]),
};
