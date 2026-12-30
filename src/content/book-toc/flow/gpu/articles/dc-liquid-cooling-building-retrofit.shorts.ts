// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 methods, 장면 5 residual, 장면 6 retrofit, 장면 7 boundary, 장면 8 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/dc-liquid-cooling-building-retrofit(15장 15.4절). 장 흐름의 "액체 냉각" 칸(C0·R2)을 확대한 그림이다.
 * 무대 틀: 주인공 "AI 랙 한 대"(C0·R0)와 "액체 냉각" 칸은 장 그림과 같은 자리다.
 * 숫자는 모두 글에 있는 값이다. 100kW와 온도차 10K는 가정, 115·17kW는 공급자 한 곳의 사양이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "센터 짓기", "액체 냉각"], origin: { x: 66, y: 173 } } as const;

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const rack = N("rack", "AI 랙 한 대", "100kW(가정)", C[0], R[0], "accent");
const cool = (role: string) => N("cool", "액체 냉각", role, C[0], R[2], "accent");
const down = { from: "rack", to: "cool" } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-dc-liquid",
  tag: "15.4 액체 냉각",
  question: "수냉은 건물에 뭘 바랄까?",
  scenes: [
    {
      label: "바람",
      title: "최상급 타일 한 장으로도 바람이 모자란다",
      subtitle: "40~50kW 랙은 최대 5,000cfm",
      diagram: {
        nodes: [rack, cool("열을 물로"), N("tile", "바닥 타일", "1,900cfm", C[1], R[0], "warn")],
        edges: [down, { from: "tile", to: "rack" }],
        pulses: [{ ...down, kind: "request" }],
        zoom: ZOOM,
        highlight: ["tile", "cool"],
      },
      takeaway: "**바닥 타일** 바람이 모자라 **액체 냉각**으로 간다",
      narration: "40~50kW 랙에는 최대 5,000cfm의 공기가 필요한데 바닥 타일 한 장이 공급하는 양은 1,900cfm이다. 액체 냉각을 쓰면 물로 열을 옮길 수 있다.",
      mentions: ["바닥 타일", "1,900cfm", "액체 냉각"],
    },
    {
      label: "물길",
      title: "칩의 열은 물길 둘을 지난다",
      subtitle: "서버 쪽 2차, 건물 쪽 1차",
      diagram: {
        nodes: [rack, cool("2차 루프"), N("cdu", "CDU", "열만 넘김", C[1], R[2], "accent"), N("prim", "1차 루프", "건물 쪽 물", C[1], R[3], "store")],
        edges: [down, { from: "cool", to: "cdu" }, { from: "cdu", to: "prim" }],
        pulses: [{ from: "cool", to: "cdu", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cdu", "prim"],
      },
      takeaway: "**CDU**가 **2차 루프**와 **1차 루프**를 가른다",
      narration: "서버 쪽 2차 루프의 물은 CDU에서 열만 건네고, 건물 쪽 1차 루프가 그 열을 밖으로 보낸다.",
      mentions: ["CDU", "2차 루프", "1차 루프"],
    },
    {
      label: "유량",
      title: "100kW는 공기 29,700m³/h, 물 144L/분",
      subtitle: "온도차 10K(가정)",
      diagram: {
        nodes: [rack, cool("물 144L/분"), N("air", "공기로 빼면", "29,700m³/h", C[1], R[0], "warn")],
        edges: [down, { from: "rack", to: "air" }],
        pulses: [{ ...down, kind: "payload" }],
        marks: [{ x: 222, y: 100, text: "부피당 약 3,400배", anchor: "middle", tone: "accent" }],
        zoom: ZOOM,
        highlight: ["air"],
      },
      takeaway: "같은 열이 **공기**로는 3만 m³, 물로는 **144L/분**이다",
      narration: "100kW를 공기로 빼면 29,700m³/h, 물 144L/분이면 된다. 부피당 열용량이 약 3,400배 다르다.",
      mentions: ["29,700m³/h", "144L/분", "약 3,400배"],
    },
    {
      label: "방식",
      title: "잡는 곳이 다르면 건물 요구도 다르다",
      subtitle: "후면 도어, 칩 직접, 침지",
      diagram: {
        nodes: [rack, cool("세 방식"), N("door", "후면 도어", "서버는 공랭", C[1], R[1]), N("chip", "칩 직접", "CDU와 두 물길", C[1], R[2], "accent")],
        edges: [down, { from: "cool", to: "chip" }],
        pulses: [{ from: "cool", to: "chip", kind: "payload" }],
        marks: [{ x: 222, y: 250, text: "침지는 통째로 담금", anchor: "middle", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["door", "chip"],
      },
      takeaway: "**후면 도어**는 간격을, **칩 직접**은 두 물길을 바란다",
      narration: "후면 도어는 서버를 공랭으로 두고 문 간격을 요구하고, 칩 직접은 CDU와 두 물길을 요구한다. 침지는 서버를 유체에 담근다.",
      mentions: ["후면 도어", "칩 직접", "CDU", "두 물길", "침지"],
    },
    {
      label: "남는 것",
      title: "수랭 랙도 약 13%는 공기로 남는다",
      subtitle: "공급자 사양 115kW와 17kW",
      diagram: {
        nodes: [rack, cool("액체 115kW"), N("air", "남는 공기", "17kW·13%", C[1], R[1], "warn")],
        edges: [down, { from: "rack", to: "air" }],
        pulses: [{ from: "rack", to: "air", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["air"],
      },
      takeaway: "**남는 공기** 약 13%를 받을 공조가 필요하다",
      narration: "한 공급자 사양에서 액체가 115kW를 가져가고 17kW는 남는 공기다. 공조를 없앨 수는 없다.",
      mentions: ["115kW", "17kW", "남는 공기"],
    },
    {
      label: "개조",
      title: "기존 건물은 네 곳에서 막힌다",
      subtitle: "배관, 바닥, 층고, 약정",
      diagram: {
        nodes: [rack, cool("배관이 들어옴"), N("path", "배관·바닥", "길과 무게", C[1], R[1], "warn"), N("sla", "층고·약정", "0.36m, 물 조항", C[1], R[2], "warn")],
        edges: [down, { from: "cool", to: "sla" }],
        pulses: [{ from: "cool", to: "sla", kind: "request" }],
        zoom: ZOOM,
        highlight: ["path", "sla"],
      },
      takeaway: "**배관·바닥**과 **층고·약정**은 고치기 어렵다",
      narration: "기존 건물은 배관·바닥의 길과 무게, 층고·약정의 0.36m 여유와 물 조항에서 걸린다.",
      mentions: ["배관·바닥", "층고·약정", "0.36m", "물 조항"],
    },
    {
      label: "책임",
      title: "접속점의 약속을 숫자로 계약에 적는다",
      subtitle: "이 글이 정리한 목록",
      diagram: {
        nodes: [rack, cool("랙 쪽 2차 수질"), N("dc", "센터", "온도·유량", C[1], R[2], "store")],
        edges: [down, { from: "dc", to: "cool", label: "1차" }],
        pulses: [{ from: "dc", to: "cool", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["dc"],
      },
      takeaway: "**센터**와 랙 쪽의 약속을 숫자로 나눠 적는다",
      narration: "1차의 온도와 유량은 센터가, 2차 수질은 랙을 들이는 쪽이 약속한다. 이 목록은 공개 표준이 아니라 이 글의 해석이다.",
      mentions: ["센터", "2차 수질", "1차"],
    },
    {
      label: "한계",
      title: "계산 값은 믿고 공급자 값은 조건을 본다",
      subtitle: "확인하지 못한 것도 있다",
      diagram: {
        nodes: [rack, cool("가정 10K"), N("calc", "계산 값", "29,700·144", C[1], R[1], "accent"), N("vend", "공급자 값", "115·17kW", C[1], R[2], "warn")],
        edges: [down],
        pulses: [{ ...down, kind: "request" }],
        marks: [{ x: 222, y: 250, text: "비용·층고는 미확인", anchor: "middle", tone: "muted" }],
        zoom: ZOOM,
        highlight: ["calc", "vend"],
      },
      takeaway: "**계산 값**은 재현되고 **공급자 값**은 조건이 다르다",
      narration: "계산 값은 다시 풀어도 같지만 공급자 값은 저마다의 조건에서 나왔다. 비용과 층고는 미확인이다.",
      mentions: ["계산 값", "공급자 값", "미확인"],
    },
  ],
};
