// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 design-values, 장면 5 raised-floor, 장면 6 other-loads, 장면 7 routes, 장면 8 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-floor-load-structure(15장 15.3절). 장 흐름(chapter-datacenter-build)의 "바닥 하중" 칸(C0·R1)을 확대한 그림이다.
 * 무대 틀: 주인공 "AI 랙 한 대"(C0·R0)와 "바닥 하중" 칸은 장 그림과 같은 자리다.
 * 숫자는 모두 글에 있는 값이다. 랙 1,500kg과 통로 1.2m는 가정, 5~12kPa는 표준 해설 기사의 값이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기", "바닥 하중"], origin: { x: 66, y: 99 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const rack = N("rack", "AI 랙 한 대", "1.5톤(가정)", C[0], R[0], "accent");
const floor = (role: string) => N("floor", "바닥 하중", role, C[0], R[1], "accent");
const down = { from: "rack", to: "floor" } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-dc-floor",
  tag: "15.3 바닥 하중",
  question: "랙을 몇 자리에 세울까?",
  scenes: [
    {
      label: "전산실",
      title: "5kPa 방에 랙 8대를 세우려면 약 24m²",
      subtitle: "설명용으로 구성한 전산실(가정)",
      diagram: {
        nodes: [rack, floor("도면 5kPa"), N("room", "전산실", "랙 8대", C[1], R[1], "store")],
        edges: [down, { from: "floor", to: "room" }],
        pulses: [{ ...down, kind: "request" }],
        zoom: ZOOM,
        highlight: ["floor", "room"],
      },
      takeaway: "**바닥 하중**이 **전산실**의 랙 밀도를 먼저 정한다",
      narration: "도면의 허용치가 5kPa인 전산실에 랙 8대를 들인다고 하자. 평균을 넘지 않으려면 약 24m²가 필요해서 바닥 하중이 밀도를 먼저 정한다.",
      mentions: ["전산실", "바닥 하중", "5kPa"],
    },
    {
      label: "세 이름",
      title: "나누는 넓이가 달라 숫자가 셋이다",
      subtitle: "면하중 둘과 점하중",
      diagram: {
        nodes: [rack, floor("방 평균 한도"), N("foot", "발자국", "랙이 선 자리", C[1], R[0]), N("share", "분담 면적", "통로 절반 포함", C[1], R[1])],
        edges: [down, { from: "share", to: "floor" }],
        pulses: [{ from: "share", to: "floor", kind: "payload" }],
        marks: [{ x: 144, y: 172, text: "점하중은 발 하나의 힘", anchor: "middle", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["foot", "share"],
      },
      takeaway: "방 평균인 한도와는 **분담 면적** 값을 견준다",
      narration: "발자국으로 나눌 수도, 통로 절반씩을 더한 분담 면적으로 나눌 수도 있다. 점하중은 따로 본다. 방 평균 한도와 견줄 상대는 분담 면적 값이다.",
      mentions: ["발자국", "분담 면적", "점하중", "방 평균 한도"],
    },
    {
      label: "계산",
      title: "1,500kg이 20.4kPa도 10.2kPa도 된다",
      subtitle: "0.72m²와 1.44m²",
      diagram: {
        nodes: [rack, floor("방 평균 한도"), N("foot", "발자국", "20.4kPa", C[1], R[0], "muted"), N("share", "분담 면적", "10.2kPa", C[1], R[1], "accent")],
        edges: [down, { from: "share", to: "floor" }],
        pulses: [{ from: "share", to: "floor", kind: "payload" }],
        marks: [{ x: 144, y: 172, text: "0.72m²와 1.44m²", anchor: "middle", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["share"],
      },
      takeaway: "같은 랙이 **20.4kPa**와 **10.2kPa**가 된다",
      narration: "1,500kg을 발자국 0.72m²로 나누면 20.4kPa, 분담 면적 1.44m²로 나누면 10.2kPa다.",
      mentions: ["발자국", "분담 면적", "20.4kPa", "10.2kPa"],
    },
    {
      label: "기준",
      title: "5kPa 바닥이면 랙 한 대에 약 3m²다",
      subtitle: "기준값 5~12kPa(해설 기사)",
      diagram: {
        nodes: [rack, floor("랙당 약 3m²"), N("share", "분담 면적", "10.2kPa", C[1], R[1], "muted"), N("std", "기준값", "5~12kPa", C[1], R[2], "accent")],
        edges: [down, { from: "std", to: "floor" }],
        pulses: [{ from: "std", to: "floor", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["std", "floor"],
      },
      takeaway: "**기준값**에서 거꾸로 풀면 **랙당 약 3m²**가 나온다",
      narration: "해설 기사의 기준값은 5~12kPa다. 랙의 힘 14.7kN을 5kPa로 나누면 랙당 약 3m²다.",
      mentions: ["기준값", "5~12kPa", "랙당 약 3m²"],
    },
    {
      label: "마루",
      title: "이중마루에서는 패널이 375kg을 먼저 받는다",
      subtitle: "패널 → 받침대 → 슬래브",
      diagram: {
        nodes: [rack, floor("랙당 약 3m²"), N("panel", "패널", "발 하나 375kg", C[0], R[2], "accent"), N("slab", "슬래브", "마지막에 받음", C[0], R[3], "store")],
        edges: [down, { from: "floor", to: "panel" }, { from: "panel", to: "slab", label: "받침대" }],
        pulses: [{ from: "panel", to: "slab", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["panel", "slab"],
      },
      takeaway: "**패널**의 점하중 등급이 먼저 걸리고 **슬래브**가 받는다",
      narration: "1,500kg 랙의 발 하나는 375kg이다. 이중마루에서는 패널 한 장이 먼저 받고, 힘은 받침대를 타고 슬래브로 내려간다.",
      mentions: ["패널", "375kg", "받침대", "슬래브"],
    },
    {
      label: "배관",
      title: "관 속 물은 평균으로는 0.0064kPa다",
      subtitle: "랙 밖의 하중",
      diagram: {
        nodes: [rack, floor("랙당 약 3m²"), N("pipe", "배관의 물", "0.0064kPa", C[1], R[1], "accent")],
        edges: [down, { from: "pipe", to: "floor" }],
        pulses: [{ from: "pipe", to: "floor", kind: "payload" }],
        marks: [{ x: 222, y: 140, text: "행거 자리에 몰림", anchor: "middle", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["pipe"],
      },
      takeaway: "**배관의 물**은 가볍지만 **행거 자리**에 힘이 몰린다",
      narration: "통로 위 배관의 물은 평균 0.0064kPa로 작다. 문제는 행거 자리에 몰리는 힘과 지나갈 길이다.",
      mentions: ["배관의 물", "0.0064kPa", "행거 자리"],
    },
    {
      label: "높이",
      title: "랙 위에 0.36m만 남고 반입 길도 걸린다",
      subtitle: "지은 뒤에 고치기 어려운 것",
      diagram: {
        nodes: [rack, floor("랙당 약 3m²"), N("ceil", "층고", "위에 0.36m", C[1], R[0], "accent"), N("road", "반입 길", "문턱까지", C[1], R[1], "accent")],
        edges: [down, { from: "rack", to: "ceil" }, { from: "road", to: "floor" }],
        pulses: [{ from: "road", to: "floor", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["ceil", "road"],
      },
      takeaway: "**층고**와 **반입 길**도 바닥처럼 미리 정해져야 한다",
      narration: "최소 천장 2.6m에서는 2,236mm 랙 위 층고 여유가 0.36m뿐이다. 반입 길도 문턱까지 같은 무게를 받아야 한다.",
      mentions: ["층고", "0.36m", "반입 길"],
    },
    {
      label: "판정",
      title: "판정은 구조 기술사의 몫이다",
      subtitle: "1,500kg도 확인이 필요하다",
      diagram: {
        nodes: [rack, floor("랙당 약 3m²"), N("eng", "구조 검토", "슬래브와 보", C[1], R[1], "accent")],
        edges: [down, { from: "floor", to: "eng" }],
        pulses: [{ from: "floor", to: "eng", kind: "request" }],
        marks: [{ x: 222, y: 40, text: "무게는 미확인", anchor: "middle", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["eng"],
      },
      takeaway: "계산은 감을 잡는 도구이고 판정은 **구조 검토**다",
      narration: "이 계산 뒤에 구조 검토가 슬래브와 보를 판정한다. 랙 무게는 미확인이라 제조사 문서로 다시 받아야 한다.",
      mentions: ["구조 검토", "미확인"],
    },
  ],
};
