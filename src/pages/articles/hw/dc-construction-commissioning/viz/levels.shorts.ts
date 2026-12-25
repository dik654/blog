import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: levels. 다섯 단계의 이름과 내용은 시운전 서비스 업체 한 곳의 설명(2026-12-26 열람)과 여러 실무 자료의 공통분모이며,
 * 단계 이름과 경계는 자료마다 조금 다르고 단일 표준 원문은 확인하지 못했다.
 */
export const COMMISSIONING_LEVELS_SHORT: ShortExplainerSpec = {
  id: "dc-cx-levels",
  tag: "시운전 단계",
  question: "시운전 다섯 단계는 각각 무엇을 증명할까?",
  scenes: [
    {
      label: "L1",
      title: "1단계는 공장에서 장비를 시험합니다",
      subtitle: "제작사가 하고 발주자가 입회",
      diagram: {
        nodes: [{ id: "l1", label: "공장 시험", role: "L1", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 72, text: "사양대로 만들었나", anchor: "middle" }, { x: 144, y: 96, text: "현장에 오기 전에 확인", anchor: "middle", tone: "muted" }],
        highlight: ["l1"],
      },
      takeaway: "**공장 시험**은 출하 전에 사양대로인지 봅니다",
      narration: "1단계(L1)는 제작사가 공장에서 장비를 시험하고 발주자가 중요한 시험에 입회합니다. 현장에 온 뒤 불량을 찾으면 교체에 몇 달이 들 수 있어 공장에서 먼저 거릅니다.",
      mentions: ["공장 시험", "L1"],
    },
    {
      label: "L2",
      title: "2단계는 현장에 온 장비를 검사합니다",
      subtitle: "빠진 것과 상한 것을 찾습니다",
      diagram: {
        nodes: [
          { id: "l1", label: "공장 시험", role: "L1", x: C[0], y: R[0], tone: "muted" },
          { id: "l2", label: "반입 검사", role: "L2", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "l1", to: "l2" }],
        pulses: [{ from: "l1", to: "l2", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "다 왔나, 운송 중 상하지 않았나", anchor: "middle" }],
        highlight: ["l2"],
      },
      takeaway: "**반입 검사**는 온전히 도착했는지 확인합니다",
      narration: "2단계(L2)는 장비가 빠짐없이 온전하게 도착했는지 현장에서 확인합니다. 전기를 넣기 전에 운송 손상을 잡는 자리입니다.",
      mentions: ["반입 검사", "L2"],
    },
    {
      label: "L3",
      title: "3단계는 설치가 맞는지 시스템별로 봅니다",
      subtitle: "결선, 설정, 첫 전기 투입",
      diagram: {
        nodes: [
          { id: "l2", label: "반입 검사", role: "L2", x: C[0], y: R[0], tone: "muted" },
          { id: "l3", label: "사전 기능", role: "L3", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "l2", to: "l3" }],
        pulses: [{ from: "l2", to: "l3", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "결선·설정·연동 점검 뒤 첫 전기 투입", anchor: "middle" }],
        highlight: ["l3"],
      },
      takeaway: "**사전 기능** 점검으로 전기를 넣어도 되는지 봅니다",
      narration: "3단계(L3)는 시스템마다 설치가 맞는지, 결선과 설정과 연동이 맞는지 확인하고 첫 전기를 넣습니다. 장비 하나가 사양대로 도는지를 보는 단계입니다.",
      mentions: ["사전 기능", "L3"],
    },
    {
      label: "L4",
      title: "4단계는 시스템 하나가 설계대로 하는지 봅니다",
      subtitle: "부하 뱅크를 시스템 단위로 겁니다",
      diagram: {
        nodes: [
          { id: "l3", label: "사전 기능", role: "L3", x: C[0], y: R[0], tone: "muted" },
          { id: "l4", label: "성능 시험", role: "L4", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "l3", to: "l4" }],
        pulses: [{ from: "l3", to: "l4", kind: "payload" }],
        marks: [{ x: 144, y: 104, text: "UPS면 UPS만, 냉동기면 냉동기만", anchor: "middle" }],
        highlight: ["l4"],
      },
      takeaway: "**성능 시험**은 시스템 하나씩 설계 성능을 냅니다",
      narration: "4단계(L4)는 시스템 하나씩 부하 뱅크를 걸어 설계한 성능이 나오는지 봅니다. 시스템마다 따로 합격해도 서로 맞물렸을 때 맞는지는 아직 모릅니다.",
      mentions: ["성능 시험", "L4"],
    },
    {
      label: "L5",
      title: "5단계는 전체를 같이 돌리며 일부러 고장냅니다",
      subtitle: "설계 부하에서 정전과 장비 고장을 일으킵니다",
      diagram: {
        nodes: [
          { id: "l4", label: "성능 시험", role: "L4", x: C[0], y: R[0], tone: "muted" },
          { id: "l5", label: "통합 시험", role: "L5", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "l4", to: "l5" }],
        pulses: [{ from: "l4", to: "l5", kind: "payload" }],
        marks: [{ x: 144, y: 72, text: "한전 정전, 냉각 고장, 복귀를 차례로", anchor: "middle" }, { x: 144, y: 96, text: "한 업체 설명에서는 며칠 단위", anchor: "middle", tone: "muted" }],
        highlight: ["l5"],
      },
      takeaway: "**통합 시험**에서 이중화가 실제로 동작하는지 봅니다",
      narration: "5단계(L5)는 전체 설비를 설계 부하로 같이 돌리면서 정전과 냉각 고장 같은 장면을 일부러 일으킵니다. 한 시운전 업체는 규모가 있는 시설에서 이 단계가 시간이 아니라 며칠 단위라고 설명합니다.",
      mentions: ["통합 시험", "L5", "며칠 단위"],
    },
  ],
};
