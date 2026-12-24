import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(기사 제목) → metrics(지표 다섯) → reading(기사 읽는 질문).
 * 계기판을 하나씩 더하고, 기사 제목이 다섯째(개수)만 가리킨다는 것을 마지막에 보인다.
 * 숫자는 넣지 않았다. 숫자 예는 본문 CalculationWalkthrough(metrics 절)에 있다.
 */

const HEAD = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "head", label: "기사 제목", role: "큐비트 1,000개", x: C[0], y: R[0], tone });
const ERR = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "err", label: "오류율", role: "게이트 1번당", x: C[1], y: R[0], tone });
const COH = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "coh", label: "결맞음", role: "버티는 시간", x: C[1], y: R[1], tone });
const LINK = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "link", label: "연결", role: "짝지을 수 있나", x: C[1], y: R[2], tone });
const SPEED = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "speed", label: "속도", role: "한 주기 시간", x: C[1], y: R[3], tone });
const COUNT = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "count", label: "개수", role: "위 넷이 유지된 채", x: C[0], y: R[3], tone });

export const QUBIT_METRICS_SHORT: ShortExplainerSpec = {
  id: "qubit-five-metrics",
  tag: "큐비트 방식과 지표",
  question: "큐비트 1,000개라는 기사는 무엇을 알려 주고 무엇을 안 알려 줄까?",
  scenes: [
    {
      label: "오류율",
      title: "첫째 계기는 게이트당 오류율입니다",
      subtitle: "기사 제목은 아직 숫자 하나뿐",
      diagram: {
        nodes: [HEAD(), ERR()],
        edges: [],
        marks: [{ x: 144, y: 118, text: "숫자 하나로는 기계를 못 고릅니다", tone: "muted", anchor: "middle" }, { x: 144, y: 244, text: "계기판 다섯 개 중 첫째", tone: "accent", anchor: "middle" }],
        highlight: ["err"],
      },
      takeaway: "먼저 **오류율**: 게이트 한 번에 틀릴 확률",
      narration: "기사 제목에는 큐비트 1,000개라는 숫자 하나만 있습니다. 첫째로 볼 계기는 오류율이고, 게이트 한 번에 틀릴 확률입니다.",
      mentions: ["기사 제목", "오류율"],
    },
    {
      label: "결맞음",
      title: "둘째는 상태가 버티는 시간입니다",
      subtitle: "게이트 시간으로 나눠 읽습니다",
      diagram: {
        nodes: [HEAD("muted"), ERR("base"), COH()],
        edges: [{ from: "err", to: "coh", dir: "none" }],
        highlight: ["coh"],
      },
      takeaway: "**결맞음**은 게이트 시간으로 나눈 비로 읽습니다",
      narration: "둘째는 결맞음으로, 큐비트가 상태를 버티는 시간입니다. 숫자 하나로 보지 않고 게이트 시간으로 나눠 연산을 몇 번 할 수 있는지로 읽습니다.",
      mentions: ["결맞음"],
      textOnly: ["게이트 시간"], // 게이트 시간은 결맞음 상자의 비교 기준이라 따로 상자를 두지 않고 글로만 부른다
    },
    {
      label: "연결",
      title: "셋째는 어느 쌍이 게이트를 걸 수 있느냐입니다",
      subtitle: "이웃만, 전부, 옮겨서 아무나",
      diagram: {
        nodes: [HEAD("muted"), ERR("base"), COH("base"), LINK()],
        edges: [{ from: "coh", to: "link", dir: "none" }],
        highlight: ["link"],
      },
      takeaway: "**연결**이 좁으면 먼 큐비트끼리 중간 단계가 듭니다",
      narration: "셋째는 연결입니다. 이웃끼리만 게이트가 되면 먼 큐비트 사이는 중간 큐비트를 거쳐야 해서 오류가 쌓입니다.",
      mentions: ["연결"],
    },
    {
      label: "속도",
      title: "넷째는 한 주기가 얼마나 걸리느냐입니다",
      subtitle: "마이크로초와 밀리초는 1,000배",
      diagram: {
        nodes: [HEAD("muted"), ERR("base"), COH("base"), LINK("base"), SPEED()],
        edges: [{ from: "link", to: "speed", dir: "none" }],
        highlight: ["speed"],
      },
      takeaway: "**속도**가 1,000배 갈리면 계산 시간도 갈립니다",
      narration: "넷째는 속도입니다. 오류 정정 한 주기가 마이크로초냐 밀리초냐에 따라 같은 계산이 걸리는 시간이 1,000배까지 달라집니다.",
      mentions: ["속도"],
    },
    {
      label: "개수",
      title: "다섯째가 기사 제목이 말하는 것입니다",
      subtitle: "위 넷이 유지된 채의 큐비트 수",
      diagram: {
        nodes: [HEAD(), ERR("base"), COH("base"), LINK("base"), SPEED("base"), COUNT()],
        edges: [{ from: "head", to: "count", label: "여기만" }],
        pulses: [{ from: "head", to: "count", kind: "payload" }],
        highlight: ["count"],
      },
      takeaway: "기사 제목은 **개수**만 가리킵니다",
      narration: "다섯째가 개수입니다. 기사 제목은 개수만 가리키고, 위 네 계기가 함께 유지됐는지는 말하지 않습니다.",
      mentions: ["기사 제목", "개수"],
    },
    {
      label: "질문",
      title: "기사를 만나면 빠진 넷을 되묻습니다",
      subtitle: "오류율, 결맞음, 연결, 속도",
      diagram: {
        nodes: [HEAD("muted"), ERR("warn"), COH("warn"), LINK("warn"), SPEED("warn"), COUNT("muted")],
        edges: [{ from: "head", to: "count", dir: "none" }],
        highlight: [],
      },
      takeaway: "빠진 **오류율** 등 넷을 되물으면 비교가 됩니다",
      narration: "빠진 넷이 붉게 남았습니다. 개수가 같아도 오류율과 연결과 속도가 다르면 같은 기계가 아니므로 기사에서 넷을 되물어야 합니다.",
      mentions: ["오류율", "속도"],
    },
  ],
};
