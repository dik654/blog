import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: metric-layer(6절). 라인 SO-1042/2의 할당이 발주 7731에 20, 7732에 20으로 쪼개졌을 때(허브 예제는 할당 하나라서 이 글이 더한 가정),
 * 라인과 할당을 그냥 조인해 더하면 수량 40이 두 번 더해져 80이 되고, 라인을 먼저 가려내면 40이 되는 과정. 숫자는 본문의 SQLite 실행 결과 (80, 2)와 (40, 1).
 */
const LINE: ShortNode = { id: "line", label: "주문 라인", role: "수량 40", x: C[0], y: R[0], tone: "accent" };
const A1: ShortNode = { id: "a1", label: "할당 하나", role: "7731에 20", x: C[0], y: R[1] };
const A2: ShortNode = { id: "a2", label: "할당 둘", role: "7732에 20", x: C[1], y: R[1] };
const JOIN: ShortNode = { id: "join", label: "조인 결과", role: "행이 불어남", x: C[0], y: R[2], tone: "warn" };
const SUM: ShortNode = { id: "sum", label: "합계 80", role: "40이 두 번", x: C[1], y: R[2], tone: "warn" };
const PICK: ShortNode = { id: "pick", label: "라인 먼저", role: "한 번만 셈", x: C[0], y: R[2], tone: "store" };
const OK: ShortNode = { id: "ok", label: "합계 40", role: "맞는 값", x: C[1], y: R[2], tone: "store" };
const MET: ShortNode = { id: "met", label: "지표 정의", role: "식을 한 곳에", x: C[1], y: R[3], tone: "accent" };

export const FANOUT_SHORT: ShortExplainerSpec = {
  id: "metric-fanout-double-count",
  tag: "지표 정의 · 행이 불어남",
  question: "라인 하나를 할당 둘과 조인해 더하면 왜 수량이 두 배가 될까?",
  scenes: [
    {
      label: "쪼갬",
      title: "라인 하나에 할당이 둘입니다",
      subtitle: "40개를 20개씩 두 발주에서 받습니다",
      diagram: { nodes: [LINE, A1, A2], edges: [{ from: "line", to: "a1" }, { from: "line", to: "a2" }], highlight: ["a1", "a2"] },
      takeaway: "주문 라인은 **하나**, 할당은 **둘**입니다",
      narration: "허브 예제에서는 라인마다 할당이 하나였지만 여기서는 SO-1042/2의 40개를 할당 하나는 발주 7731에서 20개, 할당 둘은 7732에서 20개 받는다고 가정합니다.",
      mentions: ["주문 라인", "할당 하나", "할당 둘"],
    },
    {
      label: "조인",
      title: "조인하면 라인이 할당 수만큼 복제됩니다",
      subtitle: "라인 한 줄이 두 줄로 나옵니다",
      diagram: { nodes: [LINE, A1, A2, JOIN], edges: [{ from: "a1", to: "join" }, { from: "a2", to: "join" }], pulses: [{ from: "a1", to: "join", kind: "payload" }], highlight: ["join"] },
      takeaway: "수량 40이 적힌 행이 **두 개**가 됩니다",
      narration: "라인과 할당을 이어 붙이면 할당 한 줄마다 라인이 한 번씩 붙어서 조인 결과에 수량 40인 행이 두 개 생깁니다.",
      mentions: ["조인 결과"],
      textOnly: ["라인"],
    },
    {
      label: "합",
      title: "더했더니 80이 나옵니다",
      subtitle: "지연 라인은 하나뿐인데 수량이 두 배입니다",
      diagram: { nodes: [LINE, A1, A2, JOIN, SUM], edges: [{ from: "a1", to: "join" }, { from: "a2", to: "join" }, { from: "join", to: "sum", label: "합산" }], pulses: [{ from: "join", to: "sum", kind: "payload" }], highlight: ["sum"] },
      takeaway: "같은 40이 **두 번** 더해집니다",
      narration: "수량을 더하면 40과 40이 합쳐져 합계 80이고 센 줄 수도 1이 아니라 2입니다. 대시보드가 이 식을 쓰면 지연 수량이 두 배로 보입니다.",
      mentions: ["합계 80"],
    },
    {
      label: "먼저",
      title: "라인을 먼저 가려내고 더하면 맞습니다",
      subtitle: "지연 라인의 번호를 중복 없이 뽑아 둡니다",
      diagram: { nodes: [LINE, A1, A2, PICK, OK], edges: [{ from: "a1", to: "pick" }, { from: "a2", to: "pick" }, { from: "pick", to: "ok" }], pulses: [{ from: "pick", to: "ok", kind: "payload" }], highlight: ["pick", "ok"] },
      takeaway: "라인을 **한 번만** 셉니다",
      narration: "지연된 라인을 먼저 중복 없이 고른 뒤에 더하면 합계 40이고 센 줄도 1입니다. 지연 라인이 하나이니 이쪽이 맞는 값입니다.",
      mentions: ["합계 40"],
      textOnly: ["라인"],
    },
    {
      label: "정의",
      title: "지표 정의는 이 식을 한 곳에 못박습니다",
      subtitle: "화면마다 식을 따로 쓰면 80과 40이 갈립니다",
      diagram: { nodes: [PICK, OK, MET], edges: [{ from: "ok", to: "met" }], highlight: ["met"] },
      takeaway: "숫자의 뜻을 **한 곳**에 둡니다",
      narration: "어느 화면에서 물어도 라인을 한 번만 세는 식이 쓰이도록 지표 정의에 적어 둡니다. 정의가 막아야 할 함정이 바로 80입니다.",
      mentions: ["지표 정의"],
      textOnly: ["라인"],
    },
  ],
};
