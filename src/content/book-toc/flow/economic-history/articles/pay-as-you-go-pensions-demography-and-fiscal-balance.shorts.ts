// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림. 10장(통계 속 몫) 장 그림의 "연금 분모" 칸(222,25)을 확대한다. 주인공은 "기록 한 줄"이고 금액은 글의 가정이다. */
const ZOOM = { path: ["3권 경제사", "통계 속 몫", "연금 분모"], origin: { x: 222, y: 25 } };
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-payg-art",
  tag: "연금 분모",
  question: "48은 지킬 수 있을까?",
  scenes: [
    {
      label: "질문",
      title: "노동자 100명의 12가 25명의 48이 된다",
      subtitle: "1절 · 첫 장부(가정)",
      diagram: { nodes: [N("record", "기록 한 줄", "100명이 12씩", 0, 0, "accent"), N("pay", "받는 은퇴자", "25명 48씩", 0, 1, "accent")], edges: [{ from: "record", to: "pay" }], pulses: [{ from: "record", to: "pay", kind: "payload" }], highlight: ["record", "pay"], zoom: ZOOM },
      takeaway: "**기록 한 줄**의 12가 모여 25명에게 48씩 간다",
      narration: "(가정) 기록 한 줄은 노동자 100명이 임금 100에서 12씩 낸다는 장부다. 받는 은퇴자 25명에게 똑같이 나누면 48씩이다.",
      mentions: ["기록 한 줄", "받는 은퇴자"],
    },
    {
      label: "다섯 입력",
      title: "사람 수 말고도 움직이는 수가 있다",
      subtitle: "2절 · 장부의 입력",
      diagram: { nodes: [N("record", "기록 한 줄", "100명이 12씩", 0, 0), N("pay", "받는 은퇴자", "25명 48씩", 0, 1), N("input", "입력 다섯", "임금·규칙 등", 1, 0, "accent")], edges: [{ from: "record", to: "pay" }], highlight: ["input"], zoom: ZOOM },
      takeaway: "**입력 다섯**이 걷는 돈과 주는 돈을 함께 정한다",
      narration: "보험료율, 가입자 임금, 수급자 수, 급여 규칙, 정부 이전이라는 입력 다섯을 따로 놓고 본다.",
      mentions: ["입력 다섯"],
    },
    {
      label: "80대32",
      title: "80명과 32명, 48은 지킬 수 있을까",
      subtitle: "3절 · 둘째 장부(가정)",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0, "accent"), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("input", "입력 다섯", "임금·규칙 등", 1, 0), N("keep", "48 지키기", "19.2%", 1, 1, "accent")], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }], pulses: [{ from: "pay", to: "keep", kind: "payload" }], highlight: ["record", "keep"], zoom: ZOOM },
      takeaway: "**48 지키기**에는 보험료율 19.2%가 든다",
      narration: "(가정) 80명이 12씩 내면 32명에게 30씩이다. 48 지키기를 하려면 보험료율이 19.2%여야 한다.",
      mentions: ["48 지키기", "19.2%"],
    },
    {
      label: "역사",
      title: "가족의 몫에서 국가의 약속으로",
      subtitle: "4절 · 긴 흐름",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("input", "입력 다섯", "임금·규칙 등", 1, 0), N("keep", "48 지키기", "19.2%", 1, 1), N("past", "제도 역사", "1889년 독일", 0, 2, "accent")], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }], highlight: ["past"], zoom: ZOOM },
      takeaway: "**제도 역사**에서 독일의 첫 노령 사회보험은 1889년이다",
      narration: "제도 역사를 보면 토지와 가족이 나눠 맡던 노후를 19세기 사회보험이 국가 급여에 연결했고, 전후에 크게 넓어졌다.",
      mentions: ["제도 역사"],
    },
    {
      label: "충분성",
      title: "수지가 맞으면 다 된 것일까",
      subtitle: "5절 · 재정과 빈곤",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("input", "입력 다섯", "임금·규칙 등", 1, 0), N("keep", "48 지키기", "19.2%", 1, 1), N("past", "제도 역사", "1889년 독일", 0, 2), N("enough", "충분성", "저소득 보호", 1, 2, "accent")], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }, { from: "keep", to: "enough", dir: "none" as const }, { from: "past", to: "enough", dir: "none" as const }], highlight: ["enough"], zoom: ZOOM },
      takeaway: "**충분성**은 재정 균형과 따로 확인한다",
      narration: "보험료를 올리거나 급여를 줄여 수지를 맞춰도 가입기간이 짧은 사람의 빈곤 위험이 남는다. 그래서 충분성을 함께 본다.",
      mentions: ["충분성"],
    },
    {
      label: "세 이름",
      title: "비교에 쓸 이름 셋을 붙인다",
      subtitle: "6절 · 용어",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("input", "입력 다섯", "임금·규칙 등", 1, 0), N("keep", "48 지키기", "19.2%", 1, 1), N("past", "제도 역사", "1889년 독일", 0, 2), N("enough", "충분성", "저소득 보호", 1, 2), N("name", "세 이름", "자동조정장치", 0, 3, "accent")], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }, { from: "keep", to: "enough", dir: "none" as const }, { from: "past", to: "enough", dir: "none" as const }, { from: "past", to: "name", dir: "none" as const }], highlight: ["name"], zoom: ZOOM },
      takeaway: "**세 이름**은 부과방식·대체율·자동조정장치다",
      narration: "세 이름을 붙인다. 지금 걷어 지금 주는 부과방식, 소득을 얼마나 대신하는지 보는 대체율, 미리 정한 식으로 고치는 자동조정장치다.",
      mentions: ["세 이름"],
    },
    {
      label: "흐름",
      title: "월급의 12가 급여와 권리가 된다",
      subtitle: "7절 · 돈과 기록",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("input", "입력 다섯", "임금·규칙 등", 1, 0), N("keep", "48 지키기", "19.2%", 1, 1), N("past", "제도 역사", "1889년 독일", 0, 2), N("enough", "충분성", "저소득 보호", 1, 2), N("name", "세 이름", "자동조정장치", 0, 3), N("office", "연금기관", "권리를 기록", 1, 3, "accent")], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }, { from: "keep", to: "enough", dir: "none" as const }, { from: "past", to: "enough", dir: "none" as const }, { from: "past", to: "name", dir: "none" as const }, { from: "name", to: "office" }], pulses: [{ from: "name", to: "office", kind: "payload" }], highlight: ["office"], zoom: ZOOM },
      takeaway: "**연금기관**은 급여를 주고 미래 권리를 적는다",
      narration: "신고와 보험료가 연금기관에 모이면 현재 급여가 나가고, 가입 기록과 미래 권리가 갱신된다.",
      mentions: ["연금기관"],
    },
    {
      label: "국제 비교",
      title: "48%는 OECD의 평균과 다른 수다",
      subtitle: "8절 · OECD 2025",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("input", "입력 다섯", "임금·규칙 등", 1, 0), N("keep", "48 지키기", "19.2%", 1, 1), N("oecd", "OECD 평균", "남 52.0%", 0, 2, "accent"), N("enough", "충분성", "저소득 보호", 1, 2), N("name", "세 이름", "자동조정장치", 0, 3), N("office", "연금기관", "권리를 기록", 1, 3)], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }, { from: "name", to: "office" }], highlight: ["oecd"], zoom: ZOOM },
      takeaway: "**OECD 평균**은 가정을 맞춘 모형의 미래 값이다",
      narration: "OECD 평균 총대체율은 남성 52.0%, 여성 51.4%다. 완전 경력의 평균임금 노동자를 놓고 계산한 값이어서 본문의 48%와 다른 통계다.",
      mentions: ["OECD 평균", "52.0%"],
    },
    {
      label: "자동조정",
      title: "비율이 바뀌면 무엇이 움직일까",
      subtitle: "9절 · 연동과 보험료",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("auto", "자동조정", "부양비를 반영", 1, 0, "accent"), N("keep", "48 지키기", "19.2%", 1, 1), N("oecd", "OECD 평균", "남 52.0%", 0, 2), N("enough", "충분성", "저소득 보호", 1, 2), N("name", "세 이름", "자동조정장치", 0, 3), N("office", "연금기관", "권리를 기록", 1, 3)], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }, { from: "name", to: "office" }], highlight: ["auto"], zoom: ZOOM },
      takeaway: "**자동조정**은 급여 연동과 보험료 경계를 움직인다",
      narration: "자동조정은 수급자 대비 가입자 비율 같은 지표를 급여나 보험료에 연결한다. 하한과 상한은 정치가 정한다.",
      mentions: ["자동조정"],
    },
    {
      label: "경계",
      title: "노인이 늘면 곧 파산일까",
      subtitle: "10절 · 말할 수 없는 것",
      diagram: { nodes: [N("record", "기록 한 줄", "80명이 12씩", 0, 0), N("pay", "받는 은퇴자", "32명 30씩", 0, 1), N("auto", "자동조정", "부양비를 반영", 1, 0), N("keep", "48 지키기", "19.2%", 1, 1), N("oecd", "OECD 평균", "남 52.0%", 0, 2), N("enough", "충분성", "저소득 보호", 1, 2), N("limit", "파산 시점", "단정 못 한다", 0, 3, "accent"), N("office", "연금기관", "권리를 기록", 1, 3)], edges: [{ from: "record", to: "pay" }, { from: "pay", to: "keep" }], highlight: ["limit"], zoom: ZOOM },
      takeaway: "노인 수만으로는 **파산 시점**을 말하지 않는다",
      narration: "이주와 고용, 임금, 징수율, 예산이 함께 바뀌므로 노인이 늘었다는 사실만으로 파산 시점을 정할 수 없다.",
      mentions: ["파산 시점"],
    },
  ],
};
