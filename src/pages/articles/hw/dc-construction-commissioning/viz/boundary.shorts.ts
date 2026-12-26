import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: boundary. 건물 시운전과 IT 인수의 경계. */
export const BOUNDARY_HEAD_SHORT: ShortExplainerSpec = {
  id: "cx-bound",
  tag: "공사 일정",
  question: "어디서 끝날까?",
  scenes: [
    {
      label: "건물",
      title: "5단계가 끝나면 전기와 냉각은 확인된다",
      subtitle: "정전과 냉각 정지를 재현",
      diagram: {
        nodes: [N("b", "건물 시운전", "5단계", C[0], R[0], "accent"), N("pc", "전기·냉각", "약속대로", C[1], R[0]), N("fault", "고장 장면", "정전·냉각 정지", C[1], R[1], "warn")],
        edges: [{ from: "b", to: "pc" }, { from: "fault", to: "pc" }],
        highlight: ["pc"],
      },
      takeaway: "**건물 시운전**은 시설의 고장 장면을 본다",
      narration: "건물 시운전 5단계가 끝나면 전기·냉각이 약속한 대로 도는 것이 확인된다.",
      mentions: ["건물 시운전", "전기·냉각"],
    },
    {
      label: "IT",
      title: "서버 성능은 IT 인수가 맡는다",
      subtitle: "번인, 통신 성능, 운영 인수",
      diagram: {
        nodes: [N("b", "건물 시운전", "5단계", C[0], R[0], "muted"), N("it", "IT 인수", "서버·네트워크", C[1], R[0], "accent"), N("burn", "번인·통신", "성능 확인", C[1], R[1])],
        edges: [{ from: "b", to: "it" }, { from: "it", to: "burn" }],
        pulses: [{ from: "b", to: "it", kind: "payload" }],
        highlight: ["it", "burn"],
      },
      takeaway: "**IT 인수**는 그 위의 서버를 본다",
      narration: "건물 시운전 뒤에 IT 인수가 서버 번인과 통신 성능, 운영 인수를 확인한다.",
      mentions: ["IT 인수", "번인", "건물 시운전"],
    },
    {
      label: "질문",
      title: "계약 전에는 기록과 부하 단계를 묻는다",
      subtitle: "“시운전 했나요”로는 부족",
      diagram: {
        nodes: [N("b", "시험 기록", "5단계 통합", C[0], R[0], "accent"), N("load", "부하 단계", "설계 몇 %", C[1], R[0], "accent"), N("plan", "계획서", "통합 시험 장", C[1], R[1])],
        edges: [{ from: "b", to: "load", dir: "none" }, { from: "load", to: "plan" }],
        highlight: ["b", "load"],
      },
      takeaway: "**계획서**가 부하와 합격 기준을 정한다",
      narration: "센터에는 시험 기록과 부하 단계, 시운전 계획서에서 통합 시험을 다룬 장을 요청한다.",
      mentions: ["시험 기록", "부하 단계", "계획서"],
    },
  ],
};
