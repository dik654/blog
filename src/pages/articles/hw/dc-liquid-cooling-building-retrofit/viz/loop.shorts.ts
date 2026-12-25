import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: black-box(물길 둘). 칩 → 매니폴드 → CDU(확대) → 시설 냉수 → 건식 냉각기 → 바깥 공기.
 * 2차 루프(서버 쪽, TCS)와 1차 루프(시설 쪽, FWS)는 CDU의 열교환기에서만 만나고 물은 섞이지 않는다.
 * 건식 냉각기는 물을 증발시키지 않고 공기로 식히는 방식의 한 예시로 그렸으며, 센터마다 냉각탑을 쓰기도 한다.
 */
export const LIQUID_LOOP_BUILDING_SHORT: ShortExplainerSpec = {
  id: "dc-liquid-loop-building",
  tag: "수냉이 건물에 요구하는 것",
  question: "칩에서 나온 열은 건물의 어느 길을 지나 밖으로 나갈까?",
  scenes: [
    {
      label: "칩",
      title: "열은 칩 위의 금속판에서 시작합니다",
      subtitle: "콜드플레이트 안으로 물이 지나갑니다",
      diagram: {
        nodes: [{ id: "chip", label: "칩", role: "콜드플레이트", x: C[0], y: R[0], w: 284, tone: "accent" }],
        marks: [{ x: 144, y: 100, text: "칩 위 금속판 안으로 물이 흐름", anchor: "middle" }, { x: 144, y: 124, text: "서버 안의 가는 유로", anchor: "middle", tone: "muted" }],
        highlight: ["chip"],
      },
      takeaway: "열은 **칩** 위 금속판의 물이 먼저 받습니다",
      narration: "칩에 붙은 콜드플레이트 안으로 물이 흘러 열을 가져갑니다. 이 유로는 머리카락 굵기 안팎이라 물을 깨끗하게 지켜야 합니다.",
      mentions: ["칩", "콜드플레이트"],
    },
    {
      label: "분배관",
      title: "랙 뒤의 분배관이 서버마다 물을 나눕니다",
      subtitle: "공급 한 줄, 환수 한 줄",
      diagram: {
        nodes: [
          { id: "chip", label: "칩", role: "콜드플레이트", x: C[0], y: R[0] },
          { id: "manifold", label: "매니폴드", role: "랙의 분배관", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "chip", to: "manifold", dir: "both" }],
        pulses: [{ from: "chip", to: "manifold", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "데워진 물이 모이는 곳", anchor: "middle", tone: "muted" }],
        highlight: ["manifold"],
      },
      takeaway: "**매니폴드**가 서버마다 물을 나눠 보내고 모읍니다",
      narration: "랙 뒤의 매니폴드가 서버마다 찬 물을 나눠 보내고 데워진 물을 모읍니다. 서버를 빼고 꽂을 때 물이 새지 않도록 잠그는 연결부가 달립니다.",
      mentions: ["매니폴드"],
    },
    {
      label: "CDU",
      title: "CDU가 서버 쪽 물과 건물 쪽 물을 나눕니다",
      subtitle: "물길이 여기서 둘이 됩니다",
      diagram: {
        nodes: [
          { id: "manifold", label: "매니폴드", role: "랙의 분배관", x: C[1], y: R[0], tone: "muted" },
          { id: "cdu", label: "CDU", role: "물 열교환 장치", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "manifold", to: "cdu", label: "2차 루프", labelSide: "flip" }],
        pulses: [{ from: "manifold", to: "cdu", kind: "payload" }],
        marks: [{ x: 70, y: 100, text: "서버 쪽 물은", anchor: "middle", tone: "muted" }, { x: 70, y: 124, text: "여기까지만 옴", anchor: "middle", tone: "muted" }],
        highlight: ["cdu"],
      },
      takeaway: "**CDU**에서 서버 쪽 2차 루프가 끝납니다",
      narration: "서버 쪽 물은 CDU까지 와서 열을 넘기고 되돌아갑니다. 이 서버 쪽 순환을 2차 루프라고 부릅니다.",
      mentions: ["CDU", "2차 루프"],
    },
    {
      label: "확대",
      title: "열교환기에서 두 물은 섞이지 않고 열만 건넵니다",
      subtitle: "CDU 안",
      diagram: {
        zoom: { path: ["물길", "CDU"], origin: { x: 222, y: 120 } },
        nodes: [
          { id: "secondary", label: "2차 루프", role: "서버 쪽 물", x: C[0], y: R[1] },
          { id: "hx", label: "열교환기", role: "판 하나로 분리", x: C[1], y: R[1], tone: "accent" },
          { id: "primary", label: "1차 루프", role: "건물 쪽 물", x: C[1], y: R[2] },
        ],
        edges: [{ from: "secondary", to: "hx", label: "열" }, { from: "hx", to: "primary", label: "열", labelSide: "flip" }],
        pulses: [{ from: "secondary", to: "hx", kind: "payload" }, { from: "hx", to: "primary", kind: "payload", delay: 0.8 }],
        marks: [{ x: 144, y: 30, text: "물은 섞이지 않습니다", anchor: "middle", tone: "accent" }],
        highlight: ["hx", "primary"],
      },
      takeaway: "두 물은 **열교환기**에서 열만 주고받습니다",
      narration: "CDU 안의 열교환기가 서버 쪽 2차 루프와 건물 쪽 1차 루프를 얇은 판 하나로 가릅니다. 열은 넘어가지만 물은 섞이지 않습니다.",
      mentions: ["열교환기", "2차 루프", "1차 루프"],
    },
    {
      label: "시설 냉수",
      title: "건물 쪽 1차 루프가 열을 옥상 쪽으로 보냅니다",
      subtitle: "배관이 전산실 밖까지 이어집니다",
      diagram: {
        nodes: [
          { id: "cdu", label: "CDU", role: "물 열교환 장치", x: C[1], y: R[0], tone: "muted" },
          { id: "facility", label: "시설 냉수", role: "건물 안 배관", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "cdu", to: "facility", label: "1차 루프", labelSide: "flip" }],
        pulses: [{ from: "cdu", to: "facility", kind: "payload" }],
        marks: [{ x: 70, y: 100, text: "건물이 책임지는", anchor: "middle", tone: "muted" }, { x: 70, y: 124, text: "배관", anchor: "middle", tone: "muted" }],
        highlight: ["facility"],
      },
      takeaway: "**시설 냉수**는 건물의 1차 루프입니다",
      narration: "CDU에서 열을 받은 건물 쪽 물은 시설 냉수 배관을 타고 전산실 밖으로 나갑니다. 이 건물 쪽 순환이 1차 루프입니다.",
      mentions: ["시설 냉수", "1차 루프"],
    },
    {
      label: "냉각기",
      title: "건식 냉각기가 물의 열을 바깥 공기로 보냅니다",
      subtitle: "물을 증발시키지 않는 방식의 한 예",
      diagram: {
        nodes: [
          { id: "facility", label: "시설 냉수", role: "건물 안 배관", x: C[1], y: R[0], tone: "muted" },
          { id: "dry", label: "건식 냉각기", role: "옥상의 부채", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "facility", to: "dry", label: "열", labelSide: "flip" }],
        pulses: [{ from: "facility", to: "dry", kind: "payload" }],
        marks: [{ x: 70, y: 100, text: "냉각탑을 쓰는", anchor: "middle", tone: "muted" }, { x: 70, y: 124, text: "센터도 많음", anchor: "middle", tone: "muted" }],
        highlight: ["dry"],
      },
      takeaway: "**건식 냉각기**는 물이 아니라 공기로 식힙니다",
      narration: "옥상의 건식 냉각기가 시설 냉수의 열을 공기에 넘깁니다. 물을 증발시키지 않는 방식의 한 예이고, 냉각탑을 쓰는 센터도 많습니다.",
      mentions: ["건식 냉각기", "시설 냉수"],
    },
    {
      label: "바깥",
      title: "열은 마지막에 바깥 공기로 나갑니다",
      subtitle: "물길 둘을 지난 끝",
      diagram: {
        nodes: [
          { id: "dry", label: "건식 냉각기", role: "옥상의 부채", x: C[1], y: R[0], tone: "muted" },
          { id: "outside", label: "바깥 공기", role: "열의 도착지", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "dry", to: "outside", label: "열 방출", labelSide: "flip" }],
        pulses: [{ from: "dry", to: "outside", kind: "payload" }],
        marks: [{ x: 70, y: 100, text: "칩에서 여기까지", anchor: "middle", tone: "muted" }, { x: 70, y: 124, text: "물길 둘", anchor: "middle", tone: "muted" }],
        highlight: ["outside"],
      },
      takeaway: "칩의 열은 **물길 둘**을 지나 바깥 공기로 갑니다",
      narration: "열은 물길 둘을 지나 건식 냉각기에서 바깥 공기로 나갑니다. 이 길 전체가 건물에 배관 경로와 하중, 층고를 요구하는 이유입니다.",
      mentions: ["바깥 공기", "물길 둘", "건식 냉각기"],
    },
  ],
};
