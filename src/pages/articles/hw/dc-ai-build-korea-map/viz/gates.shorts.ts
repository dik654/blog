import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: gates(센터 하나가 서려면 통과할 문 여섯) 절의 맨 위 그림. 같은 건물 하나에 문을 한 장면에 하나씩 더한다.
 * 숫자: 건물은 사업자 발표 목표(울산 첫 구간 2025-08 기공식 → 2027-11 가동 목표, 약 2년), 평가 대상 10MW 이상, 랙 120kW·1.5t는 공급자 공개값과 가정.
 * 요청(서류)은 분홍 원, 값(전기)은 하늘색 네모.
 */

const BUILDING = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "building", label: "건물", role, x: C[1], y: R[2], tone });
const GRID: ShortNode = { id: "grid", label: "한전 계통", role: "건물 밖", x: C[0], y: R[1] };
const ASSESS = (tone?: ShortNode["tone"]): ShortNode => ({ id: "assess", label: "계통 평가", role: "10MW 이상", x: C[0], y: R[2], tone });
const CITY: ShortNode = { id: "city", label: "지자체", role: "허가와 민원", x: C[1], y: R[1] };
const RACK: ShortNode = { id: "rack", label: "AI 랙", role: "120kW·1.5t", x: C[1], y: R[3], tone: "warn" };
const TELECOM: ShortNode = { id: "telecom", label: "통신 인입", role: "경로 둘", x: C[0], y: R[3] };
const GO: ShortNode = { id: "go", label: "가동", role: "여섯 문을 지난 뒤", x: 2, y: R[0], w: 284, tone: "accent" };

export const DC_BUILD_GATES_SHORT: ShortExplainerSpec = {
  id: "dc-build-gates",
  tag: "한국 AI 데이터센터 · 큰 그림",
  question: "AI 데이터센터는 어디서 막힐까?",
  scenes: [
    {
      label: "건물",
      title: "건물은 사업자가 짓습니다",
      subtitle: "설계와 시공은 사업자 손에 있습니다",
      diagram: {
        nodes: [BUILDING("착공 후 2년 안팎")],
        marks: [
          { x: 144, y: 100, text: "울산 첫 구간(사업자 발표)", tone: "muted", anchor: "middle" },
          { x: 144, y: 126, text: "2025-08 기공식", tone: "muted", anchor: "middle" },
          { x: 144, y: 222, text: "2027-11 가동 목표", tone: "muted", anchor: "middle" },
        ],
        highlight: ["building"],
      },
      takeaway: "건물은 착공 후 **2년 안팎**이 목표입니다",
      footnote: "울산 첫 구간: 2025-08 기공식, 2027-11 가동 목표(사업자 발표)",
      narration: "건물의 설계와 시공은 사업자가 정하는 일정대로 갑니다. 한 사업자가 발표한 울산 첫 구간는 2025년 8월 기공식에서 2027년 11월 운영 개시를 목표로 합니다.",
      mentions: ["건물", "착공 후 2년 안팎"],
    },
    {
      label: "전기",
      title: "전기는 건물 밖에서 옵니다",
      subtitle: "계통은 한전이 쥐고 있습니다",
      diagram: {
        nodes: [BUILDING("전기를 기다림", "muted"), GRID],
        edges: [{ from: "grid", to: "building", label: "전기" }],
        pulses: [{ from: "grid", to: "building", kind: "payload" }],
        highlight: ["grid"],
      },
      takeaway: "전기는 **건물 밖**에서 옵니다",
      narration: "건물이 다 서도 서버를 돌릴 전기는 한전 계통에서 들어옵니다. 사업자가 정할 수 있는 것은 신청뿐이고 공급 시기는 건물 밖에서 정해집니다.",
      mentions: ["건물", "한전 계통", "전기"],
    },
    {
      label: "계통 평가",
      title: "10MW 넘는 전기는 평가를 먼저 통과합니다",
      subtitle: "분산에너지법의 전력계통영향평가",
      diagram: {
        nodes: [BUILDING("전기를 기다림", "muted"), GRID, ASSESS("warn")],
        edges: [
          { from: "grid", to: "assess" },
          { from: "assess", to: "building", dashed: true },
        ],
        pulses: [{ from: "assess", to: "grid", kind: "request", label: "신청" }],
        highlight: ["assess"],
      },
      takeaway: "**10MW 이상**은 평가를 먼저 통과해야 합니다",
      narration: "10MW 이상의 전기를 새로 쓰려면 계통 평가(전력계통영향평가)를 통과해야 하고, 통과 전에는 평가 선이 건물에 닿지 않습니다. 변전소에 자리가 없으면 서류 점수와 무관하게 떨어집니다.",
      mentions: ["계통 평가", "10MW 이상", "건물"],
    },
    {
      label: "허가",
      title: "허가와 민원도 일정을 정합니다",
      subtitle: "건축허가는 지자체가 내줍니다",
      diagram: {
        nodes: [BUILDING("허가를 기다림", "muted"), CITY],
        edges: [{ from: "city", to: "building", label: "허가" }],
        pulses: [{ from: "building", to: "city", kind: "request" }],
        highlight: ["city"],
      },
      takeaway: "허가와 **민원**이 일정을 늦춥니다",
      narration: "건축 허가는 지자체에 신청하고, 주민 민원이 붙으면 착공신고가 반려되기도 합니다. 반려가 행정심판에서 뒤집힌 사례도 보도됐지만 그만큼 시간이 갑니다.",
      mentions: ["지자체", "허가", "민원"],
    },
    {
      label: "AI 랙",
      title: "랙 하나가 건물의 가정을 넘습니다",
      subtitle: "바닥과 배관은 옛 랙에 맞춰 설계됐습니다",
      diagram: {
        nodes: [BUILDING("바닥·배관", "muted"), RACK],
        edges: [{ from: "rack", to: "building", dir: "none" }],
        highlight: ["rack"],
      },
      takeaway: "랙 하나가 **바닥·배관** 가정을 넘습니다",
      footnote: "120kW는 공급자 공개값, 1.5t는 이 글의 가정",
      narration: "AI 랙 하나는 120kW의 열을 내고 1.5톤쯤 나간다고 가정합니다. 옛 전산실이 전제한 바닥 하중과 공기 냉각으로는 이 랙을 받기 어렵습니다.",
      mentions: ["AI 랙", "바닥·배관"],
    },
    {
      label: "회선",
      title: "회선도 건물 밖에서 들어옵니다",
      subtitle: "경로를 둘로 받아야 하고 수도권에 모여 있습니다",
      diagram: {
        nodes: [BUILDING("바닥·배관", "muted"), TELECOM],
        edges: [{ from: "telecom", to: "building", dir: "both", label: "회선" }],
        pulses: [{ from: "telecom", to: "building", kind: "payload" }],
        highlight: ["telecom"],
      },
      takeaway: "국제 회선은 **부산**, 접속점은 **수도권**에 모입니다",
      footnote: "해저케이블 육양국 부산 6·거제 1·태안 1(보도 기준)",
      narration: "통신 인입은 경로를 둘로 받는 일인데, 지방에 센터를 지으면 전기는 풀려도 회선이 문제입니다. 보도에 따르면 국제 해저케이블 육양국은 부산에 모여 있고 사업자 사이의 접속점은 수도권에 있습니다.",
      mentions: ["통신 인입", "회선"],
    },
    {
      label: "가동",
      title: "여섯 문을 다 지나야 가동입니다",
      subtitle: "가장 느린 문이 일정을 정합니다",
      diagram: {
        nodes: [GO, BUILDING("모든 문이 열림", "accent")],
        edges: [{ from: "building", to: "go" }],
        pulses: [{ from: "building", to: "go", kind: "payload" }],
        highlight: ["go"],
      },
      takeaway: "여섯 문을 다 지나야 **가동**입니다",
      narration: "전기, 허가, 건물, 냉각, 회선, 장비 가운데 하나라도 닫혀 있으면 서버는 켜지지 않습니다. 그래서 일정은 가장 느린 문이 정합니다.",
      mentions: ["가동", "건물"],
    },
  ],
};
