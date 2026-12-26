import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/** 본문 대응: longlead. 숫자가 있는 것과 없는 것. */
export const LEAD_HEAD_SHORT: ShortExplainerSpec = {
  id: "cx-lead",
  tag: "공사 일정",
  question: "납기는 몇 달일까?",
  scenes: [
    {
      label: "말만",
      title: "장비가 늦다는 말은 보고서마다 나온다",
      subtitle: "몇 주인지는 적혀 있지 않음",
      diagram: {
        nodes: [N("gear", "오래 걸림", "변압기 등 넷", C[0], R[0], "warn"), N("num", "주 단위", "자료에 없음", C[1], R[0], "muted"), N("cbre", "북미 보고서", "수치 없음", C[1], R[1])],
        edges: [{ from: "gear", to: "num" }, { from: "num", to: "cbre", dir: "none" }],
        highlight: ["num"],
      },
      takeaway: "납기의 **숫자**는 열어 본 자료에 없었다",
      narration: "변압기·발전기·스위치기어·냉동기가 오래 걸림은 나오지만 주 단위 값은 없었다. 북미 보고서도 수치를 주지 않는다.",
      mentions: ["오래 걸림", "주 단위", "북미 보고서"],
    },
    {
      label: "부족률",
      title: "공급이 모자란 정도는 추정치가 있다",
      subtitle: "2025년 미국, 시장 분석 업체",
      diagram: {
        nodes: [N("gear", "전력용", "30% 부족", C[0], R[0], "accent"), N("num", "배전용", "10% 부족", C[1], R[0]), N("cbre", "수요 증가", "116%·41%", C[1], R[1])],
        edges: [{ from: "gear", to: "num", dir: "none" }, { from: "num", to: "cbre", dir: "none" }],
        highlight: ["gear"],
      },
      takeaway: "**부족률**은 추정이고 납기가 아니다",
      narration: "전력용 변압기는 30%, 배전용은 10% 모자라고 2019년 이후 수요가 116%와 41% 늘었다고 추정됐다. 부족률은 납기 값이 아니다.",
      mentions: ["전력용", "배전용", "수요"],
    },
    {
      label: "견적서",
      title: "24개월은 견적서의 값으로 바꿔야 한다",
      subtitle: "계통 연결 대기와 줄기를 견줌",
      diagram: {
        nodes: [N("gear", "24개월", "이 글의 가정", C[0], R[0], "warn"), N("num", "견적서", "내 사업의 값", C[1], R[0], "accent"), N("cbre", "계통 대기", "평균 4년 초과", C[1], R[1])],
        edges: [{ from: "gear", to: "num" }, { from: "num", to: "cbre", dir: "none" }],
        pulses: [{ from: "gear", to: "num", kind: "payload" }],
        highlight: ["num"],
      },
      takeaway: "장비와 계통 중 **줄기**는 부지마다 다르다",
      narration: "24개월은 가정이니 견적서의 납기로 바꾼다. 주요 시장의 계통 대기는 평균 4년을 넘는다는 서술도 있다.",
      mentions: ["24개월", "견적서", "계통 대기"],
    },
  ],
};
