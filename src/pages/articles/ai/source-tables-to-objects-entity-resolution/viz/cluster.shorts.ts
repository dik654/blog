import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: cluster(7절). 강한 연결로 이어진 셋(A-B-C)과 넷(D-E-F-G) 사이에 약한 쌍 하나가 들어오면 7개 덩어리가 된다.
 * 3과 4와 7은 본문의 유니온-파인드 실행 확인과 같은 값이다.
 */
const GROUP1: ShortNode = { id: "group1", label: "묶음 하나", role: "A·B·C 셋", x: C[0], y: R[0], tone: "store" };
const GROUP2: ShortNode = { id: "group2", label: "묶음 둘", role: "D·E·F·G 넷", x: C[0], y: R[2], tone: "store" };
const WEAK: ShortNode = { id: "weak", label: "약한 쌍", role: "C와 D 하나", x: C[0], y: R[1], tone: "accent" };
const MERGED: ShortNode = { id: "merged", label: "합쳐진 덩어리", role: "3 + 4 = 7", x: C[1], y: R[1], tone: "warn" };
const HUMAN: ShortNode = { id: "human", label: "사람 확인", role: "문턱 근처 쌍", x: C[1], y: R[1] };
const SIZE: ShortNode = { id: "size", label: "크기 점검", role: "갑자기 큰 덩어리", x: C[1], y: R[2] };

export const CLUSTER_WEAK_LINK_SHORT: ShortExplainerSpec = {
  id: "cluster-weak-link",
  tag: "개체 해소 · 군집",
  question: "약한 연결 하나가 덩어리 둘을 어떻게 합칠까?",
  scenes: [
    {
      label: "두 묶음",
      title: "강한 연결로 이어진 묶음이 둘 있습니다",
      subtitle: "셋짜리와 넷짜리입니다",
      diagram: { nodes: [GROUP1, GROUP2], marks: [{ x: 222, y: 40, text: "서로 모르는 사이", anchor: "middle" }], highlight: ["group1", "group2"] },
      takeaway: "크기 **3과 4**의 두 묶음입니다",
      narration: "묶음 하나는 A-B-C가 서로 강하게 이어진 셋이고, 묶음 둘은 D-E-F-G가 이어진 넷입니다. 둘 사이에는 아직 연결이 없습니다.",
      mentions: ["묶음 하나", "묶음 둘"],
    },
    {
      label: "약한 쌍",
      title: "C와 D를 잇는 약한 쌍이 하나 들어옵니다",
      subtitle: "확률이 낮은 쌍 하나입니다",
      diagram: { nodes: [GROUP1, WEAK, GROUP2], edges: [{ from: "group1", to: "weak", dir: "none", dashed: true }, { from: "weak", to: "group2", dir: "none", dashed: true }], highlight: ["weak"] },
      takeaway: "약한 쌍이 두 묶음 **사이**에 놓입니다",
      narration: "후보 쌍 가운데 C와 D가 같은 개체일지도 모른다는 약한 쌍이 하나 들어옵니다.",
      mentions: ["약한 쌍"],
    },
    {
      label: "합쳐짐",
      title: "A=B이고 B=C이면 A=C로 보는 규칙이 이어 붙입니다",
      subtitle: "추이 폐포를 그대로 적용한 결과입니다",
      diagram: { nodes: [GROUP1, WEAK, GROUP2, MERGED], edges: [{ from: "group1", to: "weak", dir: "none" }, { from: "weak", to: "group2", dir: "none" }, { from: "weak", to: "merged", label: "합침" }], pulses: [{ from: "weak", to: "merged", kind: "payload" }], highlight: ["merged"] },
      takeaway: "3과 4가 **7**이 됩니다",
      narration: "연결된 것끼리 모두 같은 개체로 보는 규칙을 적용하면, 약한 쌍 하나 때문에 두 묶음이 3 + 4 = 7짜리 합쳐진 덩어리 하나가 됩니다.",
      mentions: ["합쳐진 덩어리", "3 + 4 = 7"],
    },
    {
      label: "사람",
      title: "문턱 근처 쌍은 군집을 만들기 전에 사람이 봅니다",
      subtitle: "합치기 전에 걸러 냅니다",
      diagram: { nodes: [GROUP1, WEAK, GROUP2, HUMAN], edges: [{ from: "group1", to: "weak", dir: "none", dashed: true }, { from: "weak", to: "group2", dir: "none", dashed: true }, { from: "human", to: "weak", label: "봄" }], pulses: [{ from: "human", to: "weak", kind: "request" }], highlight: ["human"] },
      takeaway: "합치기 **전에** 사람이 봅니다",
      narration: "확률이 문턱 근처인 약한 쌍은 군집을 만들기 전에 사람 확인을 거쳐 합칠지 정합니다.",
      mentions: ["사람 확인", "약한 쌍"],
      textOnly: ["문턱"],
    },
    {
      label: "크기",
      title: "군집 크기가 갑자기 커진 것도 따로 걸러 봅니다",
      subtitle: "큰 덩어리는 대개 잘못 합친 것이라는 경험칙입니다",
      diagram: { nodes: [GROUP1, WEAK, GROUP2, HUMAN, SIZE], edges: [{ from: "group1", to: "weak", dir: "none", dashed: true }, { from: "weak", to: "group2", dir: "none", dashed: true }, { from: "human", to: "weak", dir: "none" }, { from: "size", to: "group2", label: "봄" }], highlight: ["size"] },
      takeaway: "**크기**가 튀는 덩어리를 봅니다",
      narration: "군집 크기가 갑자기 큰 덩어리는 크기 점검에서 따로 걸러 봅니다. 큰 덩어리가 대개 잘못 합친 것이라는 점은 문헌이 아니라 일반 관행입니다.",
      mentions: ["크기 점검"],
    },
  ],
};
