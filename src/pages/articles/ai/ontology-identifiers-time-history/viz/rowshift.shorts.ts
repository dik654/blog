import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절). 행 번호를 키로 삼았을 때 새 주문 한 줄이 끼어들면 편집이 옆 행에 붙는 장면.
 * SO-1041/1과 약속일 1월 30일은 ../../ontology-identifiers-time-history.tsx 머리 주석의 가정이다.
 */
const YESTERDAY: ShortNode = { id: "yesterday", label: "어제 2번 줄", role: "SO-1042/2", x: C[0], y: R[0] };
const EDIT: ShortNode = { id: "edit", label: "영업 편집", role: "약속일 1/30", x: C[0], y: R[1], tone: "accent" };
const NEWROW: ShortNode = { id: "newrow", label: "새 주문", role: "SO-1041/1", x: C[1], y: R[0] };
const TODAY: ShortNode = { id: "today", label: "오늘 2번 줄", role: "SO-1042/1", x: C[1], y: R[1] };
const WRONG: ShortNode = { id: "wrong", label: "엉뚱한 행", role: "편집이 붙음", x: C[1], y: R[2], tone: "warn" };
const KEY: ShortNode = { id: "key", label: "정본 키", role: "SO-1042/2", x: C[0], y: R[2], tone: "store" };

export const ROW_NUMBER_KEY_SHORT: ShortExplainerSpec = {
  id: "row-number-key-shift",
  tag: "식별자 · 행 번호 키",
  question: "행 번호를 키로 쓰면 편집은 왜 다른 행에 붙을까?",
  scenes: [
    {
      label: "어제",
      title: "어제 파일에서 SO-1042/2는 2번 줄이었습니다",
      subtitle: "행 번호를 객체의 키로 삼았습니다",
      diagram: { nodes: [YESTERDAY], marks: [{ x: 144, y: 110, text: "키 = 줄 번호 2", anchor: "middle" }], highlight: ["yesterday"] },
      takeaway: "키가 **줄 번호**입니다",
      narration: "어제 올린 파일의 어제 2번 줄에 SO-1042/2가 있었고, 객체의 키는 그 줄 번호였습니다.",
      mentions: ["어제 2번 줄", "SO-1042/2"],
    },
    {
      label: "편집",
      title: "영업이 2번 줄의 약속일을 고칩니다",
      subtitle: "1월 6일에 1월 30일로 바꿉니다",
      diagram: { nodes: [YESTERDAY, EDIT], edges: [{ from: "edit", to: "yesterday", label: "2번에 붙음" }], pulses: [{ from: "edit", to: "yesterday", kind: "payload" }], highlight: ["edit"] },
      takeaway: "편집은 **2번**에 붙습니다",
      narration: "영업 편집은 키인 2번에 붙어 저장됩니다. 이 순간에는 문제가 없습니다.",
      mentions: ["영업 편집", "2번"],
    },
    {
      label: "새 주문",
      title: "다음 날 파일 맨 위에 새 주문이 들어옵니다",
      subtitle: "SO-1041/1이 정렬 순서 앞쪽에 끼어듭니다",
      diagram: { nodes: [YESTERDAY, EDIT, NEWROW], edges: [{ from: "edit", to: "yesterday", dir: "none" }, { from: "newrow", to: "yesterday", label: "앞" }], highlight: ["newrow"] },
      takeaway: "새 주문 한 줄이 **끼어듭니다**",
      narration: "새 주문 SO-1041/1이 정렬 순서에서 앞에 놓이면서 그 아래 줄이 모두 한 칸씩 밀립니다.",
      mentions: ["새 주문", "SO-1041/1"],
    },
    {
      label: "오늘",
      title: "오늘 파일의 2번 줄은 SO-1042/1입니다",
      subtitle: "줄이 한 칸씩 밀렸습니다",
      diagram: { nodes: [YESTERDAY, EDIT, NEWROW, TODAY], edges: [{ from: "edit", to: "yesterday", dir: "none" }, { from: "newrow", to: "today", label: "밀림" }], highlight: ["today"] },
      takeaway: "2번 줄의 주인이 **바뀌었습니다**",
      narration: "어제 2번이던 SO-1042/2가 오늘은 3번이고, 오늘 2번 줄에는 SO-1042/1이 있습니다.",
      mentions: ["오늘 2번 줄", "SO-1042/1"],
    },
    {
      label: "어긋남",
      title: "편집은 여전히 2번을 찾아 갑니다",
      subtitle: "그래서 옆 행이 받아 갑니다",
      diagram: { nodes: [YESTERDAY, EDIT, NEWROW, TODAY, WRONG], edges: [{ from: "edit", to: "yesterday", dir: "none" }, { from: "newrow", to: "today", dir: "none" }, { from: "today", to: "wrong", label: "2번 줄" }], pulses: [{ from: "today", to: "wrong", kind: "payload" }], highlight: ["wrong"] },
      takeaway: "편집이 **엉뚱한 행**에 붙습니다",
      narration: "편집은 2번 줄을 찾아 가므로 오늘은 SO-1042/1이 받습니다. SO-1042/2는 예전 약속일 그대로입니다.",
      mentions: ["엉뚱한 행", "2번 줄"],
    },
    {
      label: "정본 키",
      title: "주문 번호로 만든 키라면 밀리지 않습니다",
      subtitle: "편집이 SO-1042/2에 붙어 있습니다",
      diagram: { nodes: [YESTERDAY, EDIT, NEWROW, TODAY, WRONG, KEY], edges: [{ from: "edit", to: "yesterday", dir: "none" }, { from: "newrow", to: "today", dir: "none" }, { from: "today", to: "wrong", dir: "none" }, { from: "key", to: "edit", label: "키로 붙임", labelSide: "flip" }], highlight: ["key"] },
      takeaway: "**정본 키**는 줄이 밀려도 그대로입니다",
      narration: "키를 SO-1042/2라는 주문 번호에서 만들면 줄이 밀려도 같은 값이 나오고, 영업 편집은 그 객체에 남습니다.",
      mentions: ["정본 키", "영업 편집"],
    },
  ],
};
