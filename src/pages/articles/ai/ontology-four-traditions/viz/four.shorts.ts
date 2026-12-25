import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: four-writings(2절)와 triples(3절). 같은 주문 라인 SO-1042/2를 네 가지로 적을 때 무엇이 갈리는지, 트리플은 합치면 어떻게 되는지.
 * 숫자는 ../../ontology-four-traditions.tsx 머리 주석의 공유 값(설명용 가정).
 */
const SRC: ShortNode = { id: "src", label: "ERP 표", role: "so_line 행", x: C[0], y: R[0] };
const PUR: ShortNode = { id: "pur", label: "구매 표", role: "po 행", x: C[1], y: R[0] };
const LINE: ShortNode = { id: "line", label: "주문 라인", role: "SO-1042/2", x: C[0], y: R[1], tone: "accent" };
const TRI: ShortNode = { id: "tri", label: "트리플", role: "칸 하나가 단위", x: C[1], y: R[0] };
const PG: ShortNode = { id: "pg", label: "속성 그래프", role: "선에 수량", x: C[1], y: R[1] };
const OBJ: ShortNode = { id: "obj", label: "업무 객체", role: "읽고 고침", x: C[1], y: R[2] };
const ACT: ShortNode = { id: "act", label: "행위", role: "대체 발주", x: C[0], y: R[2], tone: "warn" };
const MET: ShortNode = { id: "met", label: "지표", role: "숫자의 정의", x: C[1], y: R[3] };

export const FOUR_SHORT: ShortExplainerSpec = {
  id: "ontology-four-views",
  tag: "온톨로지 · 네 갈래",
  question: "같은 주문 라인 하나를 적는 방법이 네 가지라면, 무엇이 갈릴까?",
  scenes: [
    {
      label: "한 줄",
      title: "주문 라인 하나가 있습니다",
      subtitle: "약속 1월 15일, 수량 40입니다",
      diagram: { nodes: [SRC, PUR, LINE], edges: [{ from: "src", to: "line" }, { from: "pur", to: "line" }], highlight: ["line"] },
      takeaway: "**같은 사실** 하나를 적는 방법을 비교합니다",
      narration: "ERP 표의 한 행이자 구매 표의 발주와 이어지는 주문 라인 SO-1042/2입니다. 이 한 줄을 네 가지 방식으로 적어 보면 무엇을 쉽게 하고 무엇을 비워 두는지가 드러납니다.",
      mentions: ["주문 라인", "SO-1042/2"],
      textOnly: ["ERP 표", "구매 표"],
    },
    {
      label: "트리플",
      title: "트리플은 사실을 칸 하나씩 적습니다",
      subtitle: "주어, 술어, 목적어 세 칸입니다",
      diagram: { nodes: [LINE, TRI], edges: [{ from: "line", to: "tri", label: "쪼갬" }], pulses: [{ from: "line", to: "tri", kind: "payload" }], highlight: ["tri"] },
      takeaway: "단위가 **행**이 아니라 **칸 하나**입니다",
      narration: "이 라인은 부품, 수량, 약속 납기 세 사실로 쪼개지고 각 사실이 독립된 트리플입니다. 다른 출처가 같은 주어에 사실을 더해도 그냥 합쳐집니다.",
      mentions: ["트리플"],
    },
    {
      label: "그래프",
      title: "속성 그래프는 선에 값을 얹습니다",
      subtitle: "할당 수량 40을 관계 위에 적습니다",
      diagram: { nodes: [LINE, TRI, PG], edges: [{ from: "line", to: "tri", dir: "none" }, { from: "line", to: "pg", label: "연결" }], pulses: [{ from: "line", to: "pg", kind: "payload" }], highlight: ["pg"] },
      takeaway: "**선**에도 값이 붙고 선을 따라 갑니다",
      narration: "속성 그래프에서는 라인에서 발주로 가는 선에 수량 40이 붙습니다. 대체의 대체처럼 선을 여러 번 건너는 질문에 강합니다.",
      mentions: ["속성 그래프"],
    },
    {
      label: "객체",
      title: "업무 객체는 고치는 길까지 정의합니다",
      subtitle: "행위가 객체에 붙습니다",
      diagram: { nodes: [LINE, TRI, PG, OBJ, ACT], edges: [{ from: "line", to: "obj" }, { from: "act", to: "obj", label: "고침" }], pulses: [{ from: "act", to: "obj", kind: "payload" }], highlight: ["obj", "act"] },
      takeaway: "읽는 모델에 **쓰는 길**이 같이 붙습니다",
      narration: "라인이 업무 객체가 되고 약속 납기를 고치거나 대체 발주를 내는 행위가 같이 정의됩니다. 누가 어떤 조건에서 제출하는지도 모델에 들어갑니다.",
      mentions: ["업무 객체", "행위"],
    },
    {
      label: "지표",
      title: "지표 정의는 여러 행을 숫자 하나로 접습니다",
      subtitle: "지연 주문 수량 합 같은 정의입니다",
      diagram: { nodes: [LINE, TRI, PG, MET], edges: [{ from: "line", to: "met" }], pulses: [{ from: "line", to: "met", kind: "payload" }], highlight: ["met"] },
      takeaway: "개체가 아니라 **숫자의 뜻**을 한 곳에 둡니다",
      narration: "지표 정의는 주문 라인 여러 줄을 합쳐 지연 수량 하나를 냅니다. 어느 화면에서 물어도 같은 숫자가 나오게 하는 것이 목적입니다.",
      mentions: ["지표"],
    },
    {
      label: "쓰기",
      title: "쓰는 길이 있는 것은 하나뿐입니다",
      subtitle: "나머지는 읽고 찾는 쪽입니다",
      diagram: { nodes: [TRI, PG, OBJ, ACT, MET], edges: [{ from: "act", to: "obj" }], highlight: ["act", "obj"] },
      takeaway: "**행위**가 있는 쪽만 지시를 되쓴다",
      narration: "트리플과 속성 그래프의 표준에는 업무 행위를 적는 자리가 없고 지표 정의도 읽기 전용입니다. 지시를 내리고 원 시스템에 되쓰는 것은 업무 객체 쪽의 일입니다.",
      mentions: ["행위", "업무 객체"],
      textOnly: ["트리플", "속성 그래프", "지표"],
    },
  ],
};

const ERP: ShortNode = { id: "erp", label: "ERP 파일", role: "트리플 4개", x: C[0], y: R[0] };
const PO: ShortNode = { id: "po", label: "구매 시스템", role: "트리플 6개", x: C[1], y: R[0] };
const SUBJ: ShortNode = { id: "subj", label: "같은 주어", role: "SO-1042/2", x: C[0], y: R[1], tone: "accent" };
const U: ShortNode = { id: "u", label: "합친 그래프", role: "8개", x: C[0], y: R[1], tone: "store" };
const SALES: ShortNode = { id: "sales", label: "영업 엑셀", role: "날짜 하나", x: C[1], y: R[1] };
const CHK: ShortNode = { id: "chk", label: "SHACL", role: "하나여야 함", x: C[0], y: R[2], tone: "warn" };

export const TRIPLE_MERGE_SHORT: ShortExplainerSpec = {
  id: "triple-merge-is-union",
  tag: "트리플 · 합치기",
  question: "두 출처의 트리플을 합치면 개수는 어떻게 되고, 날짜가 다르면 무슨 일이 생길까?",
  scenes: [
    {
      label: "둘",
      title: "출처마다 자기 트리플을 냅니다",
      subtitle: "ERP 4개, 구매 시스템 6개입니다",
      diagram: { nodes: [ERP, PO, SUBJ], edges: [{ from: "erp", to: "subj" }, { from: "po", to: "subj" }], highlight: ["subj"] },
      takeaway: "각자 **자기 사실**만 적습니다",
      narration: "ERP 파일은 이 라인의 종류, 부품, 수량, 약속 납기 네 개를 냅니다. 구매 시스템은 부품과 수량, 그리고 할당 노드의 네 개를 합쳐 여섯 개를 냅니다.",
      mentions: ["ERP 파일", "구매 시스템"],
      textOnly: ["같은 주어"],
    },
    {
      label: "합침",
      title: "합치기는 합집합이고 겹친 것은 하나가 됩니다",
      subtitle: "10개가 8개로 줄었습니다",
      diagram: { nodes: [ERP, PO, U], edges: [{ from: "erp", to: "u" }, { from: "po", to: "u" }], pulses: [{ from: "erp", to: "u", kind: "payload" }], highlight: ["u"] },
      takeaway: "부품과 수량이 겹쳐 **둘이 하나**가 됩니다",
      narration: "합친 그래프에서 부품과 수량 트리플은 두 출처에 똑같이 있어서 하나로 합쳐집니다. 실행했더니 4개와 6개가 합쳐 8개였습니다.",
      mentions: ["합친 그래프"],
      textOnly: ["ERP 파일", "구매 시스템"],
    },
    {
      label: "충돌",
      title: "영업 엑셀이 다른 날짜를 더합니다",
      subtitle: "1월 30일이 들어옵니다",
      diagram: { nodes: [ERP, PO, U, SALES], edges: [{ from: "sales", to: "u", label: "더함" }], pulses: [{ from: "sales", to: "u", kind: "payload" }], highlight: ["sales"] },
      takeaway: "날짜가 **둘**이 되어도 오류는 없습니다",
      narration: "영업 엑셀이 이 라인에 약속 납기 트리플을 하나 더하면 합친 그래프에는 1월 15일과 1월 30일이 함께 남습니다. 어느 쪽이 맞는지는 그래프가 알려 주지 않습니다.",
      mentions: ["영업 엑셀", "합친 그래프"],
      textOnly: ["ERP 파일", "구매 시스템"],
    },
    {
      label: "검사",
      title: "SHACL이 하나여야 한다고 잡아냅니다",
      subtitle: "More than 1 values 위반입니다",
      diagram: { nodes: [ERP, PO, U, SALES, CHK], edges: [{ from: "chk", to: "u", label: "검사" }], pulses: [{ from: "chk", to: "u", kind: "payload" }], highlight: ["chk"] },
      takeaway: "합친 뒤에 **따로 검사**해야 잡힙니다",
      narration: "SHACL에 약속 납기는 정확히 하나라는 모양을 적어 두면 합친 그래프에서 위반이 나옵니다. 병합 규칙을 정하는 일은 여전히 사람의 몫입니다.",
      mentions: ["SHACL", "합친 그래프"],
      textOnly: ["영업 엑셀"],
    },
  ],
};
