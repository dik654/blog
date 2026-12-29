import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// release-gate
export const RELEASE: ShortExplainerSpec = {
  id: "gp42-release", tag: "배포", question: "새 파일을 언제 써도 될까?",
  scenes: hardwareScenes(["실행 기록", "컴파일 옵션"], [
    ["새 빌드", "기준값 비교", "새 빌드의 결과를 확인한다", "컴파일 옵션을 바꿨다면 새 빌드의 상수와 소스 요약값을 확인한다. 기준값과 대조한다."],
    ["캐시", "반복 실행", "캐시를 쓰는 경우도 확인한다", "캐시에서 불러온 코드로도 같은 결과가 나와야 한다. 준비와 전송, 전체 시간을 기록한다."],
    ["승인", "증명 확인", "별도 검증기가 증명을 승인한다", "파일과 실행 환경의 식별자를 남긴다. 별도 검증기의 승인을 확인하고 실패하면 이전 파일로 되돌린다."],
  ]),
};
