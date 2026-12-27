import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { hardwareScenes } from "../../../hw/hardwareScenes.ts";

// evidence
export const PROOF: ShortExplainerSpec = {
  id: "gp20-proof", tag: "근거", question: "어디까지가 문서의 설명일까?",
  scenes: hardwareScenes(["보관할 값", "측정 조건"], [
    ["장치별 간격", "32클록 예", "장치별 간격은 서로 다르다", "장치별 간격으로 문서는 32클록과 2,048클록을 예로 든다."],
    ["주소별 집계", "시각 없음", "주소별 집계에는 시각이 없다", "주소별 집계만 보고 대기가 언제 겹쳤는지 알 수 없다."],
    ["예제 가정", "후보 0.8개", "예제 가정과 실측값을 구분한다", "평균 후보 0.8개는 계산을 위한 예제 가정이다."],
  ]),
};
