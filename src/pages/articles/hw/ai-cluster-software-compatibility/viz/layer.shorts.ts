/** 본문 대응: #picture 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_LAYER_SHORT: ShortExplainerSpec = {
  id: "cmp-layer",
  tag: "4절 층",
  question: "무엇을 묶어 바꿀까?",
  scenes: [
    {
      label: "앱 층",
      title: "앱과 패키지는 컨테이너에 있다",
      subtitle: "비교적 자주 바꿈",
      diagram: {
        nodes: [
          N("app", "앱·패키지", "Python", C[0], R[0], "accent"),
          N("img", "컨테이너", "이미지 교체", C[1], R[1], "base"),
        ],
        edges: [{ from: "app", to: "img" }],
        pulses: [{ from: "app", to: "img", kind: "payload" }],
        highlight: ["app", "img"],
      },
      takeaway: "**컨테이너** 이미지로 앱을 비교적 자주 바꾼다",
      narration: "애플리케이션과 Python 패키지는 컨테이너 이미지로 비교적 자주 바꿀 수 있다.",
      mentions: ["컨테이너"],
    },
    {
      label: "호스트 층",
      title: "아래 층은 장치 경계에 걸쳐 있다",
      subtitle: "커널·드라이버·펌웨어",
      diagram: {
        nodes: [
          N("app", "앱·패키지", "Python", C[0], R[0], "base"),
          N("img", "컨테이너", "이미지 교체", C[1], R[1], "base"),
          N("host", "호스트 층", "커널·펌웨어", C[0], R[2], "warn"),
        ],
        edges: [{ from: "app", to: "img" }, { from: "img", to: "host" }],
        pulses: [{ from: "img", to: "host", kind: "payload" }],
        highlight: ["host"],
      },
      takeaway: "**호스트 층**은 묶어서 바꾼다",
      narration: "커널·GPU 드라이버·NIC 커널 모듈·펌웨어는 호스트 층이라 호스트와 장치의 경계에 걸쳐 있다.",
      mentions: ["호스트 층"],
    },
    {
      label: "준비물",
      title: "호스트를 바꾸려면 창과 되돌릴 이미지",
      subtitle: "유지보수 준비",
      diagram: {
        nodes: [
          N("app", "앱·패키지", "Python", C[0], R[0], "base"),
          N("img", "컨테이너", "이미지 교체", C[1], R[1], "base"),
          N("host", "호스트 층", "커널·펌웨어", C[0], R[2], "warn"),
          N("back", "유지보수 창", "rollback 이미지", C[1], R[3], "store"),
        ],
        edges: [{ from: "app", to: "img" }, { from: "img", to: "host" }, { from: "host", to: "back" }],
        pulses: [{ from: "host", to: "back", kind: "payload" }],
        highlight: ["back"],
      },
      takeaway: "**유지보수 창**과 rollback 이미지를 함께 준비한다",
      narration: "호스트 층을 바꿀 때는 재부팅이 든 유지보수 창과 rollback 이미지를 함께 준비해야 한다.",
      mentions: ["유지보수 창", "호스트 층"],
    },
  ],
};
