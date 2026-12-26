import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #release — scale 후보를 고르는 일과 artifact를 내보내는 일을 나눈다. */
const SCALE: ShortNode = { id: "sc", label: "scale 후보", role: "표본에서 정함", x: C[0], y: R[0], tone: "store" };
const CHECK: ShortNode = { id: "ck", label: "검증", role: "분리한 입력", x: C[1], y: R[0], tone: "accent" };
const ART: ShortNode = { id: "ar", label: "artifact", role: "한 세대로 묶음", x: C[1], y: R[1], tone: "accent" };

export const PTQ_RELEASE_SHORT: ShortExplainerSpec = {
  id: "ptq-release-split",
  tag: "PTQ · 내보내기",
  question: "scale이면 끝일까?",
  scenes: [
    {
      label: "선택",
      title: "scale 선택은 후보를 만드는 일이다",
      subtitle: "표본 관측",
      diagram: {
        nodes: [SCALE],
        marks: [{ x: 144, y: R[1] + 24, text: "SmoothQuant 수치는 조건부", tone: "warn", anchor: "middle" }],
        highlight: ["sc"],
      },
      takeaway: "**scale 후보**는 아직 배포 파일이 아니다",
      narration: "표본으로 정한 scale 후보는 출발점이다. SmoothQuant 같은 방법의 결과도 논문의 model과 calibration, INT8 kernel 조건 안에서만 읽는다.",
      mentions: ["scale 후보", "SmoothQuant"],
    },
    {
      label: "검증",
      title: "다른 입력에서 포화와 회귀를 본다",
      subtitle: "layer와 slice별",
      diagram: {
        nodes: [SCALE, CHECK],
        edges: [{ from: "sc", to: "ck" }],
        pulses: [{ from: "sc", to: "ck", kind: "payload" }],
        marks: [{ x: 144, y: R[1] + 24, text: "포화 · task regression", tone: "accent", anchor: "middle" }],
        highlight: ["ck"],
      },
      takeaway: "**검증**은 표본과 다른 입력에서 한다",
      narration: "scale 후보를 분리한 입력에 대고 layer와 slice별 포화와 task regression을 본다. 여기서 걸리면 후보를 다시 고른다.",
      mentions: ["검증", "scale 후보"],
    },
    {
      label: "묶기",
      title: "packing과 fallback까지 함께 고정한다",
      subtitle: "artifact",
      diagram: {
        nodes: [SCALE, CHECK, ART],
        edges: [{ from: "sc", to: "ck" }, { from: "ck", to: "ar" }],
        pulses: [{ from: "ck", to: "ar", kind: "payload" }],
        marks: [{ x: 144, y: R[2] + 24, text: "packing·dtype·변환·fallback", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "검증 결과도 같이 저장", tone: "muted", anchor: "middle" }],
        highlight: ["ar"],
      },
      takeaway: "**artifact**에는 결과와 설정을 함께 남긴다",
      narration: "scale만 저장해서는 부족하다. packing, dtype, operator 변환, fallback, 검증 결과를 artifact 한 세대로 묶어야 같은 실행을 다시 만들 수 있다.",
      mentions: ["artifact", "fallback"],
    },
  ],
};
