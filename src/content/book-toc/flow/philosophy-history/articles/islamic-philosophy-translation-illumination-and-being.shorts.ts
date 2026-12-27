// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-history/islamic-philosophy-translation-illumination-and-being(3권 2장 2.2).
 * 장 그림(ph-translation)의 "빛과 존재" 칸(222,99)을 확대한다. 앞에서 받는 것은 "이븐 시나의 존재론", 넘기는 것은 "빛으로 다시 본 앎"이다.
 * 주인공 "주장 한 줄"(왼쪽 위)의 둘째 줄은 절마다 지금 따질 주장이며 결론이 아니다. 9세기 번역 문헌 한 권은 글의 가정이다.
 */
const ZOOM = { path: ["3권 철학사", "번역과 실천", "빛과 존재"], origin: { x: 222, y: 99 } } as const;

type Box = "book" | "work" | "sina" | "east" | "west" | "sadra" | "debate";
const AT: Record<Box, readonly [number, number]> = {
  book: [C[1], R[1]], work: [C[1], R[0]], sina: [C[0], R[1]], east: [C[0], R[2]], west: [C[1], R[2]], sadra: [C[0], R[3]], debate: [C[1], R[3]],
};
const LINKS: readonly (readonly ["claim" | Box, Box])[] = [["claim", "book"], ["book", "work"], ["work", "sina"], ["sina", "east"], ["sina", "west"], ["east", "sadra"]];

/** 책 한 권이 번역 → 존재 체계 → 두 갈래 → 종합으로 옮겨 가는 지도. 장면마다 상자를 더하거나 둘째 줄만 바꾼다. */
function map(claim: string, boxes: readonly (readonly [Box, string, string])[], move: readonly ["claim" | Box, Box]): ShortDiagram {
  const nodes: ShortNode[] = [
    { id: "claim", label: "주장 한 줄", role: claim, x: C[0], y: R[0], tone: "accent" },
    ...boxes.map(([id, label, role]): ShortNode => ({ id, label, role, x: AT[id][0], y: AT[id][1], tone: id === move[1] ? "accent" : "base" })),
  ];
  const shown = new Set(nodes.map((node) => node.id));
  return {
    nodes,
    edges: LINKS.filter(([from, to]) => shown.has(from) && shown.has(to)).map(([from, to]) => ({ from, to })),
    pulses: [{ from: move[0], to: move[1], kind: "request" }],
    highlight: [move[1]],
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-isphil",
  tag: "빛과 존재",
  question: "옮긴 뒤 무엇이 바뀔까?",
  scenes: [
    {
      label: "한 권",
      title: "옮긴 책이 질문이 된다",
      subtitle: "1절 · (가정) 9세기 무렵",
      diagram: map("옮기면 끝", [["book", "번역된 책", "새 질문의 재료"]], ["claim", "book"]),
      takeaway: "**번역된 책**은 새 질문의 재료가 된다",
      narration: "주장 한 줄은 책을 옮기면 끝이라는 것이다. 9세기 무렵 옮겨졌다고 가정한 번역된 책 한 권은 새 질문의 재료가 된다.",
      mentions: ["주장 한 줄", "번역된 책", "새 질문"],
    },
    {
      label: "네 작업",
      title: "같은 책에 여러 작업",
      subtitle: "2절 · 번역·논증·직관·해석",
      diagram: map("읽는 법 하나", [["book", "번역된 책", "새 질문의 재료"], ["work", "네 가지 작업", "논증·직관·해석"]], ["book", "work"]),
      takeaway: "**네 가지 작업**은 지식의 기준이 다르다",
      narration: "번역에 이어 논증, 직관, 경전 해석이 붙는다. 네 가지 작업은 무엇을 지식으로 볼지가 서로 다르다.",
      mentions: ["네 가지 작업", "논증", "직관", "해석"],
    },
    {
      label: "정거장",
      title: "번역 뒤에 선 체계",
      subtitle: "3절 · 시간표의 앞 두 칸",
      diagram: map("새것이 옛것 교체", [["book", "번역 운동", "8~10세기"], ["work", "네 가지 작업", "논증·직관·해석"], ["sina", "이븐 시나", "11세기 존재론"]], ["work", "sina"]),
      takeaway: "**번역 운동** 뒤에 **이븐 시나**의 체계가 선다",
      narration: "8~10세기 번역 운동 뒤 11세기 이븐 시나가 존재와 본질을 체계화한다. 다음 사상이 앞을 완전히 교체한다는 뜻은 아니다.",
      mentions: ["번역 운동", "이븐 시나"],
    },
    {
      label: "두 갈래",
      title: "서쪽과 동쪽으로",
      subtitle: "4절 · 라틴 서방과 동쪽",
      diagram: map("서방에서 끝", [["book", "번역 운동", "8~10세기"], ["work", "네 가지 작업", "논증·직관·해석"], ["sina", "이븐 시나", "11세기 존재론"], ["east", "동쪽 갈래", "조명·신비"], ["west", "라틴 서방", "번역으로 전달"]], ["sina", "east"]),
      takeaway: "**라틴 서방**만 보면 **동쪽 갈래**가 빠진다",
      narration: "이븐 시나 철학은 번역을 거쳐 라틴 서방에 닿았고, 동쪽 갈래에서는 조명과 신비 속에서 계속 변했다.",
      mentions: ["라틴 서방", "동쪽 갈래", "조명", "신비"],
    },
    {
      label: "논쟁",
      title: "비판 뒤에도 이어진다",
      subtitle: "5절 · 비판과 소멸은 다르다",
      diagram: map("비판 뒤 끝", [["book", "번역 운동", "8~10세기"], ["work", "네 가지 작업", "논증·직관·해석"], ["sina", "이븐 시나", "11세기 존재론"], ["east", "동쪽 갈래", "조명·신비"], ["west", "라틴 서방", "번역으로 전달"], ["debate", "비판과 반론", "알가잘리·루시드"]], ["sina", "east"]),
      takeaway: "**비판과 반론** 뒤에도 **동쪽 갈래**는 이어졌다",
      narration: "알가잘리의 비판과 이븐 루시드의 반론이 있었다. 그 뒤에도 동쪽 갈래를 비롯한 여러 지역에서 철학은 이어졌다.",
      mentions: ["비판과 반론", "동쪽 갈래", "알가잘리"],
    },
    {
      label: "세 이름",
      title: "층이 다른 세 말",
      subtitle: "6절 · 경로·방법·존재론",
      diagram: map("세 말은 한 층", [["book", "번역·주석", "사슬: 전달 경로"], ["work", "네 가지 작업", "논증·직관·해석"], ["sina", "이븐 시나", "11세기 존재론"], ["east", "조명적 앎", "앎의 방법"], ["west", "라틴 서방", "번역으로 전달"], ["sadra", "존재의 우위", "물라 사드라"], ["debate", "비판과 반론", "알가잘리·루시드"]], ["east", "sadra"]),
      takeaway: "**존재의 우위**는 **조명적 앎**과 층이 다르다",
      narration: "번역·주석 사슬은 전달 경로, 조명적 앎은 앎의 방법, 존재의 우위는 존재론을 가리킨다.",
      mentions: ["번역·주석", "조명적 앎", "존재의 우위", "전달 경로"],
    },
    {
      label: "존재",
      title: "말의 뜻이 바뀐다",
      subtitle: "7절 · 번역·반박·종합",
      diagram: map("뜻은 그대로", [["book", "번역·주석", "사슬: 전달 경로"], ["work", "네 가지 작업", "논증·직관·해석"], ["sina", "이븐 시나", "존재의 재해석"], ["east", "조명적 앎", "앎의 방법"], ["west", "라틴 서방", "번역으로 전달"], ["sadra", "존재의 우위", "물라 사드라"], ["debate", "비판과 반론", "알가잘리·루시드"]], ["work", "sina"]),
      takeaway: "**이븐 시나**의 존재 논증은 다시 짜인다",
      narration: "존재라는 말은 그대로 복사되지 않는다. 이븐 시나의 체계를 두고 다투고 뒤에 다시 짜지만 앞선 논쟁은 남는다. 존재의 재해석이 거듭되는 셈이다.",
      mentions: ["이븐 시나", "존재의 재해석"],
    },
    {
      label: "영향",
      title: "서방의 여러 분야",
      subtitle: "8절 · SEP 2025년 개정",
      diagram: map("도움이 전부", [["book", "번역·주석", "사슬: 전달 경로"], ["work", "네 가지 작업", "논증·직관·해석"], ["sina", "이븐 시나", "11세기 존재론"], ["east", "조명적 앎", "앎의 방법"], ["west", "라틴 서방", "거의 모든 분야"], ["sadra", "존재의 우위", "물라 사드라"], ["debate", "비판과 반론", "알가잘리·루시드"]], ["sina", "west"]),
      takeaway: "**라틴 서방**의 **거의 모든 분야**가 바뀌었다",
      narration: "Stanford 철학백과를 따라 라틴 서방의 거의 모든 분야에 미친 영향을 본다. 그래도 이 전통의 가치를 도움만으로 매기지 않는다.",
      mentions: ["라틴 서방", "거의 모든 분야"],
    },
    {
      label: "직관",
      title: "논증과 직관이 함께",
      subtitle: "9절 · 후기의 전개",
      diagram: map("직관은 논증 끝", [["book", "번역·주석", "사슬: 전달 경로"], ["work", "네 가지 작업", "논증·직관·해석"], ["sina", "이븐 시나", "11세기 존재론"], ["east", "수흐라와르디", "빛의 언어"], ["west", "라틴 서방", "거의 모든 분야"], ["sadra", "물라 사드라", "직관·수행 종합"], ["debate", "비판과 반론", "알가잘리·루시드"]], ["east", "sadra"]),
      takeaway: "**물라 사드라**의 종합에도 논증은 남는다",
      narration: "수흐라와르디는 빛의 언어로 재구성했고 물라 사드라는 직관·수행 종합에 철학을 함께 두었다. 직관을 강조해도 논증이 사라지지는 않는다.",
      mentions: ["수흐라와르디", "빛의 언어", "물라 사드라", "직관·수행 종합"],
    },
    {
      label: "범위",
      title: "한 덩어리가 아니다",
      subtitle: "10절 · 이 글의 입구",
      diagram: map("한 언어의 전통", [["book", "여러 언어", "아랍·페르시아"], ["work", "다룬 범위", "8~17세기 일부"], ["sina", "이븐 시나", "11세기 존재론"], ["east", "수흐라와르디", "빛의 언어"], ["west", "라틴 서방", "거의 모든 분야"], ["sadra", "물라 사드라", "직관·수행 종합"], ["debate", "비판과 반론", "알가잘리·루시드"]], ["claim", "book"]),
      takeaway: "**여러 언어**와 종교의 사람이 참여했다",
      narration: "아랍어와 페르시아어를 비롯한 여러 언어가 쓰였고 여러 종교의 학자가 참여했다. 그림은 8~17세기의 일부 정거장만 잇는다.",
      mentions: ["여러 언어", "8~17세기"],
    },
  ],
};
